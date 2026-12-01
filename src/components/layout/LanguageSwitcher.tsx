import { languages } from '../../i18n/types.ts'
import { useLanguage } from '../../i18n/useLanguage.ts'
import './LanguageSwitcher.css'

interface LanguageSwitcherProps {
  /** Called after a language is chosen, e.g. to close the mobile menu. */
  onSelect?: () => void
}

// Two-option switch: हिन्दी | English. Each button names its own language, in that
// language (lang attribute), and reports its state with aria-pressed.
function LanguageSwitcher({ onSelect }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div className="language-switcher" role="group" aria-label={t.language.groupLabel}>
      {languages.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          className={
            option.code === language
              ? 'language-switcher__option language-switcher__option--active'
              : 'language-switcher__option'
          }
          aria-pressed={option.code === language}
          onClick={() => {
            setLanguage(option.code)
            onSelect?.()
          }}
        >
          {option.nativeName}
        </button>
      ))}
    </div>
  )
}

export default LanguageSwitcher
