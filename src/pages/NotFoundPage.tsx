import { Link } from 'react-router-dom'
import { useDocumentMeta } from '../hooks/useDocumentMeta.ts'
import { useLanguage } from '../i18n/useLanguage.ts'
import './NotFoundPage.css'

// Shown for any URL that does not match a planned route.
function NotFoundPage() {
  const { t } = useLanguage()
  useDocumentMeta(t.meta.notFound.title, t.meta.notFound.description)

  return (
    <section className="not-found">
      <h1 className="not-found__title">{t.notFound.title}</h1>
      <p className="not-found__text">{t.notFound.text}</p>
      <Link to="/" className="not-found__link">
        {t.notFound.back}
      </Link>
    </section>
  )
}

export default NotFoundPage
