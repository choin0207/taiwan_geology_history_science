/* 把 EVO_SCENES 的場景取樣成 JSON,交給 paint.py 離線算圖。用法:node export.mjs <src 目錄> <輸出檔> */
import fs from 'fs'; import vm from 'vm';
const [dir, out] = process.argv.slice(2), rd = f => fs.readFileSync(`${dir}/${f}`, 'utf8');
const ctx = vm.createContext({ console, Math, TS: { F: {} } });
const code = rd('evo-engine.js') + '\n' + rd('evo-scenes.js') + '\n;({EVO, EVO_SCENES})';
const { EVO, EVO_SCENES } = vm.runInContext(code, ctx), res = {}, FS = [], Y = Array.from({ length: 781 }, (_, i) => i), r1 = v => Math.round(v * 100) / 100;
for (const k of Object.keys(EVO_SCENES)) {
  const s = EVO_SCENES[k](), X = Array.from({ length: 1601 }, (_, i) => i), at = f => X.map(x => r1(+f(x)));
  const fid = z => { if (!z) return null; let i = FS.findIndex(q => q.z === z); if (i < 0) { FS.push({ z, k: at(z.k).map((_, x) => +z.k(x).toFixed(5)), g: Y.map(y => r1(z.g(y))) }); i = FS.length - 1; } return i; };
  res[k] = { surf: at(s.surf), rough: at(s.rough || (() => 0)), fire: at(s.fire || (() => 0)), isles: s.isles || [], seed: s.seed || 7, smoke: s.smoke || [], magma: s.magma || [], rivers: s.rivers || [], swamp: s.swamp || null,
    under: (s.under || []).map(p => ({ mat: p.mat, pts: p.pts, d: p.d, top: p.top && at(p.top), bot: p.bot && at(p.bot) })), over: (s.over || []).map(p => ({ mat: p.mat, pts: p.pts })),
    bodies: (s.bodies || []).map(b => ({ id: b.id, mat: b.mat, old: !!b.old, fold: fid(b.fold), F: b.F && at(b.F), pts: b.pts, x0: b.x0 ?? 0, x1: b.x1 ?? 1600, z: b.z || [0, 0], coal: b.coal, g: b.g && at(b.g), top: b.top && at(b.top), bot: b.bot && at(b.bot) })) };
}
fs.writeFileSync(out, JSON.stringify({ MAT: Object.fromEntries(Object.entries(EVO.MAT).map(([k, v]) => [k, v[0]])), GRAIN: EVO.GRAIN, folds: FS.map(({ k, g }) => ({ k, g })), scenes: res }));
console.log(Object.keys(res).join(' '));
