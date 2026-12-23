import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1440,height:1000}});
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>m.type()=='error'&&console.log('C',m.text()));
await p.goto(SITE + 't.html'); await p.waitForTimeout(700); await p.addStyleTag({content:'#top{position:static!important}'});
for(const n of [1,2,4,5,6,7]){ await p.locator(`.tl-ch[data-n="${n}"]`).click(); await p.waitForTimeout(500); await p.locator('.st-stage').screenshot({path:`${OUT}c${n}.jpg`,type:'jpeg',quality:80}); if(n==7) await p.locator('.gwrap').screenshot({path:OUT + 'g7.jpg',type:'jpeg'}); }
await p.evaluate(()=>document.querySelector('.gc[data-id="tuluanshan"]').click()); console.log(await p.evaluate(()=>[document.querySelector('.st-pick').textContent,document.querySelectorAll('.st-art .sel').length]));
await p.evaluate(()=>document.querySelector('.st-art .evo-u[data-id="siling"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))); console.log(await p.evaluate(()=>[document.querySelector('.st-pick b').textContent,document.querySelector('.gc.sel').dataset.id,document.querySelectorAll('#compare .blk.sel').length]));
for(const i of [1,2,3]){ await p.locator('#rift .x-tabs .btn').nth(i).click(); await p.locator('#rift .x-two').screenshot({path:`${OUT}r${i}.jpg`,type:'jpeg',quality:80}); }
await p.locator('#ranges .x-sec').screenshot({path:OUT + 'rg.jpg',type:'jpeg'}); await p.locator('#polar .x-stack').screenshot({path:OUT + 'pl.jpg',type:'jpeg'});
await b.close();
