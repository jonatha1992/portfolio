import LanguageToggle from './LanguageToggle'

export type NavItem = { id: string; label: string }
type SiteHeaderProps = { navItems: NavItem[]; name: string; navLabel: string }

const shortName = (name: string): string => {
  const [first, ...rest] = name.split(' ')
  return rest.length > 0 ? `${first[0]}. ${rest.join(' ')}` : name
}

const sectionIds = ['proyectos', 'experiencia', 'contacto']

export default function SiteHeader({ navItems, name, navLabel }: SiteHeaderProps) {
  return (
    <header className="bar">
      <a className="mark" href="#inicio">
        <span className="mark-full">{name}</span>
        <span className="mark-short" aria-hidden="true">{shortName(name)}</span>
      </a>
      <nav aria-label={navLabel}>
        {navItems.filter((item) => sectionIds.includes(item.id)).map((item) => (
          <a key={item.id} href={`#${item.id}`}>{item.label}</a>
        ))}
      </nav>
      <LanguageToggle />
    </header>
  )
}
