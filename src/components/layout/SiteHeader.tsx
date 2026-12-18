import LanguageToggle from './LanguageToggle'
import ThemeToggle from './ThemeToggle'

export type NavItem = { id: string; label: string }
type SiteHeaderProps = { navItems: NavItem[]; name: string; navLabel: string }

const sectionIds = ['proyectos', 'experiencia', 'contacto']

export default function SiteHeader({ navItems, name, navLabel }: SiteHeaderProps) {
  return (
    <header className="bar">
      <a className="mark" href="#inicio">
        <span className="monogram" aria-hidden="true">JC</span>
        {name}
      </a>
      <nav aria-label={navLabel}>
        {navItems.filter((item) => sectionIds.includes(item.id)).map((item) => (
          <a key={item.id} href={`#${item.id}`}>{item.label}</a>
        ))}
      </nav>
      <LanguageToggle />
      <ThemeToggle />
    </header>
  )
}
