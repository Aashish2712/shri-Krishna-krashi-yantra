import type { FooterNavKey, NavItem, NavKey } from '../types/company.ts'

// Routes only. Labels come from the translation dictionaries (nav.header / nav.footer).
export const headerNav: NavItem<NavKey>[] = [
  { labelKey: 'home', to: '/', end: true },
  { labelKey: 'products', to: '/products' },
  { labelKey: 'about', to: '/about' },
  { labelKey: 'manufacturing', to: '/manufacturing' },
  { labelKey: 'dealers', to: '/dealers' },
  { labelKey: 'contact', to: '/contact' },
]

export const footerNav: NavItem<FooterNavKey>[] = [
  { labelKey: 'home', to: '/', end: true },
  { labelKey: 'productCatalogue', to: '/products' },
  { labelKey: 'aboutUs', to: '/about' },
  { labelKey: 'manufacturingQuality', to: '/manufacturing' },
  { labelKey: 'becomeDealer', to: '/dealers' },
  { labelKey: 'requestQuote', to: '/request-quote' },
  { labelKey: 'contactUs', to: '/contact' },
]

export const quoteRoute = '/request-quote'
