  // 演化剖面:每一塊沉積物對應一個地層,點選後與成長柱、B 段地層對比同步
  const pickHere = id => TS.select(TS.state.selected === id ? null : id);
  // 第 5 章分兩步:先脊梁山脈,後雪山山脈。k = 場景鍵,ma = 時間軸標記
  const SUBS = {5: [{k: '5a', t: '① 深海的泥先被推成脊樑山脈', a: '約 600 萬年前', ma: 6, p: '菲律賓海板塊往西推，外側陸坡最先受到擠壓。\n\n回頭看第 4 章的藍框。廬山層、畢祿山層等深水泥被壓成板岩，連同底下更老的基盤一起隆起，形成脊樑山脈。\n\n這時，橘框裡的張裂盆地還在海中。'},
    {k: 5, t: '② 裂谷裡的砂岩再被推成雪山山脈', a: '約 400 萬年前', ma: 4, p: '脊樑山脈繼續往西推，推力傳到第 4 章橘框裡的張裂盆地。\n\n原本堆在盆地裡的砂與泥受到擠壓，往上隆起，成為雪山山脈。\n\n今天，兩座山脈之間的構造邊界就是梨山斷層。'}]};
  let subAt = 0;
  const subBox = h('div', {class: 'sub'});
  const sceneKey = n => SUBS[n] ? SUBS[n][subAt].k : n;
  const goSub = (n, i) => { subAt = i; showScene(n); buildSpots(n); buildList(n); subBox.querySelectorAll('.btn')[i].focus({preventScroll: true}); };
  const renderSub = n => {
    const L = SUBS[n]; subBox.hidden = !L; if (!L) return;
    subBox.replaceChildren(h('div', {class: 'x-tabs', role: 'group', 'aria-label': '造山的先後順序'}, L.map((s, i) => h('button', {type: 'button', class: 'btn', 'aria-pressed': String(i === subAt), text: s.t, on: {click: () => goSub(n, i)}}))), h('p', {'aria-live': 'polite', text: L[subAt].p}));
    caption.lastChild.textContent = L[subAt].a; tlNow.style.left = pct(L[subAt].ma);
    if (stageWrap.scrollWidth > stageWrap.clientWidth) stageWrap.scrollLeft = stageWrap.scrollWidth * .3; // 窄螢幕先對準兩座山脈
  };
  const showScene = n => {
    renderSub(n);
    art.replaceChildren(EVO.render(EVO_SCENES[sceneKey(n)](), {onPick: pickHere, tags: true, title: `${CH(n).title}:由西向東的地質剖面示意圖,${CH(n).image_age_label}`}));
    renderGrowth(n);
    renderRocks(n);
    syncPick();
  };
  const grainKey = h('div', {class: 'st-gr'}, h('span', {text: '沉積物粗細:'}), h('span', {text: '礫'}),
    h('span', {class: 'gr-bar', role: 'img', 'aria-label': '由礫、砂、粉砂到泥', style: {background: `linear-gradient(90deg,${[...EVO.GRAIN].reverse().map(([p, c]) => `${c} ${(1 - p) * 100}%`).join()})`}}),
    h('span', {text: '泥'}), h('span', {text: '黃箭頭:泥沙搬運方向'}), h('span', {text: '白底標籤:可點選的地層'}));
  // 兩座山脈的材料對照:沉積時(第 2–4 章)與受擠壓後(第 5 章起)並列,目前章節那一欄加底色
  const rocks = h('div', {class: 'rk'});
  const sw = k => { const [bg, d, c, s] = EVO.MAT[k], svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}"><rect width="${s}" height="${s}" fill="${bg}"/><path d="${d}" fill="none" stroke="${c}" stroke-width="1.3"/></svg>`; return {background: `url("data:image/svg+xml,${encodeURIComponent(svg)}")`}; };
  const gr = (a, b) => ({background: `linear-gradient(90deg,${EVO.ramp(EVO.GRAIN, a)},${EVO.ramp(EVO.GRAIN, b)})`});
  const RK = [['#FFB000', '雪山山脈', '裂谷(雪山槽)裡的厚層石英砂,往上變成陸棚的泥', [[gr(.95, .7), '砂'], [gr(.45, .25), '泥']], '石英砂岩夾硬頁岩、板岩,砂岩多而硬', [[sw('quartzite'), '石英砂岩'], [sw('argillite'), '硬頁岩']]],
    ['#5CC8FF', '中央山脈', '更外側的深水泥,底下還有更老的大陸基盤', [[gr(.25, .05), '深水泥']], '以板岩為主,砂岩少;東側是片岩、大理岩、片麻岩', [[sw('slate'), '板岩'], [sw('schist'), '片岩']]]];
  const renderRocks = n => {
    rocks.hidden = n < 2; if (n < 2) return;
    if (n === 5) { // 逐項對照:第 4 章的哪種材料,變成第 5 章的哪種岩石
      const chip = (st, l) => h('span', {}, h('i', {style: st}), l);
      const flow = (c, nm, on, L) => [h('div', {class: 'rk-n', style: {background: c}, text: nm}), h('div', {class: on ? 'rk-c on' : 'rk-c'}, L.map(([st, l, k, o]) => h('div', {class: 'rk-w'}, chip(st, l), h('b', {text: '→', 'aria-label': '變成'}), chip(sw(k), o))))];
      rocks.replaceChildren(h('div', {class: 'rk-g rk-2'}, h('b', {text: '先後與山脈'}), h('b', {text: '第 4 章的材料 → 受菲律賓海板塊擠壓後的岩石'}),
        ...flow('#5CC8FF', '① 脊梁山脈', subAt === 0, [[gr(.25, .05), '外側陸坡的深水泥:畢祿山層、廬山層', 'slate', '板岩'], [sw('crust'), '更老的大陸基盤', 'schist', '片岩、大理岩、片麻岩']]),
        ...flow('#FFB000', '② 雪山山脈', subAt === 1, [[gr(.95, .7), '張裂盆地的砂:白冷層、達見砂岩、四稜砂岩', 'quartzite', '石英砂岩'], [gr(.45, .25), '張裂盆地的泥:佳陽層、乾溝層、大桶山層', 'argillite', '硬頁岩、板岩']])),
        h('p', {class: 'rk-f'}, h('b', {text: 'F2 梨山斷層是兩座山脈的明確邊界,畫成實線。'}), 'F1(雪山山脈西界)與 F3(大陸與火山島弧的接縫)沒有確定名稱,畫成虛線,是構造邊界斷層。', '先後順序是概念圖。各研究對雪山山脈開始抬升的時間估計不一,約在 700 萬到 400 萬年前之間。',
          h('span', {}, ' 依據:', ...[['Huang 等 2006', 'https://basin.earth.ncu.edu.tw/download/north_off_taiwan/HuangCY_etal_2006_GSA%20Bulletin_Temporal%20and%20spatial%20records%20of%20active%20arc-continent%20collision%20in%20Taiwan%20A%20synthesis.pdf'], ['Simoes 等 2007', 'https://basin.earth.ncu.edu.tw/download/lab%20reading/Taiwan%20geology/Simoes,%20S.etal._2007_Mountain%20building%20in%20Taiwan%20-%20A%20thermokinematic%20model.pdf'], ['Shyu 等 2023', 'https://www.pure.ed.ac.uk/ws/files/347475392/Shyu_etal_2023_Tectonophysics.pdf']].flatMap(([t, u], i) => [i ? '、' : '', h('a', {href: u, target: '_blank', rel: 'noopener noreferrer', text: t})]))));
      return;
    }
    const cell = (t, s, on, k) => h('div', {class: on ? 'rk-c on' : 'rk-c', 'data-h': k}, h('p', {text: t}), h('div', {class: 'rk-s'}, s.map(([st, l]) => h('span', {}, h('i', {style: st}), l))));
    rocks.replaceChildren(h('div', {class: 'rk-g'}, h('b', {text: '同色外框是同一群岩石'}), h('b', {text: '沉積時(第 2–4 章)'}), h('b', {text: '擠壓成山後(第 5 章起)'}),
      ...RK.flatMap(([c, nm, a, as, b, bs]) => [h('div', {class: 'rk-n', style: {background: c}, text: nm}), cell(a, as, n < 5, '沉積時'), cell(b, bs, n >= 5, '擠壓成山後')])),
      h('p', {class: 'rk-f'}, h('b', {text: '紅底 F 代號是構造邊界斷層。'}), '虛線表示沒有確定的名稱,或位置為推定。F1:雪山山脈西界。F2:雪山與中央山脈的界線,張裂時可能是正斷層,今天的梨山斷層。',
        n === 3 || n === 4 ? '紅色虛線是破裂不整合(侵蝕面),不是斷層。' : '', n >= 5 ? 'F3:大陸與火山島弧的接縫,今天對應花東縱谷。' : '', n === 6 ? '梨山斷層名稱明確,畫成實線。' : n === 7 ? '梨山斷層與縱谷斷層名稱明確,畫成實線。' : ''));
  };
  const pickBar = h('div', {class: 'st-pick', 'aria-live': 'polite'});
  // 地層成長柱:每章新堆的地層加在柱頂,舊的壓在下面
  const REG = [['plain', '平原與澎湖'], ['north', '北部麓山'], ['central', '中部麓山'], ['south', '南部麓山'], ['hengchun', '恆春半島'], ['xueshan', '雪山山脈'], ['backbone', '脊梁山脈'], ['tananao', '中央山脈東翼'], ['coastal', '海岸山脈'], ['volcanic', '火山']];
  const firstCh = {};
  TS.chapters.forEach(c => c.formation_ids.forEach(id => { firstCh[id] ??= c.n; }));
  TS.formations.forEach(f => { firstCh[f.id] ??= TS.chapterOf(f); });
  const gwIn = h('div', {class: 'gw-in'}), gwTitle = h('h3', {class: 'gw-h'});
  const growth = h('div', {class: 'gwrap'}, gwTitle,
    h('p', {class: 'gw-p', text: '有名字的是這一章新堆的地層,細條是更早留下的。顏色是沉積環境,和 B 段的地層柱相同;變質岩的顏色表示變質前的環境或變質岩。點任一格,上圖會標出同一層。'}),
    h('div', {class: 'gw', tabindex: '0', role: 'group', 'aria-label': '各地區地層成長柱,可左右捲動'}, gwIn, h('div', {class: 'gw-n'}, REG.map(r => h('span', {text: r[1]})))));
  const renderGrowth = n => {
    gwTitle.textContent = `到第 ${n} 章為止,各地堆了哪些地層`;
    gwIn.replaceChildren(...REG.map(([r]) => h('div', {class: 'gw-c'}, TS.formations.filter(f => f.region === r && firstCh[f.id] <= n)
      .sort((a, b) => firstCh[b.id] - firstCh[a.id] || (a.age_top + a.age_base) - (b.age_top + b.age_base)).flatMap((f, i, all) => {
        const env = TS.ENV[f.environment], [d, c, w, fill] = TS.TEX[f.environment], isNew = firstCh[f.id] === n;
        const svg = `<svg xmlns="${SVGNS}" width="8" height="8"><path d="${d}" fill="${fill ? c : 'none'}" stroke="${fill ? 'none' : c}" stroke-width="${w}"/></svg>`;
        const cell = h('button', {type: 'button', class: isNew ? 'gc new' : 'gc', 'data-id': f.id, title: `${f.name_zh}|${TS.ageRange(f.age_base, f.age_top)}|${env[0]}`,
          'aria-label': `${f.name_zh},${env[0]}`, style: {background: `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${env[1]}`}, on: {click: () => pickHere(f.id)}}, h('span', {text: f.name_zh.replace(/\(.*\)/, '')}));
        // 台北盆地:在第三紀地層的頂端插一格,說明以下就是盆地的基盤
        return n === 7 && r === 'north' && f.age_top >= 2.58 && !(all[i - 1]?.age_top >= 2.58) ? [h('button', {type: 'button', class: 'gc new gc-b', title: '台北盆地底下的第三紀基盤', on: {click: () => BASIN.open('tertiary')}}, h('span', {text: '↓ 第三紀基盤'})), cell] : cell;
      }))));
  };
  // 剖面上一塊岩層代表同期幾個地層時,點其中任一個都標出那一塊
  const ALIAS = {dajian: 'bailing', shibachongxi: 'shibachongxi', meixi: 'datongshan', gangou: 'datongshan', shuichangliu: 'datongshan', dalu_shale: 'nangang', beiliao: 'nangang', beiliao_central: 'nangang', biling_shale: 'daliao', shidi_central: 'shidi', mushan_central: 'mushan',
    guanyinshan_ss: 'nanzhuang', dongkeng: 'nanzhuang', shangfuji: 'nanzhuang', guandaoshan: 'guizhulin', shiliufen: 'guizhulin', yutengping: 'guizhulin', jinshui: 'zhuolan', jinshui_central: 'jinshui', zhuolan_central: 'zhuolan', xiangshan: 'toukeshan', huoyanshan: 'toukeshan'};
  const syncPick = () => {
    const id = TS.state.selected, f = TS.F[id];
    const has = i => i && art.querySelector(`.evo-u[data-id="${i}"]`), on = has(id) ? id : has(ALIAS[id]) ? ALIAS[id] : has(ALIAS[ALIAS[id]]) ? ALIAS[ALIAS[id]] : null;
    document.querySelectorAll('.evo-u').forEach(e => e.classList.toggle('sel', !!f && (e.dataset.id === id || (art.contains(e) && e.dataset.id === on))));
    gwIn.querySelectorAll('.gc').forEach(e => e.classList.toggle('sel', e.dataset.id === id));
    pickBar.replaceChildren(...(f ? [h('b', {text: f.name_zh}), h('span', {class: 'mono', text: TS.ageRange(f.age_base, f.age_top)}), h('span', {text: f.environment_zh}), h('span', {text: f.provenance ? `來源:${f.provenance}` : f.lithology_zh}),
      on ? null : h('span', {text: `這一層沒有畫在這張剖面上(第 ${firstCh[id]} 章形成)。`}),
      h('button', {type: 'button', class: 'btn', text: '在地層對比中看它', on: {click: () => TS.select(id, {scroll: true})}})].filter(Boolean) : [h('span', {text: '點剖面上的地層,或點下方柱子的任一格,看它在哪裡形成、泥沙從哪裡來。'})]));
  };
  TS.on('select', syncPick);

