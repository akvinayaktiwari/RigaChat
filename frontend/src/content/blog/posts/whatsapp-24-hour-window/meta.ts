import type { BlogPostMeta } from '../../../../types/blog'

const meta: BlogPostMeta = {
  slug: 'whatsapp-24-hour-window',
  title: 'WhatsApp’s 24-Hour Customer Service Window, Explained',
  excerpt:
    'When a customer messages or calls your WhatsApp Business number, a 24-hour window opens. Inside it you can reply freely; outside it, only an approved template gets through. What opens and resets the window, what each side of it allows, what it costs, and how to plan follow-ups around it.',
  publishedAt: '2026-11-28',
  authorId: 'vinayak-tiwari',
  category: 'WhatsApp',
  market: 'global',
  tags: ['WhatsApp', 'Lead Management'],
  readingMinutes: 7,
  seoTitle: 'WhatsApp 24-Hour Window Explained',
  seoDescription:
    'A customer’s message opens a 24-hour WhatsApp window for free-form replies. Outside it, only approved templates send. Rules, costs and what to do.',
  relatedFeatures: ['/features/whatsapp'],
  faq: [
    {
      question: 'What is the WhatsApp 24-hour customer service window?',
      answer:
        'A 24-hour timer that starts when a WhatsApp user messages or calls your business number. While it runs you can send ordinary, non-template messages. Every new message or call from the user resets it to 24 hours. When it runs out, only approved template messages can be sent.',
    },
    {
      question: 'What can you send outside the 24-hour window?',
      answer:
        'Only template messages: wording you submitted to Meta in advance and Meta approved, in one of three categories, marketing, utility or authentication. Free-form text, the kind you type as a reply, cannot be sent until the user messages you again and a new window opens.',
    },
    {
      question: 'Does the 24-hour window reset?',
      answer:
        'Yes. If the user messages or calls you again before the 24 hours are up, the timer goes back to 24 hours. Your own messages do not reset it: only something the user sends, such as a reply or a tap on a quick-reply button, does.',
    },
    {
      question: 'Are messages inside the 24-hour window free?',
      answer:
        'Not all of them any more. Since 1 October 2026 Meta charges for service messages after the first 1,000 a month per business phone number, and utility templates sent inside an open window are charged too. Messages from users to you remain free.',
    },
    {
      question: 'Does the WhatsApp Business app have a 24-hour window?',
      answer:
        'The rule described here is from Meta’s documentation for the WhatsApp Business Platform, the API that software sends through. A person typing in the WhatsApp Business app on their phone is not sending through the API, so this post’s rules apply to automated and CRM-connected messaging.',
    },
  ],
}

export default meta
