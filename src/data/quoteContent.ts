import type { QuoteContent } from '../types/pages.ts'

export const quoteContent: QuoteContent = {
  hero: {
    eyebrow: 'Request a quote',
    title: 'Request a quotation',
    intro:
      'Prices depend on the model, quantity, location and your requirements, so we work on quotations. Tell us what you need.',
  },
  form: {
    title: 'Quotation enquiry',
    intro: 'Choose the implement and tell us about your requirement.',
  },
  aside: {
    title: 'Before you enquire',
    points: [
      'Pricing is quotation-based. No public prices are shown.',
      'Product information on this website is a guide. Please confirm the configuration suitable for your tractor and farming requirements.',
      'Tractor horsepower helps us confirm the right configuration, but it is optional.',
    ],
    askDirectly: 'Prefer to ask directly?',
  },
}
