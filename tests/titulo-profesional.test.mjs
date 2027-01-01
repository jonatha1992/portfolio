import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { profileContentEn } from '../src/data/content.en.ts'
import { profileContentEs } from '../src/data/content.es.ts'

const titulo = /data engineer|ingenier[oa] de datos/i

test('el sitio no presenta el título Data Engineer y conserva ETL como habilidad', () => {
  for (const perfil of [profileContentEs, profileContentEn]) {
    assert.doesNotMatch(JSON.stringify(perfil), titulo)
    assert.ok(perfil.skills.some(grupo => grupo.items.includes('ETL/ELT')))
  }
  for (const archivo of ['index.html', 'src/i18n/ui.es.ts', 'src/i18n/ui.en.ts']) {
    assert.doesNotMatch(readFileSync(new URL(`../${archivo}`, import.meta.url), 'utf8'), titulo)
  }
})
