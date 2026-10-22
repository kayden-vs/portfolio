import { mkdir, rename } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
await mkdir('artifacts/video', {recursive:true});
const browser = await chromium.launch({headless:true,args:['--no-sandbox']});
const context = await browser.newContext({viewport:{width:1440,height:1000},recordVideo:{dir:'artifacts/video',size:{width:1440,height:1000}}});
const page = await context.newPage();
await page.goto(process.env.PORTFOLIO_URL || 'http://127.0.0.1:4173/',{waitUntil:'networkidle'});
await page.waitForTimeout(650);
for (let i=0;i<12;i++) {await page.mouse.move(180+i*75,600+Math.sin(i/2)*80,{steps:5});await page.waitForTimeout(90);}
await page.locator('#portrait-flip').click();await page.waitForTimeout(1100);
await page.screenshot({path:'artifacts/portrait-note.png'});
await page.locator('#portrait-flip').click();await page.waitForTimeout(950);
await page.locator('#dot-launcher').click();await page.waitForTimeout(450);
await page.screenshot({path:'artifacts/dot-guide.png'});
await page.locator('#dot-follow').click();
for (let i=0;i<20;i++){await page.mouse.move(340+i*27,460+Math.sin(i/3)*110,{steps:5});await page.waitForTimeout(110);}
await page.locator('#dot-launcher').click();await page.locator('#dot-close').click();
await page.locator('#project-zaraba').scrollIntoViewIfNeeded();await page.waitForTimeout(600);
await page.locator('#trade-play').click();await page.waitForTimeout(2350);
await page.locator('#question-simple').click();await page.waitForTimeout(900);
await page.locator('.thinking-section').screenshot({path:'artifacts/thinking.png'});
await page.locator('#dot-launcher').click();await page.locator('#dot-terminal').click();await page.waitForTimeout(800);
await page.locator('#terminal-input').pressSequentially('hello',{delay:130});await page.locator('#terminal-input').press('Enter');await page.waitForTimeout(1500);
await page.screenshot({path:'artifacts/terminal-greeting.png'});
const video=page.video();await context.close();
await rename(await video.path(),'artifacts/interaction-walkthrough.webm');
await browser.close();
console.log('Saved artifacts/interaction-walkthrough.webm');
