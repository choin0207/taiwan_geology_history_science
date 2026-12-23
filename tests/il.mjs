import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:1000}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(SITE + 't.html');await p.waitForTimeout(500);
const n=await p.locator('#ilan > .x-tabs .btn').count();for(let i=0;i<n;i++){await p.locator('#ilan > .x-tabs .btn').nth(i).click();await p.waitForTimeout(150);await p.locator('#ilan').screenshot({path:`${OUT}il${i}.jpg`,type:'jpeg'});}
await b.close();
