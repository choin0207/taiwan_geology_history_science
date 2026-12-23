import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch(); 
for(const [w,hh] of [[1440,900],[390,844]]){ const p=await b.newPage({viewport:{width:w,height:hh}});
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>m.type()=='error'&&console.log('C',m.text()));
await p.goto(SITE + 't.html#ch-3'); await p.waitForTimeout(900);
console.log(w,await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,[...document.querySelectorAll('[role=alert]')].map(e=>e.textContent)]));
for(const s of ['story','rift','polar','ranges']) await p.locator('#'+s).screenshot({path:`${OUT}p_${w}_${s}.jpg`,type:'jpeg',quality:75}); 
await p.close(); }
await b.close();
