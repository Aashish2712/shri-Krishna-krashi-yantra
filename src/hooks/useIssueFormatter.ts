import { useLanguage } from '../i18n/useLanguage.ts'
import type { FormErrorItem, FormIssueItem, ValidationIssue } from '../types/forms.ts'
import { formatIssue } from '../utils/formatValidation.ts'

// Formats validation issues in the active language, at render time, so error text
// switches immediately when the visitor changes language.
export function useIssueFormatter() {
  const { t } = useLanguage()
  const format = (issue?: ValidationIssue): string | undefined =>
    issue ? formatIssue(issue, t.validation) : undefined
  const formatItems = (items: FormIssueItem[]): FormErrorItem[] =>
    items.map(({ name, issue }) => ({ name, message: formatIssue(issue, t.validation) }))
  return { format, formatItems }
}
