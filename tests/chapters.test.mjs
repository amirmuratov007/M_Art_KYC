import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { languageRoutePairs } from '../lib/languageRoutes.mjs'
import { selectScene } from '../lib/chapters.mjs'

test('localized chapters share the same scene and timing', () => {
  for (const [ru, en] of languageRoutePairs) {
    if (ru === '/') continue
    const scene = selectScene(ru)
    assert.deepEqual(scene, selectScene(en.split('?')[0]), ru)
    assert.ok(existsSync(new URL('../public/watch-' + scene.sheet + '.webp', import.meta.url)), ru)
  }
  assert.deepEqual(selectScene('/cases/kontragent-180m'), selectScene('/cases-en/counterparty-180m-contract'))
})

test('chapters distinguish the subject and the action within a subject', () => {
  const cases = [
    ['/proverka-kandidata-na-rukovodyashchuyu-dolzhnost', 'king', 'detail'],
    ['/proverka-investora', 'king', 'network'],
    ['/internal-investigations', 'print', 'evidence'],
    ['/proverka-postavshchika-iz-kitaya', 'ship', 'voyage'],
    ['/proverka-zakupok', 'ship', 'inventory'],
    ['/proverka-podryadchika', 'ship', 'beacons'],
    ['/proverka-sobstvennika-avtomobilya', 'road', 'detail']
  ]
  for (const [route, subject, action] of cases) {
    const scene = selectScene(route)
    assert.equal(scene.subject, subject, route)
    assert.equal(scene.action, action, route)
  }
})
