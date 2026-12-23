import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const SITE = new URL('../site/', import.meta.url).href, OUT = new URL('./out/', import.meta.url).pathname;
const b=await chromium.launch();
await Promise.all([[1440,900],[390,844]].map(async([w,hh])=>{const p=await b.newPage({viewport:{width:w,height:hh}});p.on('pageerror',e=>console.log('ERR',w,e.message));p.on('console',m=>m.type()=='error'&&console.log('CE',m.text()));
await p.goto(SITE + 't.html');await p.waitForTimeout(900);const shot=n=>p.screenshot({path:`${OUT}r_${w}_${n}.jpg`,type:'jpeg',quality:70});
await shot('0');
const Q=await p.locator('.q-b').count();
for(let q=0;q<Q;q++){await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);await p.locator('.q-b').nth(q).click();await p.waitForTimeout(500);if(q==1)await shot('q');
 await p.locator('.qa .btn.primary').click();
 for(let i=0;;i++){await p.waitForTimeout(1300);const r=await p.evaluate(()=>{const e=document.querySelector('.hit,.x-guide:not([hidden])');const bar=document.querySelector('.rt').getBoundingClientRect();const h=[...document.querySelectorAll('.hit')].map(e=>[e.id||e.textContent.slice(0,14),e.getBoundingClientRect().top|0]);return [document.querySelector('.rt-n').textContent,'ch'+TS.state.chapter,TS.state.selected,JSON.stringify(h.slice(-1)),'nav',getComputedStyle(document.querySelector('.ch-nav')).position,'rift',document.querySelector('#rift > .x-tabs [aria-pressed=true]').textContent,'il',document.querySelector('#ilan > .x-tabs [aria-pressed=true]').textContent,'bs',(document.querySelector('.bs-tabs [aria-pressed=true]')||{}).textContent,document.documentElement.scrollWidth]});console.log(w,q,i,...r);
  if(q>0)await shot(`q${q}s${i}`);
  await p.evaluate(()=>document.querySelectorAll('.hit').forEach(e=>e.classList.remove('hit')));
  const t=await p.locator('.rt .btn.primary').textContent();await p.locator('.rt .btn.primary').click();if(t!='下一步')break;}
 await p.waitForTimeout(600);console.log(w,q,'end bar hidden',await p.locator('.rt').isHidden());}
await p.fill('#fs','太魯閣');await p.waitForTimeout(200);console.log(w,'find',await p.locator('.fs-o').innerText());await shot('find');
await p.evaluate(()=>document.getElementById('geology').scrollIntoView());await p.waitForTimeout(700);await p.locator('#geology').screenshot({path:`${OUT}r_${w}_geo.jpg`,type:'jpeg'});
for(let i=0;i<6;i++){await p.evaluate(()=>document.getElementById('geology').scrollIntoView());await p.waitForTimeout(500);await p.locator('.gl .btn').nth(i).click();await p.waitForTimeout(1300);console.log(w,'g',i,await p.evaluate(()=>[TS.state.chapter,TS.state.selected,scrollY|0]));}
await p.locator('#about').screenshot({path:`${OUT}r_${w}_about.jpg`,type:'jpeg'});
}));await b.close();
