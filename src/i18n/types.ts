import type { Locale } from '../data/types'

export type NavCopy = { id: string; label: string }

export type UiCopy = {
  navigation: NavCopy[]
  hero: {
    linkedinCta: string
    githubCta: string
    cvCta: string
  }
  layout: {
    skipLabel: string
    navLabel: string
    languageLabel: string
    toDark: string
    toLight: string
    madeBy: string
    closeNoticeLabel: string
    preferenceNotSaved: string
  }
  sections: {
    projects: {
      title: string
      description: string
      codeCta: string
      liveCta: string
      statusProduction: string
      statusDevelopment: string
      showAllLabel: string
      hideAllLabel: string
      illustrativeNote: string
    }
    experience: { title: string }
    skills: { title: string }
    contact: {
      question: string
      phoneLabel: string
      linkedinLabel: string
      linkedinLinkText: string
      githubLabel: string
      cvLabel: string
    }
  }
  footer: {
    updateLabel: string
    updatingLabel: string
  }
}

export type UiDictionary = Record<Locale, UiCopy>
