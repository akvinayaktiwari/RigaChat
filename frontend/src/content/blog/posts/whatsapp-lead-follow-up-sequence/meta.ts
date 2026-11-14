import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'whatsapp-lead-follow-up-sequence',
  title: 'A WhatsApp Follow-Up Sequence for New Leads',
  excerpt:
    'Four messages, timed around WhatsApp’s 24-hour window: a welcome template with one tap-to-answer question, free-text replies while the lead is talking, one nudge after a day of silence, and a hand-off to a person. What each says, when it goes, and when to stop.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'WhatsApp',
  market: 'global',
  tags: ['WhatsApp', 'Lead Management'],
  readingMinutes: 6,
  seoTitle: 'WhatsApp Follow-Up Sequence for New Leads',
  seoDescription:
    'What to send a new lead on WhatsApp and when: a welcome template, free-text replies inside the 24-hour window, one nudge, then a hand-off to a person.',
  relatedFeatures: ['/features/whatsapp', '/features/crm'],
  faq: [
    {
      question: 'What should the first WhatsApp message to a new lead say?',
      answer:
        'Your business name, the thing they enquired about, and one question they can answer with a tap, using quick-reply buttons. It has to be an approved template, because the lead has not messaged you on WhatsApp yet. A tap opens the 24-hour window for normal replies.',
    },
    {
      question: 'How many WhatsApp follow-ups should you send a lead?',
      answer:
        'Usually one nudge after the first message, then a hand-off to a person. Each message outside the 24-hour window is a template, most of them marketing, and Meta may limit how many marketing templates one person receives. Templates with low read rates or negative feedback get paused.',
    },
    {
      question: 'When should you send a WhatsApp follow-up to a lead who did not reply?',
      answer:
        'After the 24-hour window from your first message has passed with no reply, not hours later. Send one nudge template with a simpler question or a different option, then wait a few days for a booking or reply before a person takes over.',
    },
    {
      question: 'Can you send WhatsApp marketing templates to leads in the United States?',
      answer:
        'Not currently. Meta’s documentation says WhatsApp does not deliver marketing template messages to users with United States phone numbers, and sending one returns an error. Plan a call, email or text for US leads who have not replied, or use a genuine utility template.',
    },
    {
      question: 'What should you do when a lead replies STOP on WhatsApp?',
      answer:
        'Stop the sequence and send them nothing more. Meta asks businesses to give clear instructions for opting out and to honour those requests. An automated sequence should check for an opt-out before every message, not only at the start.',
    },
  ],
}

export default meta
