import type { UiCopy } from './types'

export const uiEs: UiCopy = {
  navigation: [
    { id: 'inicio', label: 'Inicio' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'contacto', label: 'Contacto' },
  ],
  chatAgent: {
    openLabel: 'Asistente',
    closeLabel: 'Cerrar asistente',
    title: 'Asistente del portfolio',
    subtitle: 'Consultas sobre experiencia, proyectos y contacto.',
    clearLabel: 'Reiniciar conversación',
    introMessage:
      'Hola, soy el asistente del portfolio de Jonathan. Puedo responder dudas sobre su experiencia, stack tecnológico, proyectos y formas de contacto.',
    placeholder: 'Escribe tu consulta...',
    sendLabel: 'Enviar',
    loadingLabel: 'Consultando...',
    unavailableMessage:
      'El asistente no está disponible en este momento. Para consultas, escribí a {email}.',
    errorMessage:
      'El asistente no pudo responder. La consulta quedó en el campo de texto para reenviarla; si sigue fallando, escribí a {email}.',
    quickPrompts: [
      '¿Cuáles son los proyectos más destacados?',
      '¿Cómo contactar a Jonathan directamente?',
      '¿Qué experiencia tiene en Python y ETL?',
    ],
  },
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
