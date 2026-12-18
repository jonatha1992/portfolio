import { useLocale } from '../../context/LocaleContext'

const LanguageToggle = () => {
  const { locale, setLocale, ui } = useLocale()

  return (
    <div className="lang-toggle" role="group" aria-label={ui.layout.languageLabel}>
      <button type="button" lang="es" aria-pressed={locale === 'es'} onClick={() => setLocale('es')}>ES</button>
      <button type="button" lang="en" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>EN</button>
    </div>
  )
}

export default LanguageToggle
