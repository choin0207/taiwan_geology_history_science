/* 第 7 章:台北盆地陷落的分步剖面。回傳 {node, start}。
   高程以 m → px(P)換算;西側(下盤)與東側(上盤)各自裁切,斷層面共用同一條曲線。 */
const BASIN = (() => {
  'use strict';
  const { el, patterns, nextId } = EVO, P = .36, W = 960, H = 500, FLAT = 190, STEP = 12;
  const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const EVOsm = EVO.smooth, LAY = [['板橋層', '#DDB04F'], ['五股層', '#BDB489'], ['景美層', '#D9A05C'], ['松山層', '#7F97A3']], LID = ['banqiao', 'wugu', 'jingmei', 'songshan'];
  // 今天的五個單位,由上往下。深度取盆地最深的西北角;板橋、五股的分界是示意分配
  const UNITS = [
    { id: 'songshan', n: '松山層', c: '#7F97A3', d: '0–110 公尺', a: '約 2.3 萬年前至今' },
    { id: 'jingmei', n: '景美層', c: '#D9A05C', d: '110–140 公尺', a: '約 3 萬–2.3 萬年前' },
    { id: 'wugu', n: '五股層', c: '#BDB489', d: '140–300 公尺(示意)', a: '約 16 萬–3 萬年前' },
    { id: 'banqiao', n: '板橋層', c: '#DDB04F', d: '300–670 公尺(示意)', a: '約 40 萬–16 萬年前' },
    { id: 'tertiary', n: '第三紀基盤', c: '#CDB878', d: '約 670 公尺以下', a: '漸新世到中新世', region: 'north', name_zh: '第三紀基盤', lithology_zh: '砂岩與頁岩互層,夾薄煤層', environment_zh: '海岸到淺海',
      story: '這是盆地形成以前就有的老岩層,和周圍麓山帶的岩石相同,早在碰撞時就被擠得傾斜、褶皺、斷裂。後來沿山腳斷層陷落,成為盆地的底,上面才平鋪板橋層。兩者之間缺了幾百萬年的紀錄,是一個角度不整合面。越往西北,基盤埋得越深。「第三紀」是舊的年代名稱,現在分成古近紀和新近紀。' }
  ];
  let sel = null, pick = null, want = null;
  // 區域剖面狀態:p 逆衝進度、lk 林口層進度、drop 山腳斷層下陷量(px)
  // z:放大圖狀態(th 四層厚度 m;fw 下盤抬升 px;dn 上盤在斷層旁的總下陷 px)
  const S = [
    { t: '約 700 萬年前', h: '地層原本平躺', p: '碰撞還沒影響到這裡。五指山層到南莊層的砂岩與頁岩,一層層平鋪在大陸邊緣上。', r: { p: 0, lk: 0, drop: 0 } },
    { t: '約 200 萬年前', h: '低角度逆斷層疊出麓山帶', p: '碰撞的擠壓把岩層切成一片片,沿金山、崁腳、台北、屈尺等向東傾的低角度逆斷層往西推疊。這些斷層往深處變平,接到同一個滑脫面。疊起來的岩片就是北部的麓山帶。', r: { p: 1, lk: 0, drop: 0 }, f: 1 },
    { t: '約 100 萬年前', h: '山前鋪出林口層', p: '河流從麓山帶帶出礫石,在山前鋪成扇形三角洲,就是林口層。最前緣的逆斷層只切到林口層下部,之後就停止活動。', r: { p: 1, lk: 1, drop: 0 }, f: 1 },
    { t: '約 40 萬年前', h: '擠壓變拉張,沿舊斷層滑落', p: '約 80 萬年前北部轉為拉張,林口層停止堆積,大屯火山群也進入另一段主要噴發期。金山斷層的淺部裂出一條高角度正斷層,就是山腳斷層;它往下接到舊的低角度斷層面,東側岩體沿著這個面滑落。到約 40 萬年前,盆地裡開始堆積。', r: { p: 1, lk: 1, drop: 58 }, f: 1, z: { th: [70, 0, 0, 0], fw: 35, dn: 50 } },
    { t: '約 16 萬年前', h: '一邊陷落,一邊填滿', p: '靠斷層的西側陷得最深,所以板橋層往西變厚。後期火山泥流堵住出口,盆地積成堰塞湖,湖底沉下細泥。', r: { p: 1, lk: 1, drop: 80 }, f: 1, z: { th: [370, 0, 0, 0], fw: 55, dn: 158, lake: 1 } },
    { t: '約 2.3 萬年前', h: '河流鋪上砂和礫石', p: '湖水退去後,河流堆出五股層。約 3 萬年前大漢溪改道流進盆地,把粗礫鋪滿盆地,成為景美層。', r: { p: 1, lk: 1, drop: 94 }, f: 1, z: { th: [370, 160, 30, 0], fw: 65, dn: 227 } },
    { t: '今天', h: '西側是台地,東側是盆地', p: '冰期結束後海水灌入,盆地變成河口灣,堆出鬆軟的松山層。最深處共填了約 670 公尺。斷層西側沒有陷落,留在高處的林口層就是林口台地。', r: { p: 1, lk: 1, drop: 100 }, f: 1, z: { th: [370, 160, 30, 110], fw: 70, dn: 266 } }
  ];
  const xsec = X => (top, bot, fill, st = 1) => el('path', { d: 'M' + [...X.map(x => [x, top(x)]), ...X.slice().reverse().map(x => [x, bot(x)])].map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L') + 'Z', fill, stroke: '#16262B', 'stroke-width': st });
  const txt = (x, y, s, a = 'middle', fs = 20) => el('text', { x, y, class: 'x-t', 'text-anchor': a, 'font-size': fs }, s);
  // 岩石質感:紙紋疊在圖上;層面細線、礫石、遠山都用固定亂數,動畫時不會閃動
  const grain = svg => { const U = nextId(), d = el('defs'); d.append(el('pattern', { id: U + 'tx', width: 300, height: 300, patternUnits: 'userSpaceOnUse' }, el('image', { href: 'art/tx.webp', width: 300, height: 300 }))); svg.append(d, el('rect', { width: '100%', height: '100%', fill: `url(#${U}tx)`, style: 'mix-blend-mode:multiply', 'pointer-events': 'none' })); };
  const rnd = n => { const v = Math.sin(n * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const line = (X, f, w = .8, o = .4) => { let d = '', on = false; X.forEach(x => { const y = f(x); if (y == null) { on = false; return; } d += (on ? 'L' : 'M') + x + ',' + y.toFixed(1); on = true; }); return el('path', { d, fill: 'none', stroke: '#16262B', 'stroke-width': w, opacity: o, 'pointer-events': 'none' }); };
  const pebbles = (X, top, bot, n, k) => { const g = el('g', { 'pointer-events': 'none' }); for (let i = 0; i < n; i++) { const x = X[0] + (X[X.length - 1] - X[0]) * rnd(i + k), a = top(x) + 4, b = bot(x) - 4; if (b - a < 4) continue; g.append(el('ellipse', { cx: x.toFixed(1), cy: (a + (b - a) * rnd(i * 3 + k)).toFixed(1), rx: (2.5 + 4 * rnd(i * 7 + k)).toFixed(1), ry: (1.8 + 2 * rnd(i * 5 + k)).toFixed(1), fill: ['#F0DDB5', '#B9793A', '#D9B98A'][i % 3], stroke: '#5B3E1D', 'stroke-width': .7 })); } return g; };
  const ridge = (X, top, amp) => { const g = el('g', { 'pointer-events': 'none' }); [[1, '#D3D8C6', .9], [.62, '#B4C0A0', 2.3], [.3, '#8FA277', 4.1]].forEach(([k, c, s]) => { const f = x => top(x) - amp(x) * k * (.55 + .28 * Math.sin(x / 41 + s * 5) + .2 * Math.sin(x / 17 + s * 9) + .1 * Math.sin(x / 7 + s)); g.append(el('path', { d: 'M' + X.map(x => x + ',' + f(x).toFixed(1)).join('L') + 'L' + X.slice().reverse().map(x => x + ',' + (top(x) + 3).toFixed(1)).join('L') + 'Z', fill: c })); }); g.append(el('path', { d: 'M' + X.map(x => x + ',' + top(x).toFixed(1)).join('L'), fill: 'none', stroke: '#6F7F4A', 'stroke-width': 4 })); return g; };
  /* 區域剖面:覆瓦狀逆衝。每片岩片的層面平行於自己底下的斷層面;p = 0 時全部退回水平層。 */
  const region = () => {
    const U = nextId(), G = 170, B = 420, HH = 470, X = [], svg = el('svg', { viewBox: `0 0 ${W} ${HH}`, class: 'evo-svg bs-svg', role: 'img' }), defs = el('defs'); for (let x = 0; x <= W; x += 6) X.push(x);
    const A = [190, 380, 545, 740], NM = ['金山斷層', '崁腳斷層', '台北斷層', '屈尺斷層'], LEN = 400;
    const f = i => x => x >= A[i] + LEN ? B : B - (B - G) * ((A[i] + LEN - x) / LEN) ** 2.5; // 往深處變平
    const BEDS = [[0, '#C2A06B'], [70, '#D8C68C'], [130, '#93A296'], [185, '#E6DAB4']]; // 由老到新:五指山–木山、大寮–石底、南港、南莊
    const hill = EVOsm([[0, 0], [185, 0], [215, 14], [275, 22], [340, 48], [385, 34], [450, 56], [540, 38], [610, 74], [735, 66], [820, 112], [960, 122]]);
    const sf = y => 285 + (y - G) * .14; // 山腳斷層淺部:高角度
    let cx = 285, cy = G; while (cy < f(0)(sf(cy))) cy++; cx = sf(cy);           // 與舊斷層面相接的深度
    const dshape = x => Math.max(0, 1 - Math.max(0, x - cx - 10) / 250) ** 1.2;
    const D = p => 'M' + p.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L');
    const flat = []; for (let x = cx; x <= W; x += 6) flat.push([x, f(0)(x)]);
    defs.append(el('clipPath', { id: U + 'h' }, el('path', { d: D([[sf(0), 0], [cx, cy], ...flat, [W, 0]]) + 'Z' })),
      el('marker', { id: U + 'a', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: 'auto' }, el('path', { d: 'M0 0L10 5L0 10z', fill: '#9B1C1C' })));
    const low = el('g'), hw = el('g', { 'clip-path': `url(#${U}h)` }), fl = el('g'), lab = el('g'), band = xsec(X);
    svg.append(defs, el('rect', { width: W, height: HH, fill: '#EFEADB' }), low, hw); grain(svg); svg.append(fl, lab);
    const ar = (a, b) => el('path', { d: D([a, b]), stroke: '#9B1C1C', 'stroke-width': 5, fill: 'none', 'marker-end': `url(#${U}a)` });
    const draw = (v, s) => {
      const dn = x => v.drop * dshape(x), sky = [];
      const rocks = (g, d) => { // 先畫西側原地岩層,再由西往東把每片岩片疊上去
        const top = x => G - hill(x) * v.p + d(x), stack = (base, x0) => { const xs = X.filter(x => x >= x0), bd = xsec(xs);
          BEDS.forEach(([h0, c], k) => { const h1 = BEDS[k + 1] ? BEDS[k + 1][0] : 900, lo = x => Math.max(top(x), base(x) - h0 + d(x)), hi = x => Math.max(top(x), base(x) - h1 + d(x)); g.append(bd(hi, lo, c, 1)); for (let q = h0 + 9; q < Math.min(h1, 330); q += 9 + 5 * rnd(q)) g.append(line(xs, x => { const y = base(x) - q + d(x) + 1.2 * Math.sin(x / 23 + q); return y > top(x) + 1 ? y : null; }, .7, .34)); }); };
        g.append(ridge(X, top, x => 6 + hill(x) * v.p * .42));
        stack(() => B, 0);
        if (v.p > 0) A.forEach((a, i) => stack(x => B + (f(i)(x) - B) * v.p, a - 72)); // 斷層面延伸到與地表相交
        if (v.lk > 0) { const lt = x => G - (44 - (275 - x) * .07) * v.lk + d(x); const xs = X.filter(x => lt(x) < top(x) && x < 345); if (xs.length > 1) g.append(xsec(xs)(lt, top, '#D9A05C'), pebbles(xs, lt, top, 46, 3)); }
      };
      low.replaceChildren(); rocks(low, () => 0); low.append(band(() => B, () => HH + 4, '#C4AEA5'));
      hw.replaceChildren();
      if (v.drop > 0) { hw.append(el('rect', { width: W, height: HH, fill: '#EFEADB' })); rocks(hw, dn);
        const top = x => G - hill(x) + dn(x), xs = X.filter(x => x > 270 && x < 640 && top(x) > G - 2); xs.length > 1 && hw.append(xsec(xs)(() => G - 2, top, '#BDB489')); }
      fl.replaceChildren(); lab.replaceChildren(txt(14, 28, '西', 'start'), txt(W - 14, 28, '東', 'end'), txt(100, 452, '更老的基盤'));
      if (v.p > .02) A.forEach((a, i) => { const pts = X.filter(x => x >= a - 72 && x <= a + LEN).map(x => [x, B + (f(i)(x) - B) * v.p]).map(([x, y]) => [x, y + (i && v.drop && x < cx + 260 ? dn(x) : 0)]).filter(([x, y]) => y >= G - hill(x) * v.p + (i || x > sf(G) ? dn(x) : 0) - 2 && y <= f(0)(x) + .5);
        fl.append(el('path', { d: D(pts), fill: 'none', stroke: '#9B1C1C', 'stroke-width': 2.5 })); });
      if (s.f && !s.z) A.forEach((a0, i) => { const a = X.find(x => x >= a0 - 72 && f(i)(x) >= G - hill(x)), y = G - hill(a) - 14, up = 58; lab.append(el('path', { d: D([[a, y + 10], [a, up + 8]]), stroke: '#16262B', 'stroke-width': 1.5 }), txt(a, up, NM[i])); });
      if (s.f && !s.z) { fl.append(el('path', { d: D([[A[3], B], [W, B]]), stroke: '#9B1C1C', 'stroke-width': 2.5 })); lab.append(txt(150, 410, '滑脫面', 'start'), el('path', { d: D([[222, 405], [470, 413]]), stroke: '#16262B', 'stroke-width': 1.5 })); if (!v.lk) [[330, 330, 270, 268], [505, 330, 450, 268], [670, 330, 615, 268]].forEach(([a, b, c, d]) => lab.append(ar([a, b], [c, d]))); }
      if (s.r.lk) lab.append(txt(110, 118, s.r.drop && s === S[6] ? '林口台地' : '林口層'));
      if (!s.f) lab.append(txt(480, 205, '南莊層'), txt(480, 268, '南港層'), txt(480, 328, '大寮層、石底層'), txt(480, 392, '五指山層、木山層'));
      if (s.z) { const reuse = flat.filter(q => q[0] < A[0] + LEN);
        fl.append(el('path', { d: D([[sf(G - 44), G - 44], [cx, cy]]), fill: 'none', stroke: '#9B1C1C', 'stroke-width': 6 }), el('path', { d: D(reuse), fill: 'none', stroke: '#9B1C1C', 'stroke-width': 6, 'stroke-dasharray': '16 7' }));
        lab.append(el('path', { d: D([[sf(G - 44), G - 48], [sf(G - 44), 68]]), stroke: '#16262B', 'stroke-width': 1.5 }), txt(sf(G - 44), 60, '山腳斷層(高角度)'), txt(425, 130, '台北盆地'), el('path', { d: D([[425, 136], [380, 176]]), stroke: '#16262B', 'stroke-width': 1.5 }),
          txt(60, 390, '沿用舊的金山斷層面', 'start'), el('path', { d: D([[250, 383], [392, f(0)(392)]]), stroke: '#16262B', 'stroke-width': 1.5 }), ar([372, 262], [398, 322]), txt(650, 60, '麓山帶')); }
      svg.setAttribute('aria-label', `${s.t},台灣北部東西向示意剖面:${s.h}`);
    };
    return { svg, draw };
  };
  const fx = y => 318 + (y - 100) * .2; // 放大圖的斷層面:高角度向東傾
  const shape = x => Math.max(0, 1 - Math.max(0, x - 440) / 390) ** 1.3;                 // 半地塹:西深東淺
  const g0 = x => 165 - 55 * Math.max(0, Math.min(1, (x - 640) / 300)) - 5 * Math.sin(x * .05); // 陷落前的東側地面
  const zoom = () => {
    const U = nextId(), svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'evo-svg bs-svg', role: 'img' }), defs = el('defs');
    patterns(defs, U);
    const flt = []; for (let y = 60; y <= H; y += 20) flt.push([fx(y), y]);
    const D = p => 'M' + p.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('L');
    defs.append(el('clipPath', { id: U + 'w' }, el('path', { d: D([[0, 0], [fx(60), 0], ...flt, [0, H]]) + 'Z' })), el('clipPath', { id: U + 'e' }, el('path', { d: D([[W, 0], [fx(60), 0], ...flt, [W, H]]) + 'Z' })),
      el('marker', { id: U + 'a', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: 'auto' }, el('path', { d: 'M0 0L10 5L0 10z', fill: '#9B1C1C' })));
    const mark = (g, id) => { g.dataset.u = id; if (sel === id) { g.setAttribute('stroke', '#F2C200'); g.setAttribute('stroke-width', 6); } return g; };
    const west = el('g', { 'clip-path': `url(#${U}w)` }), east = el('g', { 'clip-path': `url(#${U}e)` }), lab = el('g');
    svg.append(defs, el('rect', { width: W, height: H, fill: '#EFEADB' }), west, east); grain(svg); svg.append(el('path', { d: D(flt.filter(q => q[1] >= 160)), fill: 'none', stroke: '#9B1C1C', 'stroke-width': 4 }), lab);
    const X = []; for (let x = 0; x <= W; x += STEP) X.push(x);
    const band = (top, bot, fill, xs = X) => el('path', { d: D([...xs.map(x => [x, top(x)]), ...xs.slice().reverse().map(x => [x, bot(x)])]) + 'Z', fill, stroke: '#16262B', 'stroke-width': 1.2 });
    const T = (x, y, s, a = 'middle') => el('text', { x, y, class: 'x-t', 'text-anchor': a, 'font-size': 21 }, s);
    const base = () => H + 5, rock = '#D2C08C', dark = '#8B979B';
    const draw = (v, s) => {
      const lt = x => 180 - v.fw + Math.abs(300 - x) * .06, lb = x => lt(x) + 26 + 46 * Math.max(.2, Math.min(1, x / 260));
      west.replaceChildren(mark(band(lb, base, rock), 'tertiary'), mark(band(x => 330 - v.fw, x => 356 - v.fw, dark), 'tertiary'), band(lt, lb, '#D9A05C'), pebbles(X.filter(x => x < 330), lt, lb, 60, 9), ...Array.from({ length: 22 }, (_, i) => line(X, x => { const y = 200 - v.fw + i * 21 + 2 * Math.sin(x / 40 + i); return y > lb(x) + 2 ? y : null; }, .8, .3)));
      west.prepend(ridge(X, lt, () => 16));
      const bas = x => g0(x) + v.dn * shape(x), sum = v.th.reduce((a, b) => a + b, 0);
      const dip = c => x => Math.max(bas(x), Math.min(H + 5, 150 + c + .42 * (x - 300) + v.dn * .6)); // 岩層向東傾斜,被盆地底面切掉
      east.replaceChildren(mark(band(bas, base, rock), 'tertiary'), ...[-250, -120, 10, 140].map(c => mark(band(dip(c), dip(c + 26), dark), 'tertiary')));
      for (let c = -420; c < 420; c += 22) east.append(line(X, x => { const y = 150 + c + .42 * (x - 300) + v.dn * .6 + 2 * Math.sin(x / 33 + c); return y > bas(x) + 2 ? y : null; }, .8, .3));
      east.prepend(ridge(X, x => Math.min(bas(x), sum > 1 ? FLAT : 999), x => 10 + 26 * Math.max(0, Math.min(1, (x - 600) / 200))));
      lab.replaceChildren(T(120, lt(120) + 40, '林口層'), T(120, 430, '第三紀基盤'), T(845, 330, '第三紀基盤'), T(14, 30, '西', 'start'), T(W - 14, 30, '東', 'end'));
      if (sum > 1) { let c = 0; const yo = f => x => FLAT + Math.max(0, bas(x) - FLAT) * f;
        LAY.map((l, i) => { const a = c; c += v.th[i]; return [l, a / sum, c / sum, v.th[i], LID[i]]; }).forEach(([l, a, b, th, id]) => { if (th < 1) return;
          east.append(mark(band(yo(1 - b), yo(1 - a), l[1], X.filter(x => bas(x - STEP) > FLAT)), id));
          for (let q = 1; q < Math.floor((b - a) * 24); q++) { const f = a + (b - a) * q / Math.floor((b - a) * 24); east.append(line(X.filter(x => bas(x) > FLAT), yo(1 - f), .7, .32)); }
          if (id === 'jingmei') east.append(pebbles(X.filter(x => x > 330 && x < 640), yo(1 - b), yo(1 - a), 40, 5));
          const y0 = yo(1 - b)(500), y1 = yo(1 - a)(500), m = (y0 + y1) / 2;
          if (y1 - y0 > 24) lab.append(T(500, m + 7, l[0])); else if (l[0] === '景美層') lab.append(el('path', { d: D([[560, yo(1 - (a + b) / 2)(560)], [690, 330]]), stroke: '#16262B', 'stroke-width': 1.5, fill: 'none' }), T(696, 337, l[0], 'start')); });
        lab.append(T(560, s.z.lake ? 160 : 176, s.z.lake ? '堰塞湖' : '台北盆地')); }
      const one = [...east.querySelectorAll('[data-u]')].filter(e => e.dataset.u === sel); if (one.length === 1) east.append(one[0]); // 選取的外框畫在最上面
      if (s.z.lake) { const w = X.filter(x => bas(x) > FLAT - 14 && x > 300); east.append(el('path', { d: D([[300, FLAT - 14], [w.at(-1), FLAT - 14], [w.at(-1) - 14, FLAT], [300, FLAT]]) + 'Z', fill: '#7FA9A6' })); }
      // 斷層名稱與兩側相對運動
      const ar = (x, y, d) => el('path', { d: `M${x} ${y - 32 * d}L${x + 26 * d} ${y + 32 * d}`, stroke: '#9B1C1C', 'stroke-width': 5, fill: 'none', 'marker-end': `url(#${U}a)` });
      lab.append(T(fx(470) - 16, 478, '山腳斷層', 'end'), ar(fx(420) + 42, 425, 1), ar(fx(420) - 42, 415, -1));
      svg.setAttribute('aria-label', `${s.t},台北盆地東西向示意剖面:${s.h}`);
    };
    svg.addEventListener('click', e => { const u = e.target.closest('[data-u]'); if (u) pick(u.dataset.u); });
    return { svg, draw };
  };
  const make = () => {
    const R = region(), Z = zoom(), node = h('div', 'bs'), tabs = h('div', 'x-tabs bs-tabs'), tx = h('div', 'bs-tx'), zb = h('div', 'bs-zoom'); let cur = null, raf = 0, at = 0;
    const wrap = (svg, name) => { const w = h('div', 'x-scroll'); w.tabIndex = 0; w.setAttribute('role', 'group'); w.setAttribute('aria-label', name + ',可左右捲動'); w.append(svg); return w; };
    const rs = wrap(R.svg, '北部區域剖面'), zs = wrap(Z.svg, '台北盆地放大剖面'); zb.append(h('p', 'bx-t', '放大看盆地裡的地層(可以點)'), zs); tx.setAttribute('aria-live', 'polite');
    const mixTo = (a, b, e) => { const o = {}; for (const k in b) o[k] = Array.isArray(b[k]) ? b[k].map((q, j) => a[k][j] + (q - a[k][j]) * e) : a[k] + (b[k] - a[k]) * e; return o; };
    const go = i => {
      at = i; const s = S[i], z = s.z && { th: s.z.th, fw: s.z.fw, dn: s.z.dn }, a = cur, t0 = performance.now(), dur = a && !TS.state.reduced ? 1100 : 0; cancelAnimationFrame(raf);
      [...tabs.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
      tx.replaceChildren(h('p', 'bx-t', s.h), h('p', '', s.p)); zb.hidden = !z;
      if (z && a && !a.z) requestAnimationFrame(() => { zs.scrollLeft = 130; });
      const tick = now => { const k = dur ? Math.min(1, Math.max(0, now - t0) / dur) : 1, e = k * k * (3 - 2 * k);
        cur = { r: a ? mixTo(a.r, s.r, e) : s.r, z: z && (a && a.z ? mixTo(a.z, z, e) : z) }; R.draw(cur.r, s); if (z) Z.draw(cur.z, s); if (k < 1) raf = requestAnimationFrame(tick); };
      dur ? raf = requestAnimationFrame(tick) : tick(t0);
    };
    S.forEach((s, i) => { const b = h('button', 'btn', s.t); b.type = 'button'; b.addEventListener('click', () => go(i)); tabs.append(b); });
    // 五個單位的岩性柱:點一格,旁邊顯示說明與位置,上方剖面同時標出
    const ut = h('div', 'bs-u'), col = h('div', 'bs-col'), det = h('div', 'bs-det'); det.setAttribute('aria-live', 'polite');
    UNITS.forEach(u => { const b = h('button', 'bs-b'); b.type = 'button'; b.dataset.b = u.id; b.style.borderLeftColor = u.c; b.append(h('b', '', u.n), h('span', '', u.d), h('span', '', u.a)); b.addEventListener('click', () => pick(u.id)); col.append(b); });
    ut.append(col, det);
    pick = id => {
      sel = id; const u = UNITS.find(q => q.id === id), f = TS.F[id] || u, has = LID.indexOf(id), z = S[at].z;
      if (!z || has >= 0 && !z.th[has]) go(6); else Z.draw(z, S[at]);
      col.querySelectorAll('.bs-b').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.b === id)));
      const m = h('div', 'loc-in'), t = h('div', 'bs-dt'); m.append(LOC.map(f));
      t.append(h('p', 'bx-t', u.n), h('p', '', f.story), h('p', '', '岩性:' + f.lithology_zh), h('p', '', '環境:' + f.environment_zh), LOC.note(f));
      if (TS.F[id]) { const b = h('button', 'btn', '在地層對比中看它'); b.type = 'button'; b.addEventListener('click', () => TS.select(id, { scroll: true })); t.append(b); }
      det.replaceChildren(m, t);
    };
    const src = h('p', 'bx-note', '依據:'); [['Chen 等 2014,山腳斷層幾何', 'https://idv.sinica.edu.tw/jclee/ChenCT-ShanchiaoFaultGeometry-Tectonics2014.pdf'], ['Teng 等 2001,台北盆地成因', 'https://homepage.ntu.edu.tw/~tengls/document/Teng-LS_2001.pdf'], ['Chu 等 1998,金山斷層', 'https://scholars.ncu.edu.tw/en/publications/structural-features-and-quaternary-tectonics-of-the-chinshan-faul/']].forEach(([t, u], i) => { const a = h('a', '', t); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; src.append(i ? '、' : '', a); });
    node.append(tabs, tx, rs, zb, h('p', 'bx-t bs-ut', '台北盆地的五個地層單位(由上往下,點一格看說明)'), ut, h('p', 'bx-note', '東西向示意剖面,垂直方向誇大,所以低角度斷層看起來比實際陡。金山斷層在台北盆地西緣這一段,文獻多稱新莊斷層。深度取盆地最深的西北角:總厚約 670 公尺,松山層與景美層有鑽井數字,五股層與板橋層的分界是示意分配。'), src);
    go(0); pick('tertiary'); if (want) { pick(want); want = null; } else { cancelAnimationFrame(raf); cur = null; go(0); } return node;
  };
  // 從地層成長柱打開盆地剖面並選取某單位
  const open = id => { const n = document.querySelector('.bs'); if (n) pick(id); else { want = id; const b = [...document.querySelectorAll('#story button[aria-expanded]')].find(q => q.textContent.includes('台北盆地')); if (b) b.click(); }
    const u = document.querySelector('.bs-u'); if (u) u.scrollIntoView({ behavior: TS.behavior(), block: 'center' }); };
  return { make, open, steps: S.map(s => [s.t, s.h]) };
})();
