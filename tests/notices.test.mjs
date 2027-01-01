import assert from 'node:assert/strict'
import test from 'node:test'
import { addNotice, removeNotice } from '../src/lib/notices.ts'

const notice = (id, message, tone = 'error') => ({ id, message, tone })

test('un aviso repetido reemplaza al anterior en lugar de apilarse', () => {
  const list = addNotice(addNotice([], notice('a', 'uno')), notice('a', 'dos'))
  assert.deepEqual(list, [notice('a', 'dos')])
})

test('avisos distintos conviven y cerrar uno deja el resto sin modificar la entrada', () => {
  const list = addNotice(addNotice([], notice('a', 'uno')), notice('b', 'dos', 'info'))
  assert.deepEqual(removeNotice(list, 'a'), [notice('b', 'dos', 'info')])
  assert.equal(list.length, 2)
  assert.deepEqual(removeNotice(list, 'inexistente'), list)
})
