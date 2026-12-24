// 地層學入門子頁面:入口、段落、三種分法、排序題、離開後回到原處。用法:node tests/strat.mjs
import {createRequire} from 'module'; const {chromium}=createRequire(process.env.NODE_TOOLS || '/opt/node-tools/node_modules/')('playwright');
import {mkdirSync} from 'fs'; const OUT=new URL('./out/strat/',import.meta.url).pathname; mkdirSync(OUT,{recursive:true});
const b=await chromium.launch(),U=new URL('../site/index.html',import.meta.url).href; let bad=0; const ok=(c,m)=>{if(!c)bad++;console.log(c?'✓':'✗',m);};
for(const [w,h] of [[1440,760],[390,780]]){
  const p=await b.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'}); p.on('pageerror',e=>ok(0,w+' ERR '+e.message));
  const on=()=>p.evaluate(()=>document.body.classList.contains('sub-on')), wait=()=>p.waitForTimeout(260), over=()=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  await p.goto(U);await p.waitForTimeout(800);ok(!await on(),w+' 首頁不顯示子頁面');
  await p.locator('.st-deep .btn').scrollIntoViewIfNeeded();const y=await p.evaluate(()=>scrollY);await p.click('.st-deep .btn');await wait();
  ok(await on()&&await p.evaluate(()=>scrollY)===0,w+' 從「地質學在學什麼」進入,停在最上面');ok(await over()<=0,w+' 沒有左右溢出 '+await over());
  await p.screenshot({path:`${OUT}${w}_top.png`});await p.screenshot({path:`${OUT}${w}_all.png`,fullPage:true});
  for(let i=1;i<3;i++){await p.locator('#strat .sg-two .x-tabs .btn').nth(i).click();await p.locator('#strat .sg-two').first().screenshot({path:`${OUT}${w}_m${i}.png`});}
  await p.locator('.sg-q [data-k=e]').click();ok((await p.innerText('.sg-a')).startsWith('還不是它'),w+' 排序題:點錯有提示');
  for(const k of 'abcde')await p.locator(`.sg-q [data-k=${k}]`).click();ok((await p.innerText('.sg-a')).startsWith('全部排對'),w+' 排序題:五題排完');await p.locator('#strat-order').screenshot({path:`${OUT}${w}_q.png`});
  for(const id of ['strat-rock','strat-time','strat-order','strat-date','strat-gap','strat-use']){await p.locator(`.sg-nav a[href="#${id}"]`).click();await wait();const t=await p.evaluate(id=>{const r=document.querySelector(`#${id} h3`).getBoundingClientRect(),n=document.querySelector('#top').getBoundingClientRect().bottom;return r.top>=n&&r.bottom<innerHeight},id);ok(t,`${w} 段落 ${id} 標題看得到`);}
  await p.goBack();await wait();ok(await on(),w+' 上一頁仍在子頁面');
  await p.locator('.sg-back').first().click();await wait();ok(!await on()&&Math.abs(await p.evaluate(()=>scrollY)-y)<3,w+' 回到原來的位置');
  const go=await p.locator('.sg-go .btn').count();for(let i=0;i<go;i++){await p.evaluate(()=>{location.hash='strat-use'});await wait();const e=p.locator('.sg-go .btn').nth(i),t=await e.innerText();await e.click();await p.waitForTimeout(900);
    const r=await p.evaluate(()=>[document.querySelector('#compare aside h3')?.textContent,scrollY]);ok(!await on(),`${w} ${t} ${r}`);await p.screenshot({path:`${OUT}${w}_go${i}.png`});}
  await p.evaluate(()=>{location.hash='strat'});await wait();
  if(w>1100){await p.locator('.nv summary').first().click();await p.locator('.nv a[data-to=coal]').click();}else{await p.click('.toc-b');await p.locator('.toc a[data-to=coal]').click();}
  await wait();ok(!await on()&&await p.evaluate(()=>{const r=document.querySelector('#coal').getBoundingClientRect();return r.top<innerHeight&&r.bottom>200}),w+' 從子頁面用選單到三大煤層');
  await p.goto('about:blank');await p.goto(U+'#strat-gap');await p.waitForTimeout(800);ok(await on()&&await p.evaluate(()=>scrollY)>500,w+' 直接用網址開到「少掉的時間」');
  await p.setViewportSize({width:w-60,height:h});await wait();await p.close();}
console.log(bad?bad+' 項有問題':'全部通過');await b.close();
