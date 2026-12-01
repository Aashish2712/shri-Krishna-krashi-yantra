export type ProductSlug = 'seed-drill' | 'cultivator' | 'duck-foot'

/** Numeric specifications: the single source of truth, shared by every language. */
export interface ProductSpecs {
  tyneThicknessMm?: number
  minTractorHp?: number
  approxWeightKg?: number
}

export interface ProductImage {
  src: string
  width: number
  height: number
}

/** Language-independent product data. Text lives in the translation dictionaries. */
export interface Product {
  slug: ProductSlug
  specs: ProductSpecs
  /** Genuine product photograph, or null when none has been supplied yet. */
  image: ProductImage | null
}

/** Translated product text, one entry per slug in each dictionary. */
export interface ProductText {
  name: string
  /** Optional short qualifier shown above the name, e.g. a variant. */
  tagline?: string
  /** Source-supported description, or null when none has been supplied yet. */
  summary: string | null
  imageAlt: string
}

/** A product merged with the active language, ready to render. */
export interface LocalizedProduct {
  slug: ProductSlug
  name: string
  tagline?: string
  summary: string | null
  /** Built from the numeric specs, so numbers never differ between languages. */
  highlights: string[]
  image: (ProductImage & { alt: string }) | null
}
