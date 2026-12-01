import { useContext } from 'react'
import { LanguageContext } from './LanguageContext.ts'
import type { LanguageContextValue } from './LanguageContext.ts'

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>.')
  return context
}
