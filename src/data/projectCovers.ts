export function toProjectSlug(title: string): string {
  return title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

// Capturas reales servidas desde `public/assets/projects/` en WebP (1200x750 + variante -600).
export const projectCovers: Record<string, string> = {
  'aesfron-plataforma-educativa': '/assets/projects/aesfron.webp',
  'api-de-logistica-integracion-envia-com': '/assets/projects/api-de-logistica.webp',
  'audiotext-transcriptor-y-traductor-de-audio': '/assets/projects/audiotext.webp',
  'certihash': '/assets/projects/certihash.webp',
  'control-apps': '/assets/projects/control-apps.webp',
  'un-pais-mejor': '/assets/projects/entre-lineas.webp',
  'dashboard-de-operaciones-de-seguridad': '/assets/projects/dashboard-de-operaciones-de-seguridad.webp',
  'expenses-tracker': '/assets/projects/expenses-tracker.webp',
  'forgotten-objects-system': '/assets/projects/forgotten-objects-system.webp',
  'gestion-de-polizas': '/assets/projects/gestion-de-polizas.webp',
  'gestorcoc-v2-0': '/assets/projects/gestorcoc-v2-0.webp',
  'home-server': '/assets/projects/home-server.webp',
  'huellitas-felices': '/assets/projects/huellitas-felices.webp',
  'kinetiq-pro': '/assets/projects/kinetiq-pro.webp',
  'matchanalyzer': '/assets/projects/matchanalyzer.webp',
  'neon-designs-carteles-de-neon-led': '/assets/projects/neon-designs-carteles-de-neon-led.webp',
  'payalert-saas-gestion-de-flujo-de-caja': '/assets/projects/payalert-saas.webp',
  'pdf-adjuntos': '/assets/projects/pdf-adjuntos.webp',
  'portfolio-tecnico-jonathan-correa': '/assets/projects/portfolio-tecnico-jonathan-correa.webp',
  'sentinel-compliance-engine-corvux-aml-dashboard': '/assets/projects/sentinel-compliance-engine.webp',
  'showroom-isabella-tienda-de-ropa-online': '/assets/projects/showroom-isabella-tienda-de-ropa-online.webp',
  'spin-predictor': '/assets/projects/spin-predictor.webp',
  'tecnofusion': '/assets/projects/tecnofusion.webp',
  'trading-bot': '/assets/projects/trading-bot.webp',
  'traductor-de-pdf': '/assets/projects/traductor-de-pdf.webp',
  'tutor-mate': '/assets/projects/tutor-mate.webp',
  'voxnote-ai-movil': '/assets/projects/voxnote-ai-movil.webp',
}

// Portadas generadas con IA, no capturas del producto: el escenario las marca como ilustrativas.
export const illustrativeCoverSlugs: ReadonlySet<string> = new Set([
  'aesfron-plataforma-educativa',
  'api-de-logistica-integracion-envia-com',
  'audiotext-transcriptor-y-traductor-de-audio',
  'dashboard-de-operaciones-de-seguridad',
  'forgotten-objects-system',
  'gestion-de-polizas',
  'gestorcoc-v2-0',
  'payalert-saas-gestion-de-flujo-de-caja',
  'sentinel-compliance-engine-corvux-aml-dashboard',
  'spin-predictor',
  'traductor-de-pdf',
  'voxnote-ai-movil',
])
