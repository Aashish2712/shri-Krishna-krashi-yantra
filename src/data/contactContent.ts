import type { ContactContent } from '../types/pages.ts'

// English contact page text. Contact details themselves live in data/company.ts.
export const contactContent: ContactContent = {
  hero: {
    eyebrow: 'Contact us',
    title: 'Contact Shree Krishna Krashi Yantra',
    intro: 'Reach us by WhatsApp, phone, email or Instagram, or send a message using the form.',
  },
  details: {
    title: 'Contact details',
    locationNote: 'A full street address will be added once confirmed by the company.',
  },
  labels: {
    whatsapp: 'WhatsApp',
    phone: 'Phone',
    email: 'Email',
    instagram: 'Instagram',
    location: 'Manufacturing unit',
  },
  form: {
    title: 'Send us a message',
    intro: 'Share your question and your mobile number.',
  },
  cta: {
    title: 'Looking for a quotation?',
    text: 'Choose an implement and tell us your requirement.',
  },
}
