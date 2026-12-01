import { company } from './company.ts'
import type { ContactContent } from '../types/pages.ts'

export interface ContactMethod {
  label: string
  value: string
  href: string
  external: boolean
}

// Built from the central company data so contact details live in one place.
// Only the labels are language-specific.
export function getContactMethods(labels: ContactContent['labels']): ContactMethod[] {
  return [
    { label: labels.whatsapp, value: company.phoneDisplay, href: company.whatsappHref, external: true },
    { label: labels.phone, value: company.phoneDisplay, href: company.phoneHref, external: false },
    { label: labels.email, value: company.email, href: `mailto:${company.email}`, external: false },
    { label: labels.instagram, value: company.instagramHandle, href: company.instagramHref, external: true },
  ]
}
