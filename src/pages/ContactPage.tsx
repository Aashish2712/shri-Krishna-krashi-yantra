import ContactForm from '../components/forms/ContactForm.tsx'
import FormCard from '../components/forms/FormCard.tsx'
import Button from '../components/ui/Button.tsx'
import CtaBand from '../components/ui/CtaBand.tsx'
import PageHero from '../components/ui/PageHero.tsx'
import { company } from '../data/company.ts'
import { getContactMethods } from '../data/contactMethods.ts'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import './ContactPage.css'

function ContactPage() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta.contact.title, t.meta.contact.description)
  const { hero, details, form, labels, cta } = t.contact
  const methods = getContactMethods(labels)

  return (
    <>
      <PageHero {...hero} />

      <section className="section contact-page">
        <div className="container contact-page__grid">
          <div className="contact-page__details">
            <h2 className="contact-page__heading">{details.title}</h2>
            <ul className="contact-page__methods">
              {methods.map((method) => (
                <li key={method.label} className="contact-page__method">
                  <span className="contact-page__label">{method.label}</span>
                  <a
                    href={method.href}
                    {...(method.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {method.value}
                  </a>
                </li>
              ))}
              <li className="contact-page__method">
                <span className="contact-page__label">{labels.location}</span>
                <span>{t.company.location}</span>
                <span className="contact-page__note">{details.locationNote}</span>
              </li>
            </ul>
            <div className="contact-page__cta">
              <Button href={company.whatsappHref} variant="primary">
                {t.common.buttons.messageOnWhatsApp}
              </Button>
            </div>
          </div>

          <div className="contact-page__form">
            <FormCard title={form.title} intro={form.intro}>
              <ContactForm />
            </FormCard>
          </div>
        </div>
      </section>

      <CtaBand title={cta.title} text={cta.text}>
        <Button to="/request-quote" variant="secondary">
          {t.common.buttons.requestQuote}
        </Button>
        <Button to="/products" variant="outline">
          {t.common.buttons.exploreProducts}
        </Button>
      </CtaBand>
    </>
  )
}

export default ContactPage
