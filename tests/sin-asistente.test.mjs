import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const raiz = fileURLToPath(new URL('..', import.meta.url))
const integracionIA = /portfolioAgent|chatAgent|assistant-(?:button|shell|height|margin|space)|--notice-room|VITE_(?:AI|GEMINI|OPEN_?ROUTER|GROQ|OPENAI)_|(?:generativelanguage\.googleapis\.com|api\.(?:openai|groq)\.com|openrouter\.ai\/api)|\/chat\/completions|:generateContent/i

test('el portfolio no incluye el asistente ni integraciones con proveedores de IA', () => {
  const fuentes = readdirSync(join(raiz, 'src'), { recursive: true })
    .filter(archivo => /\.[cm]?[jt]sx?$|\.css$/.test(archivo))
    .map(archivo => join('src', archivo))
  const coincidencias = [...fuentes, 'index.html', 'vite.config.ts']
    .filter(archivo => integracionIA.test(archivo) || integracionIA.test(readFileSync(join(raiz, archivo), 'utf8')))
    .sort()
  assert.deepEqual(coincidencias, [])
})
