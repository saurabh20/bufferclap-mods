import { test, expect } from 'claude-code/testing'
import { STAGES, SECTIONS, CHECKLISTS } from './register'

test('playbook content is complete', async () => {
  expect(STAGES.length).toBe(12)
  expect(SECTIONS.length).toBeGreaterThan(5)
})

test('every stage has a checklist', async () => {
  expect(CHECKLISTS.length).toBe(STAGES.length)
  for (const list of CHECKLISTS) expect(list.length).toBeGreaterThan(2)
})
