import { useMemo } from 'react'
import { useLanguage } from '../i18n/useLanguage.ts'
import { localizeProduct } from '../i18n/localizeProduct.ts'
import { getFeaturedProducts, getProductBySlug } from '../services/productService.ts'
import type { LocalizedProduct } from '../types/product.ts'

/** All products in the active language. */
export function useProducts(): LocalizedProduct[] {
  const { t } = useLanguage()
  return useMemo(() => getFeaturedProducts().map((product) => localizeProduct(product, t)), [t])
}

/** One product in the active language, or undefined for an unknown slug. */
export function useProduct(slug: string): LocalizedProduct | undefined {
  const { t } = useLanguage()
  return useMemo(() => {
    const product = getProductBySlug(slug)
    return product ? localizeProduct(product, t) : undefined
  }, [slug, t])
}
