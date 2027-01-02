import type { ProfileContent } from '../data/types'
import type { UiCopy } from '../i18n'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { TbFileCv, TbMail, TbPhone } from 'react-icons/tb'
import { hasLink } from '../lib/utils'

type ContactSectionProps = {
  contact: ProfileContent['contact']
  socials: ProfileContent['socials']
  copy: UiCopy['sections']['contact']
}

const githubHandle = (url: string): string => new URL(url).pathname.replace(/^\/|\/$/g, '')

const ContactSection = ({ contact, socials, copy }: ContactSectionProps) => (
  <section className="contact" id="contacto" aria-labelledby="t-contacto">
    <h2 id="t-contacto" className="prompt reveal">
      <span>{copy.question}</span>
      {contact.availabilityNote}
    </h2>
    <a className="mail reveal" href={`mailto:${contact.email}`}><TbMail aria-hidden="true" focusable="false" />{contact.email}</a>
    <dl className="reveal">
      <div>
        <dt><TbPhone aria-hidden="true" focusable="false" />{copy.phoneLabel}</dt>
        <dd><a href={`tel:${contact.phone.replace(/[^\d+]/g, '')}`}>{contact.phone}</a></dd>
      </div>
      {hasLink(socials.linkedin) && (
        <div>
          <dt><FaLinkedin aria-hidden="true" focusable="false" />{copy.linkedinLabel}</dt>
          <dd><a href={socials.linkedin} target="_blank" rel="noreferrer">{copy.linkedinLinkText}</a></dd>
        </div>
      )}
      {hasLink(socials.github) && (
        <div>
          <dt><FaGithub aria-hidden="true" focusable="false" />{copy.githubLabel}</dt>
          <dd><a href={socials.github} target="_blank" rel="noreferrer">{githubHandle(socials.github)}</a></dd>
        </div>
      )}
      {hasLink(socials.cv) && (
        <div>
          <dt><TbFileCv aria-hidden="true" focusable="false" />{copy.cvLabel}</dt>
          <dd><a href={socials.cv} target="_blank" rel="noreferrer">{copy.cvLabel}</a></dd>
        </div>
      )}
    </dl>
  </section>
)

export default ContactSection
