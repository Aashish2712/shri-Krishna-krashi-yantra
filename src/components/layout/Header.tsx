import { Link, NavLink } from 'react-router-dom'
import { company, logo } from '../../data/company.ts'
import { headerNav, quoteRoute } from '../../data/navigation.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import { useMobileNav } from '../../hooks/useMobileNav.ts'
import Button from '../ui/Button.tsx'
import LanguageSwitcher from './LanguageSwitcher.tsx'
import './Header.css'

function Header() {
  const { isOpen, toggle, close, toggleRef } = useMobileNav()
  const { t } = useLanguage()

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" onClick={close}>
          {/* The original supplied logo, shown unmodified. The adjacent text names it. */}
          <img
            className="site-header__logo"
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt=""
          />
          <span className="site-header__name">{company.name}</span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="site-header__toggle"
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={toggle}
        >
          <span className="site-header__toggle-bars" aria-hidden="true" />
          <span className="visually-hidden">{isOpen ? t.common.closeMenu : t.common.openMenu}</span>
        </button>

        <div
          id="site-navigation"
          className={isOpen ? 'site-header__panel site-header__panel--open' : 'site-header__panel'}
        >
          <nav aria-label={t.common.mainNavigation}>
            <ul className="site-header__list">
              {headerNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      isActive ? 'site-header__link site-header__link--active' : 'site-header__link'
                    }
                    onClick={close}
                  >
                    {t.nav.header[item.labelKey]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-header__lang">
            <LanguageSwitcher onSelect={close} />
          </div>
          <div className="site-header__cta">
            <Button to={quoteRoute} variant="secondary" size="sm">
              {t.common.buttons.requestQuote}
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
