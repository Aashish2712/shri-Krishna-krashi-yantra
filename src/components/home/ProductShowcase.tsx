import { useProducts } from '../../hooks/useProducts.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import ProductCard from '../ui/ProductCard.tsx'
import SectionHeading from '../ui/SectionHeading.tsx'
import Button from '../ui/Button.tsx'
import './ProductShowcase.css'

function ProductShowcase() {
  const products = useProducts()
  const { t } = useLanguage()
  const section = t.home.products

  return (
    <section className="section product-showcase" aria-labelledby="products-title">
      <div className="container">
        <div id="products-title">
          <SectionHeading
            eyebrow={section.eyebrow}
            title={section.title}
            intro={section.intro}
          />
        </div>
        <ul className="product-showcase__grid">
          {products.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
        <div className="product-showcase__more">
          <Button to="/products" variant="primary">
            {section.viewAll}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default ProductShowcase
