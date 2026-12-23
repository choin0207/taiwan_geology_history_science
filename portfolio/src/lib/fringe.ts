/**
 * 畫模擬的 SAR 干涉圖：把點源抬升（Mogi 模型的垂直分量）換算成纏繞相位再上色。
 * 每繞完一圈顏色 = 一個條紋 = C 波段雷達視線方向約 2.8 公分的位移。
 */
export interface Source {
  x: number; // 0–1，相對畫布寬度
  y: number; // 0–1，相對畫布高度
  depth: number; // 相對畫布寬度，越淺條紋越集中
  cycles: number; // 中心的條紋圈數，負值代表下陷
}

const STOPS = [
  [31, 182, 201],
  [249, 213, 74],
  [234, 76, 137],
  [84, 92, 214],
];

// 先把色環算成 256 格的查表，每個像素只要查一次、寫一個 32 位元整數。
const LUT = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  const t = (i / 256) * STOPS.length;
  const a = STOPS[Math.floor(t)];
  const b = STOPS[(Math.floor(t) + 1) % STOPS.length];
  const f = t % 1;
  const [r, g, bl] = a.map((v, c) => Math.round(v + (b[c] - v) * f));
  LUT[i] = (255 << 24) | (bl << 16) | (g << 8) | r;
}

export function drawFringes(canvas: HTMLCanvasElement, sources: Source[], ramp = 0.8): void {
  const context = canvas.getContext('2d');
  if (!context) return;
  const { width, height } = canvas;
  const image = context.createImageData(width, height);
  const pixels = new Uint32Array(image.data.buffer);
  const terms = sources.map((s) => ({
    x: s.x * width,
    y: s.y * height,
    d2: (s.depth * width) ** 2,
    k: s.cycles * (s.depth * width) ** 3,
  }));

  for (let y = 0, p = 0; y < height; y++) {
    // 緩慢的斜坡，像真實干涉圖裡殘留的軌道誤差
    const base = (y / height) * ramp;
    for (let x = 0; x < width; x++, p++) {
      let phase = base + (x / width) * ramp * 0.6;
      for (const s of terms) {
        const dx = x - s.x;
        const dy = y - s.y;
        const q = dx * dx + dy * dy + s.d2;
        phase += s.k / (q * Math.sqrt(q));
      }
      pixels[p] = LUT[Math.floor((phase - Math.floor(phase)) * 256) & 255];
    }
  }
  context.putImageData(image, 0, 0);
}

/** 由作品代稱產生固定的圖樣：同一篇作品永遠長一樣，不同作品彼此不同。 */
export function sourcesFrom(seed: string): Source[] {
  let state = 2166136261;
  for (const char of seed) state = Math.imul(state ^ char.charCodeAt(0), 16777619);
  const random = () => {
    state = Math.imul(state ^ (state >>> 15), 2246822507) + 0x9e3779b9;
    return ((state ^ (state >>> 13)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 3 }, (_, i) => ({
    x: 0.15 + random() * 0.7,
    y: 0.1 + random() * 0.8,
    depth: 0.13 + random() * 0.14,
    cycles: (i === 0 ? 4 : 1.5 + random() * 2) * (random() > 0.3 ? 1 : -1),
  }));
}
