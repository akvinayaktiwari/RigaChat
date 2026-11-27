import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'connect-facebook-lead-ads-to-crm',
  title: 'How to Connect Facebook Lead Ads to a CRM',
  excerpt:
    'Facebook lead ads reach a CRM automatically through Meta’s lead webhook: Meta sends the lead’s ID, the CRM fetches the answers. How it works, the three ways to get leads out of Meta, and the silent failures that stop leads arriving.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'Comparison',
  market: 'global',
  tags: ['Meta Lead Ads', 'CRM', 'Lead Management'],
  readingMinutes: 6,
  seoTitle: 'How to Connect Facebook Lead Ads to a CRM',
  seoDescription:
    'How Facebook lead ad leads reach a CRM through Meta’s lead webhook, the permissions it needs, and the silent failures that stop leads arriving.',
  relatedFeatures: ['/features/crm'],
  faq: [
    {
      question: 'How do Facebook lead ads get into a CRM automatically?',
      answer:
        'Through Meta’s lead webhook. When someone submits your instant form, Meta notifies software subscribed to your Facebook Page with the lead’s ID, and the software uses that ID to read the answers and save the lead in your CRM as the form is submitted.',
    },
    {
      question: 'Does the Meta lead webhook send the lead’s answers?',
      answer:
        'No. The notification carries IDs: the leadgen_id, the Page, the form, the ad and the time it was created. The receiving software then fetches the answers using the leadgen_id, which needs the leads_retrieval permission.',
    },
    {
      question: 'Why are my Facebook leads not reaching my CRM?',
      answer:
        'Usually because the Page is not subscribed to the lead webhook, only one of several Pages was connected, or the person who connected it lost their Page role or leads access. Ads Manager still shows the leads, so the break is silent until someone checks.',
    },
    {
      question: 'What happens if my CRM is down when a lead arrives?',
      answer:
        'Meta retries a failed webhook delivery with decreasing frequency for 36 hours, then drops it. A short outage usually catches up, but a longer one loses leads, and retries can deliver the same lead twice, so the CRM should ignore repeats.',
    },
    {
      question: 'Will a CRM connection import my older Facebook leads?',
      answer:
        'Not through the webhook, which only delivers leads created after the connection is made. Leads submitted before you connected have to be exported from Meta and imported into the CRM once, by hand.',
    },
  ],
}

export default meta
