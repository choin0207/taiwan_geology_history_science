import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();await Promise.all([1440,390].map(async w=>{const p=await b.newPage({viewport:{width:w,height:w>800?900:844}});
p.on('pageerror',e=>console.log('ERR',w,e.message));p.on('console',m=>m.type()=='error'&&console.log('CE',m.text()));p.on('requestfailed',r=>console.log('RF',r.url()));
await p.goto(SITE + 'index.html');await p.waitForTimeout(900);await p.screenshot({path:`${OUT}f_${w}_0.jpg`,type:'jpeg'});
await p.locator('.q-b').nth(3).click();await p.waitForTimeout(500);await p.locator('.qa .btn.primary').click();for(let i=0;i<4;i++){await p.waitForTimeout(900);await p.locator('.rt .btn.primary').click();}
await p.waitForTimeout(1300);await p.screenshot({path:`${OUT}f_${w}_1.jpg`,type:'jpeg'});
await p.locator('.rt-x').click();
await p.locator('#story .ruler button, .hero .ruler button').nth(6).click();await p.waitForTimeout(1300);
await p.locator('.bx-go').first().click();await p.waitForTimeout(1200);await p.screenshot({path:`${OUT}f_${w}_2.jpg`,type:'jpeg'});
await p.locator('#ranges .x-rocks button').first().click();await p.waitForTimeout(1300);await p.screenshot({path:`${OUT}f_${w}_3.jpg`,type:'jpeg'});
console.log(w,await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,[...document.querySelectorAll('svg image')].map(e=>e.getAttribute('href'))]));}));await b.close();
