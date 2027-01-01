# DESIGN.md — Portfolio Jonathan Correa

Referencia visual aprobada: `docs/design/modelo.html` (capturas `docs/design/modelo-1366-*.png`, `mobile-*.jpg`). Si hay duda, manda el modelo.

## Objetivo
Un recruiter entiende en 10 segundos quién es, qué hace y ve proyectos reales. Sobrio, editorial, sin cajas sueltas.

## Dirección: escenario dividido (split stage)
- Desktop (>960px): grilla `42fr 58fr`. Izquierda `position: sticky; top:0; height:100svh`, fondo `--surface`, muestra la captura del proyecto activo (16:10, `object-fit: cover; object-position: top`) con pie: nombre del proyecto + nota (dominio o «Imagen ilustrativa»). Cruce de imágenes por opacidad 600ms. Derecha: columna de lectura (máx 760px).
- Proyecto activo: el que cruza la banda central del viewport (IntersectionObserver, rootMargin `-45% 0px -45% 0px`), también por hover/focus. Marca: borde izquierdo 3px `--accent` y título en `--accent`.
- Celular (≤960px): sin escenario; cada proyecto lleva su imagen arriba (16:10, `object-fit: contain` sobre `--surface`).

## Tokens
| Token | Claro | Oscuro |
| --- | --- | --- |
| `--bg` | `#f7f9fa` | `#10181c` |
| `--surface` | `#ecf0f2` | `#172227` |
| `--surface-2` | `#dfe6ea` | `#22313a` |
| `--ink` | `#1f3038` | `#e6edf0` |
| `--muted` | `#4f5e66` | `#9fb0b8` |
| `--accent` | `#0d7480` | `#3fb5c2` |
| `--accent-hover` | `#0a5f69` | `#63c6d1` |
| `--accent-ink` | `#ffffff` | `#0b1417` |

- El tema inicial sigue `prefers-color-scheme`. La elección manual se guarda en `localStorage` y se aplica con `data-theme` en `<html>` antes del primer pintado. `color-scheme` adapta la interfaz nativa y `theme-color` acompaña el tema. Las portadas y capturas no se invierten.
- Tipografía: Work Sans 300/400/500/600, una sola familia. Escala compacta (Jonatan: «está todo muy grande»). Base 16px, line-height 1.6. Nombre hero `clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem)` peso 500. Rol `clamp(1.125rem, 1rem + .5vw, 1.375rem)`. Títulos de sección `clamp(1.625rem, 1.3rem + 1.2vw, 2.25rem)` peso 500. Títulos de proyecto 1.25rem peso 500. Metadatos y stack 14px. Email de contacto `clamp(1.125rem, 1rem + .8vw, 1.5rem)`.
- Espaciado: gutter `clamp(20px, 4vw, 64px)`; separación entre secciones `clamp(56px, 8vh, 96px)`; hero `clamp(32px, 7vh, 72px)` arriba y abajo; barra 60px; botones 44px de alto, padding 0 18px; columna de lectura máx 680px; grilla del escenario `42fr 58fr`.
- Radios: 0 salvo el monograma (6px), el botón del asistente (999px) y los retratos circulares. Sin sombras en tarjetas. El monograma lleva borde de 1,5px y el proyecto activo conserva su indicador.
- Movimiento: entrada fade+translateY(20px) 700ms `cubic-bezier(.23,1,.32,1)`, solo bajo `prefers-reduced-motion: no-preference`; botones `scale(.97)` al presionar; hover solo con `(hover:hover) and (pointer:fine)`. El contenido NUNCA puede quedar invisible si el observer no dispara (fallback sin JS visible).

## Orden de secciones
1. Barra sticky: monograma `JC` (32×32px, borde `--ink`, Work Sans 600) y nombre en peso 500; Proyectos · Experiencia · Contacto. Selector segmentado `ES | EN`: cada opción mide 44px de alto, con `--ink` sobre `--surface-2` y peso 600 para la activa, `--muted` para la otra. Botón de tema de sol/luna de 44×44px. En una barra angosta, la navegación pasa a una segunda fila.
2. Hero sin caja: en desktop el escenario izquierdo muestra la foto de LinkedIn circular grande (clamp 260–360px) con rol y ubicación debajo mientras el hero está visible; al llegar a proyectos pasa a las capturas. En celular la foto va circular 96px arriba del nombre. Luego nombre, rol (1 línea), 2 frases concretas, «Disponible para trabajo remoto» + ubicación, botones: Descargar CV (sólido acento), LinkedIn, GitHub (`--surface-2`). En ≤420px botones a ancho completo.
3. Proyectos en producción: 6 destacados (MatchAnalyzer, Control Apps, KINETIQ PRO, Huellitas Felices, PayAlert, GestorCOC) con meta, una frase completa, stack y links de texto (Ver sitio / Código) solo si existen. Debajo «Ver los N proyectos» que despliega el resto como lista compacta agrupada por categoría (título, una línea, stack y links), sin imágenes.
4. Experiencia: filas fecha | rol + organización + 2–3 viñetas con resultados. Incluye educación y certificación como filas. Se ELIMINA la sección Cronología (duplicada).
5. Con qué trabajo: lista definición (categoría | tecnologías con su ícono oficial de Simple Icons, 18px, monocromo en `--muted` alineado con el nombre; si no hay logo, solo el nombre). Sin pills ni fondos. Contacto y botones de redes también llevan su ícono (react-icons, `aria-hidden`).
6. Logros: si se mantiene, como 3 cifras en texto dentro de Experiencia; no sección aparte de tarjetas.
7. Artículos: ocultar mientras sean «Próximamente».
8. Contacto único, fondo `--surface` a ancho completo: pregunta + frase, email grande, filas Teléfono/LinkedIn/GitHub (≥44px). Se elimina el contacto repetido del hero y del footer.
9. Footer mínimo: © y versión (VersionBadge).

## Componentes y reglas
- Asistente: botón flotante de 44px de alto, radio 999px, fondo `--ink`, texto `--bg`, ícono lineal y etiqueta «Asistente» / «Assistant». En ≤960px, el contenido se desplaza por encima de la zona flotante; `main` reserva 60px abajo (44px de botón + 16px de margen).
- Marca en navegador y al compartir: favicon SVG adaptado al esquema del sistema, favicon PNG de 512×512 y Apple Touch Icon de 180×180 con el monograma en claro sobre tinta. La vista previa `og-image.png` (1200×630) conserva la paleta clara, el retrato circular, el monograma, el nombre, el rol y el dominio, en Work Sans.
- Descripciones completas; si hace falta recortar, `line-clamp: 3` en CSS, nunca `slice()+'...'`.
- Imágenes: WebP 1200x750 + `-600`, `width/height` explícitos, `loading="lazy"` salvo la primera; `alt` con el nombre del proyecto. Portadas IA marcadas «Imagen ilustrativa» en el pie del escenario.
- Objetivos táctiles ≥44px; contraste AA; foco visible `2px solid var(--accent)`.

## Prohibido
Degradados, glassmorphism, emojis como íconos, hero centrado + 3 tarjetas, sombras en tarjetas, chips/pills de colores, Inter, copy genérico, tarjetas anidadas, etiquetas en MAYÚSCULAS con tracking enorme.

## Decisión: avisos
- Un solo componente (`src/components/common/Notices.tsx`, `useNotices`). Fijo arriba a la derecha, debajo de la barra y por encima del asistente; una superficie con borde `--ink`, sin sombra. Los errores persisten hasta cerrarlos; los informativos se cierran a los 6 s.
- Cada aviso dice qué pasó y cómo seguir; nunca nombres de variables ni códigos.

## Decisión: stack de proyectos
- Lista en línea con salto de línea y separación de 6 × 14 px. Nombres a 14 px e íconos de marca a 16 px en `--muted`, sin viñetas, chips, fondos, bordes ni colores de marca.
- Máximo cinco tecnologías en destacados y cuatro en la lista compacta. Se comparte el catálogo de íconos con Tecnologías; los alias solo afectan la búsqueda. Si no hay un ícono de marca disponible, se muestra el nombre solo.
