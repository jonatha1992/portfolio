import type { ProfileContent } from '../data/types'
import type { UiCopy } from '../i18n'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { TbFileCv } from 'react-icons/tb'
import { hasLink } from '../lib/utils'

type HeroSectionProps = {
  personal: ProfileContent['personal']
  socials: ProfileContent['socials']
  copy: UiCopy['hero']
}

export default function HeroSection({ personal, socials, copy }: HeroSectionProps) {
  return (
    <div className="hero" id="inicio">
      {personal.photo && <img className="portrait reveal" src={personal.photo} alt={personal.name} width="96" height="96" decoding="async" fetchPriority="high" />}
      <h1 className="reveal">{personal.name}</h1>
      <p className="role reveal">{personal.headline}</p>
      <p className="lede reveal">{personal.summary}</p>
      <p className="status reveal"><b>{personal.availability}</b><span>{personal.location}</span></p>
      <div className="actions reveal">
        {hasLink(socials.cv) && <a className="btn" href={socials.cv} target="_blank" rel="noreferrer"><TbFileCv aria-hidden="true" focusable="false" />{copy.cvCta}</a>}
        {hasLink(socials.linkedin) && <a className="btn btn--quiet" href={socials.linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" focusable="false" />{copy.linkedinCta}</a>}
        {hasLink(socials.github) && <a className="btn btn--quiet" href={socials.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" focusable="false" />{copy.githubCta}</a>}
      </div>
    </div>
  )
}
