import assert from 'node:assert/strict'
import test from 'node:test'
import snapshot from '../src/data/projects.json' with { type: 'json' }
import { displayTitle, featuredProjectIds, firstSentence, hostOf, splitFeatured, topStack } from '../src/data/projectPresentation.ts'
import { getPortfolioProjects } from '../src/services/projects.ts'

const expectedFeatured = [
  ['MatchAnalyzer', 'matchanalyzer', false],
  ['Control Apps', 'control-apps', false],
  ['KINETIQ PRO', 'kinetiq-pro', false],
  ['Huellitas Felices', 'huellitas-felices', false],
  ['PayAlert', 'payalert-saas', true],
  ['GestorCOC v2.0', 'gestorcoc-v2-0', true],
]

for (const locale of ['es', 'en']) {
  test(`los seis destacados de ${locale} resuelven en orden con su portada local`, () => {
    const projects = getPortfolioProjects(locale)
    const { featured, rest } = splitFeatured([...projects].reverse())
    assert.deepEqual(featured.map((project) => [displayTitle(project.title), project.media?.src, project.media?.illustrative]),
      expectedFeatured.map(([title, file, illustrative]) => [title, `/assets/projects/${file}.webp`, illustrative]))
    assert.equal(featured.length + rest.length, projects.length)
    assert.equal(new Set([...featured, ...rest].map(({ id }) => id)).size, projects.length)
  })
}

test('renombrar un proyecto de origen no cambia su portada ni lo quita de destacados', (t) => {
  const record = snapshot.projects.es.find(({ id }) => id === featuredProjectIds[0])
  const original = record.titulo
  t.after(() => { record.titulo = original })
  record.titulo = 'Nombre nuevo sin relación con el anterior'
  const projects = getPortfolioProjects('es')
  const { featured } = splitFeatured(projects)
  assert.equal(featured[0].id, record.id)
  assert.equal(featured[0].title, record.titulo)
  assert.equal(featured[0].media?.src, '/assets/projects/matchanalyzer.webp')
})

test('splitFeatured ignora destacados ausentes incluso si otro proyecto tiene su mismo título', () => {
  const { featured, rest } = splitFeatured([{ id: 'otro', title: 'MatchAnalyzer' }])
  assert.deepEqual(featured, [])
  assert.deepEqual(rest.map((item) => item.id), ['otro'])
})

test('displayTitle corta el subtítulo después de guion o raya', () => {
  assert.equal(displayTitle('PayAlert SaaS - Gestión de Flujo de Caja'), 'PayAlert SaaS')
  assert.equal(displayTitle('Showroom Isabella — Tienda de Ropa Online'), 'Showroom Isabella')
  assert.equal(displayTitle('GestorCOC v2.0'), 'GestorCOC v2.0')
  assert.equal(displayTitle('Tutor-Mate'), 'Tutor-Mate')
})

test('firstSentence devuelve la primera oración completa sin puntos suspensivos', () => {
  assert.equal(firstSentence('Primera frase. Segunda frase.'), 'Primera frase.')
  assert.equal(firstSentence('Una sola frase sin punto'), 'Una sola frase sin punto')
  assert.equal(firstSentence('Sistema para COC (Registros Fílmicos).'), 'Sistema para COC (Registros Fílmicos).')
})

test('hostOf devuelve el dominio sin www y undefined ante una URL inválida', () => {
  assert.equal(hostOf('https://www.matchanalyzer.com.ar/x'), 'matchanalyzer.com.ar')
  assert.equal(hostOf('no es url'), undefined)
})

test('topStack limita a 5, descarta vacíos y no deja separador inicial', () => {
  assert.equal(topStack(['', 'A', ' B ', 'C', 'D', 'E', 'F']), 'A · B · C · D · E')
  assert.equal(topStack([]), '')
})
