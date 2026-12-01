// Supported interface languages. English is the default; Hindi is optional.
// A visitor's saved choice (localStorage) always wins over the default.
// To add a language: add its code here, create translations/<code>.ts typed as
// Translations, register it in translations/index.ts and add it to `languages`.
export type Language = 'hi' | 'en'

export const DEFAULT_LANGUAGE: Language = 'en'

export const languages: { code: Language; nativeName: string }[] = [
  { code: 'hi', nativeName: 'हिन्दी' },
  { code: 'en', nativeName: 'English' },
]

export function isLanguage(value: unknown): value is Language {
  return languages.some((language) => language.code === value)
}
