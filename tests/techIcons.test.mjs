import assert from 'node:assert/strict'
import test from 'node:test'
import {
  SiCss3, SiDotnet, SiFirebase, SiHtml5, SiJavascript, SiLeaflet, SiMercadopago,
  SiMui, SiPandas, SiTailwindcss, SiTypescript, SiVuedotjs,
} from 'react-icons/si'
import { getTechIcons } from '../src/data/techIcons.ts'

const variants = [
  [SiFirebase, 'Firebase', ' firebase (Auth, Firestore, Hosting, Functions) ', 'Firebase Auth'],
  [SiTailwindcss, 'TailwindCSS', 'Tailwind CSS'],
  [SiMercadopago, 'Mercado Pago', 'MercadoPago'],
  [SiMui, 'Material UI', 'Material-UI'],
  [SiPandas, 'Pandas', 'pandas'],
  [SiVuedotjs, 'Vue 3', 'Vue'],
  [SiLeaflet, 'Leaflet.js', 'Leaflet'],
  [SiDotnet, '.NET 9', '.NET'],
  [SiHtml5, 'HTML5', 'HTML'],
  [SiCss3, 'CSS3', 'CSS'],
]

for (const [icon, ...names] of variants) {
  test(`usa el mismo icono para ${names.join(' / ')}`, () => {
    for (const name of names) assert.deepEqual(getTechIcons(name), [icon])
  })
}

test('conserva los dos iconos del grupo JavaScript / TypeScript', () => {
  assert.deepEqual(getTechIcons('JavaScript / TypeScript'), [SiJavascript, SiTypescript])
})

test('no asigna un icono genérico a una tecnología sin marca disponible', () => {
  assert.equal(getTechIcons('Django REST Framework'), undefined)
  assert.equal(getTechIcons('Web Crypto API'), undefined)
  assert.equal(getTechIcons('constructor'), undefined)
})