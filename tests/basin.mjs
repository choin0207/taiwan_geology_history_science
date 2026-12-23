import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();
await Promise.all([[1440,900],[390,844]].map(async([w,hh])=>{const p=await b.newPage({viewport:{width:w,height:hh}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(SITE + 't.html#ch-7'); await p.waitForTimeout(900);
await p.getByText('看台北盆地怎麼陷落').click(); await p.waitForTimeout(1000);
await p.screenshot({path:`${OUT}b_${w}.jpg`,type:'jpeg',quality:75});
const t=p.locator('.bs-tabs .btn');
for(let i=0;i<7;i++){await t.nth(i).click();await p.waitForTimeout(1350);await p.locator('.bs').screenshot({path:`${OUT}b_${w}_${i}.png`});}
console.log(w,await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]));
await p.getByText('收起台北盆地剖面').click(); console.log(w,'closed',await p.locator('.bs').count());
await p.goto(SITE + 't.html#ch-6'); await p.reload(); await p.waitForTimeout(900);
await p.getByText('看這個火山事件').click(); await p.waitForTimeout(700); console.log(w,await p.evaluate(()=>{const r=document.querySelector('.ev-item.flash')?.getBoundingClientRect();return r&&[r.top,r.bottom]}));
}));await b.close();
