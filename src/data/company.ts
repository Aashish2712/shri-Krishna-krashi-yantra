import type { CompanyInfo } from '../types/company.ts'
import { assetUrl } from '../utils/assetUrl.ts'

// Contact details as supplied in the company profile and catalogue.
export const company: CompanyInfo = {
  name: 'SHREE KRISHNA KRASHI YANTRA',
  tagline: 'Built for Today\u2019s Farmers',
  location: 'Tirla, District Dhar, Madhya Pradesh, India',
  phoneDisplay: '+91 8839189392',
  phoneHref: 'tel:+918839189392',
  whatsappHref: 'https://wa.me/918839189392',
  email: 'sarthakpanwar915@gmail.com',
  instagramHandle: '@_sk.agro_',
  instagramHref: 'https://www.instagram.com/_sk.agro_/',
}

export const logo = {
  src: assetUrl('logo/sk-logo.jpeg'),
  width: 1350,
  height: 1264,
}
