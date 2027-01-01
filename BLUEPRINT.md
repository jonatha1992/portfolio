# Portfolio — Jonathan Correa

## Avisos al visitante — 2027-01-01 (#41255)
- `NoticeProvider`/`useNotices` (`src/components/common/Notices.tsx`) es el único canal de avisos. El chat no agrega burbujas de error: avisa, devuelve la consulta al campo y corta la espera a los 20 s.
- `src/lib/preferences.ts` envuelve `localStorage`: con el almacenamiento bloqueado el sitio funciona y avisa al cambiar idioma o tema.

## Título profesional — 2026-12-30 (#42386)
- No usar «Data Engineer» como título ni puesto (pedido de Jonatan); ETL queda como habilidad. Lo controla `tests/titulo-profesional.test.mjs`.

## Catálogo estático desde Control Apps — 2026-12-04
- `prebuild` ejecuta `scripts/sync-projects.mjs`: GET `/v1/projects?destino=portfolio&idioma=es|en`, paginación completa y plazo global de 5 s; `CONTROL_APPS_PUBLIC_URL` configura el host. Si falta, falla o el contrato está vacío/inválido, avisa y conserva los bytes del snapshot.
- `src/data/projects.json`: 28 proyectos de la fuente de Control Apps, contrastados mediante GET público a Firestore. Textos, tecnologías, demo y repositorio provienen de la fuente; no se escribe Firestore. La fuente histórica sólo tiene ES: se conserva ese texto en EN hasta recibir traducciones de la API, sin inventarlas.
- `src/services/projects.ts` adapta el snapshot sin requests de catálogo en el navegador. Conserva estados/README históricos en `presentation` y reutiliza portadas reales de `public/assets/projects/` ante el Storage inaccesible. Formularios y asistente sin cambios.
- Se elimina el lector REST y sus overrides locales: el snapshot conserva literalmente los tres resúmenes ES/EN visibles en producción (Tecnofusion, Portfolio y Sentinel), sin inventar traducciones. El orden inicial reproduce el orden histórico por segundos de creación, incluyendo empates estables; títulos sin espacios exteriores. La API puede actualizar textos y orden en el siguiente build.
- Tests de contrato, paginación ES/EN, atomicidad, URL insegura, HTTP, JSON roto, red y timeout con fetch simulado.

## Versión 1.0.6 — Actualización de marca — 2026-12-04
- La ficha de noticias se llama Un País Mejor y enlaza a https://unpaismejor.tecnofusion.dev. El título y enlace se actualizan en el documento existente de Firestore; el alt deriva del título.
- Se reutilizan la portada `entre-lineas.webp`, el transformador y la clasificación actuales, sin cambios de diseño, consultas ni dependencias.

## Versión 1.0.5 — 2026-12-04
- Celular actualizado a +54 9 11 3251-6970. Publicación por el desplegador de Control Apps tras promover dev → test → main.

## Stack
- React 19 + TypeScript + Vite 7
- Tailwind CSS v4 (`@tailwindcss/typography`)
- Datos de proyectos en build-time desde Control Apps, con respaldo commiteado `src/data/projects.json`; sin Firestore runtime
- Tests unitarios con Node Test Runner (`node --experimental-strip-types --test`)

## Estructura
- `src/App.tsx`: composición de secciones y estado de idioma (`LocaleContext`)
- `src/sections/`: `HeroSection`, `ProjectsSection`, `SkillsSection`, `AchievementsSection`, `ExperienceSection`, `EducationSection`, `TimelineSection`, `ArticlesSection`, `ContactSection`
- `src/components/layout/`: `SiteLayout`, `SiteHeader`, `SiteFooter`, `ThemeToggle`, `LanguageToggle`
- `src/components/common/`: `ProjectCard`, `SectionHeader`, `Pill`
- `src/data/`: contenido bilingüe (`content.es.ts`, `content.en.ts`), portadas (`projectCovers.ts`), agrupación por tipo de trabajo (`projectGroups.ts`) y tipos (`types.ts`)
- `src/hooks/`: `useTheme`, `useScrollReveal`
- `src/services/projects.ts`: adaptación del snapshot público a `Project`
- `tests/projectGroups.test.mjs`: pruebas de clasificación y orden de grupos

## Comandos
- Desarrollo: `npm run dev`
- Tests: `npm test`
- Lint: `npm run lint`
- Build: `npm run build`
- Preview local: `npx vite preview --port 4174`

## Decisiones de diseño
- **Stack de proyectos**: `ProjectStack` presenta hasta cinco tecnologías en destacados y cuatro en la lista. Reutiliza `TechIcons`, cuyo catálogo se carga en un chunk compartido; no añade consultas ni peticiones de catálogo. Verificado con el build de producción en 1366 y 390 px, claro y oscuro: sin desborde horizontal. JavaScript principal: 107,25 → 107,34 kB gzip; chunk de íconos: 18,08 → 43,44 kB gzip.
- **Identidad editorial cálida**: fondo `#f2efe9`, superficies `#dfdcd2`, tinta `#1c1c1c`, acento `#8fa68e`, tipografía `Bricolage Grotesque`, modo claro por defecto con soporte de modo oscuro.
- **Catálogo agrupado por trabajo**: los proyectos se agrupan en `src/data/projectGroups.ts` en 5 categorías (Productos SaaS, Sistemas y plataformas, Web y comercio, Herramientas e IA, Infraestructura y APIs) con índice rápido y proyectos en `Producción` priorizados dentro de cada grupo, sin modificar Firestore.
- **Animaciones contenidas**: entrada del hero y revelado único al hacer scroll vía `IntersectionObserver` (`useScrollReveal`), feedback táctil en botones (`scale(0.97)`), hover condicionado a `@media (hover: hover) and (pointer: fine)` y respeto estricto a `prefers-reduced-motion`.
