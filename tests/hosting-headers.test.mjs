import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8')
const { hosting } = JSON.parse(await read('firebase.json'))
const global = Object.fromEntries(hosting.headers.find((h) => h.source === '**').headers.map((h) => [h.key, h.value]))

test('the whole site is served with security headers', () => {
  for (const key of ['Strict-Transport-Security', 'X-Frame-Options', 'X-Content-Type-Options', 'Referrer-Policy']) assert.ok(global[key], key)
})

test('the CSP only runs own scripts and the page has none inline', async () => {
  const scriptSrc = global['Content-Security-Policy'].split('; ').find((d) => d.startsWith('script-src '))
  assert.equal(scriptSrc, "script-src 'self'")
  assert.doesNotMatch(await read('index.html'), /<script>/)
})
