  /* ---------- 三大煤層:海退三次,煤留下三次 ----------
     依據:國家文化記憶庫「煤層」(各層厚度、煤的多寡)、中文百科「台灣煤田」(可採層數與南北界線)、
     續修臺北市志土地志(濱海相、煤層數)、中央大學盆地研究室明德水庫頁(南莊層往南轉海相)、吳與鄧等國科會報告(木山層堰洲島—潟湖、南莊層潮坪) */
  (() => {
    const ST = [
      { id: 'mushan', t: '① 木山層', a: '約 2,400 萬–2,100 萬年前', sc: EVO_SCENES.co1, h: '第一片沼澤森林，長在大陸東岸',
        p: '海水退去，河流帶來的泥沙把海岸填成低平的溼地。樹木倒進積水的沼澤，水裡缺氧，樹木還沒腐爛就被泥掩埋。埋得愈深，逐漸變成煤。煤大多集中在木山層上部。再往外是潟湖、沙洲和淺海，只堆砂和泥，沒有煤。',
        b: [['基隆–台北', '河流平原與沼澤', '可採 2–3 層'], ['桃園–苗栗', '海岸、潟湖到淺海', '沒有可採煤層'], ['台中–嘉義', '沙洲後方的潟湖,到淺海', '只有零星的煤']] },
      { id: 'shidi', t: '② 石底層', a: '約 2,000 萬–1,900 萬年前', sc: EVO_SCENES.co2, h: '北部煤礦，主要挖的是哪一層？',
        p: '海水淹進來，堆出大寮層，後來又退了出去。潮坪後方的溼地長滿樟科、殼斗科的闊葉樹，也有水杉。石底層的煤層數最多，煤田最廣，是北部煤礦主要開採的地層。同一時間，台中以南還在海裡，堆的是沒有煤的砂和泥。',
        b: [['基隆–台北', '濱海平原、潮坪與沼澤', '可採 1–6 層,最重要'], ['桃園–苗栗', '海岸邊緣,海水影響變多', '往南煤層變少'], ['台中以南', '淺海', '沒有可採煤層']] },
      { id: 'nanzhuang', t: '③ 南莊層', a: '約 1,250 萬–650 萬年前', sc: EVO_SCENES.co3, h: '含煤地層分布最廣，最好的煤卻換了地方',
        p: '經過幾百萬年的海洋時期，海水再次退去。河口灣、潟湖與潮汐平原的邊緣，又長出沼澤森林。南莊層往南一直延伸到阿里山，是分布最廣的含煤地層。這次最好的煤集中在新竹、苗栗，北部反而很少。不久之後，台灣就要開始碰撞造山了。',
        b: [['基隆–台北', '濱海平原', '煤少,多半不值得開採'], ['桃園–苗栗', '河口灣、潟湖與沼澤', '可採 2–5 層,最好'], ['台中–嘉義', '潮坪;再往南變成海', '沒有連續的可採煤層']] }];
    const mapB = h('div'), secB = h('div'), hh = h('h3', { class: 'x-h' }), pp = h('p', { class: 'x-p', 'aria-live': 'polite' });
    const tb = ST.map((s, i) => h('button', { type: 'button', class: 'btn', 'aria-pressed': 'false', text: s.t, onclick: () => show(i) }));
    const show = i => { const s = ST[i]; tb.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); mapB.replaceChildren(LOC.coal(s));
      secB.replaceChildren(h('div', { class: 'x-sec' }, render(s.sc(), { view: [0, 80, 1600, 660], fs: 32, onPick: pick, title: s.t.slice(2) + '的海岸剖面' }), h('span', { class: 'dir', text: '西' }), h('span', { class: 'dir r', text: '東' }))); hh.replaceChildren(s.h); pp.textContent = '第' + '一二三'[i] + '次海退，' + s.a + '。' + s.p; };
    const cell = (s, i) => h('td', {}, h('b', { text: s.b[i][2] }), h('span', { text: s.b[i][1] }));
    document.getElementById('coal').append(h('h2', { id: 'coal-h', text: '台灣的煤，來自三片消失的海岸森林' }), h('div', { class: 'x-tabs', role: 'group', 'aria-label': '選擇煤層' }, tb),
      h('p', { class: 'x-p x-lead', text: '海水退了三次，海岸沼澤森林也長了三次，依序留下木山層、石底層和南莊層。圖上的黑色短線是煤，兩層煤之間夾著海裡的沉積物。' }),
      h('div', { class: 'x-two x-il' }, h('figure', {}, mapB, h('figcaption', { text: '今天露出地表的位置。橘色是地質圖直接標出名稱的範圍(只含已開放的圖幅),黃色是五十萬分之一地質圖上包含它的單位。右邊文字是當時的環境。' })), h('div', { class: 'x-side' }, wide(secB, '海岸剖面,可左右捲動'), hh, pp)),
      h('h3', { class: 'x-h coal-t', text: '三層煤比一比:為什麼北部挖石底層,苗栗挖南莊層?' }),
      h('div', { class: 'x-scroll', tabindex: '0', role: 'group', 'aria-label': '三大煤層比較表,可左右捲動' }, h('table', { class: 'coal-tb' }, h('thead', {}, h('tr', {}, ['', '基隆–台北', '桃園–苗栗', '台中以南'].map(t => h('th', { scope: 'col', text: t })))),
        h('tbody', {}, [...ST].reverse().map(s => h('tr', {}, h('th', { scope: 'row' }, h('button', { type: 'button', class: 'linkbtn', text: s.t.slice(2), onclick: () => pick(s.id) }), h('span', { text: s.a })), [0, 1, 2].map(i => cell(s, i))))))),
      h('p', { class: 'x-p', text: '沼澤只能長在海陸交界的窄帶上。海岸線的位置每次不同,最好的煤也就跟著換地方;越往南越靠海,煤就變薄、變少。' }),
      h('p', { class: 'x-p x-mn', text: '剖面是示意圖,厚度與海岸位置不是實測;橫向沒有扣除後來造山的壓縮。可採層數來自不同年代的調查,各文獻略有出入。苗栗的木山層,也有研究解釋為離岸較遠的淺海沉積。' }),
      src([['國家文化記憶庫,基隆的煤層', 'https://tcmb.culture.tw/zh-tw/detail?indexCode=Culture_Place&id=302270'], ['中文百科,台灣煤田', 'https://www.newton.com.tw/wiki/%E5%8F%B0%E7%81%A3%E7%85%A4%E7%94%B0'], ['續修臺北市志,土地志', 'https://www-ws.gov.taipei/001/Upload/430/relfile/41653/7561488/7bd8fd75-647f-4aab-9520-ca3da22a57c6.pdf'], ['中央大學,明德水庫野外路線', 'https://basin.earth.ncu.edu.tw/Virtual%20Field%20Trip/WF/Touwu%20Township-mingder%20dam.html'], ['國科會報告,台灣西部第三系層序地層', 'https://scholars.lib.ntu.edu.tw/server/api/core/bitstreams/12176b09-dcc2-4726-bfe8-bb1f641f57f5/content'], ['地質知識服務網,煤礦', 'https://twgeoref.gsmma.gov.tw/GipOpenWeb/wSite/ct?xItem=146505&ctNode=1233&mp=105']]));
    show(0);
  })();
