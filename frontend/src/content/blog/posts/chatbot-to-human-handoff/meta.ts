import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'chatbot-to-human-handoff',
  title: 'Chatbot to Human Handoff: When and How to Do It',
  excerpt:
    'A chatbot should hand a conversation to a person when it is asked to, when it cannot answer, when money or judgement is involved, or when the customer is unhappy. The six triggers, what the person must receive, and what the customer should be told.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'Comparison',
  market: 'global',
  tags: ['Chatbot', 'Handoff', 'Follow-up'],
  readingMinutes: 5,
  seoTitle: 'Chatbot to Human Handoff: When and How',
  seoDescription:
    'When a chatbot should hand a conversation to a person, what that person needs to receive, what to tell the customer, and the handoff mistakes to avoid.',
  relatedFeatures: ['/features/chatbot', '/features/crm', '/features/whatsapp'],
  faq: [
    {
      question: 'When should a chatbot hand over to a human?',
      answer:
        'When the customer asks for a person, when the chatbot cannot answer from its content, when the question involves price, terms or exceptions, when the customer is frustrated, when they are ready to buy or book, and when they have stopped replying to follow-up.',
    },
    {
      question: 'What information should a chatbot pass to a human?',
      answer:
        'The customer’s name and how to reach them, the reason for the handoff in one line, the full conversation, where the lead came from, and what the chatbot already promised. The person taking over should never have to ask the customer to repeat themselves.',
    },
    {
      question: 'What should a chatbot say when it hands over?',
      answer:
        'The truth about what happens next: that a person will reply, roughly when, and on which channel. If nobody is available now, it should say so and take contact details rather than leave the customer waiting in an empty chat.',
    },
    {
      question: 'Should the chatbot keep replying after a handoff?',
      answer:
        'Ideally not. Once a person owns the conversation, automated replies can contradict them or answer a question the person meant to handle. If your tool cannot stop the bot for one customer, make sure the person replies quickly.',
    },
    {
      question: 'What is the difference between a live handoff and a lead handoff?',
      answer:
        'In a live handoff a person joins the same chat window straight away. In a lead handoff the chatbot collects contact details and the conversation, and a person follows up afterwards. Small teams that cannot watch a chat window all day usually need the second.',
    },
  ],
}

export default meta
