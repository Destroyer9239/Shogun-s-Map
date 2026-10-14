import { chromium, expect } from '@playwright/test';
import fs from 'node:fs';
import { puzzles } from '../src/data/puzzles.js';
import { startTestServer } from '../scripts/lib/test-server.mjs';

fs.mkdirSync('test-results', { recursive: true });
const server = await startTestServer();
const browser = await chromium.launch();
const errors = [];
try {
  for (const [width, height] of [
    [1440, 900],
    [1280, 720],
    [820, 1180],
    [390, 844],
    [320, 740],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      timezoneId: 'America/Phoenix',
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    await page.clock.install({ time: new Date('2026-09-18T15:00:00Z') });
    await page.addInitScript(() => {
      localStorage.setItem('shogun:tutorial', 'table-v2');
      localStorage.setItem(
        'shogun:settings',
        JSON.stringify({ season: 'spring', time: 'night', motion: 'system', quality: 'auto' }),
      );
    });
    await page.goto(server.url);
    await expect(page.locator('body')).toHaveAttribute('data-time', 'morning');
    await page.waitForFunction(() =>
      document.querySelector('#landscape').style.backgroundImage.includes('spring'),
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    for (const selector of ['.parchment', '.clue-scroll', '#place-banner', '.journey-bar']) {
      const box = await page.locator(selector).boundingBox();
      expect(box.x, `${selector} left at ${width}`).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, `${selector} right at ${width}`).toBeLessThanOrEqual(width);
    }
    await expect(page.locator('.table-surface')).toHaveCount(0);
    if (width > 820) {
      const map = await page.locator('.parchment').boundingBox();
      expect(map.y).toBeGreaterThan(height * 0.32);
      expect(map.y + map.height).toBeLessThan(height + 30);
    }
    await page.screenshot({ path: `test-results/table-${width}.png`, fullPage: true });
    await page.locator('#help').click();
    await page.screenshot({ path: `test-results/tutorial-${width}.png`, fullPage: true });
    await page.keyboard.press('Escape');
    if (width === 1440) {
      await page.locator('#practice-mode').click();
      for (let index = 0; index < puzzles.length; index++) {
        await page.locator('#practice-puzzle').selectOption(String(index));
        await page.locator('#province-picker').selectOption(puzzles[index].answer);
        await page.locator('#place-banner').click();
        await expect(page.locator('#result')).toContainText('Found in 1 of 5 guesses.');
      }
    }
    await context.close();
    console.log(`PASS tabletop alignment and tutorial at ${width} × ${height}`);
  }
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(server.url);
  await expect(page.locator('body')).toHaveClass(/opening/);
  await expect(page.locator('#modal')).not.toBeVisible();
  await page.screenshot({ path: 'test-results/arrival-start.png' });
  await expect(page.locator('#modal')).toBeVisible({ timeout: 5000 });
  await expect(page.locator('body')).not.toHaveClass(/opening/);
  await page.keyboard.press('Escape');
  await page.locator('#scene-button').click();
  await page.locator('#replay-opening').click();
  await expect(page.locator('#skip-intro')).toBeVisible();
  await page.locator('#skip-intro').click();
  await expect(page.locator('body')).not.toHaveClass(/opening/);
  await expect(page.locator('#modal')).not.toBeVisible();
  await page.locator('#scene-button').click();
  await page.locator('#motion-setting').selectOption('reduce');
  await page.locator('#replay-opening').click();
  await expect(page.locator('body')).not.toHaveClass(/opening/);
  console.log('PASS camera arrival, tutorial sequencing, skip, replay and reduced motion');
  await context.close();
  expect(errors).toEqual([]);
} finally {
  await browser.close();
  await server.close();
}
