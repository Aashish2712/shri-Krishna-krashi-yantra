import type { LocalizedProduct, Product } from '../types/product.ts'
import type { Translations } from './translations/en.ts'

// Merges language-independent product data with the active dictionary. The
// highlight lines are built from the numeric specs, so numbers, HP, kg and mm
// come from one place and cannot differ between languages.
export function localizeProduct(product: Product, t: Translations): LocalizedProduct {
  const text = t.productItems[product.slug]
  const { tyneThicknessMm, minTractorHp, approxWeightKg } = product.specs
  const highlights: string[] = []
  if (tyneThicknessMm !== undefined) highlights.push(t.productSpecs.tyneThickness(tyneThicknessMm))
  if (minTractorHp !== undefined) highlights.push(t.productSpecs.tractorHp(minTractorHp))
  if (approxWeightKg !== undefined) highlights.push(t.productSpecs.approxWeight(approxWeightKg))

  return {
    slug: product.slug,
    name: text.name,
    tagline: text.tagline,
    summary: text.summary,
    highlights,
    image: product.image ? { ...product.image, alt: text.imageAlt } : null,
  }
}
