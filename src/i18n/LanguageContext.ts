import { createContext } from 'react'
import type { Translations } from './translations/en.ts'
import type { Language } from './types.ts'

export interface LanguageContextValue {
  language: Language
  setLanguage: (language: Language) => void
  /** The active dictionary. */
  t: Translations
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
