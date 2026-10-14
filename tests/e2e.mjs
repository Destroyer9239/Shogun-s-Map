import { chromium, expect } from '@playwright/test';
import fs from 'node:fs';
import { startTestServer } from '../scripts/lib/test-server.mjs';
const server = await startTestServer();
const browser = await chromium.launch();
const root = server.url;
const errors = [],
  results = [];
fs.mkdirSync('test-results', { recursive: true });
async function context({ tutorial = true, storage = true, images = true, mobile = false } = {}) {
  const c = await browser.newContext({
    viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    timezoneId: 'America/Phoenix',
  });
  const p = await c.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  await p.clock.install({ time: new Date('2026-09-18T00:00:00Z') });
  await p.addInitScript(
    ({ tutorial, storage }) => {
      if (!storage) {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new DOMException('Blocked', 'SecurityError');
          },
        });
        return;
      }
      if (tutorial) localStorage.setItem('shogun:tutorial', 'table-v2');
      if (!localStorage.getItem('shogun:settings'))
        localStorage.setItem(
          'shogun:settings',
          JSON.stringify({ season: 'spring', motion: 'system', quality: 'auto' }),
        );
    },
    { tutorial, storage },
  );
  if (!images) await p.route('**/*.webp', (r) => r.abort());
  await p.goto(root);
  return { c, p };
}
/** Walk the four-step rehearsal, which never touches daily or practice saves. */
async function tutorial(p) {
  await p.locator('#tutorial-next').click();
  await p.locator('#tutorial-province').click();
  await p.locator('#tutorial-next').click();
  await p.locator('#tutorial-place').click();
  await p.locator('#tutorial-next').click();
  await p.locator('#begin').click();
}
async function choose(p, id) {
  await p.locator('#province-picker').selectOption(id);
}
async function place(p, id) {
  await choose(p, id);
  await p.locator('#place-banner').click();
}
async function check(name, fn) {
  try {
    await fn();
    results.push({ name, status: 'passed' });
    console.log('PASS', name);
  } catch (e) {
    results.push({ name, status: 'failed', error: e.message });
    console.error('FAIL', name, e.message);
    throw e;
  }
}
try {
  await check(
    'first visit, interactive tutorial, source spoiler protection, local lighting',
    async () => {
      const { c, p } = await context({ tutorial: false });
      await expect(p.locator('#modal')).toBeVisible();
      await expect(p.locator('#modal-title')).toHaveText('A place to pause.');
      await tutorial(p);
      await expect(p.locator('#modal')).not.toBeVisible();
      await expect(p.locator('#remaining')).toHaveText('5 banners remaining');
      await p.locator('#about').click();
      await expect(p.locator('#modal-content')).toContainText('unlock at the end');
      await p.keyboard.press('Escape');
      // Lighting follows the computer clock, so there is no light preference to set.
      await p.locator('#scene-button').click();
      await expect(p.locator('#time-setting')).toHaveCount(0);
      await p.keyboard.press('Escape');
      await expect(p.locator('body')).toHaveAttribute('data-season', 'spring');
      await expect(p.locator('body')).toHaveAttribute('data-time', 'evening');
      await p.waitForFunction(() =>
        document.querySelector('#landscape').style.backgroundImage.includes('spring'),
      );
      await p.screenshot({ path: 'test-results/spring-desktop.png', fullPage: true });
      await c.close();
    },
  );
  await check(
    'map and keyboard inspection are free; wrong guess, duplicate, bearing and persistence',
    async () => {
      const { c, p } = await context();
      await p.locator('[data-id="satsuma"].province').focus();
      await p.keyboard.press('Enter');
      await expect(p.locator('#province-picker')).toHaveValue('satsuma');
      await expect(p.locator('#remaining')).toHaveText('5 banners remaining');
      await p.locator('#place-banner').click();
      await expect(p.locator('#remaining')).toHaveText('4 banners remaining');
      await expect(p.locator('#feedback')).toContainText('northeast');
      await expect(p.locator('#clue-label')).toContainText('02');
      await expect(p.locator('#place-banner')).toBeDisabled();
      await expect(p.locator('#guess-history li')).toHaveCount(1);
      await p.reload();
      await expect(p.locator('#guess-history li')).toHaveCount(1);
      await choose(p, 'satsuma');
      await expect(p.locator('#place-banner')).toBeDisabled();
      await place(p, 'higo');
      await expect(p.locator('#guess-history li')).toHaveCount(2);
      await place(p, 'yamashiro');
      await expect(p.locator('#result')).toContainText('Found in 3 of 5 guesses');
      await expect(p.locator('.province.answer')).toHaveAttribute('data-id', 'yamashiro');
      await expect(p.locator('.banner')).toHaveCount(3);
      await expect(p.locator('#selection-controls')).not.toBeVisible();
      await p.locator('#result-sources').click();
      await expect(p.locator('#modal-content')).toContainText('Yamashiro');
      await expect(p.locator('#modal-content a[href*="688"]')).toHaveCount(1);
      await p.keyboard.press('Escape');
      await p.evaluate(() =>
        Object.defineProperty(navigator, 'clipboard', {
          value: { writeText: () => Promise.reject(new Error('denied')) },
          configurable: true,
        }),
      );
      await p.locator('#share').click();
      await expect(p.locator('#share-text')).toHaveValue(/3\/5/);
      await expect(p.locator('#share-text')).not.toHaveValue(/Yamashiro/);
      await p.screenshot({ path: 'test-results/victory.png', fullPage: true });
      await p.reload();
      await expect(p.locator('#result')).toContainText('Found in 3 of 5 guesses');
      await c.close();
    },
  );
  await check('five failures, practice isolation, switching puzzles and restarting', async () => {
    const { c, p } = await context();
    await place(p, 'satsuma');
    await p.locator('#practice-mode').click();
    for (const id of ['aki', 'kii', 'ise', 'omi', 'mutsu']) await place(p, id);
    await expect(p.locator('#result')).toContainText('Five banners placed');
    await expect(p.locator('#result')).toContainText('Yamashiro');
    await expect(p.locator('#share')).toContainText('practice');
    await p.locator('#daily-mode').click();
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await expect(p.locator('#remaining')).toContainText('4');
    await p.locator('#practice-mode').click();
    await expect(p.locator('#result')).toBeVisible();
    await p.locator('#practice-puzzle').selectOption('1');
    await expect(p.locator('#remaining')).toContainText('5');
    await place(p, 'omi');
    await expect(p.locator('#result')).toContainText('Found in 1');
    await p.locator('#restart-practice').click();
    await expect(p.locator('#remaining')).toContainText('5');
    await expect(p.locator('#result')).not.toBeVisible();
    await p.reload();
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await c.close();
  });
  await check('JST midnight rollover in an open tab', async () => {
    const { c, p } = await context();
    await place(p, 'satsuma');
    await p.clock.setSystemTime(new Date('2026-09-18T15:00:01Z'));
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(p.locator('#puzzle-date')).toContainText('2026-09-19');
    await expect(p.locator('#puzzle-title')).toHaveText('The water at the center');
    await expect(p.locator('#remaining')).toContainText('5');
    const old = await p.evaluate(() =>
      JSON.parse(localStorage.getItem('shogun:1450-v2-30:2026-09-18')),
    );
    expect(old.guesses).toEqual(['satsuma']);
    await c.close();
  });
  await check(
    'scene controls, all seasons and light treatments, reduced motion, sound',
    async () => {
      const { c, p } = await context();
      await p.locator('#scene-button').click();
      for (const season of ['summer', 'autumn', 'winter', 'spring']) {
        await p.locator('#season-setting').selectOption(season);
        await expect(p.locator('body')).toHaveAttribute('data-season', season);
        await p.waitForFunction(
          (s) => document.querySelector('#landscape').style.backgroundImage.includes(s),
          season,
        );
      }
      // There is no light selector; the scene grades itself from the local clock.
      await expect(p.locator('#time-setting')).toHaveCount(0);
      for (const [utc, time] of [
        ['2026-09-18T14:00:00Z', 'morning'],
        ['2026-09-18T20:00:00Z', 'afternoon'],
        ['2026-09-19T01:00:00Z', 'evening'],
        ['2026-09-19T06:00:00Z', 'night'],
      ]) {
        await p.clock.setSystemTime(new Date(utc));
        await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
        await expect(p.locator('body')).toHaveAttribute('data-time', time);
      }
      await p.locator('#motion-setting').selectOption('reduce');
      await p.locator('#quality-setting').selectOption('light');
      await p.keyboard.press('Escape');
      await expect(p.locator('body')).toHaveClass(/reduce-motion/);
      await expect(p.locator('#particles')).not.toBeVisible();
      await p.waitForFunction(() =>
        document.querySelector('#landscape').style.backgroundImage.includes('small'),
      );
      await p.locator('#sound').click();
      await expect(p.locator('#sound')).toHaveAttribute('aria-pressed', 'true');
      await p.locator('#sound').click();
      await expect(p.locator('#sound')).toHaveAttribute('aria-pressed', 'false');
      await c.close();
    },
  );
  await check('mobile layout, small province selection, zoom, reset and focus', async () => {
    const { c, p } = await context({ mobile: true });
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await expect(p.locator('#mobile-clue')).toBeVisible();
    await p.locator('#zoom-in').click();
    await expect(p.locator('#map-host')).toHaveAttribute('data-zoom', '1.4');
    await p.locator('#reset-view').click();
    await expect(p.locator('#map-host')).toHaveAttribute('data-zoom', '1.0');
    await choose(p, 'iki');
    await expect(p.locator('.province.selected')).toHaveAttribute('data-id', 'iki');
    await expect(p.locator('#place-banner')).toBeEnabled();
    await p.locator('#place-banner').focus();
    await p.keyboard.press('Enter');
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await p.evaluate(() => {
      document.activeElement?.blur();
      window.scrollTo(0, 0);
    });
    await p.screenshot({ path: 'test-results/mobile.png', fullPage: true });
    await c.close();
  });
  await check('blocked scene assets leave the game playable', async () => {
    const { c, p } = await context({ images: false });
    await expect(p.locator('body')).toHaveClass(/asset-fallback/);
    await place(p, 'yamashiro');
    await expect(p.locator('#result')).toContainText('Found in 1');
    await c.close();
  });
  await check('blocked local storage preserves the current tab’s guesses', async () => {
    const { c, p } = await context({ storage: false });
    await tutorial(p);
    await place(p, 'satsuma');
    await place(p, 'higo');
    await expect(p.locator('#guess-history li')).toHaveCount(2);
    await p.locator('#practice-mode').click();
    await place(p, 'aki');
    await p.locator('#daily-mode').click();
    await expect(p.locator('#guess-history li')).toHaveCount(2);
    await place(p, 'yamashiro');
    await expect(p.locator('#result')).toContainText('Found in 3');
    await c.close();
  });
  await check('pointer inspection, drag pan, and stable banner rendering', async () => {
    const { c, p } = await context();
    // Labels are now placed by transform, so take the drawn box rather than x/y.
    const box = await p.locator('.province-name[data-id="satsuma"]').boundingBox();
    const point = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await p.mouse.click(point.x, point.y);
    await expect(p.locator('#province-picker')).toHaveValue('satsuma');
    await expect(p.locator('#remaining')).toContainText('5');
    await p.locator('#place-banner').click();
    const banner = await p.locator('.banner').elementHandle();
    await choose(p, 'higo');
    await p.locator('[data-clue="0"]').click();
    expect(await banner.evaluate((el) => el.isConnected)).toBe(true);
    // Panning redraws the SVG viewport instead of scaling a camera group.
    const svg = p.locator('#province-map');
    const before = await svg.getAttribute('viewBox');
    await p.locator('#zoom-in').click();
    await p.mouse.move(point.x, point.y);
    await p.mouse.down();
    await p.mouse.move(point.x + 40, point.y - 25, { steps: 5 });
    await p.mouse.up();
    expect(await svg.getAttribute('viewBox')).not.toBe(before);
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await p.locator('#reset-view').click();
    await expect(svg).toHaveAttribute('viewBox', before);
    await place(p, 'yamashiro');
    const result = await p.locator('.victory-seal').elementHandle();
    await p.locator('[data-clue="0"]').click();
    expect(await result.evaluate((el) => el.isConnected)).toBe(true);
    await c.close();
  });
  await check('two tabs share daily progress without practice overwriting it', async () => {
    const { c, p } = await context();
    const other = await c.newPage();
    await other.clock.install({ time: new Date('2026-09-18T00:00:00Z') });
    await other.goto(root);
    await place(p, 'satsuma');
    await expect(other.locator('#guess-history li')).toHaveCount(1);
    await other.locator('#practice-mode').click();
    await place(p, 'higo');
    await other.locator('#daily-mode').click();
    await expect(other.locator('#guess-history li')).toHaveCount(2);
    await place(other, 'yamashiro');
    await expect(p.locator('#result')).toContainText('Found in 3');
    await c.close();
  });
  await check('tablet and school-laptop layouts retain usable controls', async () => {
    const { c, p } = await context();
    for (const [width, height] of [
      [768, 1024],
      [1366, 768],
    ]) {
      await p.setViewportSize({ width, height });
      expect(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(p.locator('#province-picker')).toBeVisible();
      await choose(p, 'yamashiro');
      await expect(p.locator('#place-banner')).toBeEnabled();
      await p.screenshot({ path: 'test-results/layout-' + width + '.png', fullPage: true });
    }
    await c.close();
  });
  await check('all thirty practice journeys, final day, next-cycle rollover', async () => {
    const { c, p } = await context();
    await p.locator('#practice-mode').click();
    await expect(p.locator('#practice-puzzle option')).toHaveCount(30);
    await p.locator('#practice-puzzle').selectOption('29');
    await expect(p.locator('#journey-number')).toHaveText('JOURNEY 30 / 30');
    await place(p, 'satsuma');
    await expect(p.locator('#result')).toContainText('Found in 1');
    await p.locator('#daily-mode').click();
    await p.clock.setSystemTime(new Date('2026-10-17T00:00:00Z'));
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(p.locator('#journey-number')).toHaveText('JOURNEY 30 / 30');
    await p.clock.setSystemTime(new Date('2026-10-18T00:00:00Z'));
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(p.locator('#journey-number')).toHaveText('JOURNEY 01 / 30');
    await expect(p.locator('#remaining')).toHaveText('5 banners remaining');
    await c.close();
  });
  await check('legacy saves carry forward only for an unchanged destination', async () => {
    const { c, p } = await context();
    await p.evaluate(() => {
      localStorage.removeItem('shogun:1450-v2-30:2026-09-18');
      localStorage.setItem(
        'shogun:1450-v1:2026-09-18',
        JSON.stringify({ guesses: ['satsuma'], status: 'playing' }),
      );
    });
    await p.reload();
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await p.evaluate(() =>
      localStorage.setItem(
        'shogun:1450-v1:2026-10-03',
        JSON.stringify({ guesses: ['yamashiro'], status: 'won' }),
      ),
    );
    await p.clock.setSystemTime(new Date('2026-10-03T00:00:00Z'));
    await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await expect(p.locator('#journey-number')).toHaveText('JOURNEY 16 / 30');
    await expect(p.locator('#guess-history li')).toHaveCount(0);
    await expect(p.locator('#remaining')).toHaveText('5 banners remaining');
    await c.close();
  });
  await check('switching era keeps each age’s daily progress separate', async () => {
    const { c, p } = await context();
    await place(p, 'satsuma');
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await p.locator('#era-picker').selectOption('edo');
    await expect(p.locator('body')).toHaveAttribute('data-era', 'edo');
    await expect(p.locator('#guess-history li')).toHaveCount(0);
    await place(p, 'higo');
    await p.locator('[data-era-choice="muromachi"]').click();
    await expect(p.locator('body')).toHaveAttribute('data-era', 'muromachi');
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    await p.reload();
    await expect(p.locator('#guess-history li')).toHaveCount(1);
    const keys = await p.evaluate(() => Object.keys(localStorage).sort());
    expect(keys).toContain('shogun:1450-v2-30:2026-09-18');
    expect(keys).toContain('shogun:eras-v1:edo:2026-09-18');
    await c.close();
  });
  expect(errors).toEqual([]);
} finally {
  fs.writeFileSync('test-results/report.json', JSON.stringify({ results, errors }, null, 2));
  await browser.close();
  await server.close();
}
