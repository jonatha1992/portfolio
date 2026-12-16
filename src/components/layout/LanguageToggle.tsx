import { useLocale } from '../../context/LocaleContext'

const LanguageToggle = () => {
  const { locale, toggleLocale } = useLocale()
  const isSpanish = locale === 'es'

  return (
    <button
      type="button"
      onClick={toggleLocale}
      className="lang-toggle"
      lang={isSpanish ? 'en' : 'es'}
      aria-label={isSpanish ? 'Switch to English' : 'Cambiar a español'}
    >
      <span aria-hidden="true">{isSpanish ? 'EN' : 'ES'}</span>
    </button>
  )
}

export default LanguageToggle
