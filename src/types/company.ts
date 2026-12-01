export interface CompanyInfo {
  name: string
  tagline: string
  location: string
  phoneDisplay: string
  phoneHref: string
  whatsappHref: string
  email: string
  instagramHandle: string
  instagramHref: string
}

export type NavKey = 'home' | 'products' | 'about' | 'manufacturing' | 'dealers' | 'contact'
export type FooterNavKey =
  | 'home'
  | 'productCatalogue'
  | 'aboutUs'
  | 'manufacturingQuality'
  | 'becomeDealer'
  | 'requestQuote'
  | 'contactUs'

/** Navigation entries carry a label key; the text comes from the active dictionary. */
export interface NavItem<K extends string = string> {
  labelKey: K
  to: string
  end?: boolean
}
