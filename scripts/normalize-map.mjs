import { chromium } from '@playwright/test';
import fs from 'node:fs';
import svgpath from 'svgpath';
const browser=await chromium.launch({headless:true});const page=await browser.newPage();
await page.setContent(fs.readFileSync('assets/source/provinces-names.svg','utf8'));
const data=await page.evaluate(()=>{
 const paths=[...document.querySelectorAll('#layer1 path')].filter(p=>getComputedStyle(p).fill==='rgb(252, 245, 227)');
 const labels=[...document.querySelectorAll('#layer4 text')].map(t=>{const b=t.getBBox();const p=new DOMPoint(b.x+b.width/2,b.y+b.height*.55).matrixTransform(t.getCTM());return {name:t.textContent.trim(),x:p.x,y:p.y};});
 return paths.map(p=>{const b=p.getBBox(), m=p.getCTM();const pt=new DOMPoint(b.x+b.width/2,b.y+b.height/2).matrixTransform(m);return {id:p.id,group:p.parentElement.id,d:p.getAttribute('d'),matrix:[m.a,m.b,m.c,m.d,m.e,m.f],cx:pt.x,cy:pt.y,labels:labels.filter(l=>p.isPointInFill(new DOMPoint(l.x,l.y).matrixTransform(m.inverse()))).map(l=>l.name)};});
});
for(const p of data)p.d=svgpath(p.d).matrix(p.matrix).round(3).toString();
fs.writeFileSync('assets/source/normalized.json',JSON.stringify(data,null,2));
console.log(data.map(p=>`${p.group}/${p.id}: ${p.labels.join(',')} [${p.cx.toFixed(0)},${p.cy.toFixed(0)}]`).join('\n'));
await browser.close();
