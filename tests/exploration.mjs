import { chromium, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { startTestServer } from '../scripts/lib/test-server.mjs';
const server = await startTestServer();
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    timezoneId: 'America/Phoenix',
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('shogun:tutorial', 'table-v2'));
  await page.goto(server.url);
  await page.locator('#skip-intro').click();
  await page.locator('#era-picker').selectOption('sengoku');
  await page.locator('#province-picker').selectOption('shimotsuke');
  await page.locator('.province[data-id="shimotsuke"]').focus();
  expect(
    await page
      .locator('.province[data-id="shimotsuke"]')
      .evaluate((el) => getComputedStyle(el).outlineStyle),
  ).toBe('none');
  await page.locator('#zoom-in').click({ clickCount: 10 });
  await expect(page.locator('#map-host')).toHaveAttribute('data-zoom', '12.0');
  const view = await page.locator('#province-map').getAttribute('viewBox');
  expect(Number(view.split(' ')[2])).toBeLessThan(62);
  expect(
    await page.locator('.province-name.chosen').evaluate((el) => getComputedStyle(el).fontSize),
  ).toBe('14px');
  await page.locator('#fullscreen-map').click();
  await expect(page.locator('body')).toHaveClass(/map-expanded/);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.locator('#fullscreen-place').click();
  await expect(page.locator('#guess-history li')).toHaveCount(1);
  await page.screenshot({ path: 'test-results/exploration-fullscreen.png' });
  await page.locator('#fullscreen-map').click();
  await expect(page.locator('body')).not.toHaveClass(/map-expanded/);
  await page.locator('#era-picker').selectOption('edo');
  await expect(page.locator('.road-network')).toHaveAttribute('data-road-era', 'edo');
  await expect(page.locator('.historic-road title').first()).toContainText('Tōkaidō');
  await page.locator('#reset-view').click();
  // Seek the actual SVG timeline through sailing, docking, cargo exchange and departure.
  const at = async (seconds) => {
    await page.evaluate((t) => {
      const svg = document.querySelector('#province-map');
      svg.pauseAnimations();
      svg.setCurrentTime(t);
    }, seconds);
    await page.waitForTimeout(60);
    return page.locator('.merchant-ship').evaluate((el) => {
      const m = el.getCTM();
      return {
        x: m.e,
        y: m.f,
        cargo: Number(getComputedStyle(document.querySelector('.trade-cargo')).opacity),
      };
    });
  };
  const sailing = await at(3),
    docked = await at(35),
    stillDocked = await at(42),
    departed = await at(65);
  expect(Math.abs(sailing.x - docked.x)).toBeGreaterThan(50);
  expect(Math.abs(stillDocked.x - docked.x)).toBeLessThan(0.1);
  expect(docked.cargo).toBeGreaterThan(0.9);
  expect(Math.abs(departed.x - docked.x)).toBeGreaterThan(50);
  expect(departed.cargo).toBe(0);
  const crossings = await page.evaluate(() => {
    const svg = document.querySelector('#province-map'),
      land = [...svg.querySelectorAll('.province')];
    let hits = 0;
    for (const motion of svg.querySelectorAll('.voyages animateMotion')) {
      const route = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      route.setAttribute('d', motion.getAttribute('path'));
      svg.append(route);
      for (let d = 0; d <= route.getTotalLength(); d += 1) {
        const point = route.getPointAtLength(d);
        if (land.some((p) => p.isPointInFill(point))) hits++;
      }
      route.remove();
    }
    return hits;
  });
  expect(crossings, 'ship routes must stay on water').toBe(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(await page.locator('#province-map').evaluate((s) => s.animationsPaused())).toBe(true);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect
    .poll(() => page.locator('#province-map').evaluate((s) => s.animationsPaused()))
    .toBe(false);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  expect(await page.locator('#province-map').evaluate((s) => s.animationsPaused())).toBe(true);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: false, configurable: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  // Same page updates lighting after the computer clock changes, without reloading.
  await page.clock.install({ time: new Date('2026-09-24T01:00:00Z') });
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.locator('body')).toHaveAttribute('data-time', 'evening');
  await page.screenshot({ path: 'test-results/exploration-evening.png' });
  await page.clock.setSystemTime(new Date('2026-09-24T05:00:00Z'));
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await expect(page.locator('body')).toHaveAttribute('data-time', 'night');
  expect(await page.locator('#fireflies i').count()).toBe(24);
  await page.screenshot({ path: 'test-results/exploration-night.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator('#fullscreen-map').click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expect(page.locator('#fullscreen-place')).toBeVisible();
  await page.screenshot({ path: 'test-results/exploration-mobile.png' });
  await page.locator('#fullscreen-map').click();
  await page.evaluate(() => {
    document.querySelector('.parchment').requestFullscreen = () =>
      Promise.reject(new Error('Unavailable'));
  });
  await page.locator('#fullscreen-map').click();
  await expect(page.locator('body')).toHaveClass(/map-expanded/);
  expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await page.keyboard.press('Escape');
  await expect(page.locator('body')).not.toHaveClass(/map-expanded/);
  expect(errors).toEqual([]);
  console.log(
    'PASS 12x viewBox zoom, shape focus, fullscreen gameplay/a11y, era roads, ship routes and docking, motion preferences, local evening/night and mobile fullscreen',
  );
} finally {
  await browser.close();
  await server.close();
}
