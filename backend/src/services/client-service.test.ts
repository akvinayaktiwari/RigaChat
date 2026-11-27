import { beforeEach, describe, expect, it, vi } from 'vitest'

const createClient = vi.fn()
const getClientById = vi.fn()
const updateClient = vi.fn()
vi.mock('../repositories/client-repository.js', () => ({
  createClient: (...a: unknown[]) => createClient(...a),
  getClientById: (...a: unknown[]) => getClientById(...a),
  updateClient: (...a: unknown[]) => updateClient(...a),
}))

const createSubscription = vi.fn()
const getByAccountId = vi.fn()
vi.mock('../repositories/subscription-repository.js', () => ({
  create: (...a: unknown[]) => createSubscription(...a),
  getByAccountId: (...a: unknown[]) => getByAccountId(...a),
}))

const countBotsForClient = vi.fn()
vi.mock('../repositories/bot-repository.js', () => ({
  countBotsForClient: (...a: unknown[]) => countBotsForClient(...a),
}))

const listPagesForClient = vi.fn()
vi.mock('../repositories/meta-lead-repository.js', () => ({
  listPagesForClient: (...a: unknown[]) => listPagesForClient(...a),
}))
const getFormsByClientId = vi.fn()
vi.mock('../repositories/form-repository.js', () => ({
  getFormsByClientId: (...a: unknown[]) => getFormsByClientId(...a),
}))
const getVoiceAgentsByClient = vi.fn()
vi.mock('../repositories/voice-repository.js', () => ({
  getVoiceAgentsByClient: (...a: unknown[]) => getVoiceAgentsByClient(...a),
}))

const sendEmail = vi.fn()
const getSignupNotificationAddress = vi.fn()
vi.mock('../repositories/email-repository.js', () => ({
  sendEmail: (...a: unknown[]) => sendEmail(...a),
  getSignupNotificationAddress: () => getSignupNotificationAddress(),
}))

const { upsertClient, ensureTrialSubscription, getAppBootstrap, updateNotificationPreferences, updateDefaultCountryCode, InvalidCountryCodeError } =
  await import('./client-service.js')

const CLIENT_ID = 'client-1'
const SIGNED_UP_AT = '2026-07-09T16:14:12.496Z'

const clientRecord = {
  clientId: CLIENT_ID,
  email: 'someone@example.com',
  name: 'Someone',
  authProvider: 'email' as const,
  plan: 'starter' as const,
  createdAt: SIGNED_UP_AT,
}

// Repositories throw synchronously rather than returning a rejected promise.
// The code under test awaits them inside try/catch, which handles both
// identically, and Vitest's tracking of a mock's returned promise otherwise
// strands a derived rejection and reports it as a phantom extra failure.
function failWith(mock: ReturnType<typeof vi.fn>, times: number, error: Error): void {
  let seen = 0
  mock.mockImplementation(() => {
    seen++
    if (seen <= times) throw error
    return Promise.resolve(clientRecord)
  })
}

beforeEach(() => {
  createClient.mockReset()
  getClientById.mockReset()
  updateClient.mockReset()
  createSubscription.mockReset()
  getByAccountId.mockReset()
  sendEmail.mockReset()
  getSignupNotificationAddress.mockReset()
  getSignupNotificationAddress.mockReturnValue(null)
  // restoreAllMocks first: a spyOn spy persists across tests, so without this
  // the "no alarm on a successful retry" assertion sees console.error calls
  // made by the preceding tests rather than its own.
  vi.restoreAllMocks()
  vi.spyOn(console, 'error').mockImplementation(() => {})
  vi.spyOn(console, 'warn').mockImplementation(() => {})
})

// THE INVARIANT THIS FILE EXISTS TO PROTECT.
//
// A failed subscription write must never fail a signup whose client row already
// succeeded -- losing the account is strictly worse than losing the trial row.
// But on 2026-08-22 four clients were found with no subscriptions row from
// signups six weeks earlier, and nothing had surfaced: /api/billing/subscribe
// threw NO_SUBSCRIPTION_RECORD and 500'd forever, while computeEntitlements()
// treats a null subscription as a full trial with no expiry, so they also had
// unlimited access. Both directions, silently.
describe('when the trial subscription write fails at signup', () => {
  const boom = new Error('DynamoDB throttled')

  it('still returns the created client rather than failing the signup', async () => {
    getClientById.mockResolvedValue(null)
    createClient.mockResolvedValue(clientRecord)
    createSubscription.mockImplementation(() => {
      throw boom
    })

    await expect(
      upsertClient({ clientId: CLIENT_ID, email: clientRecord.email, name: clientRecord.name, authProvider: 'email' })
    ).resolves.toEqual(clientRecord)
  })

  it('retries before giving up, since a throttle is usually transient', async () => {
    getClientById.mockResolvedValue(null)
    createClient.mockResolvedValue(clientRecord)
    createSubscription.mockImplementation(() => {
      throw boom
    })

    await upsertClient({ clientId: CLIENT_ID, email: clientRecord.email, name: clientRecord.name, authProvider: 'email' })

    expect(createSubscription.mock.calls.length).toBeGreaterThan(1)
  })

  it('succeeds without alarming when a retry works', async () => {
    getClientById.mockResolvedValue(null)
    createClient.mockResolvedValue(clientRecord)
    failWith(createSubscription, 1, boom)

    await upsertClient({ clientId: CLIENT_ID, email: clientRecord.email, name: clientRecord.name, authProvider: 'email' })

    expect(console.error).not.toHaveBeenCalled()
  })

  // The failure that actually happened was invisible. If every attempt fails,
  // that has to be loud enough to alert on and name the repair.
  it('logs an alertable marker once every attempt has failed', async () => {
    getClientById.mockResolvedValue(null)
    createClient.mockResolvedValue(clientRecord)
    createSubscription.mockImplementation(() => {
      throw boom
    })

    await upsertClient({ clientId: CLIENT_ID, email: clientRecord.email, name: clientRecord.name, authProvider: 'email' })

    const logged = (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls.flat().join(' ')
    expect(logged).toContain('[signup-integrity]')
    expect(logged).toContain(CLIENT_ID)
    expect(logged).toContain('repair-missing-trial-subscriptions')
  })
})

describe('ensureTrialSubscription', () => {
  it('returns the existing row without writing anything', async () => {
    const existing = { accountId: CLIENT_ID, status: 'active' }
    getByAccountId.mockResolvedValue(existing)

    await expect(ensureTrialSubscription(CLIENT_ID)).resolves.toBe(existing)
    expect(createSubscription).not.toHaveBeenCalled()
  })

  it('creates the row signup should have written when it is missing', async () => {
    getByAccountId.mockResolvedValue(null)
    getClientById.mockResolvedValue(clientRecord)
    createSubscription.mockImplementation((row: unknown) => Promise.resolve(row))

    await ensureTrialSubscription(CLIENT_ID)

    expect(createSubscription).toHaveBeenCalledWith(
      expect.objectContaining({ accountId: CLIENT_ID, status: 'trialing', plan: 'free', isInternal: false })
    )
  })

  // Repairing a six-week-old account must not hand it a fresh 14 days as a
  // reward for the bug -- it gets exactly the window it was originally due.
  it('backdates the trial to the client signup date, not now', async () => {
    getByAccountId.mockResolvedValue(null)
    getClientById.mockResolvedValue(clientRecord)
    createSubscription.mockImplementation((row: unknown) => Promise.resolve(row))

    await ensureTrialSubscription(CLIENT_ID)

    const row = createSubscription.mock.calls[0][0] as { trialStartedAt: string; trialEndsAt: string }
    expect(row.trialStartedAt).toBe(SIGNED_UP_AT)
    expect(new Date(row.trialEndsAt).getTime()).toBeLessThan(Date.now())
  })

  it('returns null when no client record exists, rather than inventing one', async () => {
    getByAccountId.mockResolvedValue(null)
    getClientById.mockResolvedValue(null)

    await expect(ensureTrialSubscription(CLIENT_ID)).resolves.toBeNull()
    expect(createSubscription).not.toHaveBeenCalled()
  })
})

// The mobile app's launch call. Readiness is bot count > 0 (decision D1), and
// capabilities are the runtime half of the web/mobile contract -- see
// vyostra-mobile docs/designs/web-mobile-contract.md.
describe('getAppBootstrap', () => {
  beforeEach(() => {
    countBotsForClient.mockReset()
    listPagesForClient.mockReset().mockResolvedValue([])
    getFormsByClientId.mockReset().mockResolvedValue([])
    getVoiceAgentsByClient.mockReset().mockResolvedValue([])
  })

  it.each([
    ['a connected Meta Page', () => listPagesForClient.mockResolvedValue([{ pageId: 'p1' }])],
    ['a lead form', () => getFormsByClientId.mockResolvedValue([{ formId: 'f1' }])],
    ['a voice agent', () => getVoiceAgentsByClient.mockResolvedValue([{ agentId: 'v1' }])],
  ])('unlocks a client whose only lead source is %s', async (_name, arrange) => {
    countBotsForClient.mockResolvedValue(0)
    arrange()

    await expect(getAppBootstrap('client-1')).resolves.toMatchObject({ ready: true })
  })

  it('gates a client with no bots and hands back no capabilities', async () => {
    countBotsForClient.mockResolvedValue(0)

    await expect(getAppBootstrap('client-1')).resolves.toEqual({
      ready: false,
      reason: 'no_bot',
      capabilities: [],
    })
  })

  it('unlocks at one bot and declares the phase-1 capabilities', async () => {
    countBotsForClient.mockResolvedValue(1)

    await expect(getAppBootstrap('client-1')).resolves.toEqual({
      ready: true,
      capabilities: ['lead.read', 'lead.state', 'lead.note', 'lead.timeline', 'lead.inbox.filter', 'lead.inbox.date', 'lead.status.v2'],
    })
  })

  // Adding a capability is safe for builds already on a phone: an older app does
  // not recognise the string and renders no control for it. That is what lets
  // this list grow without a forced update.
  it('advertises lead.timeline now that the app renders it', async () => {
    countBotsForClient.mockResolvedValue(3)

    const bootstrap = await getAppBootstrap('client-1')

    expect(bootstrap.capabilities).toContain('lead.timeline')
    expect(bootstrap.capabilities).toContain('lead.inbox.filter')
    expect(bootstrap.capabilities).toContain('lead.inbox.date')
  })

  it('reads bot count scoped to the caller, never across clients', async () => {
    countBotsForClient.mockResolvedValue(2)

    await getAppBootstrap('client-42')

    expect(countBotsForClient).toHaveBeenCalledWith('client-42')
  })
})

describe('updateNotificationPreferences', () => {
  beforeEach(() => {
    getClientById.mockReset()
    updateClient.mockReset()
    updateClient.mockImplementation((_id: string, updates: unknown) => Promise.resolve({ clientId: 'c-1', ...(updates as object) }))
  })

  // A partial patch must not wipe the channels it does not mention.
  it('merges a partial patch onto the resolved current value', async () => {
    getClientById.mockResolvedValue({ clientId: 'c-1', notificationPreferences: { push: true, whatsapp: false, email: true } })

    await updateNotificationPreferences('c-1', { push: false })

    expect(updateClient).toHaveBeenCalledWith('c-1', {
      notificationPreferences: { push: false, whatsapp: false, email: true },
    })
  })

  // A client who predates the field must end up with the two untouched
  // channels ON, not undefined -- undefined would read as on later anyway, but
  // writing it explicitly is what makes the stored row self-describing.
  it('fills in the absent channels as on when the field does not exist yet', async () => {
    getClientById.mockResolvedValue({ clientId: 'c-1' })

    await updateNotificationPreferences('c-1', { whatsapp: false })

    expect(updateClient).toHaveBeenCalledWith('c-1', {
      notificationPreferences: { push: true, whatsapp: false, email: true },
    })
  })

  it('can turn every channel off', async () => {
    getClientById.mockResolvedValue({ clientId: 'c-1' })

    await updateNotificationPreferences('c-1', { push: false, whatsapp: false, email: false })

    expect(updateClient).toHaveBeenCalledWith('c-1', {
      notificationPreferences: { push: false, whatsapp: false, email: false },
    })
  })
})

describe('updateDefaultCountryCode', () => {
  beforeEach(() => {
    getClientById.mockReset().mockResolvedValue({ clientId: 'c-1' })
    updateClient.mockReset()
    updateClient.mockImplementation((_id: string, updates: unknown) => Promise.resolve({ clientId: 'c-1', ...(updates as object) }))
  })

  it('stores the code as digits', async () => {
    const client = await updateDefaultCountryCode('c-1', '971')

    expect(updateClient).toHaveBeenCalledWith('c-1', { defaultCountryCode: '971' })
    expect(client.defaultCountryCode).toBe('971')
  })

  // The value is concatenated into a wa.me link, so anything that is not a
  // calling code would produce links that open nothing.
  it.each(['+1', '0', '1234', 'us', '', '1 '])('refuses %j and writes nothing', async (code) => {
    await expect(updateDefaultCountryCode('c-1', code)).rejects.toBeInstanceOf(InvalidCountryCodeError)
    expect(updateClient).not.toHaveBeenCalled()
  })
})

describe('signup notification email', () => {
  const FOUNDER = 'founder@example.com'
  const signUp = () =>
    upsertClient({ clientId: CLIENT_ID, email: clientRecord.email, name: clientRecord.name, authProvider: 'email' })

  beforeEach(() => {
    getSignupNotificationAddress.mockReturnValue(FOUNDER)
    createClient.mockResolvedValue(clientRecord)
    createSubscription.mockResolvedValue({})
  })

  it('emails the founder once when a brand-new account is created', async () => {
    getClientById.mockResolvedValue(null)

    await signUp()

    expect(sendEmail).toHaveBeenCalledTimes(1)
    const sent = sendEmail.mock.calls[0][0] as { to: string; subject: string; textBody: string; replyTo: string }
    expect(sent.to).toBe(FOUNDER)
    expect(sent.subject).toContain(clientRecord.email)
    expect(sent.textBody).toContain(clientRecord.name)
    expect(sent.replyTo).toBe(clientRecord.email)
  })

  // Every login goes through upsertClient. Only the first may notify, or the
  // inbox fills with the same people logging back in.
  it('does not email when an existing account logs back in', async () => {
    getClientById.mockResolvedValue(clientRecord)
    updateClient.mockResolvedValue(clientRecord)

    await signUp()

    expect(sendEmail).not.toHaveBeenCalled()
  })

  it('sends nothing when no notification address is configured', async () => {
    getClientById.mockResolvedValue(null)
    getSignupNotificationAddress.mockReturnValue(null)

    await signUp()

    expect(sendEmail).not.toHaveBeenCalled()
  })

  it('still completes the signup when the email fails, and logs why', async () => {
    getClientById.mockResolvedValue(null)
    sendEmail.mockImplementation(() => {
      throw new Error('SES rejected')
    })

    await expect(signUp()).resolves.toEqual(clientRecord)
    const logged = (console.error as unknown as { mock: { calls: unknown[][] } }).mock.calls.flat().join(' ')
    expect(logged).toContain('[signup-notify]')
    expect(logged).toContain('SES rejected')
  })
})
