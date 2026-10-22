import { mkdir } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
await mkdir('artifacts', { recursive: true });
const browser = await chromium.launch({headless:true,args:['--no-sandbox']});
const page = await browser.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
await page.goto(process.env.PORTFOLIO_URL || 'http://127.0.0.1:4173/',{waitUntil:'networkidle'});
await page.screenshot({path:'artifacts/desktop-hero.png'});
for(let y=0;y<await page.locator('body').evaluate(e=>e.scrollHeight);y+=700){await page.evaluate(y=>window.scrollTo(0,y),y);await page.waitForTimeout(120);}
await page.waitForTimeout(800);
await page.screenshot({path:'artifacts/desktop-full.png',fullPage:true});
await page.locator('#terminal-tab').click();
await page.locator('#terminal-input').fill('hello');
await page.locator('#terminal-input').press('Enter');
await page.waitForTimeout(1200);
await page.locator('#system-map').screenshot({path:'artifacts/terminal.png'});
console.log(JSON.stringify({errors,frames:page.frames().map(f=>f.url()),overflow:await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)},null,2));
await page.setViewportSize({width:390,height:844});
await page.goto(process.env.PORTFOLIO_URL || 'http://127.0.0.1:4173/',{waitUntil:'networkidle'});
await page.screenshot({path:'artifacts/mobile-hero.png'});
for(let y=0;y<await page.locator('body').evaluate(e=>e.scrollHeight);y+=600){await page.evaluate(y=>window.scrollTo(0,y),y);await page.waitForTimeout(100);}
await page.waitForTimeout(800);
await page.screenshot({path:'artifacts/mobile-full.png',fullPage:true});
console.log('mobile overflow',await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
await browser.close();
