import { useEffect, useState } from 'react'
import { LuMoon, LuSun } from 'react-icons/lu'
import { useLocale } from '../../context/LocaleContext'
import { savePreference } from '../../lib/preferences'
import { useNotices } from '../common/Notices'

const STORAGE_KEY = 'jc-portfolio-theme'
const darkPreference = window.matchMedia('(prefers-color-scheme: dark)')

export default function ThemeToggle() {
  const { ui } = useLocale()
  const { notify } = useNotices()
  const [override, setOverride] = useState(document.documentElement.dataset.theme)
  const [systemDark, setSystemDark] = useState(darkPreference.matches)
  const isDark = override === undefined ? systemDark : override === 'dark'
  const Icon = isDark ? LuSun : LuMoon

  useEffect(() => {
    const updateSystemTheme = (event: MediaQueryListEvent) => setSystemDark(event.matches)
    darkPreference.addEventListener('change', updateSystemTheme)
    return () => darkPreference.removeEventListener('change', updateSystemTheme)
  }, [])

  function toggleTheme() {
    const theme = isDark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('media', theme === 'dark' ? 'all' : 'not all')
    setOverride(theme)
    if (!savePreference(STORAGE_KEY, theme)) {
      notify({ id: 'preference', tone: 'info', message: ui.layout.preferenceNotSaved })
    }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={isDark ? ui.layout.toLight : ui.layout.toDark}>
      <Icon size={18} aria-hidden="true" />
    </button>
  )
}
