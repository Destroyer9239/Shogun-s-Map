import { chromium } from '@playwright/test';
import fs from 'node:fs';
import { startTestServer } from './lib/test-server.mjs';
const server = await startTestServer();
fs.mkdirSync('test-results', { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.addInitScript(() => {
  localStorage.setItem('shogun:tutorial', 'seen');
  localStorage.setItem(
    'shogun:settings',
    JSON.stringify({ season: 'spring', time: 'morning', motion: 'reduce', quality: 'full' }),
  );
});
await p.goto(server.url);
await p.waitForFunction(() =>
  document.querySelector('#landscape').style.backgroundImage.includes('spring'),
);
await p.screenshot({ path: 'test-results/desktop-review.png', fullPage: true });
console.log(
  await p.locator('#landmass').evaluate((e) => {
    const b = e.getBBox();
    return { x: b.x, y: b.y, width: b.width, height: b.height };
  }),
);
await p.setViewportSize({ width: 390, height: 844 });
await p.waitForFunction(() =>
  document.querySelector('#landscape').style.backgroundImage.includes('spring'),
);
await p.screenshot({ path: 'test-results/mobile-review.png', fullPage: false });
await b.close();
await server.close();
