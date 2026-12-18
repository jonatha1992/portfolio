import snapshot from '../data/projects.json' with { type: 'json' }
import { projectCovers } from '../data/projectCovers.ts'
import { projectTitleOverrides } from '../data/projectPresentation.ts'
import type { Locale, PortfolioProject } from '../data/types'

export function getPortfolioProjects(locale: Locale): PortfolioProject[] {
  return snapshot.projects[locale].map((project) => {
    const metadata = snapshot.presentation[project.id as keyof typeof snapshot.presentation]
    const title = projectTitleOverrides[project.id] ?? project.titulo
    const cover = projectCovers[project.id]
    const image = cover
      ? `/assets/projects/${cover.file}.webp`
      : project.capturas.find((url) => !url.includes('firebasestorage.googleapis.com'))
    return {
      id: project.id,
      title,
      role: project.rol || (locale === 'es' ? 'Proyecto' : 'Project'),
      period: project.anio ? String(project.anio) : locale === 'es' ? 'Sin fecha' : 'No date',
      summary: project.descripcion_corta,
      highlights: [],
      stack: project.tecnologias,
      codeUrl: project.url_repo || undefined,
      liveUrl: project.url_publica || undefined,
      status: metadata?.status || undefined,
      readmeUrl: metadata?.readmeUrl || undefined,
      hasReadme: metadata?.hasReadme,
      media: image ? { type: 'image', src: image, alt: title, illustrative: cover?.illustrative ?? false } : undefined,
    }
  })
}
