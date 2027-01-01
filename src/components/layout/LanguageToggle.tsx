import { LOCALE_STORAGE_KEY, useLocale } from '../../context/LocaleContext'
import type { Locale } from '../../data/types'
import { getUiCopy } from '../../i18n'
import { savePreference } from '../../lib/preferences'
import { useNotices } from '../common/Notices'

const LanguageToggle = () => {
  const { locale, setLocale, ui } = useLocale()
  const { notify } = useNotices()

  function choose(next: Locale) {
    setLocale(next)
    if (!savePreference(LOCALE_STORAGE_KEY, next)) {
      notify({ id: 'preference', tone: 'info', message: getUiCopy(next).layout.preferenceNotSaved })
    }
  }

  return (
    <div className="lang-toggle" role="group" aria-label={ui.layout.languageLabel}>
      <button type="button" lang="es" aria-pressed={locale === 'es'} onClick={() => choose('es')}>ES</button>
      <button type="button" lang="en" aria-pressed={locale === 'en'} onClick={() => choose('en')}>EN</button>
    </div>
  )
}

export default LanguageToggle
