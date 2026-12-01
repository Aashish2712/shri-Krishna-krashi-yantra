import { Link } from 'react-router-dom'
import MissionVisionSection from '../components/home/MissionVisionSection.tsx'
import Button from '../components/ui/Button.tsx'
import CtaBand from '../components/ui/CtaBand.tsx'
import PageHero from '../components/ui/PageHero.tsx'
import SectionHeading from '../components/ui/SectionHeading.tsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useProducts } from '../hooks/useProducts.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import { assetUrl } from '../utils/assetUrl.ts'
import './AboutPage.css'

function AboutPage() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta.about.title, t.meta.about.description)
  const { hero, journey, commitment, cta } = t.about
  const products = useProducts()

  return (
    <>
      <PageHero {...hero} />

      <section className="section about-page__journey" aria-labelledby="journey-title">
        <div className="container about-page__journey-grid">
          <div>
            <h2 id="journey-title" className="about-page__heading">
              {journey.title}
            </h2>
            <div className="about-page__text">
              {journey.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="about-page__media">
            <img
              src={assetUrl('images/product-cultivator-7-tynes.webp')}
              width={1200}
              height={800}
              alt={journey.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <MissionVisionSection />

      <section className="section section--offwhite about-page__commitment" aria-labelledby="commitment-title">
        <div className="container">
          <div id="commitment-title">
            <SectionHeading eyebrow={commitment.eyebrow} title={commitment.title} />
          </div>
          <div className="about-page__text about-page__text--narrow">
            {commitment.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <h3 className="about-page__subheading">{commitment.productsLabel}</h3>
          <ul className="about-page__products">
            {products.map((product) => (
              <li key={product.slug}>
                <Link to={`/products/${product.slug}`}>{product.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={cta.title} text={cta.text}>
        <Button to="/products" variant="primary">
          {t.common.buttons.exploreProducts}
        </Button>
        <Button to="/contact" variant="outline">
          {t.common.buttons.contactUs}
        </Button>
      </CtaBand>
    </>
  )
}

export default AboutPage
