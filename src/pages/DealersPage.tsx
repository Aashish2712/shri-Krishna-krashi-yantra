import DealerForm from '../components/forms/DealerForm.tsx'
import FormCard from '../components/forms/FormCard.tsx'
import Button from '../components/ui/Button.tsx'
import PageHero from '../components/ui/PageHero.tsx'
import { company } from '../data/company.ts'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import './DealersPage.css'

function DealersPage() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta.dealers.title, t.meta.dealers.description)
  const { hero, why, focus, disclaimer, form, talkFirst } = t.dealers

  return (
    <>
      <PageHero {...hero} />

      <section className="section dealers-page">
        <div className="container dealers-page__grid">
          <div className="dealers-page__info">
            <h2 className="dealers-page__heading">{why.title}</h2>
            <ul className="dealers-page__cards">
              {why.cards.map((card) => (
                <li key={card.title} className="dealers-page__card">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </li>
              ))}
            </ul>

            <h2 className="dealers-page__heading dealers-page__heading--spaced">{focus.title}</h2>
            <ul className="dealers-page__focus">
              {focus.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <aside className="dealers-page__disclaimer">
              <p className="dealers-page__disclaimer-title">{disclaimer.title}</p>
              <p>{disclaimer.text}</p>
            </aside>
          </div>

          <div className="dealers-page__form">
            <FormCard title={form.title} intro={form.intro}>
              <DealerForm />
            </FormCard>
            <div className="dealers-page__alt">
              <p>{talkFirst}</p>
              <Button href={company.whatsappHref} variant="outline" size="sm">
                {t.common.buttons.messageOnWhatsApp}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default DealersPage
