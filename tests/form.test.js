import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validateRoutine } from '../src/lib/routine.js'
import { CASES } from './cases.js'

for (const { name, form, ok } of CASES) {
  test(`폼: ${name} → ${ok ? '통과' : '안내'}`, () => {
    const errors = validateRoutine(form)
    assert.equal(Object.keys(errors).length === 0, ok, JSON.stringify(errors))
  })
}

test('폼: 긴 줄이 몇 번째인지 알려 준다', () => {
  const form = { ...CASES[0].form, steps: `짧은 줄\n${'가'.repeat(301)}` }
  assert.match(validateRoutine(form).steps, /2번째 줄이 301자/)
})
