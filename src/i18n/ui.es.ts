import type { UiCopy } from './types'

export const uiEs: UiCopy = {
  navigation: [
    { id: 'inicio', label: 'Inicio' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'contacto', label: 'Contacto' },
  ],
  hero: {
    linkedinCta: 'LinkedIn',
    githubCta: 'GitHub',
    cvCta: 'Descargar CV',
  },
  layout: {
    skipLabel: 'Saltar al contenido',
    navLabel: 'Secciones',
    languageLabel: 'Idioma',
    toDark: 'Cambiar a modo oscuro',
    toLight: 'Cambiar a modo claro',
    madeBy: 'Hecho por',
    closeNoticeLabel: 'Cerrar aviso',
    preferenceNotSaved: 'El navegador no permitió guardar tu preferencia. Se aplica solo en esta visita.',
  },
  sections: {
    projects: {
      title: 'Proyectos en producción',
      description: 'Seis que muestran cómo trabajo, de la base de datos a la pantalla.',
      codeCta: 'Código',
      liveCta: 'Ver sitio',
      statusProduction: 'Producción',
      statusDevelopment: 'En desarrollo',
      showAllLabel: 'Ver los {count} proyectos',
      hideAllLabel: 'Ocultar la lista de proyectos',
      illustrativeNote: 'Imagen ilustrativa',
    },
    experience: {
      title: 'Experiencia',
    },
    skills: {
      title: 'Con qué trabajo',
    },
    contact: {
      question: '¿Tenés un puesto o un proyecto?',
      phoneLabel: 'Teléfono',
      linkedinLabel: 'LinkedIn',
      linkedinLinkText: 'Perfil de LinkedIn',
      githubLabel: 'GitHub',
      cvLabel: 'CV',
    },
  },
  footer: {
    updateLabel: 'Actualizar',
    updatingLabel: 'Actualizando…',
  },
}

export default uiEs
