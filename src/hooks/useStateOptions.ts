import { useMemo } from 'react'
import { indianStates } from '../data/states.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import type { SelectOption } from '../types/forms.ts'

/** State options: English values (for the future API), labels in the active language. */
export function useStateOptions(): SelectOption[] {
  const { language, t } = useLanguage()
  return useMemo(
    () =>
      indianStates
        .map((state) => ({ value: state, label: t.states[state] }))
        .sort((a, b) => a.label.localeCompare(b.label, language)),
    [language, t],
  )
}
