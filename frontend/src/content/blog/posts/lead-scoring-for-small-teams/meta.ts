import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'lead-scoring-for-small-teams',
  title: 'Lead Scoring for Small Teams: A Simple Way to Start',
  excerpt:
    'Lead scoring gives each enquiry a number so you know who to call first. A small team does not need software for it: a points table with five or six questions, three bands and a weekly check is enough. A worked example, and the mistakes that make scores useless.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'Comparison',
  market: 'global',
  tags: ['Lead Management', 'Lead Qualification', 'CRM'],
  readingMinutes: 6,
  seoTitle: 'Lead Scoring for Small Teams: How to Start',
  seoDescription:
    'Lead scoring ranks enquiries so you call the best first. A simple points table a small team can use without a complex CRM, with a worked example.',
  relatedFeatures: ['/features/crm', '/features/chatbot'],
  faq: [
    {
      question: 'What is lead scoring?',
      answer:
        'Lead scoring gives each lead a number based on how well they fit what you sell and how ready they seem to buy, so the team calls the most promising leads first instead of working through the list in the order leads arrived.',
    },
    {
      question: 'Does a small team need lead scoring software?',
      answer:
        'Not to start. A points table with five or six questions, written down and applied the same way by everyone, does the job. Software helps when there are too many leads to score by hand or when scores should update from behaviour automatically.',
    },
    {
      question: 'What should a simple lead scoring model include?',
      answer:
        'A few fit questions, such as budget, location and what they want, and a few intent signals, such as timeline, how they contacted you and whether they replied. Give each answer points, add them up, and sort the total into hot, warm and cold bands.',
    },
    {
      question: 'How do you know if your lead scores are working?',
      answer:
        'Look back at the leads you won and lost each month. If the won leads mostly scored hot and the lost or unreachable ones scored cold, the table works. If not, change the points for the questions that did not predict anything.',
    },
    {
      question: 'What is the difference between lead scoring and lead status?',
      answer:
        'A status says where a lead is in your process, such as contacted or qualified. A score says how promising the lead is. A new lead can score hot before anyone has called it; the score decides who to call first, the status records what happened.',
    },
  ],
}

export default meta
