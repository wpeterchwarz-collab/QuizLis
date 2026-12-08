import { test, expect, seed, db } from './helpers.js';

test('Englisch-Bereich: Dateien laden, doppelte überspringen, Italienisch bleibt getrennt', async ({ page }) => {
  await seed(page);
  await page.goto('./');
  await page.getByRole('button', { name: 'Englisch' }).click();
  await expect(page.locator('.set-tile')).toHaveCount(0);
  const files = [1, 2].map(n => ({ name: `Vokabeln Topic ${n} Test.txt`, mimeType: 'text/plain', buffer: Buffer.from('drought\tDürre\nto influence sb/sth\tjdn/etw beeinflussen\n') }));
  await page.locator('#h-files').setInputFiles(files);
  await expect(page.locator('.set-tile')).toHaveCount(2);
  await page.locator('#h-files').setInputFiles(files);
  await expect(page.locator('.set-tile')).toHaveCount(2);
  expect((await db(page)).sets.find(s => s.title === 'Topic 1 Test').termLang).toBe('en');
  await page.reload();
  await expect(page.locator('.set-tile')).toHaveCount(2);
  await page.getByRole('button', { name: 'Italienisch' }).click();
  await expect(page.locator('.set-tile')).toHaveCount(1);
});

test('Themenkarten, Monolog und Dialog für alle Themen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('./');
  for (const mode of ['topic', 'monolog', 'dialog']) {
    await page.goto(`./#${mode}`);
    await expect(page.locator('.set-tile')).toHaveCount(8);
    for (let n = 1; n <= 8; n++) {
      await page.goto(`./#${mode}/${n}`);
      await expect(page.locator('.topbar-title')).toContainText(`${n}`);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${mode}/${n}`).toBeLessThanOrEqual(0);
    }
  }
});

test('Monolog: Notizen bleiben, Uhr läuft, Selbstcheck', async ({ page }) => {
  await page.goto('./#monolog/2');
  await page.locator('[data-act=prep]').click();
  await expect(page.locator('#clock')).toHaveText(/1[45]:\d\d/);
  await page.locator('#notes').fill('privacy');
  await page.locator('[data-act=speakNow]').click();
  await expect(page.locator('#notes')).toHaveValue('privacy');
  await expect(page.locator('#clock')).toHaveText(/[45]:\d\d/);
  await page.locator('[data-act=finish]').click();
  await expect(page.getByRole('heading', { name: 'Selbstcheck' })).toBeVisible();
});

test('Monolog: Aufnahme anhören', async ({ page }) => {
  await page.addInitScript(() => {
    navigator.mediaDevices.getUserMedia = async () => ({ getTracks: () => [{ stop() {} }] });
    window.MediaRecorder = class { constructor() { this.state = 'inactive'; this.mimeType = 'audio/webm'; } start() { this.state = 'recording'; } stop() { this.state = 'inactive'; setTimeout(() => { this.ondataavailable({ data: new Blob(['x']) }); this.onstop(); }, 20); } };
  });
  await page.goto('./#monolog/1');
  await page.locator('[data-act=speakNow]').click();
  await page.locator('[data-act=record]').click();
  await expect(page.locator('[data-act=record]')).toContainText('stoppen');
  await page.locator('[data-act=finish]').click();
  await expect(page.locator('audio.player')).toBeVisible();
});

test('Dialog: Gegenargumente kommen von der anderen Seite', async ({ page }) => {
  await page.goto('./#dialog/6');
  await page.locator('[data-act=start]').click();
  await page.locator('[data-act=help]').click();
  const mine = await page.locator('ul.steps li').allInnerTexts();
  for (let i = 0; i < 3; i++) {
    expect(mine).not.toContain(await page.locator('#partner').innerText());
    await page.locator('[data-act=next]').click();
  }
  await expect(page.locator('#partner')).toContainText('conclusion');
});
