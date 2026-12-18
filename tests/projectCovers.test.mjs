import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { projectCovers } from '../src/data/projectCovers.ts'

const COVERS_DIR = path.resolve(import.meta.dirname, '../public/assets/projects')

test('cada portada WebP existente conserva una asociación por ID y una variante liviana de 600w', () => {
  const files = fs.readdirSync(COVERS_DIR).filter((name) => name.endsWith('.webp') && !name.endsWith('-600.webp'))
  const covers = Object.values(projectCovers)
  assert.deepEqual(covers.map(({ file }) => `${file}.webp`).sort(), files.sort())
  for (const [id, { file }] of Object.entries(projectCovers)) {
    assert.match(id, /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/)
    for (const name of [`${file}.webp`, `${file}-600.webp`]) {
      const { size } = fs.statSync(path.join(COVERS_DIR, name))
      assert.ok(size > 0 && size < 120 * 1024, `Tamaño fuera de rango para ${name}: ${size}B`)
    }
  }
})

test('las portadas ilustrativas conservan su marca', () => {
  const illustrated = Object.values(projectCovers).filter((cover) => cover.illustrative).map(({ file }) => file)
  assert.deepEqual(illustrated.sort(), [
    'aesfron', 'api-de-logistica', 'audiotext', 'dashboard-de-operaciones-de-seguridad',
    'forgotten-objects-system', 'gestion-de-polizas', 'gestorcoc-v2-0', 'payalert-saas',
    'sentinel-compliance-engine', 'spin-predictor', 'traductor-de-pdf', 'voxnote-ai-movil',
  ])
})
