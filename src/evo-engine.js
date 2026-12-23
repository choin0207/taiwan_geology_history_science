/* 演化剖面引擎(EVO):用程式畫立體剖面。每一塊沉積物都是可點選的地層,
   顆粒由粗(砂礫)到細(泥)依離源區遠近逐點變化。座標系固定 1600×800,海面 y = SL。 */
const EVO = (() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', SL = 300, W = 1600, BOT = 740, ROWS = 9, STEP = 10;
  const el = (n, a = {}, ...k) => { const e = document.createElementNS(NS, n); for (const i in a) if (a[i] != null) e.setAttribute(i, a[i]); k.flat().forEach(c => c != null && e.append(c)); return e; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const rng = s => () => ((s = Math.imul(s ^ s >>> 15, 1 | s) + 0x6D2B79F5 | 0), ((s ^ s >>> 14) >>> 0) / 4294967296);
  // 折線內插;smooth = 單調平滑(不會過衝)
  const lin = P => x => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, b] = [P[i - 1], P[i]]; return mix(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); } return P[P.length - 1][1]; };
  const smooth = P => {
    const n = P.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d[i] = (P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]);
    for (let i = 0; i < n; i++) m[i] = i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
    return x => { if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1]; let i = 0; while (x > P[i + 1][0]) i++;
      const h = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h, t2 = t * t, t3 = t2 * t;
      return (2 * t3 - 3 * t2 + 1) * P[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * P[i + 1][1] + (t3 - t2) * h * m[i + 1]; };
  };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const ramp = (stops, t) => { t = clamp(t, 0, 1); let i = 0; while (i < stops.length - 2 && t > stops[i + 1][0]) i++; const [a, A] = stops[i], [b, B] = stops[i + 1], k = clamp((t - a) / (b - a), 0, 1), p = hex(A), q = hex(B); return `rgb(${p.map((v, j) => Math.round(mix(v, q[j], k))).join()})`; };
  // 粒度 g:1 礫、0.8 砂、0.5 粉砂、0.2 泥、0 深海泥
  const GRAIN = [[0, '#4C5F73'], [.25, '#6F838C'], [.5, '#A9A78C'], [.8, '#E8C75B'], [1, '#D98F3D']];
  const LAND = [[0, '#E3D6A0'], [.06, '#8DB05A'], [.35, '#6B8F4A'], [.65, '#8C8A6E'], [1, '#C9C8C2']];
  const FIRE = [[0, '#8E4A38'], [1, '#6B2E26']], SEA = [[0, '#6FD0CF'], [.12, '#35A3B4'], [.45, '#15586F'], [1, '#0C3347']];
  // 岩石材料:底色與紋理,全頁共用(演化圖、三大山脈對比同一套)
  const MAT = {
    crust: ['#E4D3B6', 'M3 4h1.5M13 9h2M8 15h1.5M18 17h1.5M17 3h1M2 12h1', '#8A6242', 20], oceanic: ['#6B8480', 'M0 5h20M0 13h20M5 5v8M15 13v7M12 0v5', '#24332F', 20],
    mantle: ['#8E7455', 'M2 6q3-3 6 0M12 15q3-3 6 0', '#3D3317', 20], granite: ['#D9A79A', 'M4 4h2M12 7h2M7 13h2M16 16h2M15 2h1', '#9B4B3C', 20],
    marble: ['#EFECE4', 'M0 6q5-4 10 0t10 0M0 15q5-3 10 0t10 0', '#A9B0B3', 20], schist: ['#8FA594', 'M0 5q5-4 10 0t10 0M0 11q5-4 10 0t10 0M0 17q5-4 10 0t10 0', '#4B6655', 20],
    gneiss: ['#C4AEA5', 'M0 5q5 4 10 0t10 0M0 15q5 4 10 0t10 0', '#6A4A44', 20], slate: ['#64758B', 'M-2 8L8 -2M-2 15L15 -2M-2 22L22 -2M5 22L22 5M12 22L22 12', '#2C3A4C', 20],
    quartzite: ['#E6DCBC', 'M3 3h2M11 5h2M6 10h2M15 12h2M3 16h2M11 18h2', '#A58F4D', 20], blueschist: ['#5470A6', 'M0 6q5-4 10 0t10 0M0 14q5-4 10 0t10 0', '#A9B5F0', 20],
    yuli: ['#7A969B', 'M0 5q5-4 10 0t10 0M0 13q5-4 10 0t10 0', '#36545B', 20], andesite: ['#B8634A', 'M3 5l3 5l3-5M12 13l3 5l3-5', '#F0B7A4', 20],
    melange: ['#A095B2', 'M3 3h5v3H3zM12 10h4v5h-4zM4 14h3v3H4z', '#4F4568', 20], basalt: ['#6B5A55', 'M5 0v20M15 0v20', '#2D2220', 20], sand1: ['#D8C68C', 'M-2 8L8 -2M-2 22L22 -2M12 22L22 12', '#6E6B60', 20], sand2: ['#BDB08A', 'M-2 15L15 -2M5 22L22 5', '#5B5A54', 20],
    argillite: ['#97A0A3', 'M-2 8L8 -2M-2 22L22 -2M12 22L22 12', '#5A646A', 20], turbidite: ['#D3BF92', 'M0 3h20M0 10h20M0 17h20', '#7A6A45', 20], reef: ['#E9C6CB', 'M0 5h20M0 15h20M6 5v10M14 15v5M14 0v5', '#B4717F', 20]
  };
  let uid = 0;
  const patterns = (defs, U) => { for (const [k, [bg, d, c, s]] of Object.entries(MAT)) defs.append(el('pattern', { id: U + k, width: s, height: s, patternUnits: 'userSpaceOnUse' }, el('rect', { width: s, height: s, fill: bg }), el('path', { d, fill: 'none', stroke: c, 'stroke-width': 1.3 }))); };
  const nextId = () => 'evo' + (++uid) + '-';
  /* 把一個場景畫成 SVG。scene 欄位:
     surf(地表/海床) moho crust{top,bot} mantle; bodies:[{id,label,top,bot,x0,x1,g|mat,coal,old,lx,ly}] polys:[{id,mat,pts}] ; marks */
  const render = (sc, { view = [0, 0, 1600, 740], labels = true, onPick, title = '', fs = 20, tags = false } = {}) => {
    const U = nextId(), R = rng(sc.seed || 7), surf = sc.surf, svg = el('svg', { viewBox: view.join(' '), class: 'evo-svg', role: 'group', 'aria-label': title, preserveAspectRatio: 'xMidYMid slice' });
    const defs = el('defs'); svg.append(defs);
    patterns(defs, U);
    const X = []; for (let x = 0; x <= W; x += STEP) X.push(x);
    const path = pts => 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('L') + 'Z';
    const front = [...X.map(x => [x, surf(x)]), [W, BOT], [0, BOT]];
    defs.append(el('clipPath', { id: U + 'solid' }, el('path', { d: path(front) })));
    const hgrad = (id, f, x0, x1) => { const n = 24; defs.append(el('linearGradient', { id: U + id, gradientUnits: 'userSpaceOnUse', x1: x0, x2: x1, y1: 0, y2: 0 }, Array.from({ length: n + 1 }, (_, i) => el('stop', { offset: i / n, 'stop-color': f(mix(x0, x1, i / n)) })))); return `url(#${U + id})`; };
    // ---- 頂面:海面與地形 ----
    const back = (x, y, j) => { const t = j / ROWS; return [mix(x, 800 + (x - 800) * .88, t), y - 135 * t]; };
    // 有離線算好的實景圖時:圖墊在最底下,SVG 只負責點選範圍、斷層、箭頭與文字
    const art = sc.art; if (art) { svg.classList.add('evo-art'); svg.append(el('image', { href: art, x: 0, y: 0, width: W, height: BOT, preserveAspectRatio: 'none' })); }
    const topG = el('g', { class: 'evo-top' }), isleAt = x => (sc.isles || []).find(a => x >= a[0] && x <= a[1]), depth = x => clamp((surf(x) - SL) / 230, 0, 1), depthTop = x => { const a = isleAt(x); return a ? mix(depth(a[0]), depth(a[1]), (x - a[0]) / (a[1] - a[0])) : depth(x); };
    topG.append(el('path', { d: path([[0, SL], [W, SL], back(W, SL, ROWS), back(0, SL, ROWS)]), fill: hgrad('sea', x => ramp(SEA, depthTop(x)), 0, W) }));
    const isles = sc.isles || [], rough = sc.rough || (() => 0), fire = sc.fire || (() => false);
    if (!art) { const H = []; // H[j][i] 地形高度(海面以上為正)
    for (let j = 0; j <= ROWS; j++) H.push(X.map((x, i) => {
      let e = SL - surf(x); const isl = isles.find(a => x >= a[0] && x <= a[1]);
      if (isl && j) { const c = (isl[0] + isl[1]) / 2, pk = SL - surf(c), hw = (isl[1] - isl[0]) * .3; return pk * [1, .7, .2, 0, .45, .85, .45, 0, .4, .7][j] - Math.abs(x - c) * pk / hw; } e *= 1 - .4 * j / ROWS; // 火山島:沿走向一顆一顆,不是連續山脊
      const r = rough(x), n = (Math.sin(x * .061 + j * 2.1) + Math.sin(x * .113 - j * 1.3) + (R() - .5) * 1.4) / 2.6;
      return e + (j ? n * r : 0);
    }));
    for (let j = ROWS - 1; j >= 0; j--) {
      const groups = new Map();
      for (let i = 0; i < X.length - 1; i++) {
        const a = H[j][i], b = H[j][i + 1], c = H[j + 1][i + 1], d = H[j + 1][i]; if (Math.max(a, b, c, d) <= 0) continue;
        const q = [[X[i], a, j], [X[i + 1], b, j], [X[i + 1], c, j + 1], [X[i], d, j + 1]].map(([x, e, k]) => back(x, SL - Math.max(e, 0), k));
        const hgt = (a + b + c + d) / 4, sl = (b - a) / STEP + ((d + c) - (a + b)) / 60, F = fire((X[i] + X[i + 1]) / 2);
        const lvl = Math.round(clamp(hgt / 200, 0, 1) * 10) / 10, sh = Math.round(clamp(.5 + sl * .28, 0, 1) * 6) / 6, key = F + '|' + lvl + '|' + sh;
        if (!groups.has(key)) groups.set(key, []); groups.get(key).push(path(q));
      }
      for (const [k, ds] of groups) { const [F, l, s] = k.split('|'), base = ramp(F === 'true' ? FIRE : LAND, +l), d = ds.join('');
        topG.append(el('path', { d, fill: base, stroke: base, 'stroke-width': .8 }), el('path', { d, fill: +s > .5 ? '#fff' : '#0B1A1E', opacity: Math.abs(+s - .5) * .75 })); }
    }
    (sc.rivers || []).forEach(r => topG.append(el('path', { d: r, fill: 'none', stroke: '#3E9BC0', 'stroke-width': 3, 'stroke-linecap': 'round' })));
    svg.append(topG); }
    // ---- 正面:海水、地函、地殼、地層 ----
    if (!art) { const water = []; X.forEach(x => water.push([x, Math.max(SL, surf(x))]));
    svg.append(el('path', { d: path([[0, SL], ...water, [W, SL]]), fill: hgrad('water', x => ramp(SEA, depth(x)), 0, W), opacity: .95 })); }
    const g = el('g', { 'clip-path': `url(#${U}solid)` }); svg.append(g);
    if (!art) g.append(el('rect', { x: 0, y: 0, width: W, height: BOT, fill: `url(#${U}mantle)` }));
    const range = (x0, x1) => { const r = [x0]; X.forEach(x => x > x0 && x < x1 && r.push(x)); r.push(x1); return r; };
    const area = (top, bot, x0 = 0, x1 = W, z = []) => { const r = range(x0, x1); 
      const jag = (x, up) => { const a = top(x), b = Math.max(a, bot(x)), n = 6, q = []; for (let i = 1; i < n; i++) q.push([x + (i % 2 ? 13 : -13), mix(a, b, i / n)]); return up ? q.reverse() : q; }; // 岩相交錯(指狀)邊界
      return path([...r.map(x => [x, top(x)]), ...(z[1] ? jag(x1) : []), ...r.reverse().map(x => [x, Math.max(top(x), bot(x))]), ...(z[0] ? jag(x0, true) : [])]); };
    const lab = [];
    const hit = (node, b) => { if (!b.id || !TS.F[b.id]) return node; node.dataset.id = b.id; node.classList.add('evo-u'); node.setAttribute('tabindex', '0'); node.setAttribute('role', 'button');
      node.setAttribute('aria-label', TS.F[b.id].name_zh); node.append(el('title', {}, TS.F[b.id].name_zh + '|' + TS.ageRange(TS.F[b.id].age_base, TS.F[b.id].age_top)));
      const go = () => onPick && onPick(b.id); node.addEventListener('click', go); node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }); return node; };
    if (!art) (sc.under || []).forEach(p => g.append(el('path', { d: p.d || path(p.pts), fill: `url(#${U}${p.mat})`, stroke: '#1B2A30', 'stroke-width': 1.5 })));
    (sc.bodies || []).forEach((b, i) => {
      const x0 = b.x0 ?? 0, x1 = b.x1 ?? W, d = b.pts ? path(b.pts) : area(b.top, b.bot, x0, x1, b.z), n = el('g', { class: b.old ? 'evo-old' : null });
      if (art) n.append(el('path', { d, fill: '#fff', class: 'evo-face' }));
      else if (b.mat) n.append(el('path', { d, fill: `url(#${U}${b.mat})`, class: 'evo-face', stroke: '#1B2A30', 'stroke-width': 1.5 }));
      else {
        n.append(el('path', { d, fill: hgrad('g' + i, x => ramp(GRAIN, b.g(x)), x0, x1), class: 'evo-face', stroke: '#1B2A30', 'stroke-width': 1.5 }));
        // 粒度紋理:粗處畫圓粒,細處畫水平泥層;同一張圖上可直接看出由粗變細
        const dots = {}, dash = []; let N = 0; const S = 11;
        for (let x = x0 + 5; x < x1; x += S) { const t = b.top(x), u = b.bot(x); for (let y = t + 5; y < u - 3; y += S * .8) {
          const v = b.g(x), px = x + (R() - .5) * 8, py = y + (R() - .5) * 5; if (N++ > 6000) break;
          if (R() < (v - .2) * 1.3) { const s = v > .92 ? 3 + R() * 6 : 1.2 + v * 2.4 * R(); const k = s.toFixed(0); (dots[k] ||= []).push(`M${px.toFixed(1)} ${py.toFixed(1)}h.01`); }
          else if (R() < .75) dash.push(`M${px.toFixed(1)} ${py.toFixed(1)}h${(5 + (1 - v) * 9).toFixed(0)}`); } }
        for (const k in dots) n.append(el('path', { d: dots[k].join(''), stroke: k > 3 ? '#8A5A24' : '#5E4712', 'stroke-width': Math.max(1, +k), 'stroke-linecap': 'round', opacity: .6, 'pointer-events': 'none' }));
        n.append(el('path', { d: dash.join(''), stroke: '#1D2C36', 'stroke-width': 1.1, opacity: .5, 'pointer-events': 'none' }));
        if (b.coal) { const [c0, c1] = b.coal, r = range(c0, c1); [.35, .7].forEach(k => n.append(el('path', { d: 'M' + r.map(x => x.toFixed(1) + ',' + mix(b.top(x), b.bot(x), k).toFixed(1)).join('L'), stroke: '#14100E', 'stroke-width': 3.5, fill: 'none', 'stroke-dasharray': '46 9', 'pointer-events': 'none' }))); }
      }
      g.append(hit(n, b));
      if (b.label) lab.push(b);
    });
    if (tags) (sc.zones || []).forEach(z => g.append(el('path', { d: path(z.pts), fill: art ? 'none' : z.c, 'fill-opacity': .1, stroke: '#1B2A32', 'stroke-width': art ? 6.5 : 9, 'stroke-linejoin': 'round', 'pointer-events': 'none' }), el('path', { d: path(z.pts), fill: 'none', stroke: z.c, 'stroke-width': art ? 4 : 5, 'stroke-linejoin': 'round', 'pointer-events': 'none' })));
    if (!art) (sc.over || []).forEach(p => g.append(el('path', { d: path(p.pts), fill: `url(#${U}${p.mat})`, stroke: '#1B2A30', 'stroke-width': 1.5 })));
    if (art) (sc.lines || []).forEach(l => { const d = 'M' + l.pts.map(p => p.map(v => +(+v).toFixed(1)).join()).join('L'), w = l.w >= 7 ? 4.5 : l.w <= 3 ? 2.5 : 3.5, c = l.c || '#1B2A32';
      g.append(el('path', { d, fill: 'none', stroke: '#F5F1E6', 'stroke-width': w + 3.5, 'stroke-opacity': .8, 'stroke-linejoin': 'round' }), el('path', { d, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-dasharray': l.dash ? '12 7' : null, 'stroke-linejoin': 'round' }));
      if (l.teeth) { let acc = 30, t = ''; for (let i = 1; i < l.pts.length; i++) { const [a, b] = [l.pts[i - 1], l.pts[i]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; for (; acc <= L; acc += 56) { const x = a[0] + u[0] * acc, y = a[1] + u[1] * acc; if (y > surf(clamp(x, 0, W)) + 8) t += `M${(x - u[0] * 7).toFixed(1)} ${(y - u[1] * 7).toFixed(1)}L${(x + u[0] * 7).toFixed(1)} ${(y + u[1] * 7).toFixed(1)}L${(x + u[1] * 12).toFixed(1)} ${(y - u[0] * 12).toFixed(1)}Z`; } acc -= L; } g.append(el('path', { d: t, fill: c, stroke: '#F5F1E6', 'stroke-width': 1 })); } });
    else (sc.lines || []).forEach(l => g.append(el('path', { d: 'M' + l.pts.map(p => p.join()).join('L'), fill: 'none', stroke: l.c || '#101A1E', 'stroke-width': l.w || 4, 'stroke-dasharray': l.dash || null, 'stroke-linejoin': 'round' })));
    if (!art) (sc.magma || []).forEach(d => { g.append(el('path', { d, fill: 'none', stroke: '#FF8A1E', 'stroke-width': 9, 'stroke-linecap': 'round', opacity: .45 }), el('path', { d, fill: 'none', stroke: '#FFC043', 'stroke-width': 3.5, 'stroke-linecap': 'round' })); });
    if (!art) svg.append(el('path', { d: 'M' + X.map(x => x + ',' + surf(x).toFixed(1)).join('L'), fill: 'none', stroke: '#16262B', 'stroke-width': 2 }), el('path', { d: `M0 ${SL}H${W}`, stroke: '#CDEFF2', 'stroke-width': 1.5, opacity: .7, 'clip-path': `url(#${U}w)` }));
    defs.append(el('clipPath', { id: U + 'w' }, X.slice(0, -1).filter(x => surf(x) > SL).map(x => el('rect', { x, y: SL - 2, width: STEP, height: 4 }))));
    if (!art) (sc.smoke || []).forEach(([x, y]) => [[0, 0, 13], [12, -20, 17], [32, -42, 22], [60, -58, 26]].forEach(([a, b, r]) => svg.append(el('circle', { cx: x + a, cy: y + b, r, fill: '#B9BFC1', opacity: .55 }))));
    // ---- 箭頭與文字 ----
    const mk = (id, c) => defs.append(el('marker', { id: U + id, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 4, markerHeight: 4, orient: 'auto-start-reverse' }, el('path', { d: 'M0 0L10 5L0 10z', fill: c }))); mk('ps', art ? '#FFFDF7' : '#FFD23F'); mk('pp', '#FFFFFF');
    if (labels) {
      (sc.arrows || []).forEach(a => { const st = art && a.k === 'plate' && a.d.match(/^M(-?[\d.]+) (-?[\d.]+)(?:H(-?[\d.]+)|L(-?[\d.]+) (-?[\d.]+))$/);
        if (st) { const [x, y] = [+st[1], +st[2]], X2 = +(st[3] ?? st[4]), Y2 = +(st[5] ?? y), L = Math.hypot(X2 - x, Y2 - y), an = Math.atan2(Y2 - y, X2 - x) * 180 / Math.PI; // 板塊運動:漸寬的實心箭頭
          svg.append(el('path', { class: 'evo-plate', transform: `translate(${x} ${y}) rotate(${an.toFixed(1)})`, d: `M0 -6H${L - 30}V-16L${L} 0L${L - 30} 16V6H0Z` })); return; }
        const c = a.k === 'plate' ? '#FFFFFF' : art ? '#FFFDF7' : '#FFD23F', m = `url(#${U}${a.k === 'plate' ? 'pp' : 'ps'})`;
        svg.append(el('path', { d: a.d, fill: 'none', stroke: '#16262B', 'stroke-width': (a.k === 'plate' ? 8 : 6) + 4, opacity: .55, 'stroke-linecap': 'round' }), el('path', { d: a.d, fill: 'none', stroke: c, 'stroke-width': a.k === 'plate' ? 8 : 6, 'marker-end': m, 'marker-start': a.both ? m : null, class: a.k === 'plate' ? null : 'evo-flow' })); });
      // 地層名牌:淺底圓角牌,放在有質感的岩石上仍清楚
      const chip = (x, y, s, old) => { const F = 21, w = [...s].reduce((a, c) => a + (c.charCodeAt(0) < 256 ? .58 : c === '・' ? .7 : 1), 0) * F + 22; return el('g', { class: 'evo-chip' + (old ? ' old' : ''), 'pointer-events': 'none' }, el('rect', { x: x - w / 2, y: y - F * 1.2, width: w, height: 34, rx: 2 }), el('text', { x, y: y - F * .02, 'text-anchor': 'middle', 'font-size': F }, s)); };
      const text = (x, y, s, o = {}) => el('text', { x, y, class: 'evo-t ' + (o.cls || ''), 'text-anchor': o.a || 'middle', 'font-size': o.fs || fs }, s);
      // 山脈名牌(引線指到外框)與斷層代號
      const tag = (x, y, s, bg, fg) => { const w = [...s].reduce((a, c) => a + (c.charCodeAt(0) < 256 ? .58 : 1), 0) * fs + 16; svg.append(el('rect', { x: x - w / 2, y: y - fs * .95, width: w, height: fs * 1.4, rx: art ? (fg === '#fff' ? 0 : 2) : 3, fill: bg, stroke: '#1B2A32', 'stroke-width': art ? (fg === '#fff' ? 0 : 1) : 2, 'pointer-events': 'none' }), el('text', { x, y: y + fs * .13, 'text-anchor': 'middle', 'font-size': fs, class: 'evo-tag', fill: fg }, s)); };
      if (tags) { (sc.zones || []).forEach(z => { const [x, y] = z.tag, xs = z.pts.map(p => p[0]), tx = art ? x : clamp(x, Math.min(...z.pts.filter(p => p[1] < 700).map(p => p[0])) + 25, Math.max(...z.pts.slice(0, z.pts.length / 2).map(p => p[0])) - 25), top = Math.min(...z.pts.map(p => p[1])), ty = art ? (top > 100 ? lin(z.pts.slice(0, z.pts.length >> 1))(tx) + 6 : surf(tx)) : Math.max(surf(tx), Math.min(...z.pts.filter(p => Math.abs(p[0] - tx) < 40).map(p => p[1]).concat(740))); svg.append(el('path', { d: `M${x} ${y}L${tx} ${ty === 740 ? surf(tx) : ty}`, stroke: '#1B2A32', 'stroke-width': art ? 1.25 : 3, 'pointer-events': 'none' }), el('circle', { cx: tx, cy: ty === 740 ? surf(tx) : ty, r: 3.5, fill: '#1B2A32' })); tag(x, y, z.name, z.c, '#16262B'); });
        (sc.lines || []).forEach(l => l.f && tag(...l.fp, l.f, '#9B1C1C', '#fff')); }
      lab.forEach(b => { const [x, y] = b.at || [0, 0]; if (b.to) svg.append(el('path', { d: `M${x} ${y}L${b.to.join(' ')}`, stroke: '#1B2A32', 'stroke-width': 1.25, 'pointer-events': 'none' }), el('circle', { cx: b.to[0], cy: b.to[1], r: 3.5, fill: '#1B2A32', stroke: '#F5F1E6' })); svg.append(art ? chip(x, y, b.label, b.old) : text(x, y, b.label, { cls: 'evo-lab' + (b.old ? ' evo-oldt' : '') })); });
      (sc.notes || []).forEach(([x, y, s, o]) => svg.append(text(x, y, s, { cls: 'evo-note ' + (o && o.cls || ''), a: o && o.a, fs: o && o.fs })));
      if (art) svg.append(el('path', { d: 'M54 37H92M1508 37H1546', stroke: '#1B2A32', 'stroke-width': 1.25 }), text(28, 44, '西', { cls: 'we', a: 'start', fs: 22 }), text(1572, 44, '東', { cls: 'we', a: 'end', fs: 22 }), text(1584, SL - 8, '海平面', { cls: 'sea', a: 'end', fs: 16 }));
    }
    return svg;
  };
  const ART = {}; // 場景代號 → 圖檔,由 build.py 填入
  return { ART, el, patterns, nextId, lin, smooth, render, ramp, GRAIN, MAT, SL, mix, clamp };
})();
