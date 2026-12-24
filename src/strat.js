  /* ---------- 地層學入門(子頁面) ----------
     網址加 #strat 就會打開;打開時其他區塊先收起來,離開時回到原來的位置。
     定義依據:國際地層委員會《地層指南》的岩石、生物、年代地層三章;台灣的年代取自本頁地層資料。 */
  const STRAT = (() => {
    const s = (n, a = {}, ...k) => { const e = svgEl(n, a); k.flat().forEach(c => c != null && e.append(c)); return e; };
    const root = h('section', {id: 'strat', 'aria-labelledby': 'strat-h'});
    const P = (...t) => h('p', {class: 'sg-p'}, t);
    const out = (text, fn) => h('button', {type: 'button', class: 'btn', text: text + ' →', on: {click: () => { close(); if (TS.state.selected) TS.select(null); setTimeout(fn, 60); }}}); // 回到主網頁的某個地方;先收起上次選的地層,位置卡才不會擋住圖
    const layer = id => () => TS.select(id, {scroll: true});
    const at = id => () => TS.at(document.querySelector(`#${id}>.eyebrow`));
    const SAND = '#E2B752', MUD = '#6F8A9C', LAND = '#A9BE8B', LIME = '#D9DDD3', INK = '#1B2A32', RUST = '#94391E';
    const tx = (x, y, t, o = {}) => s('text', {x, y, 'text-anchor': o.a || 'middle', class: 'sg-t ' + (o.c || ''), 'font-size': o.s || 20}, t);
    const defs = k => s('defs', {},
      s('pattern', {id: k + 's', width: 16, height: 16, patternUnits: 'userSpaceOnUse'}, s('circle', {cx: 4, cy: 4, r: 1.5, fill: '#6B4E12', opacity: .6}), s('circle', {cx: 12, cy: 11, r: 1.2, fill: '#6B4E12', opacity: .5})),
      s('pattern', {id: k + 'm', width: 26, height: 12, patternUnits: 'userSpaceOnUse'}, s('path', {d: 'M2 4h12M15 10h9', stroke: '#22333D', 'stroke-width': 1.2, opacity: .5})),
      s('pattern', {id: k + 'l', width: 30, height: 20, patternUnits: 'userSpaceOnUse'}, s('path', {d: 'M0 .5h30M0 10.5h30M8 0v10M23 10v10', stroke: '#4F5C58', 'stroke-width': 1.1, opacity: .55, fill: 'none'})),
      s('pattern', {id: k + 'x', width: 22, height: 22, patternUnits: 'userSpaceOnUse'}, s('path', {d: 'M4 6h6M7 3v6M15 16h5M17.500 13.500v5', stroke: '#5A2A24', 'stroke-width': 1.2, opacity: .6})));

    /* 圖一:海水慢慢淹上陸地,同一套岩石用三種方法分 */
    const M1 = [
      {k: 'lith', b: '看岩石', h: '岩石地層：把同一種岩石畫在一起', p: '砂岩歸砂岩，泥岩歸泥岩，界線畫在岩性改變的地方。結果界線是斜的：東井的砂岩在時段一到二堆成，西井的砂岩要到時段三到五才出現。它們是同一層砂岩，年紀卻不一樣。'},
      {k: 'time', b: '看時間', h: '年代地層：把同一段時間的岩石畫在一起', p: '界線畫在同一個時刻，所以是平的，直接切過砂岩和泥岩。同一個時段裡，西邊是泥炭沼澤，中間是海灘的砂，東邊是外海的泥：岩石不同，卻同時形成。'},
      {k: 'bio', b: '看化石', h: '生物地層：把含有同一種化石的岩石畫在一起', p: '生物會演化，也會滅絕，而且不會重來，所以化石帶的界線很接近時間界線。但它不一定完全同時：這些生物只住在海裡，陸地那一側就找不到；牠們擴散到西邊，也可能比東邊晚一些。'}];
    const fig1 = mode => {
      const W = 1000, X0 = 70, X1 = 900, B = 372, H = 60, yy = t => B - t * H, L = t => Math.max(X0 + 13, 610 - 112 * t), R = t => 815 - 112 * t, U = 'sg' + mode;
      const edge = f => { const a = []; for (let i = 0; i <= 20; i++) { const t = i / 4; a.push([f(t) + (i % 2 ? 13 : -13), yy(t)]); } return a; }; // 岩性交錯的鋸齒邊
      const l = edge(L), r = edge(R), d = q => 'M' + q.map(v => v.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z', top = yy(5);
      const g = s('svg', {viewBox: `0 0 ${W} 440`, class: 'sg-f', role: 'img', 'aria-label': M1.find(m => m.k === mode).p}, defs(U));
      const face = (q, c, p, o = 1) => g.append(s('path', {d: d(q), fill: c, opacity: o}), p ? s('path', {d: d(q), fill: `url(#${U}${p})`}) : '');
      const land = [[X0, B], ...l, [X0, top]], sand = [...l, ...[...r].reverse()], mud = [...r, [X1, top], [X1, B]];
      g.append(s('rect', {x: X0, y: 24, width: X1 - X0, height: top - 24, fill: '#CFE0E2'}), s('path', {d: `M${X0} 24H${L(5)}V${top}H${X0}Z`, fill: '#F5F1E6'}));
      const dim = mode === 'lith' ? 1 : .42;
      face(land, LAND, '', dim); face(sand, SAND, 's', dim); face(mud, MUD, 'm', dim);
      if (mode === 'time') ['#5A7F78', '#7C9D8B', '#B9BE8E', '#D9A766', '#C27A50'].forEach((c, i) => g.append(s('rect', {x: X0, y: yy(i + 1), width: X1 - X0, height: H, fill: c, opacity: .55, stroke: RUST, 'stroke-width': 3}), tx(X0 + 14, yy(i + .5) + 7, '時段' + '一二三四五'[i], {a: 'start', c: 'b'})));
      else for (let i = 1; i < 5; i++) g.append(s('path', {d: `M${X0} ${yy(i)}H${X1}`, stroke: INK, 'stroke-width': 1, 'stroke-dasharray': '3 7', opacity: .55}));
      if (mode === 'lith') g.append(...[l, r].map(q => s('path', {d: d(q).slice(0, -1), fill: 'none', stroke: RUST, 'stroke-width': 4, 'stroke-linejoin': 'round'})), tx(200, 245, '泥炭與陸地的泥', {c: 'b'}), tx(462, 200, '砂岩', {c: 'b', s: 24}), tx(770, 200, '泥岩', {c: 'b', s: 24}));
      if (mode === 'bio') {
        const z = [[[640, 2.05], [X1, 1.95]], [[235, 4.25], [420, 3.95], [610, 3.75], [X1, 3.55]]]; // 化石帶界線:往西略晚,到陸地就中斷
        z.forEach(q => g.append(s('path', {d: 'M' + q.map(([x, t]) => `${x} ${yy(t)}`).join('L'), fill: 'none', stroke: RUST, 'stroke-width': 4, 'stroke-dasharray': '14 7'})));
        const shell = (x, t, k) => g.append(k === 0 ? s('path', {d: `M${x} ${yy(t)}m-11 6a11 11 0 0 1 22 0zM${x} ${yy(t) - 5}v11m-5 -9l-2 9m9 -9l2 9`, fill: '#FFFDF7', stroke: INK, 'stroke-width': 1.6}) : k === 1 ? s('path', {d: `M${x} ${yy(t)}m0 -11l3.500 7 7.500 1 -5.500 5.500 1.500 7.500 -7 -3.500 -7 3.500 1.500 -7.500 -5.500 -5.500 7.500 -1z`, fill: '#F6E9B8', stroke: INK, 'stroke-width': 1.6}) : s('path', {d: `M${x + 7} ${yy(t)}a3 3 0 0 0 -6 0a6 6 0 0 0 11 2a10 10 0 0 0 -20 -2a11 11 0 0 0 11 11`, fill: 'none', stroke: INK, 'stroke-width': 3}));
        [[720, .5], [800, 1.2], [860, .45], [690, 1.45]].forEach(([x, t]) => shell(x, t, 0)); [[670, 2.6], [750, 3], [840, 2.5], [540, 2.9]].forEach(([x, t]) => shell(x, t, 1)); [[500, 4.5], [660, 4.3], [780, 4.4], [860, 4.2], [380, 4.6]].forEach(([x, t]) => shell(x, t, 2));
        g.append(tx(820, yy(1.5) - 2, '化石帶甲', {c: 'b'}), tx(740, yy(3.4), '化石帶乙', {c: 'b'}), tx(740, yy(4.75), '化石帶丙', {c: 'b'}), tx(220, 245, '陸地上沒有這些化石', {c: 'b'}));
      }
      g.append(s('path', {d: `M${X0} ${B}H${X1}`, stroke: INK, 'stroke-width': 3}));
      [[290, '西井'], [610, '東井']].forEach(([x, n]) => g.append(s('path', {d: `M${x} 46V${B}`, stroke: INK, 'stroke-width': 4}), s('path', {d: `M${x - 14} 46l14 -24 14 24z`, fill: INK}), tx(x + 20, 44, n, {a: 'start', c: 'b'})));
      if (mode === 'lith') [[290, 2.85, 4.7], [610, 0, 1.8]].forEach(([x, a, b]) => g.append(s('path', {d: `M${x} ${yy(a)}V${yy(b)}`, stroke: RUST, 'stroke-width': 11})));
      g.append(tx(X0, 412, '西，陸地', {a: 'start'}), tx(X1, 412, '東，外海', {a: 'end'}), s('path', {d: `M938 ${B}V${top + 8}m-8 14l8 -14 8 14`, stroke: INK, 'stroke-width': 2.500, fill: 'none'}), tx(938, top - 8, '新'), tx(938, 400, '老'));
      return g;
    };
    const f1 = h('div', {class: 'sg-w'}), f1h = h('h4'), f1p = h('p', {class: 'sg-p', 'aria-live': 'polite'}), f1b = M1.map((m, i) => h('button', {type: 'button', class: 'btn', text: m.b, on: {click: () => set1(i)}}));
    const set1 = i => { f1b.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); f1.replaceChildren(fig1(M1[i].k)); f1h.textContent = M1[i].h; f1p.textContent = M1[i].p; };

    /* 圖二:真實的地層跨過年代界線 */
    const CROSS = [['mushan', '木山層', 24, 21, 23.03, '漸新世', '中新世'], ['guizhulin', '桂竹林層', 6.5, 3.6, 5.333, '中新世', '上新世'], ['songshan', '松山層', .023, 0, .0117, '更新世', '全新世']];
    const cross = h('ul', {class: 'sg-x'}, CROSS.map(([id, n, a, b, c, A, B]) => { const q = (a - c) / (a - b) * 100;
      return h('li', {}, h('button', {type: 'button', class: 'linkbtn', text: n, on: {click: () => { close(); setTimeout(layer(id), 60); }}}),
        h('div', {class: 'sg-bar'}, h('i', {style: {width: q + '%', background: '#7C9D8B'}}, A), h('i', {style: {width: 100 - q + '%', background: '#D9A766'}}, B)),
        h('div', {class: 'sg-ax'}, h('span', {text: TS.age(a)}), h('b', {style: {left: q + '%'}, text: '界線 ' + TS.age(c)}), h('span', {text: TS.age(b)}))); }));

    /* 圖三:誰先誰後,依序點選 */
    const EV = [
      {n: '三層岩石依序堆積', k: 'a', r: '疊置定律：沒有被翻過來時，下面的岩層先堆成。這三層最初都是水平的，後來才傾斜。', no: '岩脈、侵蝕面和斷層都切到它們，它們一定更早就在那裡。'},
      {n: '岩漿擠進裂縫，變成岩脈', k: 'b', r: '截切定律：岩脈切過三層岩石，所以比它們年輕。', no: '看看岩脈切過了誰，又被誰切斷。'},
      {n: '抬升、侵蝕，磨出平坦的面', k: 'c', r: '侵蝕面把傾斜的岩層和岩脈一起削平，所以比它們都年輕。這裡少掉了一段紀錄。', no: '侵蝕面削掉了誰的頂端？被削的東西要先存在。'},
      {n: '礫石和砂蓋上去', k: 'd', r: '礫石層平平地蓋在侵蝕面上，裡面還夾著下方岩石的碎塊。被包在裡面的碎塊，一定比包住它的岩層老。', no: '礫石層蓋在一個平坦的面上，那個面要先形成。'},
      {n: '斷層錯開全部岩層', k: 'e', r: '斷層連最上面的礫石層也錯開了，所以它最年輕。', no: '斷層錯開了最上面的礫石層，礫石層要先在那裡才會被錯開。'}];
    const fig3 = done => {
      const U = 'sgq', g = s('svg', {viewBox: '0 0 800 400', class: 'sg-f', role: 'img', 'aria-label': '剖面圖：三層傾斜的岩石被岩脈切過，上方有侵蝕面和水平的礫石層，斷層把它們全部錯開'}, defs(U));
      const block = () => { const b = s('g', {}); b.append(s('rect', {x: -60, y: 60, width: 920, height: 460, fill: '#8C7B6A'}));
        [[LIME, 'l', 0], [SAND, 's', 1], [MUD, 'm', 2]].forEach(([c, p, i]) => { const y = 390 - i * 118, q = `M-60 ${y + 130}L860 ${y - 260}V${y - 378}L-60 ${y + 12}Z`; b.append(s('path', {d: q, fill: c, stroke: INK, 'stroke-width': 2}), s('path', {d: q, fill: `url(#${U}${p})`})); });
        b.append(s('path', {d: 'M-60 -200H860V-10L-60 370Z', fill: '#B98E6B', stroke: INK, 'stroke-width': 2, transform: 'translate(0 -212)'}),
          s('path', {d: 'M205 520L262 60H290L236 520Z', fill: '#B2483A', stroke: INK, 'stroke-width': 2}), s('path', {d: 'M205 520L262 60H290L236 520Z', fill: `url(#${U}x)`}),
          s('rect', {x: -60, y: -80, width: 920, height: 128, fill: '#F5F1E6'}), s('rect', {x: -60, y: 48, width: 920, height: 82, fill: '#E6D6AE', stroke: INK, 'stroke-width': 2}));
        for (let i = 0; i < 46; i++) b.append(s('ellipse', {cx: -50 + i * 20, cy: 118 - (i * 7 % 23), rx: 5 + i % 4, ry: 4 + i % 3, fill: [LIME, SAND, MUD, '#B2483A'][i % 4], stroke: INK, 'stroke-width': .9}));
        b.append(s('path', {d: 'M-60 130H860', stroke: RUST, 'stroke-width': 5})); return b; };
      const cl = (id, d) => s('clipPath', {id: U + id}, s('path', {d}));
      g.append(cl('L', 'M0 0H600L520 400H0Z'), cl('R', 'M600 0H800V400H520Z'), s('rect', {width: 800, height: 400, fill: '#F5F1E6'}),
        s('g', {'clip-path': `url(#${U}L)`}, block()), s('g', {'clip-path': `url(#${U}R)`}, s('g', {transform: 'translate(-9 45)'}, block())), s('path', {d: 'M596 20L520 400', stroke: INK, 'stroke-width': 5}),
        s('path', {d: 'M556 128v0m0 -4l-13 65m-9 -15l9 15 12 -11', stroke: INK, 'stroke-width': 0, fill: 'none'}));
      const at = {a: [420, 300], b: [240, 250], c: [90, 130], d: [420, 82], e: [560, 210]};
      done.forEach((e, i) => { const [x, y] = at[e.k]; g.append(s('circle', {cx: x, cy: y, r: 21, fill: RUST, stroke: '#fff', 'stroke-width': 3}), tx(x, y + 8, String(i + 1), {c: 'w', s: 24})); });
      return g;
    };
    const q3 = h('div', {class: 'sg-w'}), q3b = h('div', {class: 'sg-q'}), q3p = h('p', {class: 'sg-a', 'aria-live': 'polite'}), ORD = [3, 1, 4, 0, 2]; let done = [];
    const q3say = t => { q3p.textContent = t; };
    const draw3 = () => { q3.replaceChildren(fig3(done)); q3b.replaceChildren(...ORD.map(i => { const e = EV[i], k = done.indexOf(e);
      return h('button', {type: 'button', class: 'btn', 'data-k': e.k, disabled: k >= 0, on: {click: () => { if (EV[done.length] === e) { done.push(e); draw3(); q3say((done.length === 5 ? '全部排對了。' : '對。') + e.r); (q3b.querySelector('.btn:not([disabled])') || q3b.lastChild).focus({preventScroll: true}); } else q3say('還不是它。' + e.no); }}}, k >= 0 && h('b', {text: k + 1}), e.n); }),
      done.length ? h('button', {type: 'button', class: 'btn sg-r', text: '重新排一次', on: {click: () => { done = []; draw3(); q3say('從最早發生的事開始點。'); }}}) : ''); };

    /* 圖四:四種不整合 */
    const gap = k => { const U = 'sgu' + k, g = s('svg', {viewBox: '0 0 300 170', class: 'sg-f', role: 'img', 'aria-label': GAP.find(x => x[0] === k)[1]}, defs(U));
      const lay = (y0, n, C, d = 0) => { for (let i = 0; i < n; i++) { const y = y0 + i * 26, q = `M-10 ${y + d}L310 ${y - d}V${y + 27 - d}L-10 ${y + 27 + d}Z`, [c, p] = C[i % C.length]; g.append(s('path', {d: q, fill: c, stroke: INK, 'stroke-width': 1.3}), s('path', {d: q, fill: `url(#${U}${p})`})); } };
      const A = [[MUD, 'm'], [SAND, 's'], [LIME, 'l']], B = [[SAND, 's'], [LIME, 'l'], [MUD, 'm']], wav = 'M-10 92C30 78 60 104 100 90S170 80 200 96 270 86 310 92', cap = d => { g.append(s('path', {d: d + 'V-10H-10Z', fill: '#E6D6AE'}), s('path', {d: d + 'V-10H-10Z', fill: `url(#${U}s)`})); [28, 56].forEach(y => g.append(s('path', {d: `M-10 ${y}H310`, stroke: INK, 'stroke-width': 1.3}))); g.append(s('path', {d, fill: 'none', stroke: RUST, 'stroke-width': 4.500})); };
      if (k === 'ang') { lay(-40, 11, A, 70); cap(wav); }
      if (k === 'dis') { lay(66, 5, B); cap(wav); }
      if (k === 'par') { lay(88, 4, B); cap('M-10 88H310'); g.lastChild.setAttribute('stroke-dasharray', '13 8'); }
      if (k === 'non') { g.append(s('rect', {y: 60, width: 300, height: 120, fill: '#D9A39A'}), s('rect', {y: 60, width: 300, height: 120, fill: `url(#${U}x)`})); cap(wav); }
      g.append(s('rect', {x: .75, y: .75, width: 298.500, height: 168.500, fill: 'none', stroke: INK, 'stroke-width': 1.5})); return g; };
    const GAP = [['ang', '交角不整合', 'angular unconformity', '下面的岩層先被推斜或褶皺，抬升後受侵蝕；等到地面沉降，上面才蓋上新地層。上下兩組岩層斜交成一個角度。', '台北盆地：傾斜的第三紀砂岩與泥岩，上面直接蓋著四十萬年內的沉積物。'],
      ['dis', '假整合', 'disconformity', '上下岩層大致平行，中間看得到高低起伏的侵蝕面。', '台灣西南部的崁下寮層與二重溪層之間，約 99 萬到 78 萬年前有幾個這樣的面。'],
      ['par', '平行不整合（準整合）', 'paraconformity', '上下岩層平行，也幾乎看不出侵蝕面，要靠化石或地層對比才知道少了一段時間。', null],
      ['non', '非整合', 'nonconformity', '沉積岩直接蓋在花崗岩或變質岩上。深處的岩石得先抬升、露出地表受侵蝕，才可能被蓋住。如果是岩漿後來才擠進沉積岩，那叫侵入接觸，不是非整合。', null]];

    /* 內容 */
    const SEC = [['strat', '開頭'], ['strat-rock', '岩石地層'], ['strat-time', '年代地層'], ['strat-order', '先後順序'], ['strat-date', '定年'], ['strat-gap', '少掉的時間'], ['strat-use', '讀懂對比表']];
    const sec = (id, eb, t, ...k) => h('div', {class: 'sg-s', id}, h('p', {class: 'eyebrow', text: eb}), h('h3', {text: t}), k);
    const tb = (head, rows, cls) => h('div', {class: 'x-scroll', tabindex: '0', role: 'group', 'aria-label': '表格，可左右捲動'}, h('table', {class: 'x-tb ' + (cls || '')}, h('thead', {}, h('tr', {}, head.map(t => h('th', {scope: 'col', text: t})))), h('tbody', {}, rows.map(r => h('tr', {}, r.map((t, i) => h(i ? 'td' : 'th', i ? {} : {scope: 'row'}, t)))))));
    const dl = L => h('dl', {class: 'sg-dl'}, L.map(([a, b]) => h('div', {}, h('dt', {text: a}), h('dd', {}, b))));
    const REF = [['國際地層委員會，岩石地層單位', 'https://stratigraphy.org/guide/litho'], ['國際地層委員會，年代地層單位', 'https://stratigraphy.org/guide/chron'], ['國際地層委員會，生物地層單位', 'https://stratigraphy.org/guide/bio'], ['國際地層委員會，全球界線層型（金釘子）', 'https://stratigraphy.org/gssps/'], ['中央大學沉積盆地研究室，岩石地層講義', 'https://basin.earth.ncu.edu.tw/download/courses/sequence_strat/2_lithostrat2026.pdf'],
      ['台大科學教育發展中心，不整合', 'https://case.ntu.edu.tw/highscope/%E4%B8%8D%E6%95%B4%E5%90%88%EF%BC%88unconformity%EF%BC%89/index.html'], ['Dickinson & Gehrels 2009，碎屑鋯石與最大沉積年代', 'https://experts.arizona.edu/en/publications/use-of-u-pb-ages-of-detrital-zircons-to-infer-maximum-depositiona/'], ['Vaucher 等 2021，卓蘭層的古地磁與化石年代', 'https://doi.org/10.1038/s41598-021-96372-x'], ['Teng 等 2001，台北盆地', 'https://homepage.ntu.edu.tw/~tengls/document/Teng-LS_2001.pdf'], ['Chen 等 2001，台灣西南部前陸盆地', 'https://basin.earth.ncu.edu.tw/download/lab%20reading/Taiwan%20geology/ChenWS_etal_2001_GSAB_Taiwan_foreland.pdf'], ['周稟珊等 2019，眉溪砂岩', 'https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=/2019/201914250/f1611049861891.pdf'], ['教育部，十二年國教自然科學領域課程綱要', 'https://www.naer.edu.tw/upload/1/16/doc/820/十二年國民基本教育課程綱要國民中小學暨普通型高級中等校-自然科學領域.pdf']];
    root.append(
      h('button', {type: 'button', class: 'sg-back', text: '← 回到台灣地層成長史', on: {click: () => close(true)}}),
      h('p', {class: 'eyebrow', text: '地層學入門'}), h('h2', {id: 'strat-h', tabindex: '-1', text: '同一層岩石，年紀為什麼可以不一樣？'}),
      h('p', {class: 'sg-lead', text: '地層可以照岩石分，也可以照時間分，兩種分法畫出來的界線常常對不上。分清楚這兩件事，就能看懂地質圖和地層表。這一頁從高中地球科學講起，程度到大學普通地質學。'}),
      h('nav', {class: 'x-tabs sg-nav', 'aria-label': '本頁段落'}, SEC.slice(1).map(([id, t]) => h('a', {class: 'btn', href: '#' + id, text: t, on: {click: e => { e.preventDefault(); open(id); }}}))),
      h('div', {class: 'sg-two'}, h('figure', {}, h('div', {class: 'x-tabs', role: 'group', 'aria-label': '選擇分法'}, f1b), f1, h('figcaption', {text: '示意圖。海面慢慢上升，海灘一步步退向陸地。愈往上，岩石愈年輕。'})),
        h('div', {}, f1h, f1p, h('p', {class: 'sg-p sg-n'}, h('b', {text: '順便學一個定律：'}), '從西井由下往上看，依序是陸地、海灘、外海；在同一個時段由西往東走，順序也一樣。只要中間沒有缺一段，直著看到的順序，就是當年橫著並排的環境。這叫華爾特定律。'))),

      sec('strat-rock', '岩石地層', '一層岩石要有什麼條件，才能取名字？',
        P('岩石地層只看岩石本身：成分、顆粒粗細、顏色、沉積構造。年代和成因都不列入定義，因為那些是推論，日後可能會改。'),
        dl([['分得出來', '和上下的岩層明顯不同，在野外或岩心裡認得出來。'], ['畫得出來', '能在地質圖上連續追蹤。厚度沒有硬性規定，從不到一公尺到幾千公尺都有。'], ['有標準地點', '指定一個露頭當標準剖面，別人可以去現場核對。'], ['有自己的名字', '用地名加上「層」。木山、石底、南莊都是地名。有些名稱直接寫出主要岩石，例如錦水頁岩、關刀山砂岩。']]),
        h('h4', {text: '由大到小四個層級'}),
        h('div', {class: 'sg-rk'}, [['層群', 'group', '兩個以上相關的層'], ['層', 'formation', '最基本的單位，地質圖上畫的就是它'], ['段', 'member', '一層之內再細分，例如頭嵙山層分成香山段和火炎山段'], ['單層', 'bed', '一層特別好認的岩石，例如一層火山灰']].map(([a, b, c], i) => h('div', {style: {'marginLeft': i * 5 + '%'}}, h('b', {text: a}), h('i', {text: b}), h('span', {text: c})))),
        h('div', {class: 'sg-go'}, out('看頭嵙山層香山段', layer('xiangshan')), out('看錦水頁岩', layer('jinshui')))),

      sec('strat-time', '年代地層', '「中新統」和「中新世」，差在哪裡？',
        P('「世」是一段時間，「統」是那段時間裡留下來的岩石。說「石底層屬於中新統」，講的是岩石；說「石底層在中新世堆成」，講的是時間。兩套名稱一一對應。'),
        tb(['岩石（年代地層）', '時間（地質年代）', '例子'], [['宇', '宙', '顯生宇／顯生宙'], ['界', '代', '新生界／新生代'], ['系', '紀', '新近系／新近紀'], ['統', '世', '中新統／中新世'], ['階', '期', '阿啟坦階／阿啟坦期，中新世最早的一期']]),
        P('這些界線全世界共用。地質學家選一個連續又含有豐富化石的剖面，在某一點訂下界線，俗稱「金釘子」。只訂每個單位的底，下一個單位的底就是它的頂，中間才不會重疊或漏掉。中新世的底訂在義大利，約 2,303 萬年前。'),
        h('h4', {text: '台灣的地層，不會剛好停在年代界線上'}), P('一層岩石什麼時候堆完，要看河流、海面和地殼怎麼動，和年代表無關。下面三層都跨過了一條國際年代界線。'), cross,
        h('h4', {text: '三種分法放在一起'}),
        tb(['', '依據什麼', '基本單位', '界線同時嗎'], [['岩石地層', '岩石的種類與特徵', '層', '不一定，常常穿過時間'], ['生物地層', '岩石裡的化石', '化石帶', '接近同時，仍會受環境影響'], ['年代地層', '岩石形成的時間', '階', '定義上全球同時']])),

      sec('strat-order', '先後順序', '沒有任何數字，也能排出先後',
        P('下面這個剖面發生過五件事。看誰切斷誰、誰蓋住誰，從最早的開始點。'),
        h('div', {class: 'sg-two'}, h('figure', {}, q3), h('div', {}, q3b, q3p)),
        P('這樣排出來的是「相對年代」：知道先後，不知道相差幾年。要對比兩個相距很遠的地方，可以靠化石。存活時間短、分布又廣的生物最好用，稱為標準化石；只住在特定環境裡的生物，則用來判斷當時的環境，稱為指相化石。')),

      sec('strat-date', '定年', '幾百萬年這種數字，是怎麼量出來的？',
        dl([['放射性定年', '鋯石結晶時會把鈾鎖在裡面，鈾按固定速度變成鉛。量出兩者的比例，就知道它結晶多久了。火山灰裡的鋯石和噴發時間很接近，最適合拿來替地層定年。'],
          ['砂粒裡的鋯石', '砂岩裡的鋯石是從更老的岩石沖下來的，量到的是砂粒的年紀。它只能說明「這層砂岩不會比最年輕的砂粒更老」。眉溪砂岩底部最年輕的鋯石約 3,310 萬年，所以那裡的砂是在這之後才堆積的。'],
          ['化石', '一種化石出現和消失的時間，在別處定過年，就能拿來對照。但化石也可能從老地層被沖出來，再埋進新地層，讓岩石看起來太老。'],
          ['地磁', '地球磁場的南北極反轉過很多次，岩石會記下當時的方向。把反轉的順序和全球紀錄比對，就能定出年代。苗栗後龍溪的卓蘭層，就是配合化石這樣定的。']]),
        P('每種方法都有弱點，所以通常要好幾種互相核對。這個網頁裡標「估計值」的年代，就是還缺少直接證據的。'),
        h('div', {class: 'sg-go'}, out('看眉溪砂岩', layer('meixi')), out('看卓蘭層', layer('zhuolan')))),

      sec('strat-gap', '少掉的時間', '兩層岩石緊緊貼著，中間可能少了幾百萬年',
        P('沉積會停，堆好的岩層也會被侵蝕掉。這種缺了一段時間的接觸面叫不整合。紅線就是少掉的時間。台灣的教材常把「假整合」和「平行不整合」當成同一件事，也有資料把兩個名稱對調。這裡把看得到侵蝕面的叫假整合，看不出來的叫平行不整合，並附上英文。'),
        h('div', {class: 'sg-g'}, GAP.map(([k, n, en, t, e]) => h('div', {}, gap(k), h('h4', {}, n, h('i', {text: en})), h('p', {text: t}), e && h('p', {class: 'sg-e'}, h('b', {text: '台灣的例子：'}), e)))),
        h('div', {class: 'sg-go'}, out('看台北盆地的基盤', ROUTE.basin('tertiary')))),

      sec('strat-use', '讀懂對比表', '現在，回頭看台灣的地層對比表',
        h('ul', {class: 'sg-ul'}, [['直的是時間', '長條的上下兩端是堆積開始和結束的年代。長條長，代表堆了很久，不代表岩層厚。'], ['橫的是地區', '同一條水平線上的地層同時堆成。石底層在北部是含煤的海岸沼澤，同一時間台中以南是沒有煤的淺海泥沙。'], ['名稱是岩石地層', '同一個名稱在不同地方，年代可以略有差別。反過來，同時形成的岩石，各地名稱也常常不同。'], ['空白有兩種可能', '也許那段時間沒有堆積，或堆好後又被侵蝕掉；也許只是還沒整理到資料。']].map(([a, b]) => h('li', {}, h('b', {text: a}), b))),
        h('div', {class: 'sg-go'}, out('打開地層對比表', at('compare')), out('看三大煤層怎麼往南變化', at('coal'))),
        h('h4', {text: '高中課程學到哪裡'}),
        tb(['課程', '和這一頁有關的內容'], [['必修', '用化石對比地層的相對年代；用化石與放射性同位素定年推論絕對年代'], ['加深加廣選修「地質與環境」', '用標準化石、指相化石與地質構造判斷沉積環境與年代；綜合多種證據推論地球歷史；用地質圖了解岩層分布與構造'], ['大學普通地質學、地層學', '岩石地層與年代地層的定義、命名規則、金釘子、華爾特定律']]),
        h('details', {class: 'x-more'}, h('summary', {text: '參考資料'}), h('ul', {class: 'refs'}, REF.map(([t, u]) => h('li', {}, h('a', {href: u, target: '_blank', rel: 'noopener noreferrer', text: t})))))),
      h('button', {type: 'button', class: 'sg-back', text: '← 回到台灣地層成長史', on: {click: () => close(true)}}));
    document.querySelector('main').append(root); set1(0); draw3(); q3say('從最早發生的事開始點。');

    /* 開關:網址的 # 決定要不要顯示子頁面 */
    let back = 0, on = false;
    const show = id => { if (!on) { back = scrollY; on = true; document.body.classList.add('sub-on'); }
      const el = id === 'strat' ? null : document.getElementById(id); scrollTo({top: el ? Math.max(0, scrollY + el.getBoundingClientRect().top - document.getElementById('top').offsetHeight - 10) : 0, behavior: 'auto'});
      (el ? el.querySelector('h3') : document.getElementById('strat-h')).focus({preventScroll: true}); };
    const close = restore => { if (!on) return; on = false; document.body.classList.remove('sub-on'); if (/^#strat/.test(location.hash)) history.replaceState(null, '', '#ch-' + CUR()); if (restore) scrollTo({top: back, behavior: 'auto'}); };
    const open = (id = 'strat') => { if (location.hash === '#' + id) show(id); else location.hash = id; };
    const sync = () => { const m = /^#(strat(?:-[a-z]+)?)$/.exec(location.hash); if (m && document.getElementById(m[1])) show(m[1]); else close(true); };
    addEventListener('hashchange', sync);
    root.querySelectorAll('h3').forEach(e => e.setAttribute('tabindex', '-1'));
    // 在子頁面點頂列的其他連結:先把主網頁放回來,再執行原本的捲動
    document.addEventListener('click', e => { if (on && e.target.closest('#top .brand,.nv a[data-to]:not([data-to=strat]),.toc a[data-to]:not([data-to=strat])')) close(); }, true);
    TS.strat = open; setTimeout(sync, 80);
    return {open, link: (text, id) => h('button', {type: 'button', class: 'in-link', text: text + ' →', on: {click: () => open(id)}})};
  })();
