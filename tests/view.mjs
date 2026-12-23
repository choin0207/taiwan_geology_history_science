// 逐一點過每個連結,檢查落點畫面:主圖(與它的標題、分頁)是否完整留在頂列與步驟列之間。
// 用法:node tests/view.mjs [寬] [高];截圖存在 tests/out/v_寬x高/
import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
import {mkdirSync} from 'fs';
const W=+(process.argv[2]||1440),H=+(process.argv[3]||760),OUT=new URL(`./out/v_${W}x${H}/`,import.meta.url).pathname; mkdirSync(OUT,{recursive:true});
const b=await chromium.launch(),p=await b.newPage({viewport:{width:W,height:H},reducedMotion:'reduce'});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto(new URL('../site/index.html',import.meta.url).href);await p.waitForTimeout(900);
let n=0,bad=0;
const look=async(name,sel)=>{ await p.waitForTimeout(260);
  const r=await p.evaluate(sel=>{const vis=e=>e&&e.getClientRects().length;const top=(()=>{let t=document.querySelector('#top').getBoundingClientRect().bottom;const c=document.querySelector('#story .ch-nav').getBoundingClientRect();if(Math.abs(c.top-t)<4)t=c.bottom;return t})();
    const rt=document.querySelector('.rt'),bot=vis(rt)?rt.getBoundingClientRect().top:innerHeight;
    const L=sel.split('|').map(s=>[...document.querySelectorAll(s)].filter(vis)[0]).filter(Boolean).map(e=>e.getBoundingClientRect());
    if(!L.length)return{no:1};const t=Math.min(...L.map(r=>r.top)),d=Math.max(...L.map(r=>r.bottom));return{上缺:Math.max(0,Math.round(top-t)),下缺:Math.max(0,Math.round(d-bot)),高:Math.round(d-t),空:Math.round(bot-top)}},sel);
  const f=r.no||r.上缺>2||r.下缺>2;if(f)bad++;console.log(f?'✗':'✓',name,JSON.stringify(r));
  await p.screenshot({path:`${OUT}${String(n++).padStart(2,'0')}.jpg`,type:'jpeg',quality:70});};
const top=()=>p.evaluate(()=>scrollTo(0,0));
const F={story:'#story .ch-head h3|#story .st-wrap',start:'#start h2|#start .q-g',geology:'#geology h2|#geology h2+*',rift:'#rift>.x-tabs|#rift .x-map|#rift .x-side .evo-svg',ilan:'#ilan>.x-tabs|#ilan .x-map|#ilan .evo-svg',polar:'#polar h2|#polar .x-map',ranges:'#ranges h2|#ranges .x-sec .evo-svg',coal:'#coal>.x-tabs|#coal .x-map|#coal .evo-svg',compare:'#compare .scroller',stack3d:'#stack3d .k-stage',theories:'#theories h2|#theories .card',about:'#about h2'};
await top();await p.click('.hero .btn.primary');await look('首頁主按鈕',F.story);
for(let i=0;i<7;i++){await top();await p.locator('.hero .ruler button').nth(i).click();await look(`首頁年代尺 ${i+1}`,F.story);}
for(let i=0;i<6;i++){await p.locator('#story .ch-nav .btn').first().click();await look(`上一章 → ${6-i}`,F.story);}
for(let i=0;i<6;i++){await p.locator('#story .ch-nav .btn').last().click();await look(`下一章 → ${i+2}`,F.story);}
for(const id of Object.keys(F)){await top();await p.evaluate(id=>document.querySelector(`.nv a[data-to=${id}],.toc a[data-to=${id}]`).click(),id);await look(`選單 ${id}`,F[id]);}
const R=[()=>F.story,i=>i<4?F.rift:i==4?'#rift .x-three':'#theories .card.hit',i=>i<3?F.story:F.ranges,i=>i<5?F.ilan:'#polar .x-three',i=>i<7?'#story .bs-tabs|#story .bs-svg':i==7?'#story .bs-u':F.stack3d,i=>['#compare .scroller','#ev-northern-volcanism','#theories .card.hit'][i],i=>i<3?F.coal:i==3?'#coal .coal-tb':'#compare .scroller'];
for(let q=0;q<7;q++){await top();await p.evaluate(()=>{const x=document.querySelector('.rt-x');if(x)x.click()});await p.locator('.q-b').nth(q).click();await look(`問題 ${q+1} 的答案`,'.qa');await p.locator('.qa .btn.primary').click();
  const k=await p.locator('.rt-s').count();for(let i=0;i<k;i++){const t=await p.locator('.rt-n').innerText();await look('導覽 '+t,R[q](i));if(i<k-1)await p.locator('.rt .btn.primary').click();}
  await p.locator('.rt-x').click();await p.locator('.q-b').nth(q).click();}
console.log(`${W}x${H}:共 ${n} 個落點,${bad} 個沒有完整呈現`);await b.close();
