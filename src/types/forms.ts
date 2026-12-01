// Form values are plain strings so they map directly to inputs and, later, to JSON.
export type FormValues = Record<string, string>

/** Which field wording a validation message uses (see the dictionaries). */
export type PhraseKey =
  | 'fullName'
  | 'yourName'
  | 'mobile'
  | 'email'
  | 'state'
  | 'district'
  | 'product'
  | 'quantity'
  | 'tractorHp'
  | 'businessName'
  | 'city'
  | 'message'
  | 'optionalMessage'
  | 'businessDetails'

export type IssueCode =
  | 'required'
  | 'select'
  | 'tooShort'
  | 'tooLong'
  | 'mobile'
  | 'email'
  | 'wholeNumber'
  | 'invalidChoice'

/** A validation problem as data. It is turned into text at render time, in the active language. */
export interface ValidationIssue {
  code: IssueCode
  key: PhraseKey
  min?: number
  max?: number
}

export type FormErrors<T extends FormValues> = Partial<Record<keyof T & string, ValidationIssue>>

/** idle: nothing submitted. invalid: submit blocked by errors. prototype: entries are valid but nothing was sent. */
export type FormStatus = 'idle' | 'invalid' | 'prototype'

export interface SelectOption {
  value: string
  label: string
}

/** An unformatted error in field order. */
export interface FormIssueItem {
  name: string
  issue: ValidationIssue
}

/** An error ready to display, in the active language. */
export interface FormErrorItem {
  name: string
  message: string
}
