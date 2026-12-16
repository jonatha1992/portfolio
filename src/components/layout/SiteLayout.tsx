import type { ReactNode } from 'react'
import SiteFooter from './SiteFooter'
import SiteHeader, { type NavItem } from './SiteHeader'

type SiteLayoutProps = {
  children: ReactNode
  stage: ReactNode
  navItems: NavItem[]
  name: string
  copy: { skipLabel: string; navLabel: string; madeBy: string }
}

const SiteLayout = ({ children, stage, navItems, name, copy }: SiteLayoutProps) => (
  <div className="page">
    <a className="skip-link" href="#contenido">{copy.skipLabel}</a>
    {stage}
    <div className="read">
      <SiteHeader navItems={navItems} name={name} navLabel={copy.navLabel} />
      <main id="contenido">{children}</main>
      <SiteFooter name={name} madeBy={copy.madeBy} />
    </div>
  </div>
)

export default SiteLayout
