import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'how-to-measure-chatbot-roi',
  title: 'How to Measure Chatbot ROI (With a Simple Formula)',
  excerpt:
    'A website chatbot pays for itself when the sales it helps win, plus the time it saves, are worth more than it costs. A formula you can fill in from your own numbers, a worked example, and what to count so the answer is honest.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'Comparison',
  market: 'global',
  tags: ['Chatbot', 'ROI', 'Lead Management'],
  readingMinutes: 6,
  seoTitle: 'How to Measure Chatbot ROI: A Formula',
  seoDescription:
    'Work out whether a website chatbot pays for itself: a simple ROI formula, a worked example with sample numbers, and what to count from your own leads.',
  relatedFeatures: ['/features/chatbot', '/features/crm'],
  faq: [
    {
      question: 'How do you calculate chatbot ROI?',
      answer:
        'Add the profit from sales the chatbot helped win to the value of staff time it saved, subtract what the chatbot costs including your own time, and divide by that cost. Use a month of your own numbers, not industry averages.',
    },
    {
      question: 'What counts as a chatbot lead for ROI?',
      answer:
        'A lead whose contact details were captured in a chatbot conversation. Count only leads that arrived through the chat, and be careful with people who would have filled in your form or called anyway, because they are not extra.',
    },
    {
      question: 'How long should you measure before judging chatbot ROI?',
      answer:
        'At least as long as your usual time from enquiry to sale, and no less than a full month. A lead captured this week may not buy for weeks, so a short window counts the cost and misses most of the value.',
    },
    {
      question: 'Should time saved count towards chatbot ROI?',
      answer:
        'Yes, but only time you can point to: repeated questions the chatbot now answers that staff used to answer by hand. Value it at what that time costs you, and leave it out if nobody actually spends less time replying.',
    },
    {
      question: 'What if the chatbot ROI comes out negative?',
      answer:
        'Look at where it falls short before switching it off. Too few conversations is a placement or greeting problem, conversations without leads is a timing problem, and leads that never close usually means follow-up is slow. Fix the weakest step first.',
    },
  ],
}

export default meta
