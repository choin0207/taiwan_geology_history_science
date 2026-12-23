import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();
for(const w of [1280,1024,820]){const p=await b.newPage({viewport:{width:w,height:800}});await p.goto(SITE + 't.html');await p.waitForTimeout(700);console.log(w,await p.evaluate(()=>[document.documentElement.scrollWidth,document.querySelector('.top-nav').scrollWidth,document.querySelector('.top-nav').clientWidth,document.querySelector('#top h1').getBoundingClientRect().right|0,document.querySelector('.top-nav').getBoundingClientRect().left|0,getComputedStyle(document.querySelector('.top-nav')).display]));await p.close();}
const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto(SITE + 't.html');await p.evaluate(()=>TS.select('siling',{scroll:true}));await p.waitForTimeout(1200);await p.locator('.more summary').click();await p.locator('#compare .panel').screenshot({path:OUT + 'panel.jpg',type:'jpeg'});console.log(await p.locator('#compare .content').innerText());
await b.close();
