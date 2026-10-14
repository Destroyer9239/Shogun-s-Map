import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { startTestServer } from './lib/test-server.mjs';
const server = await startTestServer();
const browser = await chromium.launch();
const reports = [];
try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const page = await context.newPage();
  await page.goto(server.url);
  async function audit(view) {
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    reports.push({
      view,
      violations: result.violations.map(({ id, description, nodes }) => ({
        id,
        description,
        nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      })),
    });
  }
  // The tutorial opens itself on a first visit; audit each of its four steps.
  await audit('tutorial-intro');
  await page.locator('#tutorial-next').click();
  await audit('tutorial-select');
  await page.locator('#tutorial-province').click();
  await page.locator('#tutorial-next').click();
  await audit('tutorial-banner');
  await page.locator('#tutorial-place').click();
  await page.locator('#tutorial-next').click();
  await audit('tutorial-finish');
  await page.locator('#begin').click();
  await audit('game');
  await page.locator('#scene-button').click();
  await audit('settings');
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 390, height: 844 });
  await audit('mobile');
  console.log(JSON.stringify(reports, null, 2));
  assert.equal(
    reports.reduce((sum, report) => sum + report.violations.length, 0),
    0,
    'Accessibility violations found',
  );
} finally {
  fs.mkdirSync('test-results', { recursive: true });
  fs.writeFileSync('test-results/accessibility.json', JSON.stringify(reports, null, 2));
  await browser.close();
  await server.close();
}
