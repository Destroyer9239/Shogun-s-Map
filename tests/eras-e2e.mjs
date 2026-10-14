import { chromium, expect } from '@playwright/test';
import { eras, collections } from '../src/data/eras.js';
import fs from 'node:fs';
import { startTestServer } from '../scripts/lib/test-server.mjs';
fs.mkdirSync('test-results', { recursive: true });
const server = await startTestServer();
const browser = await chromium.launch();
const errors = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    timezoneId: 'America/Phoenix',
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  await page.clock.install({ time: new Date('2026-09-18T14:00:00Z') });
  await page.addInitScript(() => {
    localStorage.setItem('shogun:tutorial', 'table-v2');
    localStorage.setItem(
      'shogun:settings',
      JSON.stringify({ season: 'spring', motion: 'reduce', quality: 'full' }),
    );
    const NativeAudio = window.AudioContext;
    window.AudioContext = class extends NativeAudio {
      constructor(...args) {
        super(...args);
        window.testAudio = this;
        const analyser = this.createAnalyser();
        analyser.connect(this.destination);
        window.testAnalyser = analyser;
        const connect = AudioNode.prototype.connect;
        AudioNode.prototype.connect = function (target, ...rest) {
          return connect.call(
            this,
            target === window.testAudio.destination ? analyser : target,
            ...rest,
          );
        };
      }
    };
  });
  await page.goto(server.url);
  await expect(page.locator('.table-surface')).toHaveCount(0);
  await expect(page.locator('.table-props')).toHaveCount(0);
  await expect(page.locator('body')).not.toContainText('local time');
  await expect(page.locator('#save-status')).not.toBeVisible();
  async function place(id) {
    await page.locator('#province-picker').selectOption(id);
    await page.locator('#place-banner').click();
  }
  await place('satsuma');
  for (const [era, wrong] of [
    ['heian', 'higo'],
    ['kamakura', 'mutsu'],
    ['edo', 'dewa'],
  ]) {
    await page.locator('#era-picker').selectOption(era);
    await expect(page.locator('#guess-history li')).toHaveCount(0);
    await place(wrong);
  }
  await page.locator('#era-picker').selectOption('muromachi');
  await expect(page.locator('#guess-history')).toContainText('Satsuma');
  await page.locator('#era-picker').selectOption('heian');
  await expect(page.locator('#guess-history')).toContainText('Higo');
  await page.reload();
  await expect(page.locator('#era-picker')).toHaveValue('heian');
  await expect(page.locator('#guess-history li')).toHaveCount(1);
  console.log('PASS daily era isolation, returning and reload');
  await page.locator('#practice-mode').click();
  for (const era of eras) {
    await page.locator('#era-picker').selectOption(era.id);
    for (let index = 0; index < 30; index++) {
      await page.locator('#practice-puzzle').selectOption(String(index));
      await place(collections[era.id][index].answer);
      await expect(page.locator('#result')).toContainText('Found in 1 of 5 guesses.');
      await expect(page.locator('.winning .wood-marker')).toHaveAttribute(
        'data-marker-era',
        era.id,
      );
      if (index === 0)
        await page.screenshot({ path: `test-results/era-${era.id}-win.png`, fullPage: true });
    }
  }
  await page.locator('#era-picker').selectOption('heian');
  await page.locator('#practice-puzzle').selectOption('0');
  await expect(page.locator('#result')).toContainText('Byōdō-in');
  await page.locator('#daily-mode').click();
  await expect(page.locator('#guess-history li')).toHaveCount(1);
  console.log('PASS all 150 era journeys, period marker styles and practice isolation');
  await page.locator('#sound').click();
  await expect(page.locator('#sound')).toHaveAttribute('aria-pressed', 'true');
  const signal = () =>
    page.evaluate(() => {
      const a = window.testAnalyser,
        v = new Float32Array(a.fftSize);
      a.getFloatTimeDomainData(v);
      return Math.sqrt(v.reduce((sum, n) => sum + n * n, 0) / v.length);
    });
  // Full-length MP3 decoding can take longer on a cold, busy browser.
  await expect.poll(signal, { timeout: 20000 }).toBeGreaterThan(0.0001);
  await page.locator('#scene-button').click();
  await page.locator('#music-setting').uncheck();
  await page.locator('#effects-setting').check();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(1500);
  await expect.poll(signal).toBeLessThan(0.0001);
  await place('yamashiro');
  await expect.poll(signal, { intervals: [20, 40, 80] }).toBeGreaterThan(0.0001);
  await page.locator('#sound').click();
  await expect.poll(signal).toBeLessThan(0.0001);
  await page.locator('#sound').click();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(() => page.evaluate(() => window.testAudio.state)).toBe('suspended');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(() => page.evaluate(() => window.testAudio.state)).toBe('running');
  console.log('PASS music signal, separate marker sounds, mute and hidden-tab suspension');
  expect(errors).toEqual([]);
  await context.close();
} finally {
  await browser.close();
  await server.close();
}
