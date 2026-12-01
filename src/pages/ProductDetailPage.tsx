import { Link, useParams } from 'react-router-dom'
import Button from '../components/ui/Button.tsx'
import { useProduct } from '../hooks/useProducts.ts'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import NotFoundPage from './NotFoundPage.tsx'
import './ProductDetailPage.css'

function ProductDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const product = useProduct(slug)
  const { t } = useLanguage()
  const detail = t.productDetail

  useDocumentMeta(
    product ? t.meta.productTitle(product.name) : t.meta.productFallback.title,
    product?.summary ?? t.meta.productFallback.description,
  )

  if (!product) return <NotFoundPage />

  return (
    <section className="product-detail section">
        <div className="container">
          <nav className="product-detail__breadcrumb" aria-label={t.common.breadcrumb}>
            <Link to="/">{detail.home}</Link>
            <span aria-hidden="true">/</span>
            <Link to="/products">{detail.products}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className="product-detail__layout">
            <div className="product-detail__media">
              {product.image ? (
                <img
                  src={product.image.src}
                  alt={product.image.alt}
                  width={product.image.width}
                  height={product.image.height}
                />
              ) : (
                <div className="product-detail__placeholder">
                  <span>{detail.photoPending}</span>
                </div>
              )}
            </div>

            <div className="product-detail__content">
              <p className="product-detail__eyebrow">{t.brandName}</p>
              {product.tagline ? <p className="product-detail__tagline">{product.tagline}</p> : null}
              <h1>{product.name}</h1>
              <p className="product-detail__summary">{product.summary ?? detail.pendingSummary}</p>

              {product.highlights.length > 0 ? (
                <div className="product-detail__specs">
                  <h2>{detail.specsTitle}</h2>
                  <ul>
                    {product.highlights.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ) : (
                <p className="product-detail__pending">{detail.pendingSpecs}</p>
              )}

              <p className="product-detail__price-note">{detail.priceNote}</p>
              <div className="product-detail__actions">
                <Button to={`/request-quote?product=${product.slug}`} variant="secondary">{t.common.buttons.requestQuote}</Button>
                <Button to="/contact" variant="outline">{t.common.buttons.contactUs}</Button>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}

export default ProductDetailPage
