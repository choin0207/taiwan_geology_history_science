  /* ---------- 入口、問題路線、地質學在學什麼 ----------
     放在故事模組的同一個閉包裡,直接用 h、goto、openEvent、TS。 */
  const ROUTE = (() => {
    const at = (el, flash = el) => { // 捲到目標並閃一下,讓人看得出跳到哪裡
      if (!el) return;
      TS.at(el);
      document.querySelectorAll('.hit').forEach(e => e.classList.remove('hit')); void flash.offsetWidth; flash.classList.add('hit');
    };
    const later = fn => setTimeout(fn, 60);
    const chap = n => () => { if (CUR() !== n) TS.setChapter(n); later(() => at(document.querySelector('#story .plate'), stageWrap)); };
    const sub = i => () => { if (CUR() !== 5) TS.setChapter(5); later(() => { goSub(5, i); at(document.querySelector('#story .plate'), subBox); }); }; // 第 5 章的 ① ②
    const rift = i => () => { document.querySelectorAll('#rift > .x-tabs .btn')[i].click(); document.querySelector('.x-guide').hidden = true; at(document.querySelector('#rift>.eyebrow')); };
    const head = (id, text) => () => at([...document.querySelectorAll(`#${id} h3`)].find(e => e.textContent.startsWith(text)) || document.getElementById(id));
    const ilan = i => () => { document.querySelectorAll('#ilan > .x-tabs .btn')[i].click(); at(document.querySelector('#ilan>.eyebrow')); };
    const coal = i => () => { document.querySelectorAll('#coal > .x-tabs .btn')[i].click(); at(document.querySelector('#coal>.eyebrow')); };
    const card = i => () => at(document.querySelectorAll('#theories .card')[i]);
    const sect = id => () => at(document.querySelector(`#${id}>.eyebrow`));
    const layer = id => () => TS.select(id, {scroll: true});
    const basin = id => () => { if (CUR() !== 7) TS.setChapter(7); later(() => { BASIN.open(id || 'songshan'); later(() => at(document.querySelector('#story .bs'))); }); };
    const dig = i => () => { if (CUR() !== 7) TS.setChapter(7); later(() => { if (!document.querySelector('.bs')) BASIN.open('songshan'); later(() => { document.querySelectorAll('.bs-tabs .btn')[i].click(); at(document.querySelector('.bs')); }); }); }; // 盆地分步圖的第 i 個年代
    const event = (n, id) => () => { if (CUR() !== n) TS.setChapter(n); later(() => { openEvent(id); }); };
    // q 問題、a 先給的簡短答案、s 依序看的地方 [名稱, 看什麼, 動作]
    const QS = [
      {q: '台灣是怎麼形成的？', a: '台灣是擠出來的，但故事得從大陸裂開說起。六千多萬年前，這裡還是亞洲大陸的邊緣。大陸被拉開後，泥沙在裂谷和海裡堆了幾千萬年。後來，菲律賓海板塊帶著一串火山島撞上來，把岩層推成山。這場碰撞至今還沒結束。',
        s: [['第 1 章:大陸邊緣', '台灣最老的岩石從哪裡來。', chap(1)], ['第 2 章:大陸被拉開', '砂和泥開始在裂谷裡堆積。', chap(2)], ['第 3 章:南海誕生', '台灣的位置變成平靜的海邊。', chap(3)], ['第 4 章:火山島出現', '東邊的海上長出一串火山。', chap(4)], ['第 5 章:先推出脊梁山脈', '菲律賓海板塊撞上來,外側的深海泥先變成山。', sub(0)], ['第 5 章:再推出雪山山脈', '推力往西傳,裂谷裡的砂岩跟著被推高。', sub(1)], ['第 6 章:山越長越快', '山上沖下來的礫石和泥填滿西邊。', chap(6)], ['第 7 章:今天的台灣', '哪些變化現在還在發生。', chap(7)]]},
      {q: '你知道南海以前不是海嗎？', a: '約 4,500 萬年前，華南大陸東南緣開始被拉開，地殼變薄，裂成一條條谷地。約 3,200 萬年前，大陸裂斷，長出新的海底。直到約 1,500 萬年前，南海才停止張開。台灣所在的大陸邊緣也跟著下沉，成為愈來愈深的沉積盆地。',
        s: [['4,500 萬年前,大陸開始裂', '台灣的位置裂成淺水谷地,先堆砂和礫石。', rift(0)], ['3,200 萬年前,南海誕生', '東北段先裂斷;台灣位置的盆地加深,海水進來。', rift(1)], ['2,400 萬年前,南海變寬', '台灣這一側繼續下沉,水變深,改堆泥。', rift(2)], ['1,500 萬年前,停止張開', '台灣位置的盆地最厚,外側已是深海。', rift(3)], ['南海為什麼會張開', '比較三種解釋：被往南拉、隱沒帶後方裂開、被印度擠動。', head('rift', '南海為什麼會張開')], ['還沒定的事', '學者對張開的原因還在爭論什麼;下一張卡是停止的時間。', card(2)]]},
      {q: '台灣的山，哪一座最先長出來？', a: '菲律賓海板塊從東南方推過來，最靠近它的深海泥先被壓成板岩，推成脊樑山脈。推力再往西傳，把裂谷裡的砂岩推成雪山山脈。東邊的海岸山脈來歷不同，它原本是海上的一串火山島，後來才貼上台灣。',
        s: [['先推出脊梁山脈', '約 600 萬年前。藍框是外側的深海泥,最先被擠壓。', sub(0)], ['再推出雪山山脈', '約 400 萬年前。橘框是裂谷裡的砂岩,接著被推高。', sub(1)], ['山越長越快', '山長高,也開始被雨水削下來。', chap(6)], ['三座山脈比一比', '各是什麼岩石、從哪裡來、去哪裡看。', sect('ranges')]]},
      {q: '宜蘭平原和龜山島，怎麼會有關係？', a: '台灣東北外海，菲律賓海板塊往北鑽到歐亞板塊底下。岩漿從深處冒上來，形成一串火山。火山島弧後方的地殼被拉開，形成沖繩海槽。裂口往西切進台灣，陷下去的地方成了宜蘭平原。岩漿從裂口冒出來，長成龜山島。',
        s: [['菲律賓海板塊往北鑽', '在琉球海溝彎下去,鑽到歐亞板塊底下。', ilan(0)], ['長出火山島弧', '深處的岩漿冒上來,排成一串火山。', ilan(1)], ['弧後張裂:沖繩海槽', '島弧後面的地殼被拉薄、裂開。', ilan(2)], ['蘭陽平原裂開', '裂口往西切進台灣,陷下去再被砂石填平。', ilan(3)], ['龜山島', '岩漿從裂開的地方冒出海面。', ilan(4)], ['北邊為什麼和南邊相反', '想多知道一點:下沉的板塊斷掉,方向才翻轉。', head('polar', '方向為什麼')]]},
      {q: '台北陷了下去，林口為什麼還在高處？', a: '北部原本受擠壓，岩層沿低角度逆斷層往西推疊。約一百萬到八十萬年前，地殼轉為拉張，沿高角度正斷層陷落。山腳斷層東側形成台北盆地，林口台地沒有陷落。河流帶來的砂礫與泥，在西北角堆了約 670 公尺厚。',
        s: [...BASIN.steps.map(([t, x], i) => [t, x + '。', dig(i)]), ['盆地裡的五個單位', '由下往上點,看每一層是什麼泥沙。', () => { basin('tertiary')(); setTimeout(() => at(document.querySelector('#story .bs-ut')), 260); }], ['北部地層立體圖', '看每一層鋪在今天的哪裡。', sect('stack3d')]]},
      {q: '北部的火山，跟台灣造山有關嗎？', a: '大屯與基隆一帶的火山，約從 280 萬年前開始活動。一種說法是菲律賓海板塊向下隱沒，引起火山活動。近年較多研究認為，造山之後地殼被拉開，岩漿才有路往上走。兩種說法至今都有人支持。',
        s: [['大屯火山群', '它的位置、年代與最近的噴發。', layer('tatun')], ['火山為什麼出現', '活動時間和兩種主要看法。', event(6, 'northern-volcanism')], ['還沒定的事', '兩種說法各有什麼證據。', card(4)]]},
      {q: '台灣的煤，原本是哪裡的森林？', a: '是海岸的沼澤森林。約 2,400 萬到 650 萬年前，台灣還沒隆起，這裡是大陸東岸。海水退了三次，沼澤森林也長了三次。樹木被泥沙掩埋，逐漸變成煤，留下木山層、石底層和南莊層。每次海岸線停留的位置不同，煤最好的地方也跟著改變。',
        s: [['木山層:第一次海退', '北部海岸的沼澤,基隆、台北一帶有煤。', coal(0)], ['石底層:第二次海退', '煤最多的一層,往南變成海。', coal(1)], ['南莊層:第三次海退', '分布最廣,新竹、苗栗的煤最好。', coal(2)], ['三層煤比一比', '同一層往南走,環境和煤怎麼變。', head('coal', '三層煤比一比')], ['放進整張年代表', '看三層煤和中間的海相地層誰先誰後。', () => { TS.select(null); at(document.querySelector('#compare>.eyebrow')); setTimeout(() => { const b = [...document.querySelectorAll('#compare .btn')].find(e => e.textContent.includes('三次海退')); if (b && b.getAttribute('aria-pressed') !== 'true' && !document.querySelector('#compare .tour-note:not([hidden])')) b.click(); }, 120); }]]}
    ];

    /* 下方的路線列:記得現在走到第幾步 */
    let cur = null, step = 0;
    const lab = h('div', {class: 'rt-l', 'aria-live': 'polite'});
    const back = h('button', {type: 'button', class: 'btn', text: '上一步', on: {click: () => go(step - 1)}});
    const next = h('button', {type: 'button', class: 'btn primary', text: '下一步', on: {click: () => { if (step < cur.s.length - 1) go(step + 1); else { stop(); at(document.getElementById('start')); } }}});
    const bar = h('div', {class: 'rt', role: 'region', 'aria-label': '閱讀路線', hidden: true}, lab, h('div', {class: 'rt-b'}, back, next, h('button', {type: 'button', class: 'btn rt-x', text: '×', 'aria-label': '結束這條路線', on: {click: () => stop()}})));
    document.body.append(bar);
    const paint = () => { answer.querySelectorAll('.rt-s').forEach((b, i) => { if (cur === shown && i === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); };
    const stop = () => { cur = null; bar.hidden = true; document.body.classList.remove('has-rt', 'rt-free'); paint(); };
    const go = (i, act = true) => {
      step = i; const s = cur.s[i];
      lab.replaceChildren(h('b', {text: cur.q}), h('span', {class: 'rt-n', text: `第 ${i + 1} 步,共 ${cur.s.length} 步:${s[0].replace(/^第 (\d) 章:/, '第 $1 章 ')}`}), h('span', {class: 'rt-h', text: s[1]}));
      back.disabled = i === 0; next.textContent = i === cur.s.length - 1 ? '看完了,選別的問題' : '下一步';
      bar.hidden = false; document.body.classList.add('has-rt'); document.body.style.setProperty('--rt', bar.offsetHeight + 'px'); paint(); document.body.classList.toggle('rt-free', cur !== QS[0] && cur !== QS[2]);
      if (!act) return; if (TS.state.selected) TS.select(null); s[2]();
    };

    // 走路線時自己點了年代按鈕,步數跟著走
    document.addEventListener('click', e => { if (!cur || !e.isTrusted) return; const b = e.target.closest('#rift > .x-tabs .btn, .x-mini, #ilan > .x-tabs .btn, #coal > .x-tabs .btn, .bs-tabs .btn'); if (b && cur === (b.closest('.bs-tabs') ? QS[4] : b.closest('#coal') ? QS[6] : b.closest('#ilan') ? QS[3] : QS[1])) go([...b.parentNode.children].indexOf(b), false); });

    /* 問題按鈕與答案 */
    let shown = null;
    const answer = h('div', {class: 'qa', 'aria-live': 'polite', hidden: true});
    const show = q => {
      shown = shown === q ? null : q;
      btns.forEach((b, i) => b.setAttribute('aria-expanded', String(QS[i] === shown)));
      answer.hidden = !shown; if (!shown) return;
      const run = i => { cur = q; go(i); };
      answer.replaceChildren(h('div', {class: 'qa-a'}, h('h3', {text: q.q}), h('p', {text: q.a}), h('button', {type: 'button', class: 'btn primary', text: '帶我一步一步看 →', on: {click: () => run(0)}})),
        h('div', {class: 'qa-s'}, h('p', {class: 'qa-t', text: '想看完整的過程,依這個順序:'}), h('ol', {}, q.s.map((s, i) => h('li', {}, h('button', {type: 'button', class: 'rt-s', on: {click: () => run(i)}}, h('b', {text: s[0]}), h('span', {text: s[1]})))))));
      paint();
      const r = answer.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 60) TS.at(answer);
    };
    const btns = QS.map(q => h('button', {type: 'button', class: 'q-b', 'aria-expanded': 'false', text: q.q, on: {click: () => show(q)}}));

    /* 找地層 */
    const out = h('div', {class: 'fs-o', 'aria-live': 'polite'});
    const inp = h('input', {type: 'search', id: 'fs', placeholder: '例如:木山、太魯閣、煤', autocomplete: 'off', on: {input: () => {
      const k = inp.value.trim().toLowerCase().replace(/臺/g, '台'), has = s => (s || '').toLowerCase().replace(/臺/g, '台').includes(k);
      if (!k) return out.replaceChildren();
      const n = TS.formations.filter(f => has(f.name_zh) || has(f.name_en)), m = TS.formations.filter(f => !n.includes(f) && (has(f.where_to_see) || has(f.lithology_zh))), L = [...n, ...m];
      out.replaceChildren(...(L.length ? L.slice(0, 8).map(f => h('button', {type: 'button', class: 'btn', text: f.name_zh, on: {click: () => TS.select(f.id, {scroll: true})}})) : [h('span', {text: '找不到。試試地層名、地名或岩石名稱。'})]), L.length > 8 ? h('span', {text: `還有 ${L.length - 8} 個,請多打幾個字。`}) : '');
    }}});
    document.getElementById('start').append(
      h('h2', {id: 'start-h', text: '你想先知道什麼？'}),
      h('p', {class: 'st-in', text: '這裡的內容寫給高中生、大學生和地質愛好者。選一個好奇的問題，先看簡答，再跟著圖一步步找答案。'}),
      h('div', {class: 'q-g'}, btns), answer,
      h('div', {class: 'st-m'},
        h('button', {type: 'button', class: 'btn primary', text: '地質學在學什麼? ↓', on: {click: sect('geology')}}),
        h('button', {type: 'button', class: 'btn', text: '回到還沒有台灣的時候 ↓', on: {click: chap(1)}}),
        h('div', {class: 'fs'}, h('label', {for: 'fs', text: '找地層或地名'}), inp, out)));

    /* 地質學在學什麼 */
    const G = [
      ['這塊石頭是怎麼來的?', '砂和泥堆久了變成沉積岩,岩漿冷卻變成火成岩,岩石被埋深、加熱、擠壓後變成變質岩。', '太魯閣的大理岩,原本是溫暖淺海裡的石灰岩。', '看太魯閣的大理岩', layer('jiuqu-marble')],
      ['當時這裡是什麼地方?', '水流急的地方留下礫石和砂,平靜的地方才留得住泥。煤來自沼澤的植物,珊瑚礁說明那裡曾是溫暖的淺海。', '石底層有煤,表示北部曾經是一片海岸溼地森林。', '看石底層', layer('shidi')],
      ['哪個先,哪個後?', '泥沙一層一層往上堆,所以通常下面的老、上面的新。岩層如果顛倒或斷開,就表示後來被擠過或錯動過。', '台北盆地由下往上是基盤、板橋層、五股層、景美層與松山層。', '看盆地裡的五個單位', basin('tertiary')],
      ['那是幾年前的事?', '化石可以比對年代。有些礦物裡的放射性元素會按固定速度變化,像時鐘一樣,可以算出它形成多久了。', '海岸山脈的火山,用礦物鋯石算出約 1,500 萬年前開始噴發。', '看都巒山層', layer('tuluanshan')],
      ['什麼力量改變了大地?', '板塊互相推擠會長出山脈,往兩側拉開會裂成谷地和海洋。斷層與褶皺就是這些力量留下的痕跡。', '菲律賓海板塊現在每年仍往西北推進約八公分。', '看碰撞怎麼造山', chap(5)],
      ['這和我有什麼關係?', '知道地下是什麼岩石、斷層在哪裡,才能了解地震、山崩、地下水和溫泉,也才知道房子和道路該怎麼蓋。', '台北盆地西緣的山腳斷層,一萬一千年來至少錯動過三次。', '看山腳斷層', event(7, 'taipei-basin')]
    ];
    const deep = (t, id) => h('button', {type: 'button', class: 'in-link', text: t + ' →', on: {click: () => TS.strat(id)}}); // 連到地層學入門的對應段落
    const W = [['板塊', '地球表面的一大片岩石殼,會慢慢移動。'], ['隱沒', '一個板塊鑽到另一個板塊底下。'], ['張裂', '地殼被往兩側拉開、變薄、裂開。'], ['碰撞造山', '兩塊陸地或島嶼撞在一起,把岩層擠成山。'], ['地層', '岩石特徵相近、可以連續追蹤的一套岩石,通常用地名命名。界線看岩石,不看年代。'], ['斷層', '岩石裂開,而且兩側錯動過的面。'], ['逆斷層與正斷層', '受擠壓時一側往上推,是逆斷層;受拉張時一側往下滑,是正斷層。'], ['基盤', '墊在年輕沉積物底下的老岩石。'], ['島弧', '板塊隱沒時,在海上排成一串的火山島。'], ['露頭', '岩石露出地表、可以直接看到的地方。']];
    document.getElementById('geology').append(
      h('h2', {id: 'geology-h', text: '一塊石頭，能告訴我們多少過去的事？'}),
      h('p', {class: 'st-in', text: '地質學是讀石頭的學問。沒有人看過台灣從海裡長出來,但岩石留下了線索。地質學家問的,多半就是下面六個問題;這個網頁裡的每一張圖,都是這樣一點一點推出來的。'}),
      h('ol', {class: 'gl'}, G.map(([q, a, e, b, f]) => h('li', {}, h('h3', {text: q}), h('p', {text: a}), h('p', {class: 'gl-e'}, h('b', {text: '台灣的例子:'}), e), h('button', {type: 'button', class: 'btn', text: b + ' →', on: {click: f}}), {'看盆地裡的五個單位': deep('練習排出先後順序', 'strat-order'), '看都巒山層': deep('年代是怎麼量出來的', 'strat-date')}[b]))),
      h('details', {class: 'gl-w', open: true}, h('summary', {text: '看懂這個網頁的十個詞'}), h('dl', {}, W.map(([a, b]) => h('div', {}, h('dt', {text: a}), h('dd', {text: b}))))),
      h('div', {class: 'st-deep'}, h('div', {}, h('b', {text: '同一層岩石，年紀為什麼可以不一樣？'}), '岩石地層和年代地層怎麼定義，先後順序和年代怎麼判斷。程度從高中到大學普通地質學。'), h('button', {type: 'button', class: 'btn primary', text: '讀地層學入門 →', on: {click: () => TS.strat()}})));
    return {QS, show, basin, go: (i, n) => { cur = QS[i]; go(n); }};
  })();
