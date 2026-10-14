import {chromium} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
fs.mkdirSync('test-results',{recursive:true});
const browser=await chromium.launch();
const reports=[];
try {
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  const page=await context.newPage();
  await page.addInitScript(()=>localStorage.setItem('shogun:tutorial','table-v2'));
  await page.goto('http://127.0.0.1:5173');
  async function audit(view){
    const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
    reports.push({view,violations:result.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});
  }
  await audit('game');
  await page.locator('#scene-button').click();await audit('settings');
  await page.keyboard.press('Escape');await page.locator('#help').click();await audit('tutorial-intro');
  await page.locator('#tutorial-next').click();await audit('tutorial-select');
  await page.locator('#tutorial-province').click();await page.locator('#tutorial-next').click();await audit('tutorial-banner');
  await page.locator('#tutorial-place').click();await page.locator('#tutorial-next').click();await audit('tutorial-finish');
} finally {
  fs.writeFileSync('test-results/accessibility.json',JSON.stringify(reports,null,2));
  console.log(JSON.stringify(reports,null,2));
  await browser.close();
}
if(reports.some(report=>report.violations.length))process.exitCode=1;
