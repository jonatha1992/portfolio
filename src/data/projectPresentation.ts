import type { PortfolioProject } from './types'

const CONTROL_APPS_ID = '76d5edae-b159-42a2-8020-6111994ce837'

export const featuredProjectIds = [
  'bb6ba62e-3e23-43b5-baae-0e10eb4c3af8', // MatchAnalyzer
  CONTROL_APPS_ID,
  'cdc16ef9-0ad5-4b51-ad64-05b8e2ba0a85', // KINETIQ PRO
  'e07b4bb9-8495-4f00-a776-3690dadcab5e', // Huellitas Felices
  '313d63a3-8638-4b5e-9120-46db290428c5', // PayAlert
  '84b5dd6c-f1e0-4fbb-b0be-bd84ccf088b7', // GestorCOC
] as const

export const projectTitleOverrides: Partial<Record<string, string>> = {
  [CONTROL_APPS_ID]: 'Control Apps',
}

export function splitFeatured(projects: readonly PortfolioProject[]) {
  const byId = new Map(projects.map((project) => [project.id, project]))
  const featured = featuredProjectIds.flatMap((id) => byId.get(id) ?? [])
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
