import { test, expect, seed, db } from './helpers.js';

const answerMap = page => page.evaluate(async () => {
  const { allUnits } = await import('./js/lessons.js');
  return Object.fromEntries(allUnits().flatMap(u => u.questions.map(q => [q.q, q.a])));
});
async function pickRight(page, map) {
  const q = (await page.locator('.q-text').innerText()).trim();
  await page.locator('.mc-grid .mc-opt', { hasText: map[q] }).first().click();
  await page.locator('[data-act=next]').click();
}

test('Lerneinheit komplett: raten, lesen, abfragen, laut erklären', async ({ page }) => {
  await seed(page);
  await page.goto('./#wissen/4');
  const map = await answerMap(page);
  await page.locator('a[href="#unit/us-guns"]').click();
  for (let i = 0; i < 3; i++) { await page.locator('.mc-opt').first().click(); await page.locator('[data-act=next]').click(); }
  await expect(page.getByText('Beispiele, die du nennen kannst')).toBeVisible();
  await page.locator('[data-act=toQuiz]').click();
  /* erste Frage absichtlich falsch: sie muss wiederkommen */
  const q1 = (await page.locator('.q-text').innerText()).trim();
  await page.locator('.mc-opt', { hasNotText: map[q1] }).first().click();
  await page.locator('[data-act=next]').click();
  while (await page.locator('.mc-grid').isVisible()) await pickRight(page, map);
  await page.locator('[data-act=reveal]').click();
  await page.locator('[data-act=nextWhy]').click();
  await expect(page.getByRole('heading', { name: 'Einheit geschafft' })).toBeVisible();
  const d = await db(page);
  expect(d.units['us-guns'].talks).toHaveLength(1);
  expect(Object.values(d.know).filter(k => k.bad === 1)).toHaveLength(1);
  expect(Object.values(d.know).filter(k => k.seen)).toHaveLength(6);
});

test('Fällige Fragen: Startseite zeigt sie, Wiederholung mit Schreiben', async ({ page }) => {
  await seed(page, { data: { settings: { hideInstall: true, area: 'en' }, units: { 'us-politics': { done: 1, talks: [1] } }, know: { pol1: { box: 2, due: 1, seen: true }, pol7: { box: 3, due: 1, seen: true } } } });
  await page.goto('./');
  await expect(page.locator('.know-due')).toContainText('2 Fragen');
  await expect(page.locator('.know-due')).toContainText('1 Sprechaufgabe');
  await page.locator('.know-due a').click();
  for (let i = 0; i < 2; i++) {
    if (await page.locator('#wi').isVisible()) { await page.locator('#wi').fill('270'); await page.locator('#wi').press('Enter'); }
    else await page.locator('.mc-opt', { hasText: 'Maine and Nebraska' }).click();
    await expect(page.locator('.fb-ok')).toBeVisible();
    await page.locator('[data-act=next]').click();
  }
  await expect(page.getByRole('heading', { name: 'Runde geschafft' })).toBeVisible();
  const d = await db(page);
  expect(d.know.pol1.box).toBe(3);
  expect(d.know.pol1.due).toBeGreaterThan(Date.now());
});

test('Schreiben: „Ich hatte recht“ zählt die Antwort als richtig', async ({ page }) => {
  await seed(page, { data: { units: { 'us-politics': { done: 1, talks: [1] } }, know: { pol2: { box: 2, due: 1, seen: true } } } });
  await page.goto('./#quiz/4');
  await page.locator('#wi').fill('one hundred');
  await page.locator('#wi').press('Enter');
  await page.locator('[data-act=override]').click();
  await expect(page.getByRole('heading', { name: 'Runde geschafft' })).toBeVisible();
  expect((await db(page)).know.pol2.box).toBe(3);
});

test('Sprechaufgabe: wird gespeichert und kommt später wieder', async ({ page }) => {
  await seed(page, { data: { units: { 'us-dream': { done: 1, talks: [1] } } } });
  await page.goto('./#wissen/4');
  await page.locator('a[href="#talk/us-dream"]').first().click();
  await page.locator('[data-act=go]').click();
  await expect(page.locator('#clock')).toHaveText(/[12]:\d\d/);
  await page.locator('[data-act=reveal]').click();
  await page.locator('[data-act=save]').click();
  await expect(page).toHaveURL(/#wissen\/4$/);
  expect((await db(page)).units['us-dream'].talks).toHaveLength(2);
  await expect(page.locator('.btn-block', { hasText: 'Sprechaufgabe' })).toHaveCount(0);
});

test('Wissens-Seiten passen auf 320 px', async ({ page }) => {
  await seed(page, { data: { units: { 'us-civil': { done: 1, talks: [1] } }, know: { cr1: { box: 2, due: 1, seen: true } } } });
  await page.setViewportSize({ width: 320, height: 568 });
  for (const r of ['wissen', 'wissen/4', 'unit/us-immigration', 'unit/us-civil/read', 'quiz/4', 'quiz/mix/extra', 'talk/us-civil', 'topic/4', 'unit/gibtsnicht', 'quiz/99']) {
    await page.goto(`./#${r}`);
    await expect(page.locator('#app header')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), r).toBeLessThanOrEqual(0);
  }
});
