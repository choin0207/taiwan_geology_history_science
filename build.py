import json,re
import os,sys
# 用法:python3 build.py        把 src/ 的模組注入 src/slim.html,輸出 site/index.html(上線版)與 site/t.html(測試版)
#      SAMPLE=1 python3 build.py 只輸出首屏、問題、故事的樣張(會覆蓋 site/index.html)
S=os.path.dirname(os.path.abspath(__file__))+'/'; R=lambda f:open(S+'src/'+f,encoding='utf8').read(); t=R('slim.html')
def sub(a,b,n=1):
    global t
    assert t.count(a)>=1,a[:90]
    if n==1: assert t.count(a)==1,('multi',t.count(a),a[:90])
    t=t.replace(a,b)
def data(k,fn):
    global t
    m=re.search(r'(<script type="application/json" id="data-%s">)(.*?)(</script>)'%k,t,re.S); d=json.loads(m[2]); fn(d)
    t=t[:m.start(2)]+json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')+t[m.end(2):]
LBL=['約 9,000 萬年前','約 3,500 萬年前','約 1,600 萬年前','約 900 萬年前','約 400 萬年前','約 150 萬年前','今天']
def ch(d):
    for c,l in zip(d,LBL): c.pop('image'); c['image_age_label']=l
    ns={}; exec(R('story_text.py'),ns)
    for c,(a,b) in zip(d,ns['STORY']): c['title'],c['body']=a,b
data('chapters',ch)
H={1:[(1150,515,'海溝','板塊彎下去的地方,海底最深。',None),(870,385,'刮下來的泥沙','大陸的泥沙堆在海溝旁,日後變成太魯閣一帶的片岩。','tianxiang-schist'),(640,470,'大理岩的前身','更早形成的石灰岩,在這次造山中變成大理岩。','jiuqu-marble'),(1420,235,'這裡還沒有台灣','台灣島還要等八千多萬年才出現。',None)],
2:[(385,445,'正斷層','地殼被拉開時,地塊沿著斷層往下滑,留下一邊深、一邊淺的半地塹。這些斷層沒有確定名稱,畫成虛線。',None),(712,402,'雪山槽的靠陸側','河流與海岸的砂先沉在這裡,成為白冷層與達見砂岩。','bailing'),(975,362,'雪山槽的靠海側','同一時期,較細的泥沉在外側,成為佳陽層。指狀交錯的界線表示兩種沉積物互相穿插。','jiayang'),(1290,450,'更外側的裂谷','離陸地最遠,以泥為主,日後成為脊梁山脈最老的板岩。','pilushan'),(595,345,'地壘','兩個凹陷之間相對突起的地塊。',None)],
3:[(330,385,'破裂不整合','紅色虛線。大陸裂斷時地面抬高受侵蝕,新地層蓋在被削平的舊裂谷上。雪山山脈是否也缺這一段,學者看法不同。',None),(440,345,'煤層','黑色短線。海退時海岸沼澤的植物被埋起來,成為木山層與石底層的煤。','mushan'),(700,455,'砂泥交錯','靠陸是五指山層的砂,向海漸變為大桶山層的泥,是同一時期的兩種樣子。','datongshan'),(1150,480,'陸坡與深海','只有最細的泥能漂到這裡,日後成為脊梁山脈的板岩。','lushan'),(1545,590,'擴張中心','海底向兩邊張開。實際的洋脊在這個剖面以南,這裡是投影示意。',None)],
4:[(1010,575,'馬尼拉海溝的前身','南海海底從這裡向東鑽下去,方向和第 1 章相反。',None),(790,462,'深海扇','濁流把砂直接帶下陸坡,所以深海裡也會出現砂岩。','mudan'),(1145,650,'藍片岩在這裡形成','海底岩石被拖到數十公里深,在高壓下長出藍閃石,之後折返上升。','yuli-blueschist'),(1410,345,'呂宋火山島弧','約 1,500 萬年前開始噴發,約 900 萬年前最旺盛。','tuluanshan'),(270,345,'海岸沼澤','海岸第三次向外推進,沼澤植物埋成南莊層的煤。','nanzhuang')],
5:[(735,480,'構造邊界斷層','虛線 F1 是雪山山脈的西界,沒有確定名稱。張裂盆地的沉積物沿著它往西推上來。',None),(560,385,'被壓彎的凹槽','新山的重量把西側地殼壓彎,桂竹林層堆在這裡。','guizhulin'),(1125,405,'縮小中的深水盆地','夾在新山與火山島之間,泥和岩塊混成利吉混同層。','lichi'),(1290,500,'快要熄火的火山','大陸卡進隱沒帶後,岩漿來源受阻,島弧由北往南逐漸停止噴發。','tuluanshan'),(850,700,'卡住的大陸邊緣','大陸地殼太輕,被拖下去一小段就沉不動了。',None)],
6:[(610,335,'靠山的礫石','離山越近越粗。這和第 2 到 4 章相反,因為泥沙來源已經換成東邊的山。','toukeshan'),(300,355,'靠海峽的泥','同一層往西變細。','jinshui'),(1050,345,'東側的深海盆地','中央山脈的泥沙順著海底斜坡滑進深海。','paliwan'),(1245,380,'火山島上的珊瑚礁','這一段火山大致熄火,周圍長出礁石。','kangkou-limestone'),(940,300,'翻出地表的大理岩','深處的古老基盤被推到高處。','jiuqu-marble')],
7:[(730,420,'雪山山脈','裂谷裡的石英砂岩與板岩,是歐亞大陸的蓋層。','siling'),(925,255,'脊梁山脈','更外側的深水泥,壓成板岩。','lushan'),(1010,345,'大理岩','兩億多年前的石灰岩,太魯閣峽谷就切在這裡。','jiuqu-marble'),(1090,420,'藍片岩','第 4 章在深處形成,隨山體抬升露出地表。','yuli-blueschist'),(1135,540,'花東縱谷','兩個板塊的接縫,是擠出來的,不是拉開的裂谷。',None),(1262,400,'海岸山脈','貼上來的舊火山島弧,岩石來自菲律賓海板塊。','tuluanshan'),(1160,330,'利吉混同層','夾在兩板塊之間、混了各種岩塊的泥。','lichi')]}
def hs(d):
    d.clear()
    for n,L in H.items(): d[str(n)]=[dict(n=i+1,x_pct=round(x/16,2),y_pct=round(y/7.4,2),label=a,text=b,link=l) for i,(x,y,a,b,l) in enumerate(L)]
H['5a']=[(700,300,'最先隆起的脊梁山脈','外側陸坡的深水泥最靠近板塊邊界,最先被壓成板岩並推高。','lushan'),(655,365,'梨山斷層','張裂時可能是盆地邊緣的正斷層,這時成為脊梁山脈與雪山槽之間的界線。',None),(500,415,'還在海裡的張裂盆地','裡面的砂與泥和第 4 章一樣,還沒有被推起來。','siling'),(1290,500,'靠近中的火山島弧','跟著菲律賓海板塊往西移動,把大陸邊緣擠起來。','tuluanshan')]
data('hotspots',hs)
def rf(d):
    d['teng2000flip']=dict(citation='Teng, L. S., Lee, C. T., Tsai, Y. B., Hsiao, L.-Y. (2000). Slab breakoff as a mechanism for flipping of subduction polarity in Taiwan. Geology, 28(2), 155-158.',url_or_doi='https://scholars.lib.ntu.edu.tw/server/api/core/bitstreams/69d5057f-7cce-4245-adc7-8366c7104358/content',verified=True)
_rf=rf
def rf(d):
    _rf(d)
    # 使用者 2026-12-24 確認:科博館館訊改用 PDF;墾丁國家公園網頁打不開,換成地景保育網的登錄資料
    d['nmns301']['url_or_doi']='https://libknowledge.nmns.edu.tw/nmns/upload/lib/000003692/209000c/301-5.pdf'
    d.pop('ktnp')
    LS='https://landscape.forest.gov.tw/Front/land_search/Landscape.aspx?id=kVsq7hIIvoI%3D&Sn='
    d['landscape_qingwa']=dict(citation='農業部林業及自然保育署 臺灣地景保育網：屏東墾丁青蛙石（齊士崢、呂政豪、張珊珊 2012 年調查；墾丁層的外來岩塊）。',url_or_doi=LS+'28',verified=True)
    d['hsu2019reef']=dict(citation='許民陽 (2019) 恆春半島隆起珊瑚礁的前世今生。科學月刊,58 卷 4 期。',url_or_doi='https://www.ntsec.edu.tw/liveSupply/detail.aspx?a=6829&cat=6841&p=1&lid=15613&print=1',verified=True)
    d['nmns114hc']=dict(citation='國立自然科學博物館特展網頁:恆春石灰岩(更新世中期至晚期;分為蟳廣嘴、萬里桐與關山三種石灰岩)。',url_or_doi='https://web3.nmns.edu.tw/Exhibits/114/giant-unearthed/unit.html',verified=True)
    d['egu2024maobitou']=dict(citation='Wong, Q. C., Shyu, J. B. H., Wang, S.-W., Shea, K.-S. (2024). Stratigraphy and sedimentology of the Pleistocene Maobitou Limestone in the Western Hengchun Tableland, southern Taiwan. EGU General Assembly 2024, EGU24-14075;研討會摘要。',url_or_doi='https://meetingorganizer.copernicus.org/EGU24/EGU24-14075.html',verified=True)
    d['landscape_guishan']=dict(citation='農業部林業及自然保育署 臺灣地景保育網：屏東車城龜山（齊士崢、呂政豪、張珊珊 2012 年調查；恆春石灰岩）。',url_or_doi=LS+'24',verified=True)
    # 兩篇學位論文原本互相連錯,依摘要頁的題名與年份改正
    d['thesis_tailuko2015']=dict(citation='Huang, Y.-C. (2015). Detrital zircon U-Pb geochronology constraint on the formation age of the Tananao Schist and tectonic implication, Taiwan. 國立臺灣大學學位論文(片麻岩 90-86 Ma);僅讀摘要。',url_or_doi='https://scholars.lib.ntu.edu.tw/entities/publication/699fa488-9d32-4f92-85c2-86fb869176b4',verified=False)
    d['thesis_tailuko2016']=dict(citation='Hung, C.-C. (2016). Geochemical and zircon U-Pb dating analysis of metamagmatic rocks constraint on the age and tectonic implication of Tananao Schist, Taiwan. 國立臺灣大學學位論文(變質基性岩);僅讀摘要。',url_or_doi='https://scholars.lib.ntu.edu.tw/entities/publication/761b35b9-c31c-409c-9a17-d95f1df9a44f',verified=False)
    d['chen2014shan']=dict(citation='Chen, C.-T., Lee, J.-C., Chan, Y.-C., Lu, C.-Y., Teng, L. S. (2014). Elucidating the geometry of the active Shanchiao Fault in the Taipei metropolis, northern Taiwan, and the reactivation relationship with preexisting orogen structures. Tectonics.',url_or_doi='https://doi.org/10.1002/2013TC003502',verified=True)
    d['chu1998']=dict(citation='Chu, C. J., Lee, C. T., Teng, L. S. (1998). Structural features and Quaternary tectonics of the Chinshan Fault, northern Taiwan. J. Geol. Soc. China, 41(1), 25-42;僅讀摘要。',url_or_doi='https://scholars.ncu.edu.tw/en/publications/structural-features-and-quaternary-tectonics-of-the-chinshan-faul/',verified=False)
    d['chen2001guishan']=dict(citation='Chen, Y.-G., Wu, W.-S., Chen, C.-H., Liu, T.-K. (2001). A date for volcanic eruption inferred from a siltstone xenolith. Quaternary Science Reviews, 20(5-9), 869-873.',url_or_doi='https://basin.earth.ncu.edu.tw/download/north_off_taiwan/ChenYG_etal_2001_Quarternary%20Science%20Reviews_A%20date%20for%20volcanic%20eruption%20inferred%20from%20a%20siltstone%20xenolith.pdf',verified=True)
    d['lym_guishan']=dict(citation='蘭陽博物館電子報第 20 期,龜山島海域地質。引陳于高、吳文雄、劉聰桂、陳正宏(1998)全新世之火山島-龜山島',url_or_doi='https://www.lym.gov.tw/ch/collection/epaper/epaper-detail/138041f0-1180-11ea-8482-2760f1289ae7/',verified=True)
    d['hsieh2011meixi']=dict(citation='謝凱旋、洪崇勝、陳勉銘、游能悌(2011)臺灣中部地區佳陽層、眉溪砂岩中段與廬山層底部之化石研究:雪山山脈南段東翼地層的年代制約。經濟部中央地質調查所特刊,第 25 號,133-166 頁',url_or_doi='https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=/2011/20118563/0133.pdf',verified=True)
    d['chou2019meixi']=dict(citation='周稟珊、林啟文、張育仁(2019)臺灣中部濁水溪上游所謂「眉溪砂岩」的研究。經濟部中央地質調查所特刊,第 34 號,25-52 頁',url_or_doi='https://twgeoref.gsmma.gov.tw/GipOpenWeb/imgAction?f=/2019/201914250/f1611049861891.pdf',verified=True)
    d['lee1997lishan']=dict(citation='Lee, J.-C., Angelier, J., Chu, H.-T. (1997). Polyphase history and kinematics of a complex major fault zone in the northern Taiwan mountain belt: the Lishan Fault. Tectonophysics, 274, 97-115.',url_or_doi='https://doi.org/10.1016/S0040-1951(96)00300-9',verified=True)
    d['gsmma_wujie']=dict(citation='經濟部(2016)地質遺跡地質敏感區劃定計畫書 H0014 南投縣武界褶皺構造與曲流峽谷',url_or_doi='https://www.gsmma.gov.tw/uploads/1695373052512lE7HuYHB.pdf',verified=True)
data('refs',rf)
def hc(d): # 使用者 2026-12-24 確認:恆春石灰岩以中、晚更新世為主,全新世隆起珊瑚礁不併入
    f=next(x for x in d if x['id']=='hengchun_limestone')
    f['age_base']=.52; f['age_confidence']='medium'; f['sources']=['hsu2019reef','nmns114hc','egu2024maobitou']+f['sources']
data('formations',hc)
def fk(d): # 墾丁國家公園網頁失效後,各地層改引對應的地景登錄資料
    N={'kending':'landscape_qingwa','hengchun_limestone':'landscape_guishan'}
    for f in d:
        if 'ktnp' in f['sources']: f['sources']=[N[f['id']] if k=='ktnp' else k for k in f['sources']]
data('formations',fk)
def ev(d):
    for e in d:
        if e['id']=='taipei-basin': e['summary']='北部先受擠壓,岩層沿金山、崁腳、台北等低角度逆斷層往西推疊,形成麓山帶。約一百萬到八十萬年前轉為拉張,淺部產生高角度的山腳正斷層,往下接到舊的金山斷層面(盆地西緣一段文獻多稱新莊斷層)。東側岩體沿著它滑落,約四十萬年前形成台北盆地;西側沒有陷落,就是林口台地。盆地西北邊的岩盤已陷到約七百公尺深。'; e['sources']=['chen2014shan','chu1998']+e['sources']
        if e['id']=='polarity-flip': e['sources']=['teng2000flip']+e['sources']; e['debate']='Teng 等人(2000)主張:碰撞後,向東隱沒的歐亞板片斷開沉落,讓出空間,菲律賓海板塊才能反過來向北隱沒;板片斷離由東北往西南傳。'+e['debate']
data('events',ev)
# 結構
sub('</style>',R('ui.css')+'</style>')
sub('<section class="sheet" id="compare"',''.join('<section class="sheet" id="%s" aria-labelledby="%s-h"></section>\n'%(i,i) for i in('rift','ilan','polar','ranges','coal'))+'<section class="sheet" id="compare"')
m=re.search(r'<meta name="claude:search" content="[^"]*">',t); t=t[:m.start()]+'<meta name="claude:search" content="台灣地質史互動網頁。七張可點選的地層剖面說明台灣從大陸邊緣、南海張裂到弧陸碰撞的形成過程,每塊沉積物由砂到泥標出粗細,並和下方逐章長高的地層柱連動。另有南海張裂平面圖、南北隱沒方向對照、雪山山脈中央山脈海岸山脈的岩石比較、各區地層對比表,以及北部十七層的可旋轉立體堆積圖。">'+t[m.end():]
# app.js
sub("/* 頂列、A 段故事舞台、C 段學說卡、D 段說明。依賴 core.js",R('evo-engine.js')+R('evo-scenes.js')+R('basin.js')+R('locator.js')+"/* 頂列、A 段故事舞台、C 段學說卡、D 段說明。依賴 core.js")
i=t.index("  const ARROWS = {4:"); t=t[:i]+t[t.index("\n",i)+1:]
sub("  // 企劃書 5 節:圖 4 與圖 6 的虛線箭頭(百分比座標 {x1,y1,x2,y2}),留空即不畫\n","")
sub("const IMG_AGE = [90, 45, 30, 9, 6, 3, 0];","const IMG_AGE = [90, 35, 16, 9, 4, 1.5, 0];")
i=t.index("  const ELEV = {"); t=t[:i]+t[t.index("\n",i)+1:]
sub("  // 9.2:座標存的是原圖(3:2)的百分比;舞台為 2:1 裁切後,y 換算為 (y − 10) ÷ 0.75\n  const yView = y => (y - 10) / 0.75;\n","")
sub("const y = yView(p.y_pct);","const y = p.y_pct;")
a=t.index("  const imgs = [h('img'"); b=t.index("  const spots = h('div', {class: 'st-spots'});"); t=t[:a]+"  const art = h('div', {class: 'st-art'});\n"+t[b:]
sub("...imgs, status, fb, arrowSvg, spots,","art, spots,")
a=t.index("  // 圖片:兩張疊放交叉淡化"); b=t.index("  // 標註點:x_pct 或 y_pct 為 null"); 
t=t[:a]+t[b:]; sub("  const stLeft = h('div'",R('growth.js')+"  const stLeft = h('div'")
a=t.index("  // 圖 4、6 的箭頭;圖 6、7 的小框"); b=t.index("  const buildBoxes = n => {"); t=t[:a]+"  // 圖 6、7 的小框\n"+t[b:]
sub("    showImage(n);\n","    showScene(n);\n"); sub("    drawArrows(n);\n","")
sub("h('div', {class: 'st-left'}, stageWrap, chnums, timeline, hsBox)","h('div', {class: 'st-left'}, subBox, stageWrap, chnums, grainKey, rocks, timeline, pickBar, growth, hsBox)")
sub("  // 9.1:桌機左欄過高時取消 sticky\n","");
a=t.index("  const sizeSticky = () => {"); b=t.index("  window.addEventListener('resize', () => { narrowTabs()"); t=t[:a]+t[b:]
sub("layoutTicks(); sizeSticky(); });","layoutTicks(); });"); sub("    sizeSticky();\n","")
nav="navLink('#rift', '南海張開'), navLink('#ilan', '宜蘭與龜山島'), navLink('#polar', '南北隱沒'), navLink('#ranges', '三座山脈'), navLink('#compare', '地層對比')"
sub("navLink('#compare', '地層對比')",nav,2)
sub("這條裂縫","這條裂縫",0) if False else None
sub("七張立體圖是依資料描述、由圖像模型繪製的示意圖,比例、深度與地形都經過簡化。岩柱、","七張剖面與 A2 到 A4 的圖都由程式繪製,是示意圖,垂直方向有誇大,厚度與距離不能量測。剖面上的砂泥粗細表示一般趨勢,各地仍有例外。岩柱、")
i=t.index("      boxes.append(h('div', {class: 'st-box'},\n        h('p', {class: 'bx-t', text: '南北不一樣'})"); j=t.index("深部的隱沒板塊沒有畫在這張圖上。'})));",i); t=t[:i]+"      boxes.append(h('div', {class: 'st-box'}, h('p', {class: 'bx-t', text: '南北不一樣'}), h('p', {text: '這張圖是中部的剖面。南部與東北部的隱沒方向相反,畫在 A3。'}), h('button', {type: 'button', class: 'btn bx-go', text: '看南北隱沒方向', on: {click: () => goto('#polar')}})));"+t[j+len("深部的隱沒板塊沒有畫在這張圖上。'})));"):]
sub('這和三千多萬年前的南海張裂是兩回事(圖上看不到)。','這和三千多萬年前的南海張裂是兩回事。上方主圖是中部剖面,看不到這裡,請按下面的按鈕看圖。')
sub('造山時的逆斷層,有些反轉成往下滑的正斷層。山腳斷層東側陷落成台北盆地,西側留下林口台地。','造山時,金山、台北等一系列低角度逆斷層把岩片往西推疊,形成麓山帶。後來轉為拉張,沿金山斷層的淺部產生高角度正斷層,東側陷落成台北盆地,西側留下林口台地。')
sub("    const n = s.chapter;\n    evOpenId = null;","    const n = s.chapter;\n    evOpenId = null;\n    subAt = 0;")
sub("(HS[n] || []).forEach(p => {","(HS[sceneKey(n)] || []).forEach(p => {")
sub("const list = HS[n] || [];","const list = HS[sceneKey(n)] || [];")
sub("tlNow.style.left = pct(IMG_AGE[n - 1]);","tlNow.style.left = pct(SUBS[n] ? SUBS[n][subAt].ma : IMG_AGE[n - 1]);")
# 換章列移到 A 段最上方,往下捲時固定在頁首下
sub("text: '上一章', on:","text: '← 上一章', on:"); sub("text: '下一章', on:","text: '下一章 →', on:")
sub("const navRow = h('div', {class: 'ch-nav'}, prevBtn, nextBtn);","const navLab = h('div', {class: 'nav-lab'});\n  const navRow = h('div', {class: 'ch-nav', role: 'group', 'aria-label': '換章'}, prevBtn, navLab, nextBtn);")
sub("    prevBtn.disabled = n === 1;","    navLab.replaceChildren(h('b', {text: `第 ${n} 章/共 7 章`}), h('span', {text: c.title}));\n    prevBtn.disabled = n === 1;")
i=t.index("      const r = stageWrap.getBoundingClientRect();"); i=t.rindex("    if (mobile.matches) {",0,i); j=t.index("    }\n",t.index("scrollIntoView",i))+6
t=t[:i]+"    const sr = story.getBoundingClientRect(); // 正在看七章故事時,換章後讓整個畫面對齊新的一章\n    if (scrollY > 0 && sr.top < innerHeight * .5 && sr.bottom > 200 && TS.plate) TS.plate();\n"+t[j:]
sub("    h('div', {class: 'st-grid'}, stLeft, panel));","    navRow, h('div', {class: 'st-grid'}, stLeft, panel));")
sub('chBody, live, navRow, boxes)','chBody, live, boxes)')
# 地層位置圖:浮動卡 + 兩個說明欄
sub("box('區域', p(COL[f.region].name)),","box('在台灣的哪裡', p(COL[f.region].name), h('div', { class: 'loc-in' }, LOC.map(f)), LOC.note(f), p(LOC.src, 'hint')),")
sub("      box('年代', p(ageT(l)),","      box('今天在台灣的哪裡', h('div', { class: 'loc-in' }, LOC.map(f)), LOC.note(f), p(LOC.src, 'k-small')),\n      box('年代', p(ageT(l)),")
# 第 2、3 章敘述文字裡的南海張裂連結
sub("    chBody.textContent = c.body;","""    chBody.textContent = c.body;
    const rl = {2: [0, ''], 3: [1, '']}[n]; // [A2 的年代序號, 引言]
    if (rl) chBody.append(rl[1], h('button', {type: 'button', class: 'in-link', text: '想了解南海怎麼張開,看分步圖 ↓', on: {click: () => document.dispatchEvent(new CustomEvent('rift:open', {detail: {step: rl[0], chapter: n}}))}}));""")
# 台北盆地分步剖面:按鈕直接在下方展開圖;其他事件按鈕捲到清單並閃一下
sub("on: {click: () => openEvent('taipei-basin')}})));","'aria-expanded': 'false', on: {click: e => {\n          const b = e.currentTarget, was = b.nextElementSibling;\n          if (was) was.remove(); else b.after(BASIN.make());\n          b.setAttribute('aria-expanded', String(!was));\n          b.textContent = was ? '看台北盆地怎麼陷落' : '收起台北盆地剖面';\n          if (!was) b.scrollIntoView({behavior: TS.behavior(), block: 'center'});\n        }}})));")
sub("if (li) li.scrollIntoView({behavior: TS.behavior(), block: 'nearest'});","if (li) { li.scrollIntoView({behavior: TS.behavior(), block: 'center'}); li.classList.add('flash'); }")
sub("\nTS.start();\n","\n"+R('sheets.js').replace('  /* ---------- A4 三座山脈 ---------- */',R('coal.js')+R('ilan.js')+'  /* ---------- A4 三座山脈 ---------- */',1)+"\nLOC_CARD();\nTS.start();\n")
i=t.index("h('p', {class: 'about-p'"); t=t[:i]+"h('p', {class: 'about-p', text: '點選地層時的位置圖,改繪自經濟部地質調查及礦業管理中心的五十萬分之一臺灣地質圖(2000)與五萬分之一地質圖(地質雲開放資料,2026 年 12 月取得),依政府資料開放授權條款第 1 版使用。五十萬分之一圖由影像依圖例顏色轉成範圍並簡化;本頁地層比圖例細時,由兩份圖的重疊關係決定用哪個圖例單位代表。界線不能用於量測或工程。'}),\n    "+t[i:]

# ---------- 讀者用語、入口與問題路線 ----------
import sys; sys.path.insert(0,S+'src'); import reader; reader.apply(data)
t,n=re.subn(r"h\('span', ?\{ ?class: 'no', text: '[A-D]\d?' ?\}\),\s*",'',t); assert n==8,n
sub('<section class="sheet" id="story"','<section class="sheet" id="start" aria-labelledby="start-h"></section>\n<section class="sheet" id="story"')
sub('<section class="sheet" id="rift"','<section class="sheet" id="geology" aria-labelledby="geology-h"></section>\n<section class="sheet" id="rift"')
sub("navLink('#story', '故事'),","navLink('#start', '從問題找'), navLink('#story', '故事'), navLink('#geology', '地質學在學什麼'),",2)
sub("navLink('#theories', '學說怎麼變')","navLink('#theories', '還在爭論的事'), navLink('#about', '關於')",2)
for a,b in [
 ("h('span', {class: 'badge', text: '推定'})) : null","")]: pass
i=t.index('<script>\n') if '<script>\n' in t else 0
for a,b,n in [
 ("text: '台灣是怎麼長出來的'","text: '台灣誕生的七章故事'",1),
 ("立體地層對比:誰跟誰同時?","立體地層對比：哪些岩石是在同一時間形成的？",1),
 ("每一根柱子是一個地區,越往下越老。同一條水平線就是同一個時間。","每根柱子代表一個地區，愈往下愈老。沿著同一條水平線看，就是同一個時間。",1),
 ("    h('div', {class: 'cards'}, THEORIES","    h('p', {class: 'st-in', text: '哪些說法改過，哪些還沒定論？'}),\n    h('div', {class: 'cards'}, THEORIES",1),
 ('虛線表示沒有確定的名稱,或位置為推定','虛線表示沒有確定的名稱,或只知道大概位置',1),
 ("顏色是沉積環境,和 B 段的地層柱相同;變質岩的顏色表示變質前的環境或變質岩。點任一格,上圖會標出同一層。","顏色表示它在什麼環境裡堆成,例如黃色是河流、藍色是海。點任一格,上圖會標出同一層。",1),
 ("南部與東北部的隱沒方向相反,畫在 A3。","南部與東北部的板塊往下鑽的方向相反,另有一張圖說明。",1),
 ("'本頁採用:'","'這個網頁的寫法:'",1),
 ("學說怎麼變:哪些改過,哪些還沒定","地質學家還在爭論什麼？",1),
 ("成因並列,不下定論","幾種原因都列出來",1),("兩說並列,不下定論","兩種說法都列出來",1),
 ("多數年代由圖面內插,適合看先後順序,不宜當定年值。","多數年代是估計的,適合用來看先後順序。",1),
 ("年代多為推定;","年代多半是估計的;",1),
 ("'收合無關區域'","'只看同時期的地區'",1),("'也算次要環境'","'也包含次要的環境'",1),
 ("上下邊為虛線,年代不確定","上下邊是虛線,表示年代是估計值",1),("'年代為推定'","'年代是估計值'",1),
 ("`符合 ${n} / ${TS.formations.length} 筆`","`顯示 ${n} 層,共 ${TS.formations.length} 層`",1),
 ("high: '年代可信度:高', medium: '年代可信度:中'","high: '年代的證據充分', medium: '年代的證據中等'",1),
 ("high: '可信度:高', medium: '可信度:中'","high: '證據充分', medium: '證據中等'",1),
 ("'查無實測厚度。圖上的厚度是示意。'","'還沒有可靠的厚度數字,圖上只是示意。'",1),
 ("!f.thickness_m ? '查無資料'","!f.thickness_m ? '還沒有可靠的數字'",1),("f.provenance || '查無資料'","f.provenance || '還不清楚'",1),
 ("f.where_to_see || '查無代表露頭'","f.where_to_see || '還沒有整理到適合觀察的地點'",2),
 ("'沒有補充說明'","'沒有特別的爭議'",1),
 ("'資料中沒有列出同時期的他區地層'","'目前沒有列出其他地區的同時期地層'",1),
 ("同時期的他區地層'","同一時期,其他地區的地層'",1),
 ("'(未讀到原文)'","'(只參考公開摘要)'",3),
 ("北部地層立體堆積圖(試看版):每一層鋪在哪、是什麼環境、泥沙從哪來","北部地層立體堆積圖：泥沙從哪裡來，又堆到哪裡去？",1),
 ("'有調查資料' : '推定'","'依調查資料' : '估計'",1),
 ("廣義的南港層包含下面的北寮層;這裡把兩者分開畫。","南港層有時也把下面的北寮層算進去;這裡分開畫。",1),
 ]: sub(a,b,n)
sub("{ class: 'intro', text: '每根柱子代表一個地區，愈往下愈老。沿著同一條水平線看，就是同一個時間。' }","{ class: 'intro' }, '每根柱子代表一個地區，愈往下愈老。沿著同一條水平線看，就是同一個時間。', h('button', { type: 'button', class: 'in-link', text: '怎麼讀這張表? →', onclick: () => TS.strat('strat-use') })")
sub("['推', '定'].map","['估', '計'].map")
t=re.sub(r"(?<=')推定(?=')",'估計',t); t=t.replace("' 推定'","' 估計'").replace("',推定'","',估計'").replace("'(推定)'","'(估計)'")
# 地層說明:故事放最前面,細節收進「想知道更多」
a=t.index("      box('年代依據與爭議',"); b=t.index("\n",a)+1; ln=t[a:b]; t=t[:a]+t[b:]
a=t.index("      box('故事', p(f.story)),\n"); story_=t[a:t.index("\n",a)+1]; t=t.replace(story_,'',1)
sub("      box('在台灣的哪裡', p(COL[f.region].name)","      box('它的故事', p(f.story)),\n      box('在台灣的哪裡', p(COL[f.region].name)")
sub("box('岩性', p(f.lithology_zh)), box('厚度', p(thick)), box('泥沙從哪來'","box('是什麼岩石', p(f.lithology_zh)), box('泥沙從哪來'")
sub("      box('出處', h('ul', { class: 'refs' }","      h('details', { class: 'more' }, h('summary', { text: '想知道更多:年代怎麼來的、厚度、參考文獻' }), box('年代怎麼來的', p(f.age_note || '沒有特別的爭議'), h('button', { type: 'button', class: 'in-link', text: '地層的年代怎麼定? →', onclick: () => TS.strat('strat-date') })), box('厚度', p(thick)), box('參考文獻', h('ul', { class: 'refs' }")
a=t.index("box('參考文獻'"); b=t.index("})))].filter(Boolean));",a); t=t[:b]+"}))))].filter(Boolean));"+t[b+len("})))].filter(Boolean));"):]
sub("box('沉積環境',","box('當時是什麼環境',")
# 立體堆積圖的說明:同樣把細節收起來
sub("box('有多厚', p(thickText(l)), p(l.d.thickness_note, 'k-small'), l.thin && p('這層很薄,圖上已加厚。', 'k-small')),\n      box('這一層的故事', p(f.story)),","box('有多厚', p(thickText(l)), p(l.d.thickness_note, 'k-small'), l.thin && p('這層很薄,圖上已加厚。', 'k-small')),")
sub("      box('今天在台灣的哪裡', h('div', { class: 'loc-in' }","      box('這一層的故事', p(f.story)),\n      box('今天在台灣的哪裡', h('div', { class: 'loc-in' }")
# 關於
a=t.index("    h('p', {class: 'about-p', text: '點選地層時"); b=t.index("}));",a)+4
t=t[:a]+"""    h('div', {class: 'ab'}, [
      ['圖怎麼看', '剖面、平面圖和立體圖都是示意圖,用來說明先後與來源。垂直方向放大過,不能拿來量厚度、距離,也不能判斷某個地點有沒有斷層或某一層。砂和泥的粗細表示一般趨勢,各地仍有例外。'],
      ['年代有多準', '標「估計」的年代不是直接量出來的,是由化石、上下順序或鄰近地層推測的,適合看先後,不適合當成精確數字。有爭議的地方,會在「還在爭論的事」和各地層的「想知道更多」裡說明。'],
      ['參考資料', '內容整理自學術論文、學位論文與政府機關資料,每個地層與事件都列出參考文獻。寫著「只參考公開摘要」的,表示沒有讀到全文。'],
      ['地圖來源', '地層位置圖改繪自經濟部地質調查及礦業管理中心的五十萬分之一臺灣地質圖(2000)與五萬分之一地質圖(地質雲開放資料,2026 年 12 月取得),依政府資料開放授權條款第 1 版使用。圖上的範圍已經簡化;有些地層在原圖上沒有單獨標出,這時用最接近的單位代表。需要精確界線時,請查原圖。']
    ].map(([a, b]) => h('div', {}, h('h3', {text: a}), h('p', {text: b})))));
"""+R('guide.js')+R('strat.js')+t[b:]
# 官方地質圖轉成的分布範圍(geo_build.py 產生)
t=t.replace('<script type="application/json" id="data-north3d">','<script type="application/json" id="data-geo">'+R('geo.json')+'</script>\n<script type="application/json" id="data-north3d">',1)
import os
# 圖鑑式設計:樣式接在最後,版面重排在地圖卡片之後執行;實景底圖另存 art/*.webp
sub('</style>',R('atlas.css')+R('view.css')+('main>#geology,main>#rift,main>#ilan,main>#polar,main>#ranges,main>#compare,main>#stack3d,main>#theories,main>#about,#start .qa,#start .st-m,#story .to-cmp,.nv details,.nv a[data-to=geology],.toc a:not([data-to=start]):not([data-to=story]),.toc .eyebrow~.eyebrow,.hero-s a,.ft a{display:none!important}' if os.environ.get('SAMPLE') else '')+'</style>')
sub('\nLOC_CARD();','\nLOC_CARD();\n'+R('atlas.js'))
arts=sorted(f[:-5] for f in os.listdir(S+'site/art') if f.endswith('.webp') and f!='tx.webp')
sub('  return { ART, el, patterns,','  for (const k of '+repr(arts)+") ART[k] = `art/${k}.webp`;\n  return { ART, el, patterns,")
# 沉積環境的顏色改成紙本配色(地層柱、對比表、立體圖共用)
for a,c in {'#F2D45C':'#E3C876','#3B2F2A':'#4A3E38','#B9D36A':'#BFCB8A','#74C3A6':'#93BBA4','#3E9DB5':'#6B9DA6','#2F6F9F':'#547A95','#2A3F7A':'#465585','#F1B8C8':'#E6C3C8','#C8452E':'#B8634A','#9A8FB0':'#A095B2'}.items(): t=t.replace(a,c)
# 中文之間的半形標點改成全形(只動夾在中文裡的,不碰程式)
CJ='\u3400-\u9fff」』)）%'
for a,b in zip(',;?!:','，；？！：'):
    t=re.sub(r'(?<=['+CJ+r'])'+re.escape(a)+r'(?=[\u3400-\u9fff「『（(])',b,t)
t=re.sub(r"(?<=[\u3400-\u9fff])\?(?=['\"<])",'？',t)
t=re.sub(r"(?<=[\u3400-\u9fff）」]):(?=['`$<])",'：',t); t=t.replace('章:/','章[:：]/')
t=t.replace('脊梁','脊樑').replace('角度不整合','交角不整合') # 使用者指定用「樑」
t=t.replace('花岡','花崗') # 使用者指定用「崗」
open(S+'site/index.html','w',encoding='utf8').write(t); print('site/index.html',len(t.encode()),'bytes')
# 測試頁多開放 TS、LOC 兩個物件給測試腳本使用,不要上線
open(S+'site/t.html','w',encoding='utf8').write(t.replace('\nLOC_CARD();\n','\nLOC_CARD();window.TS=TS;window.LOC=LOC;\n'))
