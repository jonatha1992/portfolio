import snapshot from '../data/projects.json'
import { illustrativeCoverSlugs, projectCovers, toProjectSlug } from '../data/projectCovers'
import type { Locale, Project } from '../data/types'

export function getPortfolioProjects(locale: Locale): Project[] {
  return snapshot.projects[locale].map((project) => {
    const metadata = snapshot.presentation[project.id as keyof typeof snapshot.presentation]
    const remoteImage = project.capturas.find((url) => !url.includes('firebasestorage.googleapis.com'))
    const slug = toProjectSlug(project.titulo)
    const image = projectCovers[slug] ?? remoteImage
    return {
      title: project.titulo,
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
      media: image ? { type: 'image', src: image, alt: project.titulo, illustrative: illustrativeCoverSlugs.has(slug) } : undefined,
    }
  })
}
