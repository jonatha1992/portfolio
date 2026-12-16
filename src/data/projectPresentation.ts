import type { Project } from './types'

export const featuredProjectTitles = [
  'MatchAnalyzer',
  'Control Apps',
  'KINETIQ PRO',
  'Huellitas Felices',
  'PayAlert SaaS - Gestión de Flujo de Caja',
  'GestorCOC v2.0',
] as const

export function splitFeatured(projects: readonly Project[]) {
  const byTitle = new Map(projects.map((project) => [project.title.trim(), project]))
  const featured = featuredProjectTitles.flatMap((title) => byTitle.get(title) ?? [])
  const featuredSet = new Set(featured)
  return { featured, rest: projects.filter((project) => !featuredSet.has(project)) }
}

export function displayTitle(title: string): string {
  return title.split(/ [-—] /)[0].trim()
}

export function topStack(stack: readonly string[], max = 5): string {
  return stack.map((item) => item.trim()).filter(Boolean).slice(0, max).join(' · ')
}

export function firstSentence(text: string): string {
  return text.match(/^.+?[.!?](?=\s|$)/s)?.[0] ?? text
}

export function hostOf(url: string): string | undefined {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return undefined
  }
}
