// 列出畫面上所有站外連結(每個地層、章節、專題都展開過一次),存成 tests/out/ext.json。用法:node tests/ext.mjs
import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
import {mkdirSync,writeFileSync} from 'fs'; mkdirSync(new URL('./out/',import.meta.url).pathname,{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1440,height:760},reducedMotion:'reduce'});await p.goto(new URL('../site/index.html',import.meta.url).href);await p.waitForTimeout(900);
const M=new Map(),dead=new Set();const grab=async w=>{for(const [u,t] of await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>[a.getAttribute('href'),a.textContent.trim().slice(0,120)])))if(/^https?:/.test(u)){if(!M.has(u))M.set(u,{text:t,where:w});}else if(!(await p.evaluate(u=>u.startsWith('#')&&!!document.getElementById(u.slice(1)),u)))dead.add(u+' '+t);};
await grab('一開始');
for(let i=0;i<7;i++){await p.locator('.hero .ruler button').nth(i).evaluate(e=>e.click());await p.waitForTimeout(100);await p.evaluate(()=>document.querySelectorAll('#story .ev-b,#story [aria-expanded=false]').forEach(e=>e.click()));await p.waitForTimeout(150);await grab('第 '+(i+1)+' 章');}
const ids=await p.evaluate(()=>TS?1:0).catch(()=>0);const F=await p.evaluate(()=>JSON.parse(document.getElementById('data-formations').textContent).map(f=>f.name_zh));
for(const f of F){await p.fill('#fs',f.replace(/臺/g,'台'));await p.evaluate(f=>[...document.querySelectorAll('.fs-o .btn')].find(e=>e.textContent===f)?.click(),f);await p.waitForTimeout(40);await grab(f);}
for(const s of ['#rift','#ilan','#coal'])for(let i=0;i<await p.locator(s+'>.x-tabs .btn').count();i++){await p.locator(s+'>.x-tabs .btn').nth(i).evaluate(e=>e.click());await grab(s);}
console.log('站外連結',M.size,'壞掉的站內錨點',[...dead]);writeFileSync(new URL('./out/ext.json',import.meta.url).pathname,JSON.stringify([...M].map(([url,o])=>({url,...o})),null,1));await b.close();
