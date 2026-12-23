"""離線算圖:把演化剖面畫成「切開的實景」。
剖面(z=0)的座標與網頁 SVG 完全相同(1600×740),所以點選範圍、標名、斷層可直接疊上。
後方地形用透視的高度場逐欄求交,加上光影、海水與大氣。
用法:python3 paint.py scenes.json 輸出資料夾 [場景…]"""
import json, sys, re, os
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as gf, map_coordinates as mc, distance_transform_edt as edt
Q, W, HH, SL = 2, 1600, 740, 300
HZ, F = 96., 430.                       # 地平線高度、視距
w, h = W*Q, HH*Q
f32 = np.float32
hexc = lambda c: np.array([int(c[i:i+2], 16) for i in (1, 3, 5)], f32)/255
mix = lambda a, b, t: a+(b-a)*t
def ss(a, b, x): t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
R = np.random.default_rng(5)
# ---------- 雜訊磚(可循環) ----------
T = 1024
def tile(beta, lo=1, seed=0):
    r = np.random.default_rng(seed); k = np.hypot(np.fft.fftfreq(T)[:, None], np.fft.rfftfreq(T)[None])*T; k[0, 0] = 1
    s = np.fft.rfft2(r.standard_normal((T, T)))*k**(-beta)*(k >= lo); n = np.fft.irfft2(s, (T, T)); return (n/n.std()).astype(f32)
SOFT, MID, FINE = tile(1.9, 3, 1), tile(1.35, 4, 2), tile(.75, 20, 3)
SOFT2, MID2 = tile(1.9, 3, 4), tile(1.35, 4, 6)
def smp(t, x, y, o=1): return mc(t, [np.asarray(y, f32) % T, np.asarray(x, f32) % T], order=o, mode='grid-wrap', output=f32)
def cells(n, seed):                     # 循環的 Voronoi:距中心、距邊界、隨機值
    r = np.random.default_rng(seed); g = T//n; m = n
    px = (np.arange(m)[None]+r.uniform(.08, .92, (m, m)))*g; py = (np.arange(m)[:, None]+r.uniform(.08, .92, (m, m)))*g; v = r.random((m, m))
    Y, X = np.mgrid[:T, :T].astype(f32); d1 = np.full((T, T), 1e9, f32); d2 = d1.copy(); idv = np.zeros((T, T), f32)
    for a in (-1, 0, 1):
        for b in (-1, 0, 1):
            j = (Y//g).astype(int)+a; i = (X//g).astype(int)+b; J, I = j % m, i % m
            d = np.hypot(X-(px[J, I]+(i-I)*g), Y-(py[J, I]+(j-J)*g)); n1 = d < d1
            d2 = np.where(n1, d1, np.minimum(d2, d)); idv = np.where(n1, v[J, I], idv); d1 = np.where(n1, d, d1)
    return (d1/g).astype(f32), ((d2-d1)/g).astype(f32), idv.astype(f32)
CELL = cells(64, 8); CELLB = cells(32, 9)
YY, XX = np.mgrid[:h, :w].astype(f32); YY = (YY+.5)/Q; XX = (XX+.5)/Q
def pathpts(d):                          # 只支援 M L Q
    tk = re.findall(r'[MLQ]|-?[\d.]+', d); out = []; i = 0
    while i < len(tk):
        c = tk[i]; i += 1; n = {'M': 2, 'L': 2, 'Q': 4}[c]
        while i < len(tk) and tk[i] not in 'MLQ':
            v = list(map(float, tk[i:i+n])); i += n
            if c == 'Q': a = out[-1]; out += [tuple((1-t)**2*a[k]+2*t*(1-t)*v[k]+t*t*v[2+k] for k in (0, 1)) for t in np.linspace(.05, 1, 20)]
            else: out.append((v[0], v[1]))
    return out
def mask(pts):
    im = Image.new('L', (w, h)); ImageDraw.Draw(im).polygon([(x*Q, y*Q) for x, y in pts], fill=255); return np.asarray(im) > 0
def body_pts(b):
    if b.get('pts'): return b['pts']
    t, u, a, c = b['top'], b['bot'], b['x0'], b['x1']; xs = [a]+list(range(int(a)+1, int(np.ceil(c)), 2))+[c]
    f = lambda A, x: float(np.interp(x, np.arange(1601), A)); T_, B_ = (lambda x: f(t, x)), (lambda x: max(f(t, x), f(u, x)))
    def jag(x, up): q = [(x+(13 if i % 2 else -13), mix(T_(x), B_(x), i/6)) for i in range(1, 6)]; return q[::-1] if up else q
    return [(x, T_(x)) for x in xs]+(jag(c, 0) if b['z'][1] else [])+[(x, B_(x)) for x in xs[::-1]]+(jag(a, 1) if b['z'][0] else [])
# ---------- 岩石質感:回傳顏色與凹凸 ----------
c3_ = lambda *a: np.array(a, f32)
def lum(col, t): return np.clip(col*(1+t[..., None]), 0, 1.3)
PAL = dict(crust='#E4D3B6', mantle='#8E7455', oceanic='#6B8480', andesite='#B8634A', basalt='#6B5A55', melange='#A095B2', blueschist='#5470A6', slate='#64758B', argillite='#97A0A3', schist='#8FA594', yuli='#7A969B',
           quartzite='#E6DCBC', granite='#D9A79A', marble='#EFECE4', gneiss='#C4AEA5', sand1='#D8C68C', sand2='#BDB08A', turbidite='#D3BF92', reef='#E9C6CB')
INK = np.array([.106, .165, .196], f32)
def ink(C, a): return mix(C, INK, np.clip(a, 0, 1)[..., None])
def beds(phi, sp, seed=0., lw=.7):       # 等值線畫層面:線寬固定,夾得太密時淡出。回傳線濃度與每層編號
    q = phi/sp+.32*np.sin(phi*2.3/sp+seed)+.2*np.sin(phi*.71/sp+seed*3); n = np.round(q); d = np.abs(q-n)
    gy, gx = np.gradient(q); gr = np.hypot(gx, gy)*Q+1e-6; return ss(lw+.5, lw-.35, d/gr)*ss(2.2, 5, 1/gr), np.floor(q)
hsh = lambda n, k=0.: np.mod(np.sin(n*12.9898+k*78.233)*43758.5453, 1).astype(f32)
def rock(mat, base, x, y, al, ph, vm=None, dep=None):
    wx, wy = smp(SOFT, x*.5, y*.5), smp(SOFT2, x*.5, y*.5); n, fi, so = smp(MID, x*.9, y*.9), smp(FINE, x*2, y*2), smp(SOFT, x*.8+300, y*.8)
    C = np.broadcast_to(base, x.shape+(3,)).copy(); b = fi*.2
    if mat in ('slate', 'argillite', 'sand1', 'sand2', 'quartzite', 'turbidite'):
        hard = mat in ('quartzite', 'sand1', 'sand2', 'turbidite'); p2 = ph+wx*1.2; ln, no = beds(p2, 15 if hard else 11, 1.7); h = hsh(no, 1.)
        C = lum(C, (h-.5)*(.13 if hard else .20)+.05*so+.04*n+(.05 if hard else .03)*fi)
        if not hard: C = mix(C, c3_(.80, .77, .68), ((h > .80)*(.62 if mat == 'slate' else .5))[..., None])                       # 夾在泥岩裡的薄砂岩:讓褶皺看得見
        if hard:                                                                    # 砂粒點
            d1, e, iv = [smp(t, x*3.0, y*3.0) for t in CELL]; C = ink(C, ss(.20, .10, d1)*(iv > .35)*.26)
        C = ink(C, ln*.62); b = b-ln*1.2
        if vm is not None and not hard: cl, _ = beds(vm+wx*.5, 5.5, 4., .45); C = ink(C, cl*.17)                                   # 板劈理:平行褶皺軸面
        if hard and vm is not None: jt = np.abs(smp(SOFT2, vm*1.2, y*.25)); C = ink(C, ss(.035, .01, jt)*.22)
    elif mat in ('schist', 'yuli', 'gneiss', 'blueschist', 'marble'):
        p2 = ph+wx*2.5+np.sin((vm if vm is not None else al)*.72+so)*1.7; ln, no = beds(p2, 9 if mat != 'marble' else 12, 2.2); h = hsh(no, 2.)
        C = lum(C, (h-.5)*(.24 if mat != 'marble' else .07)+.05*n+.03*fi); C = mix(C, c3_(.93, .91, .85), ((h > .88)*(mat != 'marble')*.7)[..., None])   # 石英脈
        if mat == 'yuli': C = mix(C, c3_(.36, .47, .42), ((h < .14)*.55)[..., None])
        C = ink(C, ln*(.55 if mat != 'marble' else .32)); b = b-ln*1.1
    elif mat == 'oceanic':
        d1, e, iv = [smp(t, x*4.2+wx*7, y*6.4+wy*4) for t in CELLB]; C = lum(C, (iv-.5)*.22+.05*fi+.12*(1-d1)); C = ink(C, (1-ss(.02, .15, e))*.55); b = ss(0, .5, e)*1.2
    elif mat in ('andesite', 'basalt'):
        d1, e, iv = [smp(t, x*2.4+wx*5, y*2.8+wy*5) for t in CELL]; p = smp(MID, x*1.2, y*1.2); C1 = lum(C*c3_(.90, .90, .92), (iv-.5)*.14+.07*p+.05*fi); C1 = ink(C1, (1-ss(.0, .09, e))*.20); b1 = p*.4
        if mat == 'basalt' or dep is None: C, b = C1, b1
        else:
            ln, no = beds(dep+wx*3, 17, 3.); h = hsh(no, 3.); C2 = lum(mix(C*c3_(.84, .78, .76), mix(C, c3_(.88, .76, .66), .6), (h > .52)[..., None]*1.), (h-.5)*.12+.05*n+.07*fi); C2 = ink(C2, ln*.5)      # 熔岩與火山灰互層
            k = ss(118, 150, dep+n*7); C, b = mix(C2, C1, k[..., None]), mix(-ln, b1, k)
    elif mat == 'melange':
        ln, no = beds(ph+wx*5+wy*4, 10, 5.); C = lum(C, (hsh(no, 5.)-.5)*.16+.05*n); C = ink(C, ln*.34); d1, e, iv = [smp(t, x*1.5+wx*6, y*2.1+wy*6) for t in CELLB]; k = ss(.10, .15, e)*(iv > .52)*ss(.62, .55, d1); kk = ss(.05, .10, e)*(iv > .52)*ss(.67, .60, d1)
        bl = np.stack([np.interp(iv, [.52, .68, .84, 1], q) for q in ([.80, .46, .86, .42], [.75, .52, .81, .50], [.64, .52, .68, .47])], -1); C = ink(C, kk*.8); C = mix(C, lum(bl, .08*n), k[..., None]); b = b+k*1.2
    elif mat in ('granite', 'crust'):
        C = lum(C, .018*so+.022*n+.03*fi); b = fi*.2
    elif mat == 'mantle':
        p = smp(SOFT, x*.35+wx*14, y*.7+wy*8); C = mix(C, hexc('#6F5943'), ss(480, 750, y)[..., None]); ln, _ = beds(y+p*16, 26, 6.); C = lum(C, .06*p+.04*fi); C = ink(C, ln*.13); b = p*.2
    else: C = lum(C, .07*n+.05*fi); b = n*.4
    return C, b
def sedim(G, g, x, ph, y, seed, vm=None):  # 粒徑底色維持圖例原色;層面線與顆粒符號另外疊上
    st = np.array([a for a, _ in G], f32); cc = np.stack([hexc(c) for _, c in G]); no_ = smp(SOFT, x*.3, ph*1.4+seed*77); g = np.clip(g+no_*.03, 0, 1)
    C = np.stack([np.interp(g, st, cc[:, i]) for i in range(3)], -1).astype(f32); fi = smp(FINE, x*2.2, y*2.2); ln, no = beds(ph+smp(SOFT, x*.35, ph*.2+seed*50)*1.4, 11, seed*1.3)
    C = lum(C, (hsh(no, seed)-.5)*.12+.035*fi+.02*no_); fine = ss(.62, .3, g); C = ink(C, ln*(.42+.12*fine)); b = fi*.2-ln
    dash = ss(.62, .9, smp(FINE, x*.28+seed*13, np.floor(ph/5.2)*37.3))*ss(1.05, .35, np.abs(np.mod(ph, 5.2)-2.6)); C = ink(C, dash*fine*.36)                                            # 泥:短橫線
    d1, e, iv = [smp(t, x*2.9+seed*40, ph*3.4) for t in CELL]; k = ss(.23, .12, d1)*(iv < np.clip((g-.42)*1.7, 0, .8)); C = ink(C, k*.42)                                                     # 砂:圓點
    d1, e, iv = [smp(t, x*1.7+seed*40, ph*2.4) for t in CELLB]; rr = .20+.25*iv; on = iv < ss(.80, 1., g)*.8; C = ink(C, ss(rr+.06, rr+.03, d1)*on*.8); k = ss(rr+.02, rr-.02, d1)*on          # 礫:卵石
    C = mix(C, lum(np.broadcast_to(c3_(.80, .66, .48), C.shape), (iv-.35)*.5), k[..., None]); b += k*1.6*np.sqrt(np.clip(1-(d1/rr)**2, 0, 1)); return C, b
# ---------- 主程式 ----------
def paint(sc, G, folds):
    seed = sc['seed']; surf = np.array(sc['surf'], f32); X1 = np.arange(1601); col = (np.arange(w)+.5)/Q
    # 高度場 E(z,x)
    dx = 2.; xs = np.arange(-3000, 4600, dx, dtype=f32); zs = np.arange(0, 2600, dx, dtype=f32); ZG, XG = np.meshgrid(zs, xs, indexing='ij')
    near = ss(0, 130, ZG); wob = near*(smp(SOFT, XG*.12+seed*70, ZG*.30+seed*31)*34+smp(MID, XG*.6, ZG*.6+seed*9)*7)
    xw = np.clip(XG+wob, 0, W); isl = sc['isles']; bs = surf.copy(); ridge = np.zeros(1601, f32)
    for a, b, *_ in isl:                  # 火山島:剖面是第一座火山,往後沿走向一座一座排
        i = np.arange(int(a), int(b)+1); m = 14; aa, bb = int(a)-m, int(b)+m; bs[aa:bb+1] = np.maximum(bs[aa:bb+1], np.interp(np.arange(aa, bb+1), [aa, (a+b)/2, bb], [max(surf[aa], SL+26), SL+30, max(surf[bb], SL+26)]))
    E = SL-np.interp(xw, X1, surf).astype(f32); E2 = SL-np.interp(xw, X1, bs).astype(f32)
    ro = np.interp(xw, X1, sc['rough']).astype(f32); fire = np.interp(XG, X1, sc['fire'], left=sc['fire'][0], right=sc['fire'][-1]) > .5
    if isl: E = mix(E, E2, ss(0, 60, ZG))
    dwx = smp(SOFT, XG*.35, ZG*.35+seed*17)*26; rid = 0; amp = 1.; tot = 0
    for o, (fq, t) in enumerate(((.30, SOFT), (.62, SOFT2), (1.35, SOFT), (2.6, SOFT2), (3.4, MID))):
        rid = rid+amp*(1-np.minimum(np.abs(smp(t, (XG+dwx)*fq+o*97+seed*11, (ZG*.8+dwx)*fq+o*53)), 1.6)); tot += amp; amp *= .46
    rid = rid/tot; land = ss(4, 60, E)
    E = E+near*land*(rid-.30)*(E*.34+ro*2.4)+near*(1-land)*smp(MID, XG*.5, ZG*.5)*np.minimum(np.abs(E)*.10+.6, 7)*(E < 60)
    for a, b, *_ in isl:
        c = (a+b)/2; pk = SL-surf[int(c)]; r = (b-a)*.62; rr = np.random.default_rng(seed); z0, first = 0., True
        while z0 < 2500:
            k = 1. if first else rr.uniform(.55, 1.05); cx = c if first else c+rr.uniform(-26, 26); d = np.hypot(XG-cx, (ZG-z0)*1.0); an = np.arctan2(ZG-z0, XG-cx)
            gul = np.abs(np.sin(an*7+smp(SOFT, XG*.6, ZG*.6)*1.1))*np.clip(d/r, 0, 1)*pk*.13*(near if first else 1)
            cone = pk*k*1.25*np.exp(-(d/(r*.52*max(k, .7)))**1.15)-pk*.2-gul-pk*.35*np.exp(-(d/9)**2)*(0 if first else 1)
            if first: cone = SL-np.interp(c+np.where(XG < c, -d, d), X1, surf).astype(f32)-gul*.7; cone = np.where(d < (b-a)/2+12, cone, -999)
            E = np.maximum(E, cone); z0 += rr.uniform(230, 330); first = False
    E[0] = SL-surf[np.clip(xs, 0, W).astype(int)]
    gy, gx = np.gradient(E, dx); L = np.array([-.62, .62, -.46]); L /= np.linalg.norm(L)                # 光從左前上方來
    nz = 1/np.sqrt(1+gx**2+gy**2); lam = np.clip((-gx*L[0]+L[1]-gy*L[2])*nz, 0, 1)
    Em = np.maximum(E, 0); sl = .62; sh = np.maximum.accumulate(Em+sl*XG, 1)-sl*XG-Em; shd = gf(1-ss(1, 14, sh), 1.0); ao = np.clip(1+(E-gf(E, 14))/34, .55, 1.18)
    # 逐欄求交
    N = 1500; s = np.geomspace(1, F/(F+2590), N).astype(f32); zk = F/s-F; pre = np.empty((N, w), f32)
    for k in range(N):
        X0 = 800+(col-800)/s[k]; pre[k] = mc(E, [np.full(w, zk[k]/dx), (X0-xs[0])/dx], order=1, mode='nearest')
    yk = HZ+((SL-pre)-HZ)*s[:, None]; ym = np.minimum.accumulate(yk, 0); PY = (np.arange(h)+.5)/Q; hit = np.empty((h, w), f32)
    for i in range(w):
        a = ym[::-1, i]; j = N-np.searchsorted(a, PY, 'right'); j1 = np.clip(j, 1, N-1); d = ym[j1-1, i]-ym[j1, i]; hit[:, i] = np.where(j >= N, N, np.where(j == 0, 0, j1-1+np.clip((ym[j1-1, i]-PY)/np.maximum(d, 1e-4), 0, 1)))
    sky = hit >= N; hz = np.interp(hit, np.arange(N), zk).astype(f32); sh_ = F/(F+hz); hx = 800+(XX-800)/sh_
    # 天空
    PAPER = hexc('#F5F1E6'); HAZE = hexc('#E3E4D8'); SKY = mix(PAPER, HAZE, ss(24, HZ+4, YY)[..., None])
    IDX = [hz/dx, (hx-xs[0])/dx]; g = lambda A: mc(A, IDX, order=1, mode='nearest', output=f32)
    he, hl, hs, ha, hn = g(E), g(lam), g(shd), g(ao), g(nz); hf = g(fire.astype(f32)); fn = smp(FINE, hx*2.6, hz*2.6); md = smp(MID, hx*1.3, hz*1.3)
    # 陸地顏色
    c3 = lambda *a: np.array(a, f32); hh = he+md*7
    C = mix(c3(.74, .76, .58), c3(.61, .67, .47), ss(4, 26, hh)[..., None]); C = mix(C, c3(.47, .55, .40), ss(26, 70, hh)[..., None]); C = mix(C, c3(.62, .61, .54), ss(105, 160, hh)[..., None]); C = mix(C, c3(.80, .78, .72), ss(170, 235, hh)[..., None])
    C = mix(C, c3(.60, .57, .50), ((1-ss(.40, .62, hn))*ss(20, 60, he))[..., None]*.7); V = mix(c3(.60, .46, .39), c3(.52, .58, .42), (ss(-.6, .8, md)*(1-ss(35, 80, he)))[..., None]); C = mix(C, V, hf[..., None]); C = mix(C, c3(.91, .86, .72), (1-ss(1.2, 5, he))[..., None])
    C = C*(1+.05*fn+.06*md)[..., None]; li = (.50+.78*hl*(.35+.65*hs))*ha; LAND = C*li[..., None]*c3(1.04, 1.02, .95)
    # 海面
    sw = np.clip((YY-HZ)/(SL-HZ), 1e-3, 1); zw = F/sw-F; xw_ = 800+(XX-800)/sw; dep = np.maximum(-mc(E, [np.minimum(zw, 2590)/dx, (xw_-xs[0])/dx], order=1, mode='nearest', output=f32), 0)
    SEA = np.stack([np.interp(dep, [0, 6, 30, 90, 260], q) for q in ([.78, .69, .60, .50, .42], [.82, .77, .71, .64, .57], [.76, .73, .70, .66, .61])], -1).astype(f32)
    rp = smp(MID, xw_*1.1, zw*2.6)*.6+smp(FINE, xw_*1.3, zw*3.4)*.4; rp = rp*np.clip(sw*1.4-.1, .12, 1); SEA = mix(SEA*(1+.035*rp)[..., None], HAZE, (np.clip((1-sw)**1.7, 0, .92))[..., None]); SEA += (ss(1.3, 2.5, rp)*.10)[..., None]
    foam = ss(5, 1, dep+smp(MID, xw_*2, zw*3)*1.6)*.45; SEA = mix(SEA, c3(.97, .96, .92), foam[..., None])
    IMG = LAND; insea = (YY < SL) & (YY > HZ) & (zw < hz-.5) & ~(he > 0); insea |= (YY < SL) & (YY > HZ) & (zw < hz) & sky; IMG = np.where(insea[..., None], SEA, IMG); dist = np.where(insea, zw, hz)
    # 水下(剖面正面的海水,後方海床隱約可見)
    uw = YY >= SL; dy = YY-SL; WC = np.stack([np.interp(dy, [0, 60, 160, 300], q) for q in ([.64, .51, .37, .27], [.76, .66, .54, .43], [.74, .68, .58, .49])], -1).astype(f32); lv = ss(.75, .3, np.abs(np.mod(dy+smp(SOFT, XX*.2, YY*.1)*2, 17)-8.5)); WC = mix(WC, 1., (lv*.09*uw)[..., None])
    bed = c3(.55, .60, .55)*np.exp(-np.maximum(dy, 0)/420)[..., None]; IMG = np.where(uw[..., None], mix(WC, bed, np.exp(-hz/60)[..., None]*.55), IMG)
    fog = 1-np.exp(-np.maximum(dist-60, 0)/900); IMG = np.where((~uw & ~sky | insea)[..., None], mix(IMG, HAZE, np.clip(fog, 0, .97)[..., None]), IMG); IMG = np.where((sky & ~insea & ~uw)[..., None], SKY, IMG)
    # 沼澤森林:由遠到近一棵一棵畫,近處大、遠處小而淡
    if sc.get('swamp'):
        a, b = sc['swamp']; rr = np.random.default_rng(seed+5); im = Image.fromarray((np.clip(IMG, 0, 1)*255).astype(np.uint8)); dr = ImageDraw.Draw(im); n = 620
        for zt in np.sort(rr.uniform(4, 900, n)**1.0)[::-1]:
            xt = rr.uniform(a, b)+rr.normal(0, 14); st = F/(F+zt); ez = E[min(int(zt/dx), E.shape[0]-1), int((xt-xs[0])/dx)]
            if ez < -3: continue
            px, py = (800+(xt-800)*st)*Q, (HZ+((SL-ez)-HZ)*st)*Q; H_ = rr.uniform(34, 62)*st*Q; fg = min(zt/1000, .8); conif = rr.random() < .3; base = np.array([.24, .33, .22])*rr.uniform(.8, 1.25)+np.array([rr.uniform(-.02, .05), 0, 0])
            col_ = lambda c: tuple(int(255*v) for v in np.clip(np.asarray(c)*(1-fg)+np.array([.80, .82, .75])*fg, 0, 1)); dr.line([(px, py), (px+rr.uniform(-1, 1)*Q, py-H_*.75)], fill=col_([.27, .21, .16]), width=max(1, int(2.2*st*Q/2)))
            for i_ in range(9 if conif else 16):
                if conif: t = i_/9; wd = H_*.21*(1-t)+1; cy = py-H_*(.25+.8*t); dr.polygon([(px-wd, cy+H_*.07), (px+wd, cy+H_*.07), (px+rr.uniform(-1, 1), cy-H_*.10)], fill=col_(base*(.8+.35*t+rr.uniform(-.06, .06))))
                else: u = i_/16; cx_ = px+rr.normal(0, H_*.17); cy = py-H_*(.52+.46*u); r_ = H_*rr.uniform(.09, .16); dr.ellipse([cx_-r_*1.25, cy-r_*.8, cx_+r_*1.25, cy+r_*.8], fill=col_(base*(.72+.62*u-.12*np.sign(cx_-px)+rr.uniform(-.07, .07))))
        IMG = np.asarray(im, f32)/255*(1+.03*smp(FINE, XX*2, YY*2))[..., None]
    # 煙
    for sx, sy in sc['smoke']:
        up = np.clip(sy-YY, 0, None); cx = sx+up*.85+smp(SOFT, XX*.8, YY*.8)*9; r = 7+up*.34; k = np.exp(-((XX-cx)/r)**2)*(YY < sy+4)*np.exp(-up/95)*(.75+.35*smp(MID, XX*1.6, YY*1.6+30)); k = np.clip(k, 0, .9)*ss(0, 8, up+3)
        IMG = mix(IMG, c3(.58, .58, .55), k[..., None]*.45)
    # ---------- 剖面 ----------
    sf = np.interp(col, X1, surf); solid = YY >= sf[None]; SEC, B = rock('mantle', hexc(PAL['mantle']), XX, YY, XX, YY); lab = np.zeros((h, w), np.int16); nid = 1; crust_ids = []
    items = [(p, 0) for p in sc['under']]+[(b, 1) for b in sc['bodies']]+[(p, 2) for p in sc['over']]
    for p, kind in items:
        pts = pathpts(p['d']) if p.get('d') else body_pts(p); m = mask(pts) & solid
        if not m.any(): continue
        ys, xx_ = np.where(m); y0, y1, a0, a1 = ys.min(), ys.max()+1, xx_.min(), xx_.max()+1; S = np.s_[y0:y1, a0:a1]; mm = m[S]; x, y = XX[S], YY[S]
        vm = None
        if p.get('fold') is not None:     # 由畫面座標反推 v(褶皺前的橫向位置),層面就跟著褶皺走
            fz = folds[p['fold']]; vv = np.arange(-400, 1601, dtype=f32); kv = np.interp(vv, X1, fz['k']); vm = np.empty(x.shape, f32)
            for i in range(x.shape[0]): vm[i] = np.interp(x[i], np.maximum.accumulate(vv+kv*np.interp(y[i, 0], np.arange(781), fz['g'])+vv*1e-5), vv)
        if p.get('F'): ph = y-np.interp(vm, X1, p['F'])
        elif p.get('top') and p['top'] is not None:
            X_ = vm if vm is not None else np.broadcast_to(x, x.shape); tp, bt = np.interp(X_, X1, p['top']), np.interp(X_, X1, p['bot']); th = np.maximum(bt-tp, 1)
            ph = y-tp if bt.min() > 755 else y-bt+400 if tp.max() < 61 else (y-tp)/th*np.maximum(th*.5+float(np.median(th))*.5, 8); fr_ = np.clip((y-tp)/th, 0, 1)
        else: ph = None
        if p.get('mat'):
            if ph is None:
                ang = 0.
                if p['mat'] in ('slate', 'schist', 'yuli', 'quartzite', 'argillite', 'melange', 'gneiss', 'blueschist', 'marble', 'sand1', 'sand2', 'turbidite') and kind == 1 and mm.sum() > 400: ev, U = np.linalg.eigh(np.cov(np.stack([x[mm][::97], y[mm][::97]]))); ang = np.arctan2(U[1, 1], U[0, 1])
                al, ph = x*np.cos(ang)+y*np.sin(ang), -x*np.sin(ang)+y*np.cos(ang)
            else: al = vm
            Cc, b = rock(p['mat'], hexc(PAL[p['mat']]), x, y, (x if al is None else al).astype(f32), ph.astype(f32), vm, y-sf[a0:a1][None] if y0/Q < sf[a0:a1].min()+3 else None)
        else:
            Cc, b = sedim(G, np.interp(X_, X1, p['g']), X_.astype(f32), ph.astype(f32), y, nid, vm)
            if p.get('coal'):
                for k in (.35, .7): cm = (np.abs(fr_-k-smp(SOFT, x*.3, y*0)*.02)*th < 1.9) & (x > p['coal'][0]) & (x < p['coal'][1]) & (smp(SOFT, x*.8, k*300+y*0) > -1.1); Cc[cm] = c3(.07, .06, .06); b[cm] = -1
        if p.get('old'): gr = Cc.mean(-1, keepdims=True); Cc = mix(Cc, gr*c3(1.02, 1., .94), .45); Cc = mix(Cc, PAPER, .12)
        SEC[S][mm] = Cc[mm]; B[S][mm] = b[mm]; lab[S][mm] = nid; crust_ids += [nid] if p.get('mat') in ('crust', 'granite') else []; nid += 1
    CR = np.isin(lab, crust_ids) & solid; cx = Image.new('L', (w, h)); dr = ImageDraw.Draw(cx); rr = np.random.default_rng(3)                       # 地殼:稀疏的十字符號
    for yy in range(8, HH, 26):
        for xx0 in range(6, W, 30):
            xx, y_ = xx0+rr.uniform(-9, 9)+(yy//26 % 2)*15, yy+rr.uniform(-7, 7); a_ = rr.uniform(-.4, .4); c_, s_ = np.cos(a_)*3.6*Q, np.sin(a_)*3.6*Q; dr.line([(xx*Q-c_, y_*Q-s_), (xx*Q+c_, y_*Q+s_)], fill=255, width=2); dr.line([(xx*Q+s_, y_*Q-c_), (xx*Q-s_, y_*Q+c_)], fill=255, width=2)
    SEC = np.where(CR[..., None], ink(SEC, np.asarray(cx, f32)/255*.30), SEC)
    B = gf(B, .7); by, bx = np.gradient(B); rel = np.clip(1+(-bx*.75-by*.75)*.20, .82, 1.16); SEC *= rel[..., None]                                    # 輕微凹凸
    ed = np.zeros((h, w), bool); ed[1:] |= lab[1:] != lab[:-1]; ed[:, 1:] |= lab[:, 1:] != lab[:, :-1]; ed &= solid; de = edt(~ed)/Q; SEC = ink(SEC, .92*ss(1.05, .35, de)+.13*np.exp(-de/4))      # 地層界線
    dt = YY-sf[None]; SEC = ink(SEC, ss(1.9, .6, dt)*.9)
    lnd = sf[None] < SL-2; soil = (dt < 5+1.6*smp(MID, XX*1.4, YY*0+9)) & lnd & solid; SEC[soil] = (c3(.47, .39, .29)*(1+.12*smp(FINE, XX*3, YY*3))[..., None])[soil]      # 表土與草緣
    gr = (dt < 1.8+.9*smp(FINE, XX*2.5, YY*0+4)) & lnd & solid & (np.interp(col, X1, sc['fire'])[None] < .5); SEC[gr] = c3(.40, .48, .33)
    sed = (~lnd) & solid & (dt < 2.2); SEC = np.where(sed[..., None], mix(SEC, c3(.62, .75, .72), .35), SEC)
    OUT = np.where(solid[..., None], SEC, IMG); wl = np.exp(-((YY-SL)/1.0)**2)*(~solid); OUT = mix(OUT, PAPER, wl[..., None]*.85)
    # 岩漿:沿通道發光
    for d in sc['magma']:
        im = Image.new('L', (w, h)); P = [(x*Q, y*Q) for x, y in pathpts(d)]; ImageDraw.Draw(im).line(P, fill=255, width=6*Q, joint='curve'); a = np.asarray(im, f32)/255; wob_ = [YY*Q+smp(MID, XX, YY)*2.5, XX*Q+smp(MID2, XX, YY)*4]; a = mc(a, wob_, order=1)
        core = gf(a, 1.6)*solid; gl = gf(a, 9)*solid; OUT = mix(OUT, hexc('#E08A3A'), np.clip(gl*.7, 0, .5)[..., None]); OUT = mix(OUT, hexc('#F0A040'), np.clip(core*1.6, 0, 1)[..., None])
    pg = np.random.default_rng(1).normal(0, .010, (h//2, w//2)).astype(f32); pg = np.repeat(np.repeat(pg, 2, 0), 2, 1)*ss(24, 60, YY); OUT = np.clip(OUT*(1+pg)[..., None], 0, 1); OUT = np.where((YY < 24)[..., None], np.where((IMG is not None) & sky[..., None] & ~solid[..., None], PAPER, OUT), OUT)   # 紙的顆粒
    return Image.fromarray((np.clip(OUT, 0, 1)*255+.5).astype(np.uint8))
if __name__ == '__main__':
    import time
    D = json.load(open(sys.argv[1])); os.makedirs(sys.argv[2], exist_ok=True)
    for k in sys.argv[3:] or D['scenes']:
        t0 = time.time(); im = paint(D['scenes'][k], D['GRAIN'], D['folds']); im.save(f'{sys.argv[2]}/{k}.png', compress_level=1)
        im.resize((2400, 1110), Image.LANCZOS).save(f'{sys.argv[2]}/{k}.webp', quality=82, method=5); print(k, round(time.time()-t0, 1), 's', os.path.getsize(f'{sys.argv[2]}/{k}.webp')//1024, 'KB', flush=True)
