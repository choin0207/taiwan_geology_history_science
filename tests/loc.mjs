import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch(); const O=OUT + '';
await Promise.all([(async()=>{const p=await b.newPage({viewport:{width:1500,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto(SITE + 't.html');await p.waitForTimeout(500);
 await p.evaluate(()=>{const d=document.createElement('div');d.id='zz';d.style.cssText='position:absolute;top:0;left:0;z-index:999;background:#fff;display:grid;grid-template-columns:repeat(10,150px);width:1500px';for(const f of TS.formations.filter((f,i,a)=>f.region!='x')){const c=document.createElement('div');c.append(LOC.map(f),f.name_zh);d.append(c)}document.body.append(d)});await p.locator('#zz').screenshot({path:O+'zz.jpg',type:'jpeg',quality:80});await p.close();})(),
...[[1440,900],[390,844]].map(async([w,hh])=>{const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(SITE + 't.html#ch-7');await p.waitForTimeout(900);
await p.locator('.st-art .evo-u[data-id=tuluanshan]').first().dispatchEvent('click');await p.waitForTimeout(400);
const v=()=>p.evaluate(()=>[document.querySelector('.loc-card').hidden,document.querySelector('.loc-tx b')?.textContent,document.documentElement.scrollWidth]);console.log(w,await v());await p.screenshot({path:O+`lc_${w}.png`});
await p.locator('.gc[data-id=lushan]').scrollIntoViewIfNeeded();await p.locator('.gc[data-id=lushan]').dispatchEvent('click');console.log(w,await v());
await p.locator('.loc-x').click();console.log(w,'closed',await v());
await p.evaluate(()=>TS.select('siling',{scroll:true}));await p.waitForTimeout(1500);console.log(w,'compare',await v(),await p.locator('#compare .loc-map').count());await p.screenshot({path:O+`lcc_${w}.png`});})]);await b.close();
