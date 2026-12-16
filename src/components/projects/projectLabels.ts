import { hostOf } from '../../data/projectPresentation'
import type { Project } from '../../data/types'
import type { UiCopy } from '../../i18n'

type ProjectsCopy = UiCopy['sections']['projects']

export function statusLabel(project: Project, copy: ProjectsCopy): string | undefined {
  if (project.status === 'Producción') return copy.statusProduction
  if (project.status === 'Desarrollo') return copy.statusDevelopment
  return project.status
}

export function projectMeta(project: Project, copy: ProjectsCopy): string {
  return [statusLabel(project, copy), project.period].filter(Boolean).join(' · ')
}

export function stageNote(project: Project, copy: ProjectsCopy): string {
  if (project.media?.illustrative) return copy.illustrativeNote
  return (project.liveUrl && hostOf(project.liveUrl)) || statusLabel(project, copy) || ''
}

export function coverSrcSet(src: string): string | undefined {
  return src.endsWith('.webp') ? `${src.replace(/\.webp$/, '-600.webp')} 600w, ${src} 1200w` : undefined
}
