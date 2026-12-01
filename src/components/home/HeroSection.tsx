import { useLanguage } from '../../i18n/useLanguage.ts'
import { assetUrl } from '../../utils/assetUrl.ts'
import Button from '../ui/Button.tsx'
import './HeroSection.css'

function HeroSection() {
  const { t } = useLanguage()
  const hero = t.home.hero

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__tagline">{t.company.tagline}</p>
          <h1 id="hero-title" className="hero__title">
            {hero.headline}
          </h1>
          <p className="hero__supporting">{hero.supporting}</p>
          <div className="hero__actions">
            <Button to="/products" variant="primary">
              {hero.primaryCta}
            </Button>
            <Button to="/request-quote" variant="secondary">
              {hero.secondaryCta}
            </Button>
          </div>
        </div>
        <div className="hero__media">
          <img
            src={assetUrl('images/hero-cultivator-closeup.webp')}
            width={1400}
            height={1273}
            alt={hero.imageAlt}
            fetchPriority="high"
          />
        </div>
      </div>

      <div className="hero__facts">
        <dl className="container hero__facts-list">
          {hero.facts.map((fact) => (
            <div key={fact.label} className="hero__fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default HeroSection
