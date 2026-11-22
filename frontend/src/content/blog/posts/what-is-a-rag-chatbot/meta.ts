import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'what-is-a-rag-chatbot',
  title: 'What Is a RAG Chatbot? A Plain-English Guide',
  excerpt:
    'A RAG chatbot looks up passages from your own website and documents before it answers, then writes its reply from them. How retrieval-augmented generation works, step by step, what it fixes for a business chatbot, and what it does not.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'Comparison',
  market: 'global',
  tags: ['Chatbot', 'Knowledge Base', 'RAG'],
  readingMinutes: 6,
  seoTitle: 'What Is a RAG Chatbot? Plain-English Guide',
  seoDescription:
    'A RAG chatbot looks up your own website and documents before it answers. How retrieval-augmented generation works, what it fixes, and what it does not.',
  relatedFeatures: ['/features/chatbot'],
  faq: [
    {
      question: 'What is a RAG chatbot?',
      answer:
        'A chatbot that uses retrieval-augmented generation: before answering, it searches your own website and documents for the passages closest to the question, and the language model writes its reply from those passages rather than from what it learned in training.',
    },
    {
      question: 'How does retrieval-augmented generation work?',
      answer:
        'Your content is split into short passages and each is turned into a list of numbers that captures its meaning. When a question arrives it is turned into numbers the same way, the closest passages are found, and the model is told to answer from them alone.',
    },
    {
      question: 'Is RAG the same as training a chatbot on my data?',
      answer:
        'No. Training, or fine-tuning, changes the model itself and is slow to update. RAG leaves the model alone and looks your content up at the moment of each question, so changing a page or an entry changes the answer once it is re-indexed.',
    },
    {
      question: 'Does RAG stop a chatbot from making things up?',
      answer:
        'It reduces it, but not on its own. Retrieval supplies your facts; the chatbot also needs an instruction to answer only from them and to say so when they do not contain the answer. Without that instruction it can still fill gaps.',
    },
    {
      question: 'What can a RAG chatbot not do?',
      answer:
        'It cannot answer from content it was never given, fix pages that are out of date or contradict each other, or guarantee it found the right passage. It also knows nothing live, such as today’s stock or a booking calendar, unless that is connected separately.',
    },
  ],
}

export default meta
