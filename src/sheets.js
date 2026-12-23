/* A2 南海張裂、A3 南北隱沒極性、A4 三座山脈的岩石。共用 EVO 引擎與材料。 */
(() => {
  'use strict';
  const { el, render, MAT, patterns, nextId } = EVO;
  const h = (t, p = {}, ...k) => { const e = document.createElement(t); for (const i in p) { const v = p[i]; if (v == null) continue; if (i === 'text') e.textContent = v; else if (i === 'onclick') e.addEventListener('click', v); else if (i === 'class') e.className = v; else e.setAttribute(i, v); } k.flat().forEach(c => c != null && e.append(c)); return e; };
  const pick = id => TS.select(id, { scroll: true });
  const src = list => h('p', { class: 'x-src' }, '依據:', ...list.flatMap(([t, u], i) => [i ? '、' : '', u ? h('a', { href: u, target: '_blank', rel: 'noopener noreferrer', text: t }) : t]));
  const wide = (node, label) => h('div', { class: 'x-scroll', tabindex: '0', role: 'group', 'aria-label': label }, node);
  const poly = P => 'M' + P.map(p => p.map(v => v.toFixed(1)).join()).join('L');
  const arrowDefs = (svg, U) => { const d = el('defs'); [['y', '#F2CB61'], ['k', '#16262B'], ['r', '#9B1C1C']].forEach(([k, c]) => d.append(el('marker', { id: U + k, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 4.5, markerHeight: 4.5, orient: 'auto-start-reverse' }, el('path', { d: 'M0 0L10 5L0 10z', fill: c })))); svg.append(d); return d; };
  const T = (x, y, s, cls = '', a = 'middle', fs = 15) => el('text', { x, y, class: 'x-t ' + cls, 'text-anchor': a, 'font-size': fs }, s);
  // 隱沒帶鋸齒:三角形畫在上覆板塊那一側(side = 1 沿走向右手邊)
  const teeth = (g, P, side, step = 34, c = '#9B1C1C') => { g.append(el('path', { d: poly(P), fill: 'none', stroke: c, 'stroke-width': 3 })); let carry = step / 2;
    for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; let s = carry; for (; s < l; s += step) { const x = a[0] + u[0] * s, y = a[1] + u[1] * s, n = [-u[1] * side, u[0] * side]; g.append(el('path', { d: poly([[x - u[0] * 7, y - u[1] * 7], [x + u[0] * 7, y + u[1] * 7], [x + n[0] * 12, y + n[1] * 12]]) + 'Z', fill: c })); } carry = s - l; } };

  /* ---------- A2 南海張裂 ---------- */
  const STEPS = [
    { k: 'r45', t: '4,500 萬年前', h: '台灣還沒出現，大陸邊緣已經裂開了', p: '華南大陸東南緣受到拉扯，地殼沿著正斷層一塊塊往下滑，形成一排單側陷落的裂谷，稱為半地塹。當時台灣還不存在，圖上標的是「台灣未來的位置」。今天雪山山脈與脊樑山脈的岩石，就來自其中兩條裂谷裡的沉積物。剖面上的黑色虛線是推測的邊界斷層，名稱未定。', b: '淺水裂谷', bt: '裂谷裡有河流和淺水，先堆下砂和礫石。', px: [626, 1337], py: 440, dy: 8.6, sea: null, rift: 1 },
    { k: 'r32', t: '3,200 萬年前', h: '大陸裂斷了，南海開始長出來', p: '拉張逐漸集中到大陸邊緣的外側，東北端先裂斷，岩漿湧出，形成新的海底。台灣未來的位置就在裂口旁，地殼被拉得更薄。原本堆積泥沙的低地，也就是沉積盆地，繼續下沉，海水跟著進來。這時盆地裡已經堆了白冷層、達見砂岩與佳陽層。北側接著堆起四稜砂岩，往南則是眉溪砂岩，記錄了濱海到陸棚淺海的環境。', b: '海岸與淺海', bt: '海水進入盆地，海岸與淺海堆起更厚的砂泥。', px: [626, 1337], py: 555, dy: 7.4, sea: [[117.2, 20.6], [119.8, 21.6], [120.6, 21], [120.2, 19.5], [118, 19.4]], ridge: [[117.6, 20], [120.4, 20.4]], arr: [0, 1] },
    { k: 'r24', t: '2,400 萬年前', h: '大陸已經裂開了，為什麼還在下沉？', p: '南海東部的海盆已經很寬。形成新海底的擴張軸先向南跳移，再往西南延伸。台灣這一側的地殼逐漸冷卻、下沉，盆地也變得更寬、更深。北側的四稜砂岩之上，陸續堆積乾溝層與大桶山層的泥。', b: '陸棚到陸坡', bt: '地殼冷卻下沉，淺海仍有砂，深處逐漸堆泥。', px: [640, 1230], py: 612, dy: 4, sea: [[111.8, 17.4], [114.5, 19.2], [117.2, 20.4], [119.8, 21.5], [120.6, 20.6], [120.3, 16.6], [118.4, 15.9], [115.2, 14.6], [113, 15.8]], ridge: [[113.4, 16.4], [116.5, 17], [120.3, 18.3]], arr: [.35, 1] },
    { k: 'r15', t: '1,500 萬年前', h: '南海停止張開時，台灣的山還在海底', p: '南海擴張到最大後停了下來。台灣這一側下沉了三千萬年，近岸是平緩的淺海區，稱為陸棚。外側已是深海，堆著廬山層的泥。這些泥沙後來受擠壓抬升，成為台灣的山。南方的古南海已消失，巴拉望與禮樂組成的地塊撞上婆羅洲。此後，南海板塊東緣才開始向東隱沒。', b: '外側是深海', bt: '沉積物最厚，外側成為深海，堆著廬山層的泥。', px: [640, 1230], py: 655, dy: 0, sea: [[111.5, 17], [114.5, 19], [117.2, 20.3], [119.6, 21.4], [120.4, 20], [119.8, 16], [119.4, 13.4], [117.6, 12.8], [115, 11], [112.4, 9], [110.4, 9.4], [110.6, 12.6]], ridge: [[111.6, 10.8], [115.4, 13.6], [119.4, 15.4]], arc: 1 }];
  const K = 22, MX = l => (l - 103) * K, MY = a => (27.5 - a) * K, pr = P => P.map(([x, y]) => [MX(x), MY(y)]);
  const ASIA = [[103, 27.5], [120.6, 27.5], [119.7, 25.9], [118.2, 24.4], [116.7, 23.2], [114.2, 22.3], [111.8, 21.6], [110.4, 21.2], [110.1, 20.4], [109.7, 21.5], [108, 21.6], [106.6, 20.2], [105.8, 18.8], [107.3, 16.8], [108.9, 15.2], [109.3, 12.4], [108, 10.8], [106.7, 10.2], [105, 8.7], [104.8, 10.4], [103, 10.8]];
  const SHELF = [[121.6, 27.5], [121.2, 25.2], [119.8, 22.2], [117.2, 21], [114.5, 19.8], [111.8, 18], [110.6, 15], [110.4, 11], [109.8, 7.5], [111, 5], [108.5, 2.2], [103, 2.2], [103, 27.5]];
  const BORNEO = [[109, 2.2], [111.3, 2.6], [113, 3.3], [114.6, 4.8], [116.2, 6.4], [117, 7], [118.6, 5.6], [119.1, 5.1], [117.8, 3.4], [118, 2.2]], BLOCK = [[112, 7.6], [114.2, 7.2], [116.4, 8.1], [118, 9.6], [119.6, 11.2], [118.9, 12.2], [117.2, 11.6], [115.2, 10.4], [112.8, 9]];
  const BLUE = ['#CFE0D3', '#93BDB8', '#5B8C93', '#2F5966'];
  const map = s => {
    const U = nextId(), svg = el('svg', { viewBox: `0 0 ${20.5 * K} ${25.3 * K}`, class: 'x-map', role: 'img', 'aria-label': `${s.t}南海周邊板塊示意平面圖:${s.h}` }), g = svg; arrowDefs(svg, U);
    const Z = P => poly(pr(P)) + 'Z', at = (l, a) => [MX(l), MY(a)];
    g.append(el('rect', { width: '100%', height: '100%', fill: '#5E888B' }), el('path', { d: Z(SHELF), fill: '#EAE1C8' }), el('path', { d: Z(ASIA), fill: '#D6C29A', stroke: '#6B5A3E' }));
    const blk = BLOCK.map(([x, y]) => [x + s.dy * .06, y + s.dy]);
    if (s.sea) g.append(el('path', { d: Z(s.sea), fill: '#A9CCC4', stroke: '#F5F1E6', 'stroke-width': 1.5 }));
    g.append(el('path', { d: Z(blk), fill: '#EAE1C8', stroke: '#6B5A3E' }), el('path', { d: Z(BORNEO), fill: '#D6C29A', stroke: '#6B5A3E' }));
    if (s.arc) g.append(el('path', { d: Z([[110.4, 9], [112, 7.8], [114, 8.4], [118, 9.8], [119.4, 8.6], [118.6, 5.6], [117, 7], [114.6, 4.8], [113, 3.3], [111, 4.9], [109.8, 7.5]]), fill: '#C9B78E', stroke: '#6B5A3E', 'stroke-dasharray': '4 4' }), el('path', { d: Z(blk), fill: '#EAE1C8', stroke: '#6B5A3E' }), T(...at(114.6, 6.6), '碰撞帶', 'r', 'middle', 14));
    const bc = [116 + s.dy * .06, 9.6 + s.dy];
    g.append(T(...at(...bc), '巴拉望—禮樂地塊', 'd', 'middle', 13));
    teeth(g, pr([[109.6, 3.6], [112.4, 4.3], [114.4, 5.9], [116.2, 7.5], [118.2, 7.4]]), 1, 32, s.dy ? '#9B1C1C' : '#8A7F7F');
    if (s.dy) { const mid = (7.6 + 7.2 + s.dy) / 2; g.append(T(...at(115.4, mid + .3), '古南海', 'w', 'middle', 20), el('path', { d: `M${at(113.2, mid + .6)}L${at(113.4, mid - 1.3)}`, stroke: '#F2CB61', 'stroke-width': 6, 'marker-end': `url(#${U}y)` }), T(...at(111.3, mid - .2), '板片拉力', 'y', 'middle', 14)); }
    if (s.rift) { for (let i = 0; i < 6; i++) g.append(el('path', { d: `M${at(112.6 + i * 1.5, 18.5 + i * .72)}L${at(113.9 + i * 1.5, 19 + i * .72)}`, stroke: '#9B1C1C', 'stroke-width': 4 }));
      g.append(T(...at(115.4, 21.4), '大陸邊緣張裂', 'r', 'middle', 15)); }
    if (s.ridge) { const R = pr(s.ridge); g.append(el('path', { d: poly(R), stroke: s.arc ? '#3C5F68' : '#D9702E', 'stroke-width': s.arc ? 3 : 6, 'stroke-dasharray': s.arc ? '8 6' : null, fill: 'none' }));
      if (s.arr) s.arr.forEach(q => { const n = R.length - 1, a = R[0], b = R[n], x = a[0] + (b[0] - a[0]) * (.3 + q * .4), y = a[1] + (b[1] - a[1]) * (.3 + q * .4); g.append(el('path', { d: `M${x} ${y - 5}l-5 -20`, stroke: '#fff', 'stroke-width': 4, 'marker-end': `url(#${U}k)` }), el('path', { d: `M${x} ${y + 5}l5 20`, stroke: '#fff', 'stroke-width': 4, 'marker-end': `url(#${U}k)` })); });
      const c = s.arc ? at(114.7, 15) : s.k === 'r32' ? at(116.2, 19) : at(116.6, 18.4); g.append(T(c[0], c[1], s.arc ? '南海(停止擴張)' : s.k === 'r32' ? '南海誕生' : '南海變寬', 'w', 'middle', 17)); }
    if (s.arc) { teeth(g, pr([[120.6, 21.4], [120, 19], [119.6, 16.6], [119.7, 14]]), -1); g.append(T(...at(122.05, 18.7), '菲律賓海', 'w', 'middle', 13), T(...at(122.05, 18), '板塊', 'w', 'middle', 13), el('path', { d: `M${at(123.3, 16.5)}L${at(121.4, 16.9)}`, stroke: '#fff', 'stroke-width': 5, 'marker-end': `url(#${U}k)` })); }
    // 台灣未來的位置與它底下的沉積盆地:一步比一步寬,顏色越深表示水越深
    const n = STEPS.indexOf(s), z = [.72, .88, 1.02, 1.12][n], ctr = [120.5, 23.4], BAS = [[118.5, 21.7], [119.2, 22.7], [120, 24], [121, 25.4], [121.9, 25.6], [122.1, 24.6], [121.6, 23.2], [120.8, 21.9], [119.6, 21.2]].map(([x, y]) => [ctr[0] + (x - ctr[0]) * z, ctr[1] + (y - ctr[1]) * z]);
    const TWN = [[121.5, 25.3], [122, 25], [121.6, 24], [121.35, 22.9], [120.9, 21.95], [120.65, 22.35], [120.1, 23.05], [120.2, 23.8], [120.85, 24.8]];
    g.append(el('path', { d: Z(BAS), fill: BLUE[n], stroke: '#16262B', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }), el('path', { d: Z(TWN), fill: 'none', stroke: '#16262B', 'stroke-width': 5, 'stroke-linejoin': 'round' }), el('path', { d: Z(TWN), fill: 'none', stroke: '#F2CB61', 'stroke-width': 2.6, 'stroke-dasharray': '5 3', 'stroke-linejoin': 'round' }),
      T(...at(119.1, 24.35), '台灣未來的位置', 'y', 'end', 15), T(...at(118.8, 23.5), '沉積盆地:' + s.b, 'w', 'end', 14));
    g.append(T(...at(111.5, 24.6), '華南大陸', 'd', 'middle', 20), T(...at(106.3, 14.6), '中南半島', 'd', 'middle', 15), T(...at(114.8, 3), '婆羅洲', 'd', 'middle', 15), T(MX(103) + 10, 24, '北 ↑', 'd', 'start', 14));
    return svg;
  };
  /* 台灣位置的沉積盆地:四個年代並排,同一個海面、同一個比例。虛線是前一個年代的盆地底,看得出又往下沉了多少 */
  const mini = STEPS.map((s, i) => {
    const B0 = [82, 108, 142, 176], sl = 46, lin = EVO.lin, svg = el('svg', { viewBox: '0 0 240 200', 'aria-hidden': 'true' });
    const base = k => lin([[0, 40], [44, 42], [58, B0[k]], [112, B0[k] - (B0[k] - 46) * .32], [124, B0[k] + 1], [205, B0[k] - (B0[k] - 46) * .22], [240, B0[k] - (B0[k] - 46) * .3]]);
    const surf = EVO.smooth([[0, 34], [44, 42], [70, [47, 49, 53, 55][i]], [130, [49, 55, 64, 66][i]], [180, [53, 62, 84, 100][i]], [240, [56, 68, 94, 118][i]]]);
    const X = Array.from({ length: 81 }, (_, k) => k * 3), D = (a, b) => 'M' + X.map(x => `${x},${a(x).toFixed(1)}`).join('L') + 'L' + [...X].reverse().map(x => `${x},${Math.max(a(x), b(x)).toFixed(1)}`).join('L') + 'Z';
    const lay = [[['#DDA04A', 1]], [['#DDA04A', .55], ['#D9C27A', .45]], [['#DDA04A', .4], ['#E8C75B', .25], ['#8C9A95', .35]], [['#DDA04A', .32], ['#E8C75B', .17], ['#8C9A95', .21], ['#4C5F73', .3]]][i], b = base(i);
    svg.append(el('rect', { width: 240, height: 200, fill: '#EFEADB' }), el('path', { d: `M0 ${sl}H240V200H0z`, fill: BLUE[i] }), el('path', { d: D(x => Math.min(b(x), surf(x)), () => 200), fill: '#E4D3B6', stroke: '#16262B' }));
    let c = 0; lay.forEach(([col, f]) => { const lo = c; c += f; const hi = c; svg.append(el('path', { d: D(x => b(x) + (Math.min(surf(x), b(x)) - b(x)) * hi, x => b(x) + (Math.min(surf(x), b(x)) - b(x)) * lo), fill: col, stroke: '#16262B', 'stroke-width': .9 })); });
    if (i) svg.append(el('path', { d: 'M' + X.filter(x => x >= 45).map(x => `${x},${base(i - 1)(x).toFixed(1)}`).join('L'), fill: 'none', stroke: '#9B1C1C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }), el('path', { d: `M92 ${B0[i] - 8 - (B0[i] - 46) * .1}v16m-6 -7l6 8l6 -8`, stroke: '#9B1C1C', 'stroke-width': 3, fill: 'none' }));
    return h('button', { type: 'button', class: 'x-mini', 'aria-pressed': 'false', onclick: () => show(i) }, svg, h('b', { text: s.t }), h('span', { text: s.bt }));
  });
  const sec = document.getElementById('rift'), mapBox = h('div'), secBox = h('div'), tt = h('h3', { class: 'x-h' }), tp = h('p', { class: 'x-p', 'aria-live': 'polite' });
  const tabs = STEPS.map((s, i) => h('button', { type: 'button', class: 'btn', 'aria-pressed': 'false', text: s.t, onclick: () => show(i) }));
  const show = i => { const s = STEPS[i]; [tabs, mini].forEach(L => L.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)))); mapBox.replaceChildren(map(s)); const sc = EVO_SCENES[s.k](); sc.arrows = [...sc.arrows, { k: 'plate', d: `M880 ${s.py}V${s.py + 44}` }]; secBox.replaceChildren(render(sc, { view: [0, 90, 1600, 650], fs: 29, onPick: pick, title: `${s.t}大陸邊緣剖面` }));
    { const [a, b] = s.px; secBox.firstChild.append(el('path', { d: `M${a} 176V146H${b}V176`, fill: 'none', stroke: '#16262B', 'stroke-width': 7, opacity: .6 }), el('path', { d: `M${a} 176V146H${b}V176`, fill: 'none', stroke: '#F2CB61', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' }), el('text', { x: (a + b) / 2, y: 130, class: 'evo-t evo-note y', 'text-anchor': 'middle', 'font-size': 28 }, '台灣未來的位置:' + s.b), el('text', { x: 905, y: s.py + 32, class: 'evo-t evo-note', 'text-anchor': 'start', 'font-size': 24 }, '盆地下沉')); }
    tt.textContent = `${s.t}：${s.h}`; tp.textContent = s.p; };
  // 從故事章節的文字連結進來:切到對應年代、顯示導覽框、捲動並閃一下
  const guide = h('div', { class: 'x-guide', tabindex: '-1' }); guide.hidden = true;
  document.addEventListener('rift:open', e => {
    const { step, chapter } = e.detail; show(step); guide.hidden = false;
    guide.replaceChildren(h('p', { class: 'x-guide-t', text: '南海張開怎麼看' }), h('p', { text: `先看 ${STEPS[step].t},對應第 ${chapter} 章。平面圖看大陸在哪裡裂開,剖面圖看台灣位置的盆地怎麼下沉、堆沉積物。請依序點上方四個年代,看南海從張開到停止。` }),
      h('button', { type: 'button', class: 'btn', text: `回到第 ${chapter} 章`, onclick: () => (document.querySelector('#story .in-link') || document.getElementById('story')).scrollIntoView({ behavior: TS.behavior(), block: "center" }) }));
    guide.classList.remove('flash'); void guide.offsetWidth; guide.classList.add('flash');
    sec.scrollIntoView({ behavior: TS.behavior(), block: 'start' }); guide.focus({ preventScroll: true });
  });
  // 三種成因的南北向小剖面
  const model = m => {
    const U = nextId(), svg = el('svg', { viewBox: '0 0 420 190', class: 'x-model', role: 'img', 'aria-label': m.t }), d = arrowDefs(svg, U); patterns(d, U);
    const P = (dd, f) => svg.append(el('path', { d: dd, fill: `url(#${U}${f})`, stroke: '#16262B', 'stroke-width': 1.3 }));
    svg.append(el('rect', { width: 420, height: 190, fill: '#8E7455' }), el('rect', { width: 420, height: 62, fill: '#EFEADB' }), el('path', { d: 'M0 62H420V74H0z', fill: '#86ABA6' }));
    P('M0 48L60 50L104 70L112 96L60 106L0 108z', 'crust'); P('M112 74H176V88H112z', 'oceanic');
    svg.append(el('path', { d: 'M144 130V76', stroke: '#D9702E', 'stroke-width': 5 }), el('path', { d: 'M136 66h-26', stroke: '#16262B', 'stroke-width': 3, 'marker-end': `url(#${U}k)` }), el('path', { d: 'M152 66h26', stroke: '#16262B', 'stroke-width': 3, 'marker-end': `url(#${U}k)` }), T(144, 54, '南海', 'd', 'middle', 13));
    if (m.k === 'A') { P('M176 72L196 58L238 58L254 74L250 92L182 94z', 'crust'); P('M250 76H296C322 82 336 120 344 178H328C322 130 312 98 292 90H250z', 'oceanic'); P('M306 74L330 50L420 48V104L346 104C338 92 326 80 306 74z', 'crust'); svg.append(el('path', { d: 'M364 118l14 50', stroke: '#F2CB61', 'stroke-width': 5, 'marker-end': `url(#${U}y)` }), T(284, 54, '古南海', 'd', 'middle', 13), T(382, 40, '婆羅洲', 'd', 'middle', 13), T(218, 48, '巴拉望', 'd', 'middle', 13)); }
    if (m.k === 'B') { P('M176 72L200 52L262 56L286 76L262 96L182 94z', 'crust'); P('M352 76H300C272 84 252 118 244 178H260C268 130 284 100 304 90H352z', 'oceanic'); P('M340 74L362 50L420 48V104H352z', 'crust'); svg.append(el('path', { d: 'M222 112l-12 50', stroke: '#F2CB61', 'stroke-width': 5, 'marker-end': `url(#${U}y)` }), T(318, 54, '古南海', 'd', 'middle', 13), T(388, 40, '婆羅洲', 'd', 'middle', 13), T(224, 44, '弧後張裂', 'd', 'middle', 13)); }
    if (m.k === 'C') { P('M176 72L200 54L420 50V104H186z', 'crust'); svg.append(el('path', { d: 'M250 126h110', stroke: '#F2CB61', 'stroke-width': 6, 'marker-end': `url(#${U}y)` }), T(306, 152, '整塊往東南擠出', 'w', 'middle', 14), T(320, 42, '中南半島與南方地塊', 'd', 'middle', 13)); }
    svg.append(T(8, 20, '北', 'd', 'start', 13), T(412, 20, '南', 'd', 'end', 13));
    return h('article', { class: 'x-card' }, svg, h('h4', { text: m.t }), h('p', { text: m.p }));
  };
  const env = [['張裂期', '辮狀河、湖泊、沼澤', '白冷層、達見砂岩、四稜砂岩下部', 'bailing', 1], ['漸新世早期', '北段是河口、潮道、封閉海灣;南段是濱海到陸棚淺海', '四稜砂岩、眉溪砂岩', 'siling', .8], ['漸新世晚期', '陸棚到陸坡上緣', '乾溝層、大桶山層', 'datongshan', .35], ['中新世,更外側', '陸坡到深海', '廬山層(屬脊梁山脈)', 'lushan', .05]];
  // 點開才看的補充:名詞解釋與眉溪砂岩的文獻整理
  const LEE = 'https://idv.sinica.edu.tw/jclee/Lishan_Tectonophy1997_b.pdf', WUJIE = 'https://www.gsmma.gov.tw/uploads/1695373052512lE7HuYHB.pdf', LAND = 'https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn=';
  const more = (t, ...k) => h('details', { class: 'x-more' }, h('summary', { text: t }), h('div', {}, k)), P = t => h('p', { class: 'x-p', text: t });
  const table = (head, rows) => h('div', { class: 'x-scroll', tabindex: '0', role: 'group', 'aria-label': head.join('、') }, h('table', { class: 'x-tb' }, h('thead', {}, h('tr', {}, head.map(c => h('th', { scope: 'col', text: c })))), h('tbody', {}, rows.map(([a, b]) => h('tr', {}, h('th', { scope: 'row', text: a }), h('td', { text: b }))))));
  const turb = more('名詞解釋：什麼是濁流岩？', P('濁流岩（Turbidite），又稱濁積岩。'), P('當大量泥沙懸浮在水中，混濁的水比周圍的水更重，就會沿著水下斜坡往下流，形成濁流。'), P('水流減慢後，較粗的砂粒通常先沉下來，較細的泥粒接著沉積。經過壓密與固結，就形成濁流岩。'), P('因此，濁流岩常能看到下粗上細的構造，地質學家稱為粒級層理。'));
  const meixi = more('延伸閱讀：眉溪砂岩形成於什麼樣的環境？',
    table(['項目', '文獻怎麼說'], [['名稱', '眉溪砂岩（Meichi Sandstone）'], ['岩性', '灰色細至中粒變質砂岩，夾薄層板岩或硬頁岩'], ['沉積環境', '濱海至陸棚淺海，受暴風浪與海流影響'], ['年代', '這個網頁採用早漸新世，約 3,300 萬到 3,000 萬年前，依據是有孔蟲與碎屑鋯石。年代仍有爭議，見下方說明'], ['相鄰地層', '武界地區由西往東是佳陽層、眉溪砂岩、廬山層，武界的調查資料描述為整合接觸；謝凱旋等人（2011）則推測，眉溪砂岩和廬山層之間缺了一段時間的紀錄']]),
    h('h4', { text: '四稜砂岩往南，慢慢變成眉溪砂岩' }), P('沿著雪山山脈由北往南，岩石的組成會逐漸改變。北側厚層的四稜砂岩，往南逐漸轉為眉溪砂岩的砂岩與板岩互層。這種變化稱為側向岩相變化，所以兩者不一定是上下相疊的兩層，而是大致同時期、不同地方的沉積。'),
    table(['地區', '地層順序，由老到新'], [['雪山山脈北段', '四稜砂岩 → 乾溝層 → 大桶山層'], ['雪山山脈中南段，武界地區', '佳陽層 → 眉溪砂岩 → 廬山層']]),
    h('h4', { text: '年代為什麼還有爭議？' }), P('眉溪砂岩經過變質，化石很少，不同方法得到的年代不一樣。'),
    table(['研究', '依據與推得的年代'], [
      ['Lee 等人（1997）', '地層表列為晚漸新世。'],
      ['陳勉銘等人（2009、2010）', '頂部有大型有孔蟲，和日本的始新世化石群相似，推得不晚於始新世中期。'],
      ['謝凱旋等人（2011）', '中段板岩的浮游性有孔蟲，屬於始新世晚期至漸新世早期，和四稜砂岩、白冷層可以對比。上面較老的大型有孔蟲，可能是從更老的地層搬運過來，稱為移置化石。'],
      ['周稟珊等人（2019）', '底部最年輕的碎屑鋯石約 3,310 萬年（誤差 80 萬年），所以沉積時間應該不早於這個年代，可能是漸新世或更年輕。他們也提醒，2011 年那批有孔蟲無法確認是否已經移置。']]),
    P('2011 年的有孔蟲和 2019 年的鋯石都容許約 3,300 萬到 3,000 萬年前，所以圖上畫在這段時間。上下邊界是估計值，不是量出來的年代。周稟珊等人還發現，這種砂岩與板岩互層在各地厚薄不一，有些地方甚至消失，可能是分布在不同層位的透鏡體，不一定是連續的一層。'), P('眉溪砂岩與廬山層在其他地區還牽涉梨山斷層，兩者的關係要看剖面在哪裡。「地層愈新，海水愈深」是盆地長期的趨勢，同一時期也會同時有海岸、陸棚和深海。'),
    h('h4', { text: '去哪裡看？' }), P('武陵農場千祥橋到萬壽橋之間的有勝溪河谷，以及南投霧社西南的人止關，都看得到幾乎直立的眉溪砂岩。'),
    src([['Lee 等 1997', LEE], ['武界地質敏感區劃定計畫書（引黃鑑水與李錦發 1992、陳勉銘等 2009）', WUJIE], ['謝凱旋等 2011，佳陽層、眉溪砂岩中段與廬山層底部之化石研究', 'https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=/2011/20118563/0133.pdf'], ['周稟珊等 2019，所謂「眉溪砂岩」的研究', 'https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=/2019/201914250/f1611049861891.pdf'], ['武陵眉溪砂岩剖面', LAND + '215'], ['人止關', LAND + '184']]));
  sec.append(h('span', { class: 'no', text: 'A2' }), h('h2', { id: 'rift-h', text: '你知道南海以前不是海嗎？' }), h('div', { class: 'x-tabs', role: 'group', 'aria-label': '選擇年代' }, tabs), guide, h('p', { class: 'x-p x-lead' }, h('b', { text: '談被擠出來的台灣，先談裂開來的南海。' }), '今天南海的位置，原本是大陸邊緣，南方另有一片古南海。大陸裂開後，南海逐漸張開，台灣所在的邊緣也被拉薄、下沉。'), h('div', { class: 'x-two' }, h('figure', {}, mapBox, h('figcaption', { text: '平面圖。黃色虛線是今天的台灣,當時還不存在;它底下的色塊是沉積盆地,顏色越深表示海水越深。大片深色的海是將消失的古南海,中間淺色的海是新生的南海。輪廓與位置為示意。' })), h('div', { class: 'x-side' }, wide(secBox, '大陸邊緣剖面,可左右捲動'), tt, tp, h('h3', { class: 'x-h', text: '同一個地方，怎麼從陸地變成深海？' }), h('div', { class: 'x-minis' }, mini), h('p', { class: 'x-p x-mn', text: '四張小圖的海面和比例相同,左邊是大陸,右邊是外海。紅色虛線是前一張的盆地底,看得出又下沉了多少。' }))), h('div', {}, h('div', {},
    h('h3', { class: 'x-h', text: '雪山山脈最老的砂岩，竟然來自河流與海岸' }), h('ol', { class: 'x-env' }, env.map(([a, b, c2, id, g]) => h('li', { style: `--c:${EVO.ramp(EVO.GRAIN, g)}` }, h('b', { text: a }), h('span', { text: b }), h('button', { type: 'button', class: 'x-link', text: c2, onclick: () => pick(id) })))),
    h('p', { class: 'x-p' }, '雪山山脈最老的砂岩來自河流與海岸。眉溪砂岩也留下淺海的紀錄。裂谷持續下沉，才逐漸堆起陸棚到陸坡的泥。深海泥岩與', h('button', { type: 'button', class: 'x-link', text: '濁流岩', onclick: () => { turb.open = true; turb.querySelector('summary').focus(); } }), '主要見於更外側的廬山層，後來成為脊樑山脈。'), turb, meixi)),
    h('h3', { class: 'x-h', text: '南海為什麼會張開？地質學家有三種解釋' }), h('div', { class: 'x-three' }, [
      { k: 'A', t: 'A 古南海的板片往南拉', p: '古南海的板片向南隱沒，也就是沉入婆羅洲下方。板片下沉時，把北側的大陸邊緣往南拉，南海因此張開。本頁的平面圖採用這個模型。' },
      { k: 'B', t: 'B 隱沒帶後方裂開', p: '古南海向北隱沒，或同時向南、向北隱沒。位於隱沒帶上方的板塊受到拉張，南海在後方張開。這種作用稱為弧後張裂。' },
      { k: 'C', t: 'C 印度撞上亞洲，擠動中南半島', p: '印度撞上亞洲，中南半島沿著紅河斷層被擠向東南，旁邊因而拉出空間，讓南海張開。' }].map(model)),
    h('h3', { class: 'x-h', text: '哪一種解釋比較符合地質紀錄？' }), h('p', { class: 'x-p', text: 'Chang 與 Pubellier（2023）比對三段盆地的形成時間後，認為南海是在受古南海拖動的下沉板塊上張開的，與模型 A 最接近。不過，南海究竟為什麼張開，目前仍有爭議。' }),
    src([['Chang & Pubellier 2023', 'https://comptes-rendus.academie-sciences.fr/geoscience/articles/10.5802/crgeos.232/'], ['Sorkhabi 2013', 'https://geoexpro.com/the-south-china-sea-enigma/'], ['Huang 等 2012', 'https://link.springer.com/content/pdf/10.1007/s11434-012-5349-y.pdf'], ['Lin 等 2003', 'https://basin.earth.ncu.edu.tw/publications/papers/Lin_etal_2003_BR.pdf'], ['Lee 等 1997（梨山斷層）', LEE], ['武界地質敏感區劃定計畫書', WUJIE]]));
  show(0);

  /* ---------- A3 南北隱沒極性 ---------- */
  const COAST = JSON.parse(document.getElementById('data-coast').textContent), k = 118, X = l => (l - 118.9) * k * .915, Y = a => (26.1 - a) * k, Q = P => P.map(([a, b]) => [X(a), Y(b)]);
  const pmap = () => {
    const U = nextId(), svg = el('svg', { viewBox: `0 0 ${X(125)} ${Y(20.6)}`, class: 'x-map', role: 'img', 'aria-label': '台灣周邊板塊平面圖:南方歐亞板塊向東隱沒,東北方菲律賓海板塊向北隱沒' }); arrowDefs(svg, U);
    svg.append(el('rect', { width: '100%', height: '100%', fill: '#5E888B' }), el('path', { d: poly(Q([[118.9, 26.1], [122.6, 26.1], [122.4, 25.5], [121.9, 25.3], [121.3, 25.2], [120, 23.3], [120, 22.6], [118.9, 22]])) + 'Z', fill: '#A3C1B8' }),
      el('path', { d: poly(Q([[121.75, 24.72], [122.2, 25], [123, 25.2], [124, 25.5], [125, 26], [125, 25.2], [124, 24.9], [123, 24.7], [122.3, 24.55], [121.85, 24.58]])) + 'Z', fill: '#D98B4F', opacity: .75 }),
      el('path', { d: poly(Q(COAST)) + 'Z', fill: '#D9CFA6', stroke: '#16262B', 'stroke-width': 2 }), el('path', { d: poly(Q([[121.62, 24.62], [121.83, 24.86], [121.84, 24.6]])) + 'Z', fill: '#D98B4F', stroke: '#16262B' }));
    teeth(svg, Q([[122.0, 23.75], [122.6, 23.25], [123.4, 23.15], [124.2, 23.35], [125, 23.7]]), -1, 40); teeth(svg, Q([[120.35, 22.75], [120.15, 22.1], [119.95, 21.4], [120, 20.6]]), -1, 40);
    svg.append(el('path', { d: poly(Q([[121.35, 22.75], [121.6, 23.9]])), stroke: '#9B1C1C', 'stroke-width': 5 }));
    [[121.55, 22.05, '蘭嶼'], [121.49, 22.66, '綠島']].forEach(([a, b, n]) => svg.append(el('path', { d: `M${X(a) - 9} ${Y(b) + 7}h18l-9 -17z`, fill: '#C8452E', stroke: '#fff' }), T(X(a) + 14, Y(b) + 6, n, 'w', 'start', 16)));
    svg.append(el('path', { d: `M${X(121.95) - 11} ${Y(24.84) + 8}h22l-11 -21z`, fill: '#F2CB61', stroke: '#16262B', 'stroke-width': 2 }), T(X(122.05), Y(25.02), '龜山島', 'y', 'start', 18), T(X(123.6), Y(25.12), '沖繩海槽', 'w', 'middle', 20), T(X(121.58), Y(24.68), '宜蘭平原', 'd', 'end', 17),
      T(X(123.8), Y(22.95), '琉球海溝', 'w', 'middle', 18), T(X(119.85), Y(21.1), '馬尼拉海溝', 'w', 'end', 18), T(X(119.7), Y(25.6), '歐亞板塊', 'w', 'middle', 22), T(X(123.6), Y(22.1), '菲律賓海板塊', 'w', 'middle', 22), T(X(119.5), Y(21.75), '南海', 'w', 'middle', 20));
    const A = (a, b, c2, d) => svg.append(el('path', { d: `M${X(a)} ${Y(b)}L${X(c2)} ${Y(d)}`, stroke: '#fff', 'stroke-width': 8, 'marker-end': `url(#${U}y)` })); A(124.3, 21.3, 123.6, 21.75);
    [[122.75, 22.9, 122.75, 25.75, '北'], [119.6, 23.85, 122.1, 23.85, '中'], [119.1, 21.55, 122.6, 21.55, '南']].forEach(([a, b, c2, d, n]) => svg.append(el('path', { d: `M${X(a)} ${Y(b)}L${X(c2)} ${Y(d)}`, stroke: '#16262B', 'stroke-width': 3, 'stroke-dasharray': '10 6' }), el('circle', { cx: X(c2), cy: Y(d), r: 16, fill: '#16262B' }), T(X(c2), Y(d) + 6, n, 'w0', 'middle', 17)));
    svg.append(T(X(123.75), Y(21.15), '每年約 8 公分', 'y', 'middle', 16));
    return svg;
  };
  const P3 = [{ n: '北', k: 'pn', d: ['南', '北'], t: '北邊：菲律賓海板塊向北隱沒', p: '菲律賓海板塊往北鑽到歐亞板塊底下。上方的歐亞大陸地殼被拉開，形成沖繩海槽。裂口往西逐漸收窄，切進陸地，下陷的地方就是宜蘭平原。龜山島位在裂口西南端，約 7,000 年來至少噴發過四次。' }, { n: '中', k: 7, d: ['西', '東'], t: '中間：兩個板塊正面碰撞', p: '大陸地殼太輕，鑽不下去，岩石受到擠壓，隆起成山。今天的花東縱谷，就是兩個板塊的接縫。' }, { n: '南', k: 'ps', d: ['西', '東'], t: '南邊：歐亞板塊向東隱沒', p: '歐亞板塊向東鑽到菲律賓海板塊底下。往下沉的是屬於歐亞板塊的南海海底。從海底刮下來的沉積物堆成恆春海脊。岩漿往上冒，形成呂宋島弧的蘭嶼與綠島。' }];
  // Teng 等(2000)的板片斷離:由南到北三個位置,也等於先後三個階段
  const breakoff = m => {
    const U = nextId(), svg = el('svg', { viewBox: '0 0 420 230', class: 'x-model', role: 'img', 'aria-label': m.t }), d = arrowDefs(svg, U); patterns(d, U);
    const P = (dd, f) => svg.append(el('path', { d: dd, fill: `url(#${U}${f})`, stroke: '#16262B', 'stroke-width': 1.3, 'stroke-linejoin': 'round' }));
    svg.append(el('rect', { width: 420, height: 230, fill: '#8E7455' }), el('rect', { width: 420, height: 64, fill: '#EFEADB' }), el('path', { d: 'M0 64H420V76H0z', fill: '#86ABA6' }));
    if (m.k === 3) { P('M0 58H120L170 40L215 60L420 62V104L230 100L150 116L0 112z', 'crust'); svg.append(el('path', { d: 'M262 60l18 16h34l18 -16z', fill: '#D98B4F', stroke: '#16262B' }), T(297, 50, '地殼拉開', 'r', 'middle', 14)); P('M236 172L262 164L300 214L276 224z', 'oceanic'); svg.append(el('ellipse', { cx: 232, cy: 142, rx: 58, ry: 20, fill: 'url(#' + U + 'oceanic)', stroke: '#F2CB61', 'stroke-width': 3 }), T(232, 147, '菲律賓海板塊', 'w', 'middle', 13), el('path', { d: 'M392 142H304', stroke: '#F2CB61', 'stroke-width': 6, 'marker-end': `url(#${U}y)` }), T(345, 168, '移入空隙', 'y', 'middle', 14), T(318, 212, '斷開的板片', 'w', 'start', 13)); }
    else { P('M212 80H420V104H226z', 'oceanic'); P('M286 80L318 36L350 80L342 104H294z', 'andesite'); P(m.k === 1 ? 'M0 62L90 66L170 84L206 104L192 122L120 108L0 106z' : 'M0 58L110 62L190 88L232 124L216 142L140 114L0 110z', 'crust'); P(m.k === 1 ? 'M150 80L206 40L232 82L206 104L170 84z' : 'M120 62L176 26L240 80L232 122L190 88z', 'slate');
      P(m.k === 1 ? 'M206 104L272 158L330 224L304 230L250 172L192 122z' : 'M262 154L292 182L332 226L308 230L276 196L250 168z', 'oceanic'); svg.append(T(318, 28, '呂宋島弧', 'd', 'middle', 13)); if (m.k === 2) svg.append(el('path', { d: 'M240 130l-14 26M252 138l-14 26', stroke: '#F2CB61', 'stroke-width': 4 }), T(206, 184, '正在斷開', 'y', 'middle', 15)); else svg.append(el('path', { d: 'M196 140l58 56', stroke: '#F2CB61', 'stroke-width': 6, 'marker-end': `url(#${U}y)` }), T(150, 194, '向東下沉', 'y', 'middle', 15)); }
    svg.append(T(8, 22, '西', 'd', 'start', 13), T(412, 22, '東', 'd', 'end', 13), T(60, 92, '歐亞大陸', 'd', 'middle', 13));
    return h('article', { class: 'x-card' }, svg, h('h4', { text: m.t }), h('p', { text: m.p }));
  };
  document.getElementById('polar').append(h('span', { class: 'no', text: 'A3' }), h('h2', { id: 'polar-h', text: '同樣是兩個板塊，為什麼到了台灣南北，往下鑽的卻不同？' }), h('div', { class: 'x-two' }, h('figure', { class: 'x-stick' }, pmap(), h('figcaption', { text: '紅線的三角形指向上覆板塊。橘色是正在拉開的地方。虛線是右側三條剖面的位置;海溝位置為示意。' })),
    h('div', { class: 'x-stack' }, P3.map(q => h('article', {}, h('h3', { class: 'x-h' }, h('span', { class: 'x-n', text: q.n }), q.t), wide(h('div', { class: 'x-sec' }, render(EVO_SCENES[q.k](), { view: [0, 80, 1600, 660], fs: 32, onPick: pick, title: q.t }), h('span', { class: 'dir', text: q.d[0] }), h('span', { class: 'dir r', text: q.d[1] })), q.t + ',可左右捲動'), h('p', { class: 'x-p', text: q.p }))))),
    h('h3', { class: 'x-h', text: '方向為什麼會翻轉:下沉的板片斷掉了' }), h('p', { class: 'x-p', text: 'Teng 等人(2000)提出,大陸地殼浮著、前端的海洋板片繼續往下拉,兩者之間被扯薄而斷開。斷離由琉球南部開始,像拉鍊往西南傳。所以由南往北走,看到的就是先後三個階段。' }),
    h('div', { class: 'x-three' }, [{ k: 1, t: '1 南部:仍在隱沒', p: '歐亞板片完整相連,把大陸邊緣拖進隱沒帶。' }, { k: 2, t: '2 中部:正在斷開', p: '大陸地殼卡住,板片被扯薄。上方仍在擠壓造山。' }, { k: 3, t: '3 東北部:已經斷離', p: '板片沉落後留下空隙,菲律賓海板塊移入並向北隱沒。擠壓減弱,山體轉為拉張與垮落。' }].map(breakoff)), h('p', { class: 'x-p', text: '這是一種解釋。也有模型認為翻轉承襲自更早的隱沒,參見故事第 7 章的「隱沒方向翻轉」。' }),
    h('p', { class: 'x-p', text: '沖繩海槽何時開始張開仍有爭議。有研究認為約 1,000 萬年前已有第一期,中間停頓,約 200 萬年前起再度拉開,今天的宜蘭平原屬於後面這一期。' }),
    src([['Teng 等 2000,板片斷離', 'https://scholars.lib.ntu.edu.tw/server/api/core/bitstreams/69d5057f-7cce-4245-adc7-8366c7104358/content'], ['Chen 等 2001,龜山島定年', 'https://basin.earth.ncu.edu.tw/download/north_off_taiwan/ChenYG_etal_2001_Quarternary%20Science%20Reviews_A%20date%20for%20volcanic%20eruption%20inferred%20from%20a%20siltstone%20xenolith.pdf'], ['沖繩海槽兩期張裂', 'https://par.nsf.gov/servlets/purl/10571143'], ['宜蘭平原地殼變形', 'https://researchoutput.ncku.edu.tw/en/publications/the-crustal-deformation-of-the-ilan-plain-acted-as-a-westernmost-/']]));

  /* ---------- A4 三座山脈 ---------- */
  const R3 = [
    { t: '雪山山脈', c: '#D8C68C', o: '歐亞大陸邊緣的裂谷(雪山槽)', a: '約 5,600 萬–2,300 萬年前', w: '河流、海岸砂,往上變成陸棚到陸坡的泥', m: '輕度變質:硬頁岩、板岩、變質砂岩', s: '厚層白色石英砂岩夾在板岩之間,砂岩硬,撐起高峰', e: '雪山主峰、大霸尖山、龍洞(四稜砂岩)', r: [['quartzite', '石英砂岩', 'siling'], ['argillite', '硬頁岩', 'datongshan'], ['slate', '板岩', 'jiayang']] },
    { t: '中央山脈', c: '#64758B', o: '更外側的大陸邊緣,加上更老的大陸基盤', a: '蓋層約 5,600 萬–500 萬年前;基盤 2.7 億–約 8,000 萬年前;玉里帶不到 1,800 萬年', w: '西側脊梁帶是深水泥;東翼是古老石灰岩、花崗岩與泥沙', m: '由西向東變強:板岩、千枚岩,到片岩、大理岩、片麻岩;玉里帶有高壓藍片岩', s: '三座中變質最深、岩石最老,大理岩與片岩只在這裡大片露出', e: '合歡山(板岩)、太魯閣(大理岩、片麻岩)、瑞穗—玉里(玉里帶)', r: [['slate', '板岩', 'lushan'], ['marble', '大理岩', 'jiuqu-marble'], ['schist', '片岩', 'tianxiang-schist'], ['gneiss', '片麻岩', 'tailuko-orthogneiss'], ['blueschist', '藍片岩', 'yuli-blueschist']] },
    { t: '海岸山脈', c: '#B8634A', o: '菲律賓海板塊上的呂宋火山島弧', a: '約 1,500 萬年前至今', w: '海底火山與火山島,四周是深海盆地與珊瑚礁', m: '大致沒有區域變質', s: '安山岩與火山角礫岩為底,上面蓋濁流砂泥,西側夾利吉混同層', e: '石梯坪、都蘭山、利吉惡地', r: [['andesite', '安山岩', 'tuluanshan'], ['turbidite', '濁流砂泥', 'paliwan'], ['melange', '混同層', 'lichi'], ['reef', '礁石灰岩', 'kangkou-limestone']] }];
  const sw = m => { const U = nextId(), s = el('svg', { viewBox: '0 0 96 64', class: 'x-sw', 'aria-hidden': 'true' }), d = el('defs'); patterns(d, U); s.append(d, el('rect', { width: 96, height: 64, fill: `url(#${U}${m})` })); return s; };
  const rs = EVO_SCENES[7](); rs.notes = [[770, 330, '雪山山脈'], [985, 430, '中央山脈'], [1262, 500, '海岸山脈'], [905, 60, '梨山斷層', { cls: 'y', a: 'end' }], [1118, 196, '縱谷斷層', { cls: 'y' }], [585, 520, '西部麓山帶']]; rs.arrows = []; rs.bodies.forEach(b => { b.label = null; });
  document.getElementById('ranges').append(h('span', { class: 'no', text: 'A4' }), h('h2', { id: 'ranges-h', text: '隔著一道山谷，岩石卻來自不同板塊' }), h('div', { class: 'rg-top' }, h('p', { class: 'x-p', text: '碰撞把原本相隔很遠的岩石擠到一起。雪山山脈與中央山脈都來自歐亞大陸，以梨山斷層為界。跨過花東縱谷，海岸山脈的岩石來自菲律賓海板塊。' }, h('span', { class: 'rg-n', text: '名稱說明：脊樑山脈是中央山脈西側、以板岩為主的部分；東側是更古老的大理岩、片岩與片麻岩。兩者合起來就是中央山脈。' })), wide(h('div', { class: 'x-sec' }, render(rs, { view: [480, 20, 940, 620], fs: 16, onPick: pick, title: '三座山脈的剖面' }), h('span', { class: 'dir', text: '西' }), h('span', { class: 'dir r', text: '東' })), '三座山脈剖面,可左右捲動')),
    h('div', { class: 'x-three x-ranges' }, R3.map(r => h('article', { class: 'x-card', style: `--c:${r.c}` }, h('h3', { text: r.t }), h('p', { class: 'x-big', text: r.o }), h('div', { class: 'x-rocks' }, r.r.map(([m, n, id]) => h('button', { type: 'button', onclick: () => pick(id), 'aria-label': `${n}:看${TS.F[id].name_zh}` }, sw(m), h('span', { text: n })))), h('dl', {}, [['特性', r.s], ['沉積或形成年代', r.a], ['原來的環境', r.w], ['變質程度', r.m], ['哪裡看', r.e]].flatMap(([a, b]) => [h('dt', { text: a }), h('dd', { text: b })]))))),
    h('p', { class: 'x-p', text: '點岩石圖樣,可跳到地層對比中的代表地層。' }));
})();
