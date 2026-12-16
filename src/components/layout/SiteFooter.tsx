import VersionBadge from '../VersionBadge'

type SiteFooterProps = { name: string; madeBy: string }

const SiteFooter = ({ name, madeBy }: SiteFooterProps) => (
  <footer className="site-footer">
    <span>© {new Date().getFullYear()} {name}</span>
    <a href="https://tecnofusion.dev" target="_blank" rel="noopener noreferrer" className="made-by">
      {madeBy} <img src="/tecnofusion-mark.svg" alt="" width="20" height="20" />tecnofusion.dev
    </a>
    <VersionBadge />
  </footer>
)

export default SiteFooter
