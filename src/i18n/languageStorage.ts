import { DEFAULT_LANGUAGE, isLanguage } from './types.ts'
import type { Language } from './types.ts'

// The language preference is the ONLY thing stored in localStorage.
// Enquiry, dealer and customer form data is never stored.
const STORAGE_KEY = 'skky-language'

export function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE
  } catch {
    // Storage can be blocked (private mode, settings). Fall back to the default (English).
    return DEFAULT_LANGUAGE
  }
}

export function storeLanguage(language: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Ignore: the choice still applies for this visit.
  }
}
