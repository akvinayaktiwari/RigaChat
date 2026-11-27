import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'whatsapp-message-template-approval',
  title: 'How to Get a WhatsApp Message Template Approved',
  excerpt:
    'Every message a business starts on WhatsApp has to be a template Meta has reviewed. How the three categories work, what review checks, the formatting mistakes that get templates rejected, and real templates we submitted, including one Meta moved from utility to marketing.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'WhatsApp',
  market: 'global',
  tags: ['WhatsApp', 'Lead Management'],
  readingMinutes: 6,
  seoTitle: 'How to Get a WhatsApp Template Approved',
  seoDescription:
    'WhatsApp template categories, how Meta’s review works, why templates get rejected and how to fix them, with real lead follow-up templates as examples.',
  relatedFeatures: ['/features/whatsapp'],
  faq: [
    {
      question: 'How long does WhatsApp template approval take?',
      answer:
        'Meta says a review decision can take up to 24 hours. You are told in WhatsApp Manager, by email to Business Suite admins, and through a webhook. An approved template can be sent straight away; an appeal against a rejection is also decided within 24 hours.',
    },
    {
      question: 'What are the WhatsApp template categories?',
      answer:
        'Marketing, utility and authentication. Utility is for non-promotional messages triggered by something the user did or asked for, such as a booking confirmation. Authentication is for one-time passcodes. Marketing covers promotion and re-engagement, and also any template that mixes utility and marketing content.',
    },
    {
      question: 'Why was my WhatsApp template rejected?',
      answer:
        'The most common reasons Meta lists are formatting: a body that starts or ends with a variable, missing sample values, non-sequential or badly formed placeholders, or too many variables for the length of the message. Policy problems, abusive wording and duplicating an existing template are also rejected.',
    },
    {
      question: 'Can Meta change my template’s category?',
      answer:
        'Yes. Since 9 April 2025, a template submitted as utility that Meta decides is marketing is approved as marketing. Approved templates can also be moved from utility to marketing later, usually with a day’s notice. You can request a review of the category in Business Support.',
    },
    {
      question: 'Why was my approved WhatsApp template paused?',
      answer:
        'A template is paused when its quality rating falls to the lowest level, because of recurring negative feedback from recipients or low read rates. Meta pauses it for 3 hours the first time and 6 hours the second; the third time it is disabled.',
    },
  ],
}

export default meta
