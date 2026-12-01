import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext } from './LanguageContext.ts'
import { readStoredLanguage, storeLanguage } from './languageStorage.ts'
import { translations } from './translations/index.ts'
import type { Language } from './types.ts'

interface LanguageProviderProps {
  children: ReactNode
}

// Holds the active language for the whole app. No page reload is involved: changing
// the language re-renders consumers, updates <html lang> and saves the preference.
export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage)

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
    storeLanguage(next)
  }, [])

  const value = useMemo(
    () => ({ language, setLanguage, t: translations[language] }),
    [language, setLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
