  /* ---------- 宜蘭平原與龜山島:五步 ----------
     依據:Teng 1996/2000(極性翻轉)、Kang 等 2015(平原北側正斷層、基盤最深約 1,500 公尺)、Tsai 等 2021(海槽約 200 萬年前起張裂) */
  (() => {
    const sm = EVO.smooth, seq = (f, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });
    const ST = [
      { t: '① 板塊往北鑽', h: '到了台灣東北部，換另一個板塊往下鑽', p: '台灣東北外海，菲律賓海板塊往北推進，在琉球海溝彎下去，鑽到歐亞板塊底下，這叫隱沒。台灣南部剛好相反，是歐亞板塊向東隱沒。', sc: EVO_SCENES.il0 },
      { t: '② 火山島弧', h: '板塊往下鑽，岩漿卻往上冒', p: '板塊鑽到約一百公里深時，會釋出水分，讓上方的地函熔出岩漿。岩漿往上冒，形成一串與海溝平行的火山，稱為火山島弧。', sc: EVO_SCENES.il1 },
      { t: '③ 弧後張裂', h: '火山島弧後方，地殼開始裂開', p: '島弧北側的大陸地殼被往兩邊拉，愈拉愈薄，沿著正斷層下陷，形成沖繩海槽。這種作用叫弧後張裂。靠近台灣的這一段，約 200 萬年前開始裂開。', sc: EVO_SCENES.il2 },
      { t: '④ 蘭陽平原裂開', h: '海底的裂口，怎麼一路延伸到宜蘭？', p: '沖繩海槽的裂口往西延伸到陸地，拉開雪山山脈與中央山脈。中間的地殼下沉，蘭陽溪帶來的砂石逐漸填平低地，形成宜蘭平原（蘭陽平原）。靠雪山山脈的北側陷得最深，沉積物厚約 1,500 公尺。今天，平原南部仍在下沉。', sc: EVO_SCENES.il3 },
      { t: '⑤ 龜山島', h: '同一道裂口，海上卻長出龜山島', p: '宜蘭外海的地殼薄，又有裂縫，岩漿容易往上冒。龜山島就是這樣長出海面的年輕火山。過去約 7,000 年內至少噴發過四次，海底至今還冒著熱泉。', sc: EVO_SCENES.il4 }];
    const nmap = i => { // 前三步看整個東北外海;後兩步放大到宜蘭
      const near = i >= 3, k2 = near ? 262 : 150, L0 = near ? 121.05 : 121.1, A0 = near ? 25.55 : 25.75, MXx = l => (l - L0) * k2 * .905, MYy = a => (A0 - a) * k2, q2 = P => P.map(([a, b]) => [MXx(a), MYy(b)]), W2 = MXx(near ? 123.28 : 125), H2 = MYy(near ? 23.75 : 22.55);
      const U = nextId(), svg = el('svg', { viewBox: `0 0 ${W2} ${H2}`, class: 'x-map', role: 'img', 'aria-label': `台灣東北部平面圖:${ST[i].h}` }), Z = P => poly(q2(P)) + 'Z', at = (a, b) => [MXx(a), MYy(b)], fs = 19; arrowDefs(svg, U);
      const tx = (a, b, s, c = 'w', an = 'middle', f = fs) => svg.append(T(...at(a, b), s, c, an, f)), vol = (a, b, z = 11, c = '#C8452E') => { const [x, y] = at(a, b); svg.append(el('path', { d: `M${x - z} ${y + z * .7}h${z * 2}l${-z} ${-z * 1.8}z`, fill: c, stroke: '#fff', 'stroke-width': 1.5 })); };
      const ar = (a, b, c, d, col = '#fff', w = 8) => svg.append(el('path', { d: `M${at(a, b)}L${at(c, d)}`, stroke: '#16262B', 'stroke-width': w + 4, opacity: .5 }), el('path', { d: `M${at(a, b)}L${at(c, d)}`, stroke: col, 'stroke-width': w, 'marker-end': `url(#${U}y)` }));
      svg.append(el('rect', { width: '100%', height: '100%', fill: '#5E888B' }), el('path', { d: Z([[121.1, 25.75], [125, 25.75], [125, 25.45], [124, 25.15], [123, 24.98], [122.3, 24.95], [121.9, 25], [121.1, 25]]), fill: '#A3C1B8' }));
      if (i >= 2) svg.append(el('path', { d: Z([[121.82, 24.72], [122.3, 24.98], [123, 25.05], [124, 25.25], [125, 25.6], [125, 25.02], [124, 24.8], [123, 24.64], [122.3, 24.56], [121.86, 24.6]]), fill: '#D98B4F', opacity: i === 2 ? .95 : .7, stroke: i === 2 ? '#F2CB61' : null, 'stroke-width': 3 }));
      svg.append(el('path', { d: poly(q2(COAST)) + 'Z', fill: '#D9CFA6', stroke: '#16262B', 'stroke-width': 2 }));
      if (i >= 3) svg.append(el('path', { d: Z([[121.6, 24.66], [121.815, 24.83], [121.815, 24.645], [121.86, 24.6]]), fill: '#D98B4F', stroke: i === 3 ? '#F2CB61' : '#16262B', 'stroke-width': i === 3 ? 4 : 1.5 }));
      [[123, 24.44, near ? 24 : 15], [123.82, 24.33, 19], [124.2, 24.42, 17]].forEach(([a, b, r]) => { const [x, y] = at(a, b); svg.append(el('ellipse', { cx: x, cy: y, rx: r, ry: r * .55, fill: '#D9CFA6', stroke: '#16262B' })); });
      teeth(svg, q2([[122.05, 23.7], [122.6, 23.25], [123.4, 23.12], [124.2, 23.3], [125, 23.65]]), -1, 40);
      if (i >= 1) [[122.55, 24.8], [123.15, 24.84], [123.8, 24.98], [124.5, 25.2]].forEach(([a, b]) => vol(a, b, i === 1 ? 15 : 9));
      const sx = i === 3 ? 121.77 : i === 4 ? 121.95 : 122.8, [s0, s1] = i === 3 ? [24.3, 25.15] : i === 4 ? [23.95, 25.35] : [22.75, 25.6]; // 剖面線
      svg.append(el('path', { d: `M${at(sx, s0)}L${at(sx, s1)}`, stroke: '#16262B', 'stroke-width': 3.5, 'stroke-dasharray': '10 6' })); tx(sx, s0 - (near ? .08 : .13), '南', 'd', 'middle', 16); tx(sx, s1 + .04, '北', 'd', 'middle', 16);
      if (near) { // 放大圖
        tx(121.2, 25.43, '歐亞板塊', 'w', 'start', 22); tx(121.32, 24.86, '雪山山脈', 'd', 'middle', 18); tx(121.36, 24.2, '中央山脈', 'd', 'middle', 18); tx(122.75, 24.79, '沖繩海槽', i === 3 ? 'y' : 'w', 'middle', 21); tx(123, 24.28, '與那國島', 'w', 'middle', 15);
        tx(121.6, 24.71, '宜蘭平原', i === 3 ? 'y' : 'd', 'end', i === 3 ? 22 : 18);
        ar(122.5, 23.85, 122.36, 24.12); tx(122.62, 23.88, '菲律賓海板塊往北推', 'y', 'start', 16);
        if (i === 3) { ar(121.74, 24.86, 121.64, 25.06, '#fff', 7); ar(121.72, 24.58, 121.78, 24.4, '#fff', 7); ar(122.45, 24.71, 122, 24.7, '#F2CB61', 9); tx(122.3, 24.47, '裂口往西切進陸地', 'y', 'middle', 18); }
        else { vol(121.95, 24.84, 19, '#F2CB61'); tx(122.06, 25, '龜山島', 'y', 'start', 26); }
        return svg;
      }
      ar(123.75, 22.72, 123.45, 23.02); tx(124.25, 22.68, '每年約 8 公分', 'y', 'middle', 16);
      tx(121.3, 25.52, '歐亞板塊', 'w', 'start', 22); tx(123.95, 22.95, '菲律賓海板塊', 'w', 'start', 20); tx(124.1, 23.42, '琉球海溝'); tx(123.6, 24.1, '琉球島弧'); tx(121.42, 24.1, '台灣', 'd');
      if (i === 0) { ar(122.35, 23.25, 122.35, 24.05, '#F2CB61', 10); tx(122.24, 23.95, '往北鑽', 'y', 'end'); }
      if (i === 1) tx(123.75, 25.4, '火山島弧(很多在海底)', 'y', 'middle', 20);
      if (i === 2) { tx(124.35, 24.98, '沖繩海槽', 'y', 'middle', 23); ar(123.3, 25.12, 123.18, 25.42); ar(123.3, 24.62, 123.4, 24.34); }
      return svg;
    };
    const mapB = h('div'), secB = h('div'), hh = h('h3', { class: 'x-h' }), pp = h('p', { class: 'x-p', 'aria-live': 'polite' }), dirs = [h('span', { class: 'dir', text: '南' }), h('span', { class: 'dir r', text: '北' })];
    const tb = ST.map((s, i) => h('button', { type: 'button', class: 'btn', 'aria-pressed': 'false', text: s.t, onclick: () => show(i) }));
    const show = i => { const s = ST[i]; tb.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); mapB.replaceChildren(nmap(i)); secB.replaceChildren(h('div', { class: 'x-sec' }, render(s.sc(), { view: [0, 80, 1600, 660], fs: 32, onPick: pick, title: s.h + '的剖面' }), dirs)); hh.textContent = s.h; pp.textContent = s.p; };
    document.getElementById('ilan').append(h('h2', { id: 'ilan-h', text: '一座平原和一座火山，怎麼會長在同一道裂口上？' }), h('div', { class: 'x-tabs', role: 'group', 'aria-label': '選擇步驟' }, tb), h('p', { class: 'x-p x-lead', text: '故事從台灣東北外海開始。菲律賓海板塊往北鑽，帶來火山，也拉開上方的地殼。以下五步是講解順序，今天這些作用仍同時進行。' }),
      h('div', { class: 'x-two x-il' }, h('figure', {}, mapB, h('figcaption', { text: '平面圖。黑色虛線是右邊剖面的位置,紅線的三角形指向上面那一塊板塊,橘色是正在拉開的地方。位置為示意。' })), h('div', { class: 'x-side' }, wide(secB, '南北向剖面,可左右捲動'), hh, pp)),
      h('p', { class: 'x-p x-mn', text: '多數研究把宜蘭平原看成沖繩海槽往西的延伸;也有近年的海域調查認為,兩者不一定直接相關。' }),
      h('details', { class: 'x-more' }, h('summary', { text: '「至少噴發過四次」是怎麼知道的？' }), h('div', {},
        ['龜山島的安山岩裡，夾著被岩漿捕獲的粉砂岩。岩漿的高溫會把礦物裡累積的訊號歸零，之後才重新累積。量出累積了多少，就能推算它是什麼時候被加熱的。這種方法叫熱螢光定年，結果是約 7,000 年前，誤差約 700 年。', '這些粉砂岩的上方，還有兩層熔岩流和兩層火山碎屑岩。每一層代表不同時間的噴發，所以研究者推斷，約 7,000 年來至少噴發過四次。', '這個推論靠的是岩層的數目，不是四次噴發各自的定年。也有資料認為，熱螢光定年的校正和解讀還需要再確認。'].map(t => h('p', { class: 'x-p', text: t })),
        src([['Chen 等 2001，龜山島定年', 'https://basin.earth.ncu.edu.tw/download/north_off_taiwan/ChenYG_etal_2001_Quarternary%20Science%20Reviews_A%20date%20for%20volcanic%20eruption%20inferred%20from%20a%20siltstone%20xenolith.pdf'], ['蘭陽博物館電子報，龜山島海域地質（引陳于高等 1998）', 'https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/138041f0-1180-11ea-8482-2760f1289ae7/'], ['數位典藏，龜山島是否為活火山（不同看法）', 'https://catalog.digitalarchives.tw/item/00/44/d9/c6.html']]))),
      src([['Teng 等 2000,隱沒方向翻轉', 'https://scholars.lib.ntu.edu.tw/server/api/core/bitstreams/69d5057f-7cce-4245-adc7-8366c7104358/content'], ['Kang 等 2015,宜蘭平原變形與基盤深度', 'https://idv.sinica.edu.tw/jclee/Kang_Ilan_JAES2015_reduced.pdf'], ['Tsai 等 2021,南沖繩海槽張裂', 'https://www.gep.ncu.edu.tw/storage/thesis/2021/2021%20Shu-Kun%20Hsu_Tec3.pdf'], ['Su 等 2022,宜蘭盆地沉降', 'https://meetingorganizer.copernicus.org/EGU22/EGU22-6740.html'], ['Chen 等 2001,龜山島定年', 'https://basin.earth.ncu.edu.tw/download/north_off_taiwan/ChenYG_etal_2001_Quarternary%20Science%20Reviews_A%20date%20for%20volcanic%20eruption%20inferred%20from%20a%20siltstone%20xenolith.pdf']]));
    show(0);
  })();

