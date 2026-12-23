import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();
await Promise.all([[1440,900],[390,844]].map(async([w,hh])=>{const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>console.log('ERR',w,e.message));
await p.goto(SITE + 't.html#ch-7');await p.waitForTimeout(900);
await p.locator('.gc-b').scrollIntoViewIfNeeded();await p.locator('.gwrap').screenshot({path:`${OUT}tb_g_${w}.png`});
await p.locator('.gc-b').click();await p.waitForTimeout(1800);console.log(w,'open',await p.locator('.bs-b[aria-pressed=true] b').innerText(),await p.evaluate(()=>{const r=document.querySelector('.bs-u').getBoundingClientRect();return [r.top|0,r.bottom|0]}));
await p.locator('.bs').screenshot({path:`${OUT}tb_${w}.png`});
for(const i of ['songshan','jingmei','wugu','banqiao']){await p.locator(`.bs-b[data-b=${i}]`).click();await p.waitForTimeout(150);console.log(w,await p.locator('.bs-dt .bx-t').innerText(),await p.locator('.bs-zoom [data-u][stroke="#F2C200"]').count());}
await p.locator('.bs').screenshot({path:`${OUT}tb2_${w}.png`});
await p.locator('.bs-zoom path[data-u=songshan]').click();console.log(w,'svg click',await p.locator('.bs-dt .bx-t').innerText(),await p.evaluate(()=>document.documentElement.scrollWidth));
}));await b.close();
