/* 地層位置圖:選取任一地層後,標出它今天的實際分布與看得到它的地點。
   分布範圍來自 geo.json(由 geo_build.py 產生):淡黃/黃 = 五十萬分之一地質圖的圖例單位,橘 = 五萬分之一地質圖上同名的地層。
   兩份圖都對不到的地層,退回以斜線表示的概略分區 PROV。 */
const LOC = (() => {
  'use strict';
  const { el } = EVO, COAST = JSON.parse(document.getElementById('data-coast').textContent), N3 = JSON.parse(document.getElementById('data-north3d').textContent), GEO = JSON.parse(document.getElementById('data-geo').textContent);
  const K = 100, X = l => (l - 119.35) * K * .915, Y = a => (25.75 - a) * K, W = X(122.25), H = Y(21.8), D = P => 'M' + P.map(([a, b]) => X(a).toFixed(1) + ',' + Y(b).toFixed(1)).join('L');
  // 由西往東五條界線(由北到南):平原|麓山|雪山|脊梁|東翼|海岸山脈
  const L1 = [[121.33, 25.2], [121.1, 24.9], [120.87, 24.6], [120.7, 24.2], [120.64, 23.8], [120.5, 23.4], [120.34, 23], [120.3, 22.6]], L2 = [[121.88, 25.17], [121.8, 25.03], [121.52, 24.85], [121.2, 24.6], [120.98, 24.3], [120.9, 24], [120.84, 23.75]],
    L3 = [[121.9, 24.85], [121.72, 24.72], [121.45, 24.53], [121.27, 24.33], [121.14, 24.13], [120.98, 23.9], [120.86, 23.6]], L3S = [[120.72, 23.2], [120.64, 22.9], [120.6, 22.5], [120.6, 22.32]],
    L4 = [[121.95, 24.62], [121.72, 24.5], [121.53, 24.35], [121.42, 24.15], [121.25, 23.8], [121.1, 23.4], [120.98, 23], [120.95, 22.72]], L5 = [[121.62, 24.0], [121.42, 23.62], [121.3, 23.3], [121.17, 23], [121.08, 22.74]];
  const rev = P => P.slice().reverse(), cut = (P, a, b) => P.filter(p => p[1] <= a && p[1] >= b);
  const PROV = {
    plain: [[119.9, 25.3], ...L1, [120.3, 22.3], [120.6, 22.32], [120.6, 22.5], [120.35, 22.75], [119.9, 22.2]],
    north: [[121.33, 25.35], [121.33, 25.2], ...cut(L1, 25, 24.65), [120.92, 24.65], [121.24, 24.65], ...rev(cut(L2, 25.2, 24.7)), [122.05, 25.35]],
    central: [[120.88, 24.65], ...cut(L1, 24.62, 23.8), [120.62, 23.72], [120.83, 23.72], ...rev(cut(L2, 24.62, 23.75)), [121.24, 24.65]],
    south: [[120.62, 23.72], ...cut(L1, 23.5, 22.5), [120.6, 22.62], ...rev(cut(L3S, 23.3, 22.8)), [120.83, 23.72]],
    xueshan: [...L2, [120.86, 23.6], ...rev(L3), [122.1, 25.05]], backbone: [...L3, ...L3S, [120.9, 22.32], ...rev(L4)], tananao: [...L4, [121.05, 22.7], ...rev(L5), [122, 24.05], [122, 24.62]],
    coastal: [...L5, [121.25, 22.6], [121.75, 23.4], [121.72, 24.03]], hengchun: [[120.5, 22.32], [121, 22.32], [121, 21.85], [120.5, 21.85]]
  };
  const NAME = { plain: '西部平原', north: '北部麓山帶', central: '中部麓山帶', south: '南部麓山帶', xueshan: '雪山山脈', backbone: '脊梁山脈', tananao: '中央山脈東翼', coastal: '海岸山脈', hengchun: '恆春半島', volcanic: '火山' };
  const PT = { // [經度, 緯度, 圖上地名]
    wuzhishan: [[121.68, 25.17, '萬里']], mushan: [[121.71, 25.155, '大武崙']], daliao: [[121.69, 25.206, '野柳'], [121.8, 25.14, '八斗子']], shidi: [[121.74, 25.026, '平溪']], guizhulin: [[121.92, 25.12, '鼻頭角、南雅']],
    jinshui: [[121.3, 24.9, '大漢溪']], zhuolan: [[121.3, 24.9, '大漢溪']], toukeshan: [[121.3, 24.9, '大漢溪']], linkou: [[121.36, 25.07, '林口臺地']], dongkeng: [[120.885, 24.585, '明德水庫']], shangfuji: [[120.885, 24.585, '明德水庫']],
    guandaoshan: [[120.82, 24.32, '大安溪']], shiliufen: [[120.82, 24.32, '大安溪']], yutengping: [[120.82, 24.32, '大安溪']], huoyanshan: [[120.73, 24.37, '火炎山'], [120.78, 24, '九九峰']], miaoli_terrace: [[120.8, 24.55, '苗栗臺地']], gutingkeng: [[120.39, 22.88, '田寮月世界']],
    penghu_basalt: [[119.58, 23.57, '澎湖']], tainan: [[120.2, 23, '臺南']], siling: [[121.92, 25.11, '龍洞']], bailing: [[121.23, 24.38, '雪山'], [121.03, 24.24, '大雪山']], jiayang: [[121.19, 24.25, '德基—佳陽']],
    leshui: [[120.85, 21.99, '佳樂水']], kending: [[120.8, 21.958, '大尖山']], hengchun_limestone: [[120.72, 21.97, '恆春西臺地']], sigou: [[120.75, 22.01, '恆春谷地']], pilushan: [[121.305, 24.195, '畢祿山']], lushan: [[121.185, 24.025, '廬山']],
    'jiuqu-marble': [[121.565, 24.175, '九曲洞']], 'changchun-schist': [[121.605, 24.165, '長春橋']], 'tianxiang-schist': [[121.494, 24.182, '天祥']], 'tailuko-orthogneiss': [[121.75, 24.3, '和平'], [121.8, 24.46, '南澳']], 'nanao-amphibolite': [[121.83, 24.52, '東澳'], [121.8, 24.46, '南澳']],
    'yuli-schist': [[121.33, 23.5, '瑞穗'], [121.27, 23.34, '玉里']], 'yuli-blueschist': [[121.33, 23.5, '瑞穗']], 'yuli-serpentinite': [[121.49, 23.85, '豐田'], [121.41, 23.71, '萬榮']], chulai: [[121.165, 23.115, '初來']],
    chimei: [[121.44, 23.5, '奇美']], tuluanshan: [[121.2, 22.88, '都蘭山'], [121.51, 23.49, '石梯坪']], shihtiping: [[121.51, 23.49, '石梯坪']], 'east-taiwan-ophiolite': [[121.19, 23.02, '電光'], [121.128, 22.806, '利吉']], 'kangkou-limestone': [[121.49, 23.468, '長虹橋']],
    takangkou: [[121.49, 23.47, '大港口']], fanshuliao: [[121.515, 23.6, '豐濱']], paliwan: [[121.56, 23.78, '水璉'], [121.585, 23.83, '鹽寮']], lichi: [[121.128, 22.806, '利吉']], pinanshan: [[121.105, 22.8, '小黃山']],
    tatun: [[121.55, 25.17, '七星山']], 'keelung-group': [[121.857, 25.112, '金瓜石']], 'keelung-islet': [[121.785, 25.193, '基隆嶼']], guanyinshan: [[121.427, 25.136, '觀音山']], pengjia: [[122.074, 25.628, '彭佳嶼']], mianhua: [[122.104, 25.484, '棉花嶼']],
    guishan: [[121.952, 24.842, '龜山島']], lutao: [[121.49, 22.66, '綠島']], lanyu: [[121.55, 22.045, '蘭嶼']], xiaolanyu: [[121.612, 21.95, '小蘭嶼']]
  };
  const BURIED = ['banqiao', 'wugu', 'jingmei', 'songshan'], BASE = ['wuzhishan', 'daliao', 'nangang', 'nanzhuang', 'guizhulin'];
  let uid = 0;
  const CITY = [[121.54, 25.04, '台北', 'end'], [121.74, 25.13, '基隆', 'start'], [121.3, 24.99, '桃園', 'end'], [120.97, 24.8, '新竹', 'end'], [120.82, 24.56, '苗栗', 'end'], [120.68, 24.15, '台中', 'end'], [120.68, 23.91, '南投', 'end'], [120.45, 23.48, '嘉義', 'end'], [120.2, 22.99, '台南', 'end'], [120.31, 22.63, '高雄', 'end'], [120.49, 22.67, '屏東', 'start'], [121.75, 24.75, '宜蘭', 'start'], [121.61, 23.98, '花蓮', 'start'], [121.14, 22.75, '台東', 'start'], [120.74, 22, '恆春', 'end']], MAIN = '台北台中高雄花蓮台東';
  const map = f => {
    const U = 'loc' + (++uid), G = GEO.f[f.id], pts = PT[f.id] || [], tb = f.id === 'tertiary', ext = tb || BURIED.includes(f.id) ? N3.layers.find(l => l.id === (tb ? 'songshan' : f.id)).extent : null;
    const svg = el('svg', { viewBox: `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, class: 'loc-map', role: 'img', 'aria-label': `台灣地圖:${f.name_zh},${NAME[f.region]}${pts.length ? ',' + pts.map(p => p[2]).join('、') : ''}` });
    // 範圍小的地層自動放大,角落附全島小圖
    let [x0, y0, x1, y1] = tb ? [X(121.36), Y(25.22), X(121.76), Y(24.86)] : ext ? [X(121.4), Y(25.15), X(121.63), Y(24.95)] : G && (G[4] || pts[0] && [X(pts[0][0]), Y(pts[0][1]), X(pts[0][0]), Y(pts[0][1])]) || [0, 0, W, H];
    pts.forEach(p => { x0 = Math.min(x0, X(p[0])); x1 = Math.max(x1, X(p[0])); y0 = Math.min(y0, Y(p[1])); y1 = Math.max(y1, Y(p[1])); });
    let z = Math.min(6, .74 * Math.min(W / (x1 - x0 || 1), H / (y1 - y0 || 1))); if (z < 1.35) z = 1;
    const ox = z > 1 ? (x0 + x1) / 2 - W / 2 / z : 0, oy = z > 1 ? (y0 + y1) / 2 - H / 2 / z : 0, sx = a => (X(a) - ox) * z, sy = b => (Y(b) - oy) * z;
    const defs = el('defs', {}), geo = el('path', { d: GEO.coast, transform: 'scale(.1)', fill: '#EFE9D6' }), g = el('g', { transform: `scale(${z.toFixed(3)}) translate(${(-ox).toFixed(1)},${(-oy).toFixed(1)})` }, geo);
    const line = (d, a) => el('path', { d, fill: 'none', 'vector-effect': 'non-scaling-stroke', ...a });
    svg.append(defs, el('rect', { width: W, height: H, fill: '#BFDDE4' }), g);
    if (G) { const [u, b0, d50] = G, box = f.id === 'tainan' ? null : b0, d = GEO.u[u][1], lay = (d, fill) => el('path', { d, fill, 'fill-rule': 'evenodd', transform: 'scale(.1)' }); // 路徑是地圖座標的 10 倍整數
      if (box) { defs.append(el('clipPath', { id: U }, el('rect', { x: box[0] / 10, y: box[1] / 10, width: box[2] / 10, height: box[3] / 10 }))); g.append(lay(d, '#F3E3A0'), el('g', { 'clip-path': `url(#${U})` }, lay(d, '#F2C200'))); }
      else g.append(lay(d, f.id === 'tainan' ? '#F3E3A0' : '#F2C200')); // 沖積層只當背景
      if (d50) g.append(lay(d50, '#C2560A')); }
    else if (ext) { if (tb) BASE.forEach(u => g.append(el('path', { d: GEO.u[u][1], fill: '#F2C200', 'fill-rule': 'evenodd', transform: 'scale(.1)' }))); ext.forEach(P => g.append(el('path', { d: D(P) + 'Z', fill: tb ? '#F3E3A0' : '#F2C200' }), line(D(P) + 'Z', { stroke: '#16262B', 'stroke-width': 1.2, 'stroke-dasharray': '4 2' }))); }
    else { defs.append(el('pattern', { id: U + 'h', width: 7, height: 7, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, el('rect', { width: 2.5, height: 7, fill: '#8A6D00' })), el('clipPath', { id: U + 'c' }, el('path', { d: D(COAST) + 'Z' }))); g.append(el('g', { 'clip-path': `url(#${U}c)` }, el('path', { d: D(PROV[f.region]) + 'Z', fill: `url(#${U}h)` }))); }
    g.append(line(GEO.coast, { transform: 'scale(.1)', stroke: '#16262B', 'stroke-width': 1.3 }));
    const T = (x, y, s, a, c) => el('text', { x, y, 'text-anchor': a, class: c }, s), used = [];
    const inset = z > 1, iw = 74, ih = iw * H / W;
    // 先排紅點標籤,城市名稱避開它們
    let last = -99; const lab = [];
    pts.slice().sort((a, b) => b[1] - a[1]).forEach(([a, b, s]) => { const x = sx(a), y = sy(b), left = x > W * .62 || x + 11 + s.length * 17 > W && x > s.length * 17, ty = Math.max(y + 5, last + 17); last = ty;
      used.push([left ? x - 14 - s.length * 17 : x - 8, ty - 18, left ? x + 8 : x + 14 + s.length * 17, ty + 6]); lab.push(el('circle', { cx: x, cy: y, r: 6, class: 'loc-p' }), T(x + (left ? -11 : 11), ty, s, left ? 'end' : 'start', 'loc-t')); });
    if (ext) lab.push(T(W / 2, sy(24.95) + 26, tb ? '盆地底下約 670 公尺內' : '台北盆地地下', 'middle', 'loc-t'));
    if (inset) used.push([0, 0, iw + 6, ih + 6]);
    CITY.forEach(([a, b, s, an]) => { const x = sx(a), y = sy(b), R = [an === 'end' ? x - 34 : x - 4, y - 10, an === 'end' ? x + 4 : x + 34, y + 8]; if (z === 1 && !MAIN.includes(s) || R[0] < 0 || R[2] > W || R[1] < 0 || R[3] > H || used.some(q => R[0] < q[2] && R[2] > q[0] && R[1] < q[3] && R[3] > q[1])) return; used.push(R); svg.append(el('circle', { cx: x, cy: y, r: 2.4, fill: '#47545A' }), T(x + (an === 'end' ? -5 : 5), y + 4, s, an, 'loc-c')); });
    svg.append(...lab);
    if (inset) { const k = iw / W; svg.append(el('g', {}, el('rect', { x: 3, y: 3, width: iw, height: ih, fill: '#fff', stroke: '#16262B' }), el('path', { d: GEO.coast, fill: '#C9C3AE', transform: `translate(3,3) scale(${k / 10})` }), el('rect', { x: 3 + Math.max(0, ox * k), y: 3 + Math.max(0, oy * k), width: Math.min(W / z, W - Math.max(0, ox)) * k, height: Math.min(H / z, H - Math.max(0, oy)) * k, fill: 'none', stroke: '#C81E1E', 'stroke-width': 2 }))); }
    return svg;
  };
  const OLD = { chulai: '這張圖沿用舊分類,把初來一帶畫在畢祿山層。', tainan: '沖積層蓋滿整個平原,臺南層實際範圍看橘色。', linkou: '這張圖沒有單獨標林口層,併在頭嵙山層裡。', 'nanao-amphibolite': '角閃岩體太小,併在周圍的片岩裡。' };
  /* 說明:[色塊顏色, 文字] 的清單 */
  const lines = f => {
    const G = GEO.f[f.id], o = [];
    if (f.id === 'tertiary') return [['#F3E3A0', '盆地底下:基盤埋在板橋層或更新的地層下面,西北角最深,約 670 公尺。'], ['#F2C200', '盆地周圍的山:同一套岩層露出地表的地方(五十萬分之一地質圖的五指山層到桂竹林層)。']];
    if (BURIED.includes(f.id)) return [['#F2C200', '只在台北盆地地下,地表看不到。']];
    if (G) {
      const nm = GEO.u[G[0]][0];
      if (!G[4]) o.push(['dot', '兩份地質圖上都太小,沒有畫出來。']); else o.push([f.id === 'tainan' ? '#F3E3A0' : '#F2C200', `五十萬分之一地質圖:${nm ? '「' + nm + '」' : f.id === 'chimei' ? '奇美的火成岩體(圖上沒有標名稱)' : '澎湖的火山岩(圖上沒有標名稱)'}${nm && nm !== f.name_zh && !nm.includes('、') && !nm.includes('相當') && f.region !== 'volcanic' ? ',用來代表這一層' : ''}。${OLD[f.id] || ''}`]);
      if (G[1] && f.id !== 'tainan') o.push(['#F3E3A0', '同一圖例單位在其他地區的分布。']);
      if (G[2]) { const n = [...new Set(G[3].map(x => x.trim()))]; o.push(['#C2560A', `五萬分之一地質圖直接標為「${n.slice(0, 2).join('」「')}」${n.length > 2 ? '等' : ''}的範圍(只含已開放的圖幅)。`]); }
    } else o.push(['hatch', '兩份地質圖都沒有單獨標出這一層,斜線只是它所屬的概略分區。']);
    if (PT[f.id]) o.push(['dot', f.where_to_see || PT[f.id].map(p => p[2]).join('、')]);
    return o;
  };
  const note = f => { const u = document.createElement('ul'); u.className = 'loc-k'; lines(f).forEach(([c, t]) => { const li = document.createElement('li'), i = document.createElement('i'); if (c[0] === '#') i.style.background = c; else i.className = 'loc-' + c; li.append(i, t); u.append(li); }); return u; };
  const src = '底圖:經濟部地質調查及礦業管理中心,五十萬分之一(2000)與五萬分之一臺灣地質圖,經簡化重繪;紅點為約略位置。';
  // 三大煤層專用:台灣北半部,今天的分布加上由北往南三段當時的環境
  const coal = s => {
    const K2 = 2.05, ox = X(120.02), oy = Y(25.4), px = a => (X(a) - ox) * K2, py = b => (Y(b) - oy) * K2, WW = 640, HM = py(23.2), G = ['', '_central'].map(e => GEO.f[s.id + e] || (s.id === 'nanzhuang' && e ? GEO.f.dongkeng : null)).filter(Boolean), extra = s.id === 'nanzhuang' ? [GEO.f.shangfuji] : [];
    const svg = el('svg', { viewBox: `0 0 ${WW} ${HM.toFixed(0)}`, class: 'x-map coal-map', role: 'img', 'aria-label': s.t + '今天的分布:' + s.b.map(b => b.join(',')).join(';') });
    const g = el('g', { transform: `scale(${K2}) translate(${(-ox).toFixed(1)},${(-oy).toFixed(1)})` }), lay = (d, fill) => d && g.append(el('path', { d, fill, 'fill-rule': 'evenodd', transform: 'scale(.1)' }));
    lay(GEO.coast, '#EFE9D6'); lay(GEO.u[G[0][0]][1], '#F2CF4A'); [...G, ...extra].forEach(q => lay(q[2], '#C2560A')); g.append(el('path', { d: GEO.coast, transform: 'scale(.1)', fill: 'none', stroke: '#16262B', 'stroke-width': 1.3, 'vector-effect': 'non-scaling-stroke' }));
    svg.append(el('rect', { width: WW, height: HM, fill: '#BFDDE4' }), g);
    const T = (x, y, t, c, a = 'start', f = 17) => svg.append(el('text', { x, y, class: c, 'text-anchor': a, 'font-size': f }, t));
    [24.93, 24.32].forEach(b => svg.append(el('path', { d: `M0 ${py(b).toFixed(0)}H${WW}`, stroke: '#1B2A32', 'stroke-width': 1.2, 'stroke-dasharray': '6 5', opacity: .55 })));
    [25.27, 24.74, 24.1].forEach((b, i) => { const y = py(b) + 4, [a, e, c] = s.b[i]; T(WW - 10, y, a, 'b', 'end', 21); T(WW - 10, y + 24, e, '', 'end', 16); T(WW - 10, y + 48, c, 'r', 'end', 17); });
    ({ mushan: [[121.72, 25.15, '木山']], shidi: [[121.74, 25.026, '石底(平溪)']], nanzhuang: [[120.995, 24.597, '南莊'], [120.8, 23.51, '阿里山']] })[s.id].concat([[121.54, 25.05, '台北', 1], [120.97, 24.8, '新竹', 1], [120.68, 24.15, '台中', 1], [120.45, 23.48, '嘉義', 1]]).forEach(([a, b, t, city]) => { svg.append(el('circle', { cx: px(a), cy: py(b), r: city ? 3 : 6, fill: city ? '#47545A' : '#C81E1E', stroke: '#fff', 'stroke-width': city ? 0 : 1.5 })); const R = t === '阿里山'; T(px(a) + (R ? 10 : t[0] === '石' ? 2 : -9), py(b) + (t === '木山' ? -4 : t[0] === '石' ? -13 : 6), t, city ? '' : 'b', R ? 'start' : 'end', city ? 15 : 18); });
    return svg;
  };
  return { map, coal, note, src, name: f => f.id === 'penghu_basalt' ? '澎湖群島' : NAME[f.region] };
})();
/* 浮動位置卡:在故事與 A2–A4 點選地層時出現;地層對比與立體堆積的說明欄裡另有同一張圖 */
const LOC_CARD = () => {
  const mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const card = mk('aside', 'loc-card'); card.hidden = true; card.setAttribute('aria-label', '地層在台灣的位置'); card.setAttribute('aria-live', 'polite'); document.body.append(card);
  const own = ['compare', 'stack3d', 'start', 'geology', 'theories', 'about'].map(i => document.getElementById(i)), inOwn = () => own.some(s => { const r = s.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .4; });
  let closed = false;
  const vis = () => { card.hidden = closed || !TS.F[TS.state.selected] || inOwn(); };
  TS.on('select', () => {
    const f = TS.F[TS.state.selected]; closed = false; if (!f) return vis();
    const x = mk('button', 'btn loc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', '關閉位置圖'); x.addEventListener('click', () => { closed = true; vis(); });
    const tx = mk('div', 'loc-tx'); tx.append(mk('b', '', f.name_zh), mk('span', 'loc-r', LOC.name(f)), LOC.note(f), mk('p', 'loc-n', LOC.src));
    if (TS.has3d && TS.has3d(f.id)) { const b = mk('button', 'linkbtn', '看它當時鋪在哪裡 ↓'); b.type = 'button'; b.addEventListener('click', () => TS.show3d(f.id)); tx.append(b); }
    card.replaceChildren(x, LOC.map(f), tx); vis();
  });
  addEventListener('scroll', vis, { passive: true }); addEventListener('keydown', e => { if (e.key === 'Escape') { closed = true; vis(); } });
};
