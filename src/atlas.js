  /* ==================== 圖鑑式版面:重排頂列、首屏、六個問題與章節標題 ==================== */
  (() => {
    const h = (t, a = {}, ...k) => { const e = document.createElement(t); for (const i in a) { const v = a[i]; if (v == null) continue; if (i === 'text') e.textContent = v; else if (i === 'on') for (const n in v) e.addEventListener(n, v[n]); else e.setAttribute(i, v); } k.flat().forEach(c => c != null && c !== false && e.append(c)); return e; };
    const N = ['start', 'story', 'geology', 'rift', 'ilan', 'polar', 'ranges', 'coal', 'compare', 'stack3d', 'theories', 'about'];
    const T = {start: '從問題找', story: '七章故事', geology: '地質學在學什麼', rift: '南海張開', ilan: '宜蘭與龜山島', polar: '南北隱沒', ranges: '三座山脈', coal: '三大煤層', compare: '地層對比', stack3d: '立體堆積', strat: '地層學入門', theories: '還在爭論的事', about: '關於'};
    const no = id => String(N.indexOf(id) + 1).padStart(2, '0'), $ = s => document.querySelector(s), eb = (b, t, k) => h('p', {class: 'eyebrow' + (k ? ' k' : '')}, b && h('b', {text: b}), t);
    // 所有連結共用的落點:目標對齊固定列下緣,不留空白,主圖才放得進同一個畫面
    TS.at = (el, gap = 14) => { if (!el) return; const nav = $('#top').offsetHeight, cn = $('#story .ch-nav'), stuck = $('#story').contains(el) && getComputedStyle(cn).position === 'sticky' ? cn.offsetHeight : 0;
      scrollTo({top: Math.max(0, scrollY + el.getBoundingClientRect().top - nav - stuck - gap), behavior: TS.behavior()}); };
    TS.plate = () => TS.at($('#story .plate'));
    const jump = id => e => { e.preventDefault(); closeAll(); if (id === 'strat') TS.strat(); else if (id === 'story') TS.plate(); else TS.at($('#' + id + '>.eyebrow')); };
    const link = (id, num) => h('a', {href: '#' + id, 'data-to': id, on: {click: jump(id)}}, num && h('b', {text: N.includes(id) ? no(id) : '＋'}), T[id]);
    // 頂列:三個直接連結加三組選單;窄螢幕改成目錄面板
    const grp = (t, L) => h('details', {}, h('summary', {text: t}), h('div', {class: 'menu'}, L.map(i => link(i))));
    const mot = h('button', {type: 'button', on: {click: () => { $('#top .top-r>.btn').click(); setMot(); }}}), setMot = () => { mot.textContent = document.documentElement.classList.contains('reduced') || document.body.classList.contains('reduced') ? '動態 關' : '動態 開'; };
    const nv = h('nav', {class: 'nv', 'aria-label': '區塊導覽'}, link('start'), link('story'), link('geology'), grp('專題', ['rift', 'ilan', 'polar', 'ranges', 'coal']), grp('地層', ['compare', 'stack3d', 'strat']), grp('更多', ['theories', 'about']), mot);
    const toc = h('div', {class: 'toc', hidden: ''}, eb('', '開始'), ['start', 'story', 'geology'].map(i => link(i, 1)), eb('', '專題'), ['rift', 'ilan', 'polar', 'ranges', 'coal'].map(i => link(i, 1)), eb('', '地層與其他'), ['compare', 'stack3d', 'strat', 'theories', 'about'].map(i => link(i, 1)));
    const tb = h('button', {type: 'button', class: 'toc-b', 'aria-expanded': 'false', on: {click: () => { toc.hidden = !toc.hidden; tb.setAttribute('aria-expanded', String(!toc.hidden)); }}}, '目錄 ☰');
    const closeAll = () => { toc.hidden = true; tb.setAttribute('aria-expanded', 'false'); nv.querySelectorAll('details').forEach(d => { d.open = false; }); };
    document.addEventListener('click', e => { nv.querySelectorAll('details[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; }); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
    const brand = h('a', {class: 'brand', href: '#top', on: {click: e => { e.preventDefault(); closeAll(); scrollTo({top: 0, behavior: TS.behavior()}); }}}); brand.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 9C7 2 11 3 14 8s6 5 10 0M2 16c5-7 9-6 12-1s6 5 10 0M2 23c5-7 9-6 12-1s6 5 10 0"/></svg>台灣地層成長史';
    $('#top .top-in').prepend(brand); $('#top .top-in').append(nv, tb); document.body.append(toc); setMot();
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nv.querySelectorAll('a[data-to]').forEach(a => a.toggleAttribute('aria-current', a.dataset.to === e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
    N.forEach(id => { const s = $('#' + id); io.observe(s); s.prepend(eb(no(id), T[id])); });
    // 年代尺:七章
    const rulers = [], ruler = full => { const r = h('ol', {class: 'ruler', 'aria-label': '七章年代'}, TS.chapters.map(c => h('li', {}, h('button', {type: 'button', 'data-n': c.n, 'aria-label': `第 ${c.n} 章:${c.title}`, on: {click: () => { TS.setChapter(c.n); heroSet(c.n); if (full) TS.plate(); }}}, h('span', {class: 'n', text: c.n}), h('span', {class: 'a', text: c.image_age_label.replace('約 ', '')}), full && h('span', {class: 't', text: c.title}))))); rulers.push(r); return r; };
    // 首屏大圖:還沒選章節時放第 6 章,選了之後跟著章節換圖、地名與說明,和下方年代尺永遠一致
    const HERO = {
      1: ['約 9,000 萬年前,海底從東邊鑽到亞洲大陸底下,地底生出花崗岩漿', [[180, 335, '亞洲大陸'], [430, 425, '花崗岩'], [930, 400, '海溝旁的泥沙'], [1380, 545, '古太平洋板塊']]],
      2: ['約 3,500 萬年前,大陸邊緣被拉開,裂谷裡堆起砂和泥', [[200, 520, '亞洲大陸'], [800, 410, '雪山山脈的材料'], [1180, 480, '脊樑山脈的材料']]],
      3: ['約 1,600 萬年前,南海已經張開,台灣的位置還是海底的大陸邊緣', [[190, 500, '亞洲大陸'], [560, 410, '靠岸的砂'], [990, 420, '外海的泥'], [1370, 575, '南海海底']]],
      4: ['約 900 萬年前,南海板塊向東隱沒,東邊長出火山島', [[170, 500, '亞洲大陸'], [470, 400, '大陸邊緣的砂和泥'], [950, 580, '南海板塊'], [1375, 400, '呂宋火山島弧']]],
      5: ['約 400 萬年前,火山島撞上大陸,台灣的山露出海面', [[220, 500, '歐亞大陸'], [660, 520, '雪山山脈'], [860, 420, '脊樑山脈'], [1220, 480, '火山島弧'], [1460, 555, '菲律賓海板塊']]],
      6: ['約 150 萬年前,擠壓讓地層彎成褶皺,再沿斷層一片一片往西疊', [[250, 455, '歐亞大陸'], [470, 236, '西部麓山帶'], [1215, 200, '海岸山脈的前身'], [1430, 560, '菲律賓海板塊']]],
      7: ['今天的台灣,碰撞還在繼續,山也還在長', [[200, 520, '歐亞大陸'], [540, 345, '西部麓山帶'], [840, 450, '雪山山脈'], [1010, 340, '中央山脈'], [1240, 500, '海岸山脈'], [1470, 555, '菲律賓海板塊']]]};
    let heroN = 6, heroR; const cutA = h('div', {class: 'cut'}), cutB = h('div', {class: 'cut tx'}), hcap = h('figcaption', {class: 'cap'});
    const heroSet = n => {
      heroN = n; const [t, L] = HERO[n], hs = EVO.render({surf: () => 0, art: EVO.ART[n]}, {labels: false, title: `第 ${n} 章:${t}`}); hs.querySelectorAll('.evo-top').forEach(e => e.remove());
      const ht = EVO.el('svg', {viewBox: hs.getAttribute('viewBox'), 'aria-hidden': 'true'}); // 地名另放一層,不跟著圖的上緣淡出
      L.forEach(([x, y, a]) => ht.append(EVO.el('text', {x, y, class: 'evo-t', 'text-anchor': 'middle', 'font-size': 24}, a)));
      cutA.replaceChildren(hs); cutB.replaceChildren(ht); hcap.replaceChildren(h('b', {}, '圖版 ', h('i', {text: n})), t, h('span', {class: 'r', text: '示意圖,非實際比例'})); markHero();
    };
    const markHero = () => heroR && heroR.querySelectorAll('button').forEach(b => +b.dataset.n === heroN ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    heroSet(TS.state.chapter === 1 ? 6 : TS.state.chapter); TS.on('chapter', () => heroSet(TS.state.chapter));
    const go = f => h('button', {type: 'button', class: 'btn primary', text: f, on: {click: () => { TS.setChapter(1); heroSet(1); TS.plate(); }}});
    $('main').prepend(h('div', {class: 'hero'}, h('div', {class: 'hero-h'}, h('div', {}, eb('', '2.7 億年前到今天'), h('h2', {text: '台灣地層成長史'})), h('div', {class: 'hero-s'}, h('p', {text: '台灣是怎麼從海裡長出來的？今天的高山，曾經是河谷、海岸，甚至是深海。切開地殼，從一層層岩石看起。'}), h('div', {}, go('回到還沒有台灣的時候 →'), h('a', {href: '#geology', text: '地質學在學什麼', on: {click: jump('geology')}})))),
      h('figure', {class: 'hero-f'}, cutA, cutB, hcap), heroR = ruler(true))); markHero();
    // 六個問題:改成目錄條目
    $('#start .q-g').querySelectorAll('.q-b').forEach((b, i) => { const t = b.textContent; b.replaceChildren(h('b', {text: String(i + 1).padStart(2, '0')}), h('span', {text: t}), h('i', {text: '→', 'aria-hidden': 'true'})); });
    $('#start .st-m').querySelectorAll('.btn').forEach(b => b.remove());
    // 章節標題與圖說
    const head = h('div', {class: 'ch-head'}), cap = h('figcaption', {class: 'cap'}), plate = h('div', {class: 'plate'}); $('#story .st-grid').before(plate);
    plate.append(head, $('#story .st-left>.sub'), h('figure', {class: 'plate-f', style: 'margin:0'}, $('#story .st-wrap'), cap));
    const lg = $('#story .st-gr'); lg.before(eb('', '怎麼讀這張圖', 1)); [...lg.children].slice(4).forEach(e => e.remove());
    const ic = (d, t) => { const s = h('span', {class: 'lg'}); s.innerHTML = `<svg width="46" height="18" viewBox="0 0 46 18" aria-hidden="true">${d}</svg>`; s.append(t); return s; };
    lg.append(ic('<path d="M2 9H34" stroke="#1B2A32" stroke-opacity=".55" stroke-width="7"/><path d="M2 9H34" stroke="#FFFDF7" stroke-width="4" stroke-dasharray="9 5"/><path d="M32 2L44 9L32 16z" fill="#FFFDF7" stroke="#1B2A32"/>', '泥沙搬運方向'), ic('<path d="M2 9H44" stroke="#9B1C1C" stroke-width="3.5"/><path d="M10 9h9l-4.5-7zM28 9h9l-4.5-7z" fill="#9B1C1C"/>', '逆衝斷層(齒在往上爬的那一側)'), ic('<rect x="2" y="2" width="42" height="14" fill="#FFFDF7" stroke="#1B2A32"/>', '可以點的地層'));
    $('#story .rk').before(eb('', '先後與山脈', 1)); $('#story .st-pick').before(eb('', '你點的地層', 1));
    // 台灣東西向構造的參考文獻:只在有褶皺的章節出現
    const src = h('p', {class: 'rk-f fold-src'}, h('b', {text: '褶皺是依構造樣式畫的示意,不是哪一座山的實測剖面。'}), ' 梨山斷層走向東北－西南,斷層面高角度向東南傾(多在 60°–80°,局部近乎垂直),圖上照這個方向畫。參考:', ...[['Malavieille 2010,台灣造山楔剖面與砂箱實驗', 'https://rock.geosociety.org/gsatoday/archive/20/1/article/i1052-5173-20-1-4.htm'], ['Thomas 等 2014,弧陸碰撞三階段剖面', 'https://doi.org/10.1016/j.tecto.2014.05.038'], ['Lee 等 1997,梨山斷層兩側的褶皺與劈理', 'https://doi.org/10.1016/S0040-1951(96)00300-9'], ['Clark 等 1993,雪山山脈構造', 'https://basin.earth.ncu.edu.tw/download/lab%20reading/Taiwan%20geology/Clark,%20M.B.etal_Hsushan.range.pop.up1993.tectonics.pdf']].flatMap(([t, u], i) => [i ? '、' : '', h('a', {href: u, target: '_blank', rel: 'noopener noreferrer', text: t})]));
    $('#story .rk').after(src);
    // 北部火山、台北盆地、南北隱沒的說明框:移到圖例下方,按鈕旁邊就能展開圖
    lg.after($('#story .st-boxes'));
    const upd = () => { const n = TS.state.chapter, c = TS.chapters.find(x => x.n === n); if (!c) return;
      head.replaceChildren(h('div', {class: 'ch-hd'}, h('div', {class: 'no', text: n}), h('div', {}, eb('第 ' + n + ' 章', c.image_age_label), h('h3', {text: c.title}))), h('p', {class: 'tx'}, c.body.split('\n\n').map(t => h('span', {class: 'pg', text: t})), n === 2 || n === 3 ? h('button', {type: 'button', class: 'in-link', text: n === 2 ? '繼續看圖｜大陸怎麼裂開，長出南海？ ↓' : '繼續看圖｜南海張開時，台灣所在的位置怎麼了？ ↓', on: {click: () => document.dispatchEvent(new CustomEvent('rift:open', {detail: {step: n - 2, chapter: n}}))}}) : ''));
      cap.replaceChildren(h('b', {}, '圖版 ', h('i', {text: n})), n === 5 && document.querySelector('#story .sub .btn')?.getAttribute('aria-pressed') === 'true' ? '約 600 萬年前' : c.image_age_label, h('span', {class: 'r', text: '示意圖,非實際比例,垂直方向放大過'})); src.hidden = n < 5; $('#story .rk').previousElementSibling.hidden = n < 2;
      rulers.filter(r => r !== heroR).forEach(r => r.querySelectorAll('button').forEach(b => +b.dataset.n === n ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
      document.querySelectorAll('#story .rk-n').forEach(e => { e.style.setProperty('--c', e.style.background || e.style.backgroundColor); }); };
    TS.on('chapter', upd); $('#story').addEventListener('click', () => setTimeout(upd)); upd();
    // 窄螢幕的分頁可以左右捲:選到的分頁自動捲進畫面
    new MutationObserver(L => L.forEach(({target: b}) => { const x = b.closest('.x-tabs'); if (x && b.getAttribute('aria-pressed') === 'true' && x.scrollWidth > x.clientWidth) x.scrollTo({left: b.offsetLeft - x.offsetLeft - (x.clientWidth - b.offsetWidth) / 2, behavior: TS.behavior()}); })).observe($('main'), {subtree: true, attributes: true, attributeFilter: ['aria-pressed']});
    $('main').append(h('div', {class: 'ft'}, h('span', {text: '台灣地層成長史。圖都是示意圖,用來說明先後與來源。最後更新:2026-12-24'}), h('a', {href: '#about', text: '資料來源與說明', on: {click: jump('about')}})));
  })();
