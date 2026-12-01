import type { Product } from '../types/product.ts'
import { assetUrl } from '../utils/assetUrl.ts'

// Language-independent product data: slugs, numeric specifications and photographs.
// Names, descriptions and image descriptions are in src/i18n/translations.
// Only information from the supplied catalogue is used here.
// Seed Drill: no photograph or specifications were supplied yet.
export const products: Product[] = [
  {
    slug: 'seed-drill',
    specs: {},
    image: null,
  },
  {
    slug: 'cultivator',
    specs: { tyneThicknessMm: 35, minTractorHp: 35, approxWeightKg: 350 },
    image: { src: assetUrl('images/product-cultivator-7-tynes.webp'), width: 1200, height: 800 },
  },
  {
    slug: 'duck-foot',
    specs: { tyneThicknessMm: 35, minTractorHp: 30, approxWeightKg: 310 },
    image: { src: assetUrl('images/product-duck-foot.webp'), width: 1200, height: 800 },
  },
]
