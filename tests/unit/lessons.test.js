import { test } from 'node:test';
import assert from 'node:assert/strict';
import { LESSONS, allUnits } from '../../js/lessons.js';
import { normalizeData, checkAnswer, isCorrect } from '../../js/core.js';
import { TOPICS } from '../../js/topics.js';

test('Lerneinheiten sind vollständig und eindeutig', () => {
  const ids = new Set();
  for (const t of LESSONS) assert.ok(TOPICS.some(x => x.n === t.topic));
  for (const u of allUnits()) {
    assert.ok(!ids.has(u.id)); ids.add(u.id);
    assert.ok(u.text.length >= 3 && u.examples.length >= 2 && u.why.length >= 1 && u.task.points.length >= 3, u.id);
    assert.ok(u.questions.length >= 5, u.id);
    for (const q of u.questions) {
      assert.ok(!ids.has(q.id), q.id); ids.add(q.id);
      assert.equal(q.opts.length, 3, q.id);
      assert.equal(new Set([q.a, ...q.opts].map(s => s.toLowerCase())).size, 4, `${q.id}: Antworten doppelt`);
      if (!q.mcOnly) assert.ok(isCorrect(checkAnswer(q.a, [q.a, ...(q.alt || [])].join(' / '), 'en')), q.id);
      for (const o of q.opts) assert.ok(!isCorrect(checkAnswer(o, [q.a, ...(q.alt || [])].join(' / '), 'en')), `${q.id}: falsche Option zählt als richtig`);
    }
  }
});

test('Wissens-Lernstand übersteht Sicherung und Reparatur', () => {
  const d = normalizeData({ sets: [], know: { imm1: { box: 9, due: 5, seen: 1 }, 'bad key!': {} }, units: { 'us-guns': { done: 3, talks: [3, 'x', 7] }, x: 5 } });
  assert.deepEqual(d.know, { imm1: { box: 6, due: 5, seen: true, ok: 0, bad: 0 } });
  assert.deepEqual(d.units, { 'us-guns': { done: 3, talks: [3, 7] } });
  assert.deepEqual(normalizeData({}).know, {});
});
