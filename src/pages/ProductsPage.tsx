import ProductCard from '../components/ui/ProductCard.tsx'
import { useProducts } from '../hooks/useProducts.ts'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import './ProductsPage.css'

function ProductsPage() {
  const products = useProducts()
  const { t } = useLanguage()
  useDocumentMeta(t.meta.products.title, t.meta.products.description)

  return (
    <section className="products-page section">
        <div className="container">
          <div className="products-page__heading">
            <p className="products-page__eyebrow">{t.productsPage.eyebrow}</p>
            <h1>{t.productsPage.title}</h1>
            <p className="products-page__intro">{t.productsPage.intro}</p>
          </div>
          <div className="products-page__grid">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
          <p className="products-page__note">{t.productsPage.note}</p>
        </div>
    </section>
  )
}

export default ProductsPage
