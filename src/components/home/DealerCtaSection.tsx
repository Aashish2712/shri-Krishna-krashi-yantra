import { company } from '../../data/company.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import Button from '../ui/Button.tsx'
import './DealerCtaSection.css'

function DealerCtaSection() {
  const { t } = useLanguage()
  const dealer = t.home.dealer

  return (
    <section className="dealer-cta" aria-labelledby="dealer-title">
      <div className="container dealer-cta__inner">
        <div className="dealer-cta__text">
          <h2 id="dealer-title" className="dealer-cta__title">
            {dealer.title}
          </h2>
          <p>{dealer.text}</p>
        </div>
        <div className="dealer-cta__actions">
          <Button to="/dealers" variant="light">
            {dealer.cta}
          </Button>
          <Button href={company.whatsappHref} variant="outline-light">
            {dealer.whatsappCta}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default DealerCtaSection
