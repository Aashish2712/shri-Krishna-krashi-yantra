import type { Language } from '../types.ts'
import { en } from './en.ts'
import type { Translations } from './en.ts'
import { hi } from './hi.ts'

export const translations: Record<Language, Translations> = { hi, en }
