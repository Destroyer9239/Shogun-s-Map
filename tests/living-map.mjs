import { chromium, expect } from '@playwright/test';
import { startTestServer } from '../scripts/lib/test-server.mjs';
const server = await startTestServer();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('shogun:tutorial', 'table-v2');
    const NativeAudio = window.Audio;
    window.Audio = class extends NativeAudio {
      constructor(...args) {
        super(...args);
        window.recording = this;
      }
    };
  });
  await page.goto(server.url);
  await page.locator('[data-era-choice="kamakura"]').click();
  await expect(page.locator('#era-picker')).toHaveValue('kamakura');
  await expect(page.locator('[data-era-choice="kamakura"]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.locator('#province-picker').selectOption('omi');
  expect(await page.locator('#selection-marker .wood-marker').count()).toBe(0);
  expect(await page.locator('.province-selection').getAttribute('d')).toBe(
    await page.locator('.province[data-id="omi"]').getAttribute('d'),
  );
  await page.screenshot({ path: 'test-results/living-map-selection.png' });
  await page.locator('#zoom-in').click({ clickCount: 5 });
  await expect(page.locator('#map-host')).toHaveClass(/zoom-near/);
  expect(
    await page
      .locator('.nearest-detail')
      .first()
      .evaluate((e) => getComputedStyle(e).opacity),
  ).toBe('0.8');
  await page.screenshot({ path: 'test-results/living-map-detail.png' });
  await page.locator('#reset-view').click();
  await page.locator('#era-picker').click();
  await page.screenshot({ path: 'test-results/themed-era-menu.png' });
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(page.locator('#era-picker')).toHaveValue('edo');
  await page.locator('#sound').click();
  await expect.poll(() => page.evaluate(() => window.recording.currentTime)).toBeGreaterThan(0.1);
  await page.locator('#scene-button').click();
  await expect(page.locator('#now-playing')).toContainText('Ishikari Lore');
  await page.evaluate(() => {
    window.recording.currentTime = window.recording.duration - 0.25;
  });
  await expect(page.locator('#now-playing')).toContainText('Finding Movement');
  await expect.poll(() => page.evaluate(() => window.recording.currentTime)).toBeGreaterThan(0.1);
  await page.locator('#music-setting').uncheck();
  expect(await page.evaluate(() => window.recording.paused)).toBe(true);
  await page.locator('#next-track').click();
  await expect(page.locator('#now-playing')).toContainText('Ishikari Lore');
  expect(await page.evaluate(() => window.recording.paused)).toBe(true);
  await page.locator('#music-setting').check();
  await expect.poll(() => page.evaluate(() => window.recording.paused)).toBe(false);
  await page.keyboard.press('Escape');
  await page.locator('#sound').click();
  expect(await page.evaluate(() => window.recording.paused)).toBe(true);
  await page.locator('#help').click();
  await page.screenshot({ path: 'test-results/tutorial-real-map.png' });
  expect(errors).toEqual([]);
  console.log(
    'PASS timeline, clipped selection, progressive details, keyboard menu, real ended playlist transition, skip, music pause and mute',
  );
} finally {
  await browser.close();
  await server.close();
}
