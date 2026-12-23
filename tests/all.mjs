import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();const ws=process.argv[2]?[+process.argv[2]]:[1440,390];await Promise.all(ws.map(async w=>{const p=await b.newPage({viewport:{width:w,height:w>800?900:844}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(SITE + 't.html');await p.waitForTimeout(900);
for(const id of ['start','geology','rift','ilan','polar','ranges','compare','stack3d','theories','about']){await p.locator('#'+id).scrollIntoViewIfNeeded();await p.waitForTimeout(400);await p.locator('#'+id).screenshot({path:`${OUT}z_${w}_${id}.jpg`,type:'jpeg'});}
console.log(w,await p.evaluate(()=>[document.documentElement.scrollWidth,...['geology','rift','ilan','polar','ranges','compare','stack3d','theories','about'].map(i=>i+document.getElementById(i).offsetHeight)]));}));await b.close();
