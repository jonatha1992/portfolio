import assert from 'node:assert/strict'
import test from 'node:test'
import { readPreference, savePreference } from '../src/lib/preferences.ts'

const withStorage = (storage, run) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get: storage })
  try {
    run()
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  }
}

test('guarda y lee la preferencia', () => {
  const data = new Map()
  withStorage(() => ({ getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }), () => {
    assert.equal(savePreference('k', 'en'), true)
    assert.equal(readPreference('k'), 'en')
  })
})

test('con el almacenamiento bloqueado no lanza e informa que no se guardó', () => {
  withStorage(() => { throw new Error('SecurityError') }, () => {
    assert.equal(savePreference('k', 'en'), false)
    assert.equal(readPreference('k'), null)
  })
})
