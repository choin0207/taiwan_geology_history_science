// 逐一點過站內連結,核對「點的字」和「出現的圖、標題」是否相符。用法:node tests/match.mjs
import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1440,height:760},reducedMotion:'reduce'});
p.on('pageerror',e=>console.log('ERR',e.message)); await p.goto(new URL('../site/index.html',import.meta.url).href); await p.waitForTimeout(900);
let n=0,bad=0; const ok=(c,...m)=>{n++; if(!c){bad++;console.log('✗',...m);}};
const T=await p.evaluate(()=>JSON.parse(document.getElementById('data-chapters').textContent).map(c=>c.title));
const art=s=>p.evaluate(s=>[...document.querySelectorAll(s+' svg image')].map(e=>e.getAttribute('href').replace(/.*\/|\.webp/g,''))[0],s);
const txt=s=>p.evaluate(s=>document.querySelector(s)?.textContent??'',s);
const chapter=async(i,m)=>{const a=await art('#story .st-wrap'),t=await txt('#story .ch-head h3'),h=await art('.hero-f'),k=await txt('.hero-f .cap i'),c=await p.evaluate(()=>[...document.querySelectorAll('.ruler [aria-current]')].map(e=>e.dataset.n).join());
  ok((a===String(i)||i===5&&a==='5a')&&t===T[i-1]&&h===String(i)&&k===String(i)&&[...c].filter(x=>x!==',').every(x=>+x===i),m,{故事圖:a,標題:t,首頁圖:h,首頁圖號:k,年代尺:c});};
{const h=await art('.hero-f'),c=await p.evaluate(()=>document.querySelector('.hero .ruler [aria-current]')?.dataset.n);ok(h===c,'剛打開的首頁:圖',h,'年代尺',c);}
for(const i of [3,1,2,4,5,6,7]){await p.evaluate(()=>scrollTo(0,0));await p.locator('.hero .ruler button').nth(i-1).click();await p.waitForTimeout(250);await chapter(i,`首頁年代尺 ${i}`);}
await p.evaluate(()=>scrollTo(0,0));await p.click('.hero .btn.primary');await p.waitForTimeout(250);await chapter(1,'首頁主按鈕');
for(let i=2;i<8;i++){await p.locator('#story .ch-nav .btn').last().click();await p.waitForTimeout(200);await chapter(i,`下一章 ${i}`);}
// 專題分頁:剖面圖要和分頁同一個
for(const [id,L] of [['rift',['r45','r32','r24','r15']],['ilan',['il0','il1','il2','il3','il4']],['coal',['co1','co2','co3']]]) for(let i=0;i<L.length;i++){await p.locator(`#${id}>.x-tabs .btn`).nth(i).click();await p.waitForTimeout(150);const a=await art(`#${id} .x-side`);ok(a===L[i],id,i,a);}
{const a=await p.evaluate(()=>[...document.querySelectorAll('#polar .x-stack svg image, #ranges .rg-top svg image')].map(e=>e.getAttribute('href').replace(/.*\/|\.webp/g,'')).join());ok(a==='pn,7,ps,7','南北隱沒與三座山脈',a);}
// 六十幾個地層:每一層都選一次,說明與地圖標題要是同一層
const F=await p.evaluate(()=>JSON.parse(document.getElementById('data-formations').textContent).map(f=>f.name_zh));
for(const f of F){const q=f.replace(/臺/g,'台');await p.fill('#fs',q);const B=p.locator('.fs-o .btn',{hasText:f});if(!await B.count()){ok(0,'找不到地層',f);continue;}const k=await p.evaluate(f=>[...document.querySelectorAll('.fs-o .btn')].findIndex(e=>e.textContent===f),f);await p.locator('.fs-o .btn').nth(k).click();await p.waitForTimeout(60);const h=await p.evaluate(()=>document.querySelector('#compare .panel h3,#compare .side h3,#compare aside h3')?.textContent);ok(h&&h.trim()===f,'找地層',f,'→',h);}
await p.fill('#fs','');
// 各種「看某地層」按鈕:列出按鈕文字與實際選到的地層
const click=async(sel,name)=>{const c=await p.locator(sel).count();for(let i=0;i<c;i++){const e=p.locator(sel).nth(i);if(!await e.isVisible())continue;const t=((await e.getAttribute('aria-label'))||await e.innerText()).trim();await e.click();await p.waitForTimeout(120);const h=await p.evaluate(()=>document.querySelector('#compare .panel h3,#compare .side h3,#compare aside h3')?.textContent);console.log('·',name,t.replace(/\n/g,' '),'→',h);n++;}};
await click('#rift .x-env .x-link','環境表');await click('#ranges .x-rocks button','三座山脈');await click('#coal .linkbtn','煤層表');
const g=await p.locator('#geology .gl .btn').count();for(let i=0;i<g;i++){const e=p.locator('#geology .gl .btn').nth(i);const t=await e.innerText();await e.click();await p.waitForTimeout(700);console.log('· 地質學',t,'→',await p.evaluate(()=>[document.querySelector('#story .ch-head h3').textContent,document.querySelector('#compare aside h3')?.textContent,document.querySelector('.hit')?.textContent.slice(0,40),document.querySelector('.bs-tabs [aria-pressed=true]')?.textContent].join(' | ')));n++;}
// 圖上的熱點:有連到地層的,名稱要對得上
for(let i=1;i<8;i++){await p.locator('.hero .ruler button').nth(i-1).click();await p.waitForTimeout(150);const L=await p.evaluate(()=>[...document.querySelectorAll('#story .evo-u[data-id]')].map(e=>e.dataset.id+'='+(e.getAttribute('aria-label')||e.querySelector('title')?.textContent||'')));console.log('· 第',i,'章可點地層',L.join('、'));}
console.log(`共 ${n} 項,${bad} 項不符`);await b.close();
