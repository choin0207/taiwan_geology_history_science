"""把兩份官方地質圖轉成網頁用的向量路徑,輸出 geo.json
   500K:五十萬分之一臺灣地質圖(2000) WMS 影像 strata.png,依圖例顏色分類(cls.py)
   50K :五萬分之一地質圖 API (Stratum) k50.json,依地層名稱合併
   座標:網頁地圖座標 x10 整數 (x=(lon-119.35)*915, y=(25.75-lat)*1000)"""
import json, re, collections, numpy as np, cv2
from cls import K, run
LON0, LAT0, N = 119.2, 25.8, 1000                       # 影像左上角與每度像素
lab, best = run(); idx = {k: i for i, k in enumerate(K)}
U500 = {'alluv':'沖積層','laterite':'紅土台地堆積','toukeshan':'頭嵙山層及其相當地層','zhuolan':'卓蘭層、錦水頁岩及其相當地層','gutingkeng':'古亭坑層','guizhulin':'桂竹林層及其相當地層','nanzhuang':'南莊層及其相當地層',
 'nangang':'南港層、石底層及其相當地層','daliao':'大寮層、木山層、澳底層及其相當地層','wuzhishan':'五指山層及其相當地層','andesite':'安山岩及安山岩質碎屑岩','basalt':'','datong':'大桶山層、乾溝層、水長流層及其相當地層',
 'siling':'四稜砂岩、眉溪砂岩、白冷層','jiayang':'西村層、佳陽層','dajian':'達見砂岩','shiba':'十八重溪層','lushan':'廬山層及其相當地層','pilushan':'畢祿山層','schistA':'大南澳片岩(黑色片岩、綠色片岩、燧石)','schistB':'大南澳片岩(黑色片岩為主)',
 'gneiss':'大南澳片岩(片麻岩、混合岩)','marble':'大南澳片岩(大理岩)','ultra':'超基性及基性火成岩','tuluan':'都巒山層','dagangkou':'大港口層','chimei':'','lichi':'利吉層','kending':'墾丁層','hclime':'恆春石灰岩'}
k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
def path(m, eps, amin):
    """遮罩 → 相對座標 SVG 路徑(含洞,evenodd)"""
    cs, _ = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); out = []
    for c in cs:
        if cv2.contourArea(c) < amin: continue
        c = cv2.approxPolyDP(c, eps, True)[:, 0, :]
        if len(c) < 3: continue
        P = [(round((x/N + LON0 - 119.35)*915), round((25.75 - LAT0 + y/N)*1000)) for x, y in c]
        s = f'M{P[0][0]},{P[0][1]}l'; d = [(b[0]-a[0], b[1]-a[1]) for a, b in zip(P, P[1:])]
        out.append(s + ' '.join(f'{a},{b}' for a, b in d if a or b) + 'z')
    return ''.join(out).replace(',-', '-').replace(' -', '-')
def u500(u):
    m = (lab == idx[u]).astype(np.uint8)
    if u in ('guizhulin', 'dajian', 'shiba', 'lichi'):  # 花紋(線、點、短虛線)中的白底要補回
        n = {'guizhulin': 7, 'dajian': 9, 'shiba': 7, 'lichi': 25}[u]
        if u != 'lichi': m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((1, 3), np.uint8)) if u == 'guizhulin' else m
        ok = np.isin(lab, [idx[q] for q in (u, 'white', 'dajian', 'shiba', 'x1', 'x2', 'gutingkeng')]).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k(n)) & ok
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k(3)); m = cv2.morphologyEx(m, cv2.MORPH_OPEN, k(7))
    else:
        m &= (best < 60).astype(np.uint8)              # 只收圖例原色,排除反鋸齒邊緣與圖案線條
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, k(5)); m = m if u in ('andesite','ultra','basalt','hclime') else cv2.morphologyEx(m, cv2.MORPH_OPEN, k(4))
    if u == 'basalt': m[:, 800:] = 0
    if u != 'basalt' and u != 'andesite': m[:, :600] = 0
    return m
F = json.load(open('k50.json')); g = collections.defaultdict(list)
for f in F:
    if f['properties'].get('Name'): g[f['properties']['Name'].strip()].append(f)
def u50(names, lo=0, hi=90):
    """名稱完全相同,或以 * 結尾時比對開頭;lo/hi 為緯度範圍"""
    m = np.zeros((4000, 3000), np.uint8); hit = []
    for n, fs in g.items():
        if not any(n == q or q.endswith('*') and n.startswith(q[:-1]) for q in names): continue
        for f in fs:
            G = f['geometry']
            for P in [G['coordinates']] if G['type'] == 'Polygon' else G['coordinates']:
                R = [np.round((np.array(r)[:, :2] - [LON0, LAT0]) * [N, -N]).astype(np.int32) for r in P]
                if not lo <= 25.8 - R[0][:, 1].mean()/N < hi: continue
                t = np.zeros_like(m); 
                x0, y0 = R[0].min(0); x1, y1 = R[0].max(0); cv2.fillPoly(t, R, 1); m[y0:y1+1, x0:x1+1] |= t[y0:y1+1, x0:x1+1]; hit.append(n)
    return m, sorted(set(hit))
N_, C_, S_, HC = [24.62, 26], [23.5, 24.72], [22.5, 23.5], [21.8, 22.5]
# id: (500K 單元, 該層所屬範圍[西,南,東,北], 50K 名稱, 50K 緯度範圍)
B = lambda r, w=119, e=123: [w, r[0], e, r[1]]
M = {}
def add(r, box, t):
    for i, u, *n in t: M[i] = (u, box, n, r)
add(N_, B([24.62, 26]), [('wuzhishan','wuzhishan','五指山層'),('mushan','daliao','木山層'),('gongguan_tuff','daliao'),('daliao','daliao','大寮層'),('shidi','nangang','石底層'),('beiliao','nangang','北寮層'),('nangang','nangang','南港層*'),('nanzhuang','nanzhuang','南莊層'),
 ('guizhulin','guizhulin','桂竹林層*','大埔層','二鬮層'),('jinshui','zhuolan','錦水頁岩'),('zhuolan','zhuolan','卓蘭層'),('toukeshan','toukeshan','頭嵙山層*','楊梅層*'),('linkou','toukeshan','林口層')])
add(C_, B([23.5, 24.62]), [('mushan_central','daliao'),('biling_shale','daliao','碧靈頁岩'),('shidi_central','nangang','石底層'),('beiliao_central','nangang','北寮砂岩'),('dalu_shale','nangang','打鹿頁岩'),('guanyinshan_ss','nangang','觀音山砂岩'),('dongkeng','nanzhuang','東坑層'),('shangfuji','nanzhuang','上福基砂岩'),
 ('guandaoshan','guizhulin','桂竹林層關刀山*'),('shiliufen','guizhulin','桂竹林層十六份*'),('yutengping','guizhulin','桂竹林層魚藤坪*'),('jinshui_central','zhuolan','錦水頁岩'),('zhuolan_central','zhuolan','卓蘭層'),('xiangshan','toukeshan','頭嵙山層香山*'),('huoyanshan','toukeshan','頭嵙山層火炎山*'),('miaoli_terrace','laterite','紅土臺地','紅土臺地堆積層')])
M['miaoli_terrace'] = ('laterite', [120.6, 24.3, 121, 24.72], ['紅土臺地','紅土臺地堆積層'], [24.3, 24.72])
add(S_, B([22.5, 23.5]), [('tangenshan','guizhulin','糖恩山砂岩'),('yanshuikeng','guizhulin','鹽水坑頁岩'),('ailiaojiao','guizhulin','隘寮腳層'),('maopu','guizhulin','茅埔頁岩'),('zhutouqi','zhuolan','竹頭崎層'),('beiliao_shale','zhuolan','北寮頁岩'),('yujing','toukeshan','玉井頁岩'),('liuchongxi','zhuolan','六重溪層'),
 ('kanxialiao','toukeshan','崁下寮層'),('erchongxi','toukeshan','二重溪層'),('liushuang','toukeshan','六雙層'),('gutingkeng','gutingkeng','古亭坑層')])
A_ = [21.8, 26]; ALL = B(A_)
M['tainan'] = ('alluv', [119.9, 22.6, 120.45, 23.5], ['臺南層'], A_); M['penghu_basalt'] = ('basalt', ALL, [], A_)
add(A_, ALL, [('shibachongxi','shiba','十八重溪層'),('dajian','dajian','達見砂岩'),('siling','siling','四稜砂岩','龍洞砂岩'),('meixi','siling','眉溪砂岩'),('bailing','siling','白冷層*'),('jiayang','jiayang','佳陽層'),('gangou','datong','乾溝層'),('datongshan','datong','大桶山層'),('shuichangliu','datong','水長流層'),
 ('kending','kending','墾丁層'),('hengchun_limestone','hclime','恆春石灰岩*'),('pilushan','pilushan'),('chulai','pilushan'),('lushan','lushan','廬山層*'),('jiuqu-marble','marble','九曲大理岩'),('changchun-schist','schistA'),('tianxiang-schist','schistA'),('kainangang-gneiss','gneiss','開南岡片麻岩'),
 ('tailuko-orthogneiss','gneiss','得克利片麻岩','源頭山片麻岩','飯包尖山片麻岩'),('nanao-amphibolite','schistA','楓樹山角閃岩'),('yuli-schist','schistB','虎頭山片岩','森榮片岩','瑞穗片岩','玉里層*'),('chimei','chimei'),('tuluanshan','tuluan','都鑾山層*'),('shihtiping','tuluan','都鑾山層石梯坪凝灰岩'),
 ('kangkou-limestone','tuluan','港口石灰岩'),('takangkou','dagangkou','八里灣層*','蕃薯寮層'),('fanshuliao','dagangkou','蕃薯寮層'),('paliwan','dagangkou','八里灣層*'),('lichi','lichi','利吉層','利吉混同層')])
add(HC, B(HC), [('mudan','nanzhuang','牡丹層*'),('leshui','nanzhuang','牡丹層樂水砂岩'),('lilongshan','nanzhuang','牡丹層里龍山砂岩')])
M['yuli-blueschist'] = ('ultra', [121.2, 23.3, 121.6, 23.9], ['打馬燕構造地塊'], A_); M['yuli-serpentinite'] = ('ultra', [121.2, 23.6, 121.6, 23.95], [], A_)
M['east-taiwan-ophiolite'] = ('ultra', [121.1, 22.7, 121.3, 23.14], [], A_); M['pinanshan'] = ('toukeshan', [121, 22.6, 121.3, 23.1], ['卑南山礫岩'], A_)
VT = ['火山岩流','凝灰角礫岩','乾華火山泥流','富貴角安山岩','兩湖安山岩','火山岩類']
for i, b, n in [('tatun',[121.46,25.1,121.72,25.4],VT),('keelung-group',[121.78,25.0,121.96,25.16],[]),('keelung-islet',[121.75,25.17,121.82,25.22],[]),('guanyinshan',[121.36,25.08,121.46,25.17],['觀音山層','火山岩類']),('pengjia',[122.04,25.6,122.1,25.66],[]),('mianhua',[122.08,25.46,122.13,25.5],[]),
 ('guishan',[121.9,24.8,122,24.9],[]),('lutao',[121.4,22.6,121.6,22.7],['綠島安山岩*']),('lanyu',[121.45,22,121.65,22.12],['蘭嶼安山岩*']),('xiaolanyu',[121.57,21.92,121.65,21.98],['小蘭嶼安山岩'])]:
    M[i] = ('andesite', b, n, [b[1], b[3]])
out = {'u': {}, 'f': {}}; masks = {}
land = cv2.morphologyEx((lab != idx['white']).astype(np.uint8), cv2.MORPH_CLOSE, k(15)); land = cv2.morphologyEx(land, cv2.MORPH_OPEN, k(3))
fc, _ = cv2.findContours(land, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(land, fc, -1, 1, -1)
out['coast'] = path(land, 1.5, 15)
for u, nm in U500.items(): masks[u] = m = u500(u); out['u'][u] = [nm, path(m, 1.6, 5 if u in ('andesite','ultra','basalt','hclime') else 60)]
rep = []
for i, (u, b, n, r) in M.items():
    y0, y1, x0, x1 = [int(np.clip(v, 0, 4000)) for v in ((25.8-b[3])*N, (25.8-b[1])*N, (b[0]-LON0)*N, (b[2]-LON0)*N)]
    inreg = int(masks[u][y0:y1, x0:x1].sum()); d, hit = '', []
    t5 = np.zeros((4000, 3000), np.uint8); t5[y0:y1, x0:x1] = masks[u][y0:y1, x0:x1]
    if n:
        m, hit = u50(n, *r)
        if i in ('tatun','guanyinshan'): t = np.zeros_like(m); t[y0:y1, x0:x1] = m[y0:y1, x0:x1]; m = t
        d = path(m, 1.6, 6); t5 |= m if d else 0
    if not d: hit = []
    bb = None if b[0] <= 119 and b[1] <= 21.8 else [round((b[0]-119.35)*915), round((25.75-b[3])*1000), round((b[2]-b[0])*915), round((b[3]-b[1])*1000)]
    # 自動放大用的範圍:忽略太小的碎塊
    nc, _, st, _ = cv2.connectedComponentsWithStats(t5); st = st[1:][st[1:, 4] >= max(8, st[1:, 4].max() * .02)] if nc > 1 else []
    ex = [round((st[:, 0].min()/N + LON0 - 119.35)*91.5), round((25.75 - LAT0 + st[:, 1].min()/N)*100), round(((st[:, 0]+st[:, 2]).max()/N + LON0 - 119.35)*91.5), round((25.75 - LAT0 + (st[:, 1]+st[:, 3]).max()/N)*100)] if len(st) else None
    out['f'][i] = [u, bb, d, hit, ex]; rep.append((i, u, inreg, len(d), hit[:6]))
for r in rep: print(*r)
json.dump(out, open('geo.json', 'w'), ensure_ascii=False, separators=(',', ':')); import os; print(os.path.getsize('geo.json'))
