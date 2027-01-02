import type { UiCopy } from './types'

export const uiEn: UiCopy = {
  navigation: [
    { id: 'inicio', label: 'Home' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'contacto', label: 'Contact' },
  ],
  hero: {
    linkedinCta: 'LinkedIn',
    githubCta: 'GitHub',
    cvCta: 'Download resume',
  },
  layout: {
    skipLabel: 'Skip to content',
    navLabel: 'Sections',
    languageLabel: 'Language',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    madeBy: 'Made by',
    closeNoticeLabel: 'Dismiss notice',
    preferenceNotSaved: 'Your browser did not allow saving this preference. It applies to this visit only.',
  },
  sections: {
    projects: {
      title: 'Projects in production',
      description: 'Six that show how I work, from the database to the screen.',
      codeCta: 'Code',
      liveCta: 'View site',
      statusProduction: 'Production',
      statusDevelopment: 'In development',
      showAllLabel: 'See all {count} projects',
      hideAllLabel: 'Hide the project list',
      illustrativeNote: 'Illustrative image',
    },
    experience: {
      title: 'Experience',
    },
    skills: {
      title: 'What I work with',
    },
    contact: {
      question: 'Have a role or a project?',
      phoneLabel: 'Phone',
      linkedinLabel: 'LinkedIn',
      linkedinLinkText: 'LinkedIn profile',
      githubLabel: 'GitHub',
      cvLabel: 'Resume',
    },
  },
  footer: {
    updateLabel: 'Update',
    updatingLabel: 'Updating…',
  },
}

export default uiEn
