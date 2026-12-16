import assert from 'node:assert/strict'
import test from 'node:test'
import { displayTitle, featuredProjectTitles, firstSentence, hostOf, splitFeatured, topStack } from '../src/data/projectPresentation.ts'

const project = (title) => ({ title, role: '', period: '', summary: '', highlights: [], stack: [] })

test('splitFeatured conserva el orden de destacados y no pierde ni duplica proyectos', () => {
  const titles = ['Tutor-Mate', ...[...featuredProjectTitles].reverse(), 'Home Server']
  const projects = titles.map(project)
  const { featured, rest } = splitFeatured(projects)
  assert.deepEqual(featured.map((item) => item.title), [...featuredProjectTitles])
  assert.deepEqual(rest.map((item) => item.title), ['Tutor-Mate', 'Home Server'])
  assert.equal(featured.length + rest.length, projects.length)
})

test('splitFeatured ignora destacados ausentes', () => {
  const { featured, rest } = splitFeatured([project('MatchAnalyzer'), project('Otro')])
  assert.deepEqual(featured.map((item) => item.title), ['MatchAnalyzer'])
  assert.deepEqual(rest.map((item) => item.title), ['Otro'])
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
