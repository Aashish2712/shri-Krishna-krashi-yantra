import { useSearchParams } from 'react-router-dom'
import FormCard from '../components/forms/FormCard.tsx'
import QuoteForm from '../components/forms/QuoteForm.tsx'
import Button from '../components/ui/Button.tsx'
import PageHero from '../components/ui/PageHero.tsx'
import { company } from '../data/company.ts'
import { resolveProductParam } from '../forms/quoteForm.ts'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import './RequestQuotePage.css'

function RequestQuotePage() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta.quote.title, t.meta.quote.description)
  const [searchParams] = useSearchParams()
  // Linked from a product page as /request-quote?product=<slug>. Unknown slugs are ignored.
  const initialProduct = resolveProductParam(searchParams.get('product'))
  const { hero, form, aside } = t.quote

  return (
    <>
      <PageHero {...hero} />

      <section className="section quote-page">
        <div className="container quote-page__grid">
          <div className="quote-page__form">
            {/* The key resets the form if the preselected product changes. */}
            <FormCard title={form.title} intro={form.intro}>
              <QuoteForm key={initialProduct} initialProduct={initialProduct} />
            </FormCard>
          </div>

          <aside className="quote-page__aside" aria-labelledby="quote-aside-title">
            <h2 id="quote-aside-title" className="quote-page__aside-title">
              {aside.title}
            </h2>
            <ul className="quote-page__points">
              {aside.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="quote-page__alt">{aside.askDirectly}</p>
            <div className="quote-page__actions">
              <Button href={company.whatsappHref} variant="primary" size="sm">
                {t.common.buttons.messageOnWhatsApp}
              </Button>
              <Button to="/contact" variant="outline" size="sm">
                {t.common.buttons.contactDetails}
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}

export default RequestQuotePage
