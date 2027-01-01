import type { UiCopy } from './types'

export const uiEn: UiCopy = {
  navigation: [
    { id: 'inicio', label: 'Home' },
    { id: 'proyectos', label: 'Projects' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'contacto', label: 'Contact' },
  ],
  chatAgent: {
    openLabel: 'Assistant',
    closeLabel: 'Close assistant',
    title: 'AI Assistant',
    subtitle: 'I can guide visitors through this portfolio.',
    clearLabel: 'Reset chat',
    introMessage:
      'Hi, I am your assistant. I can guide you through the site and answer questions about experience, projects, and contact details.',
    placeholder: 'Type your question...',
    sendLabel: 'Send',
    loadingLabel: 'Thinking...',
    unavailableMessage:
      'The assistant is not available right now. For questions, write to {email}.',
    errorMessage:
      'The assistant could not answer. Your question is still in the text field so you can send it again; if it keeps failing, write to {email}.',
    quickPrompts: [
      'Show me the most relevant projects',
      'How can I contact you quickly?',
      'What is your Python and ETL experience?',
    ],
  },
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
