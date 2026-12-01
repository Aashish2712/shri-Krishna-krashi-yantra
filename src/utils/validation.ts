// Pure validation helpers. Each returns a ValidationIssue (data), or undefined when valid.
// Turning an issue into text happens at render time (utils/formatValidation.ts), so
// error messages follow the active language, even after the user switches it.
import type { IssueCode, PhraseKey, ValidationIssue } from '../types/forms.ts'

const isBlank = (value: string) => value.trim() === ''

const issue = (
  code: IssueCode,
  key: PhraseKey,
  extra: { min?: number; max?: number } = {},
): ValidationIssue => ({ code, key, ...extra })

export function validateRequiredText(
  value: string,
  key: PhraseKey,
  { min = 1, max = 120 }: { min?: number; max?: number } = {},
): ValidationIssue | undefined {
  const text = value.trim()
  if (text === '') return issue('required', key)
  if (text.length < min) return issue('tooShort', key, { min })
  if (text.length > max) return issue('tooLong', key, { max })
  return undefined
}

export function validateOptionalText(value: string, key: PhraseKey, max: number): ValidationIssue | undefined {
  if (isBlank(value)) return undefined
  return value.trim().length > max ? issue('tooLong', key, { max }) : undefined
}

/** Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6-9. */
export function normaliseMobile(value: string): string {
  const digits = value.replace(/[\s\-().]/g, '')
  return digits.replace(/^(\+91|91|0)(?=\d{10}$)/, '')
}

export function validateMobile(value: string): ValidationIssue | undefined {
  if (isBlank(value)) return issue('required', 'mobile')
  return /^[6-9]\d{9}$/.test(normaliseMobile(value)) ? undefined : issue('mobile', 'mobile')
}

export function validateOptionalEmail(value: string): ValidationIssue | undefined {
  if (isBlank(value)) return undefined
  const email = value.trim()
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? undefined : issue('email', 'email')
}

export function validateChoice(
  value: string,
  allowed: readonly string[],
  key: PhraseKey,
): ValidationIssue | undefined {
  if (isBlank(value)) return issue('select', key)
  return allowed.includes(value) ? undefined : issue('invalidChoice', key)
}

export function validateWholeNumber(
  value: string,
  key: PhraseKey,
  { min, max, required }: { min: number; max: number; required: boolean },
): ValidationIssue | undefined {
  if (isBlank(value)) return required ? issue('required', key) : undefined
  const text = value.trim()
  const number = Number(text)
  return /^\d+$/.test(text) && number >= min && number <= max
    ? undefined
    : issue('wholeNumber', key, { min, max })
}

export function hasErrors(errors: object): boolean {
  return Object.values(errors).some(Boolean)
}
