import { Link } from 'react-router-dom'
import { company, logo } from '../../data/company.ts'
import { footerNav } from '../../data/navigation.ts'
import { useProducts } from '../../hooks/useProducts.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import './Footer.css'

const currentYear = new Date().getFullYear()

function Footer() {
  const { t } = useLanguage()
  const products = useProducts()

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <img
            className="site-footer__logo"
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt={t.footer.logoAlt(company.name)}
            loading="lazy"
          />
          <p className="site-footer__name">{company.name}</p>
          <p className="site-footer__tagline">{t.company.tagline}</p>
          <p className="site-footer__location">{t.company.location}</p>
        </div>

        <nav className="site-footer__col" aria-label={t.common.footerNavigation}>
          <h2 className="site-footer__heading">{t.footer.explore}</h2>
          <ul>
            {footerNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{t.nav.footer[item.labelKey]}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label={t.common.productLinks}>
          <h2 className="site-footer__heading">{t.footer.products}</h2>
          <ul>
            {products.map((product) => (
              <li key={product.slug}>
                <Link to={`/products/${product.slug}`}>{product.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__col">
          <h2 className="site-footer__heading">{t.footer.contact}</h2>
          <ul>
            <li>
              <span className="site-footer__label">{t.footer.whatsappHelpline}</span>
              <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer">
                {company.phoneDisplay}
              </a>
            </li>
            <li>
              <span className="site-footer__label">{t.footer.email}</span>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <span className="site-footer__label">{t.footer.instagram}</span>
              <a href={company.instagramHref} target="_blank" rel="noopener noreferrer">
                {company.instagramHandle}
              </a>
            </li>
            <li>
              <span className="site-footer__label">{t.footer.manufacturingUnit}</span>
              <span>{t.company.location}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bar">
        <div className="container">
          <p>
            {t.footer.rights(currentYear, company.name)}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
