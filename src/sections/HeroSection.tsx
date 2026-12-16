import type { ProfileContent } from '../data/types'
import type { UiCopy } from '../i18n'
import { hasLink } from '../lib/utils'

type HeroSectionProps = {
  personal: ProfileContent['personal']
  socials: ProfileContent['socials']
  copy: UiCopy['hero']
}

export default function HeroSection({ personal, socials, copy }: HeroSectionProps) {
  return (
    <div className="hero" id="inicio">
      <h1 className="reveal">{personal.name}</h1>
      <p className="role reveal">{personal.headline}</p>
      <p className="lede reveal">{personal.summary}</p>
      <p className="status reveal"><b>{personal.availability}</b><span>{personal.location}</span></p>
      <div className="actions reveal">
        {hasLink(socials.cv) && <a className="btn" href={socials.cv} target="_blank" rel="noreferrer">{copy.cvCta}</a>}
        {hasLink(socials.linkedin) && <a className="btn btn--quiet" href={socials.linkedin} target="_blank" rel="noreferrer">{copy.linkedinCta}</a>}
        {hasLink(socials.github) && <a className="btn btn--quiet" href={socials.github} target="_blank" rel="noreferrer">{copy.githubCta}</a>}
      </div>
    </div>
  )
}
