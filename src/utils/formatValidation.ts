import type { Translations } from '../i18n/translations/en.ts'
import type { ValidationIssue } from '../types/forms.ts'

// Turns a validation issue into a message in the active language.
export function formatIssue(issue: ValidationIssue, v: Translations['validation']): string {
  const phrase = v.phrases[issue.key]
  const subject = v.subjects[issue.key]
  switch (issue.code) {
    case 'required':
      return v.required(phrase)
    case 'select':
      return v.select(phrase)
    case 'tooShort':
      return v.tooShort(subject, issue.min ?? 0)
    case 'tooLong':
      return v.tooLong(subject, issue.max ?? 0)
    case 'mobile':
      return v.mobile
    case 'email':
      return v.email
    case 'wholeNumber':
      return v.wholeNumber(subject, issue.min ?? 0, issue.max ?? 0)
    case 'invalidChoice':
      return v.invalidChoice(phrase)
  }
}
