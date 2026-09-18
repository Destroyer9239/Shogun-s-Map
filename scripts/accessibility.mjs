import {chromium} from '@playwright/test';import AxeBuilder from '@axe-core/playwright';import fs from 'node:fs';
const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});const p=await c.newPage();await p.goto('http://127.0.0.1:5173');await p.locator('#begin').click();let reports=[];
for(const view of ['game','settings','tutorial']){if(view==='settings')await p.locator('#scene-button').click();if(view==='tutorial'){await p.keyboard.press('Escape');await p.locator('#help').click();}const r=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();reports.push({view,violations:r.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>({target:n.target,summary:n.failureSummary}))}))});}
fs.writeFileSync('test-results/accessibility.json',JSON.stringify(reports,null,2));console.log(JSON.stringify(reports,null,2));await b.close();

