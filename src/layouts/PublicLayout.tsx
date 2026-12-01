import { Outlet, ScrollRestoration } from 'react-router-dom'
import Header from '../components/layout/Header.tsx'
import Footer from '../components/layout/Footer.tsx'
import { useLanguage } from '../i18n/useLanguage.ts'
import './PublicLayout.css'

function PublicLayout() {
  const { t } = useLanguage()

  return (
    <div className="public-layout">
      <a className="public-layout__skip" href="#main-content">
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="main-content" className="public-layout__main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  )
}

export default PublicLayout
