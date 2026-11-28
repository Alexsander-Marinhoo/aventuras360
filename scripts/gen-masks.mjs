// Gera máscaras orgânicas estilo pincelada de aquarela / gouache
// inspiradas no layout editorial de referência (modelodesite.jpg).
import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('public/masks', { recursive: true });
mkdirSync('src/styles', { recursive: true });

function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeOctaves(r, freqs) {
  const phases = freqs.map(() => r() * Math.PI * 2);
  return (t) => freqs.reduce((acc, [f, a], i) => acc + a * Math.sin(t * f + phases[i]), 0);
}

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = (n) => Math.round(n * 10) / 10;

// Traço fino de pincel solto (sentido horário para soma no fill-rule nonzero)
function streakCW(x1, x2, y, h) {
  const hh = h / 2;
  const xm = (x1 + x2) / 2;
  return `M${fmt(x1)} ${fmt(y)}Q${fmt(xm)} ${fmt(y - hh * 1.3)} ${fmt(x2)} ${fmt(y)}Q${fmt(xm)} ${fmt(y + hh * 1.3)} ${fmt(x1)} ${fmt(y)}Z`;
}

// Máscara estilo pincelada horizontal (usada nas seções Sobre e Destaque)
function blob(seed) {
  const r = rng(seed);
  const W = 1000, H = 800;
  const topY = 34, botY = H - 34;

  const waveTop = makeOctaves(r, [[2.2, 8], [5.1, 5], [11.3, 2.5]]);
  const waveBot = makeOctaves(r, [[2.4, 8], [5.5, 5], [10.7, 2.5]]);
  const waveL = makeOctaves(r, [[1.8, 16], [4.3, 13], [9.7, 10], [19.3, 8], [37.1, 5]]);
  const waveR = makeOctaves(r, [[1.9, 16], [4.6, 13], [9.1, 10], [18.7, 8], [35.9, 5]]);
  const bristleL = makeOctaves(r, [[13.5, 0.6], [29.4, 0.4]]);
  const bristleR = makeOctaves(r, [[14.2, 0.6], [31.1, 0.4]]);

  const pts = [];

  // Borda superior (esquerda -> direita, sentido horário)
  for (let x = 80; x <= W - 80; x += 8) {
    const t = (x - 80) / (W - 160);
    const env = Math.sin(t * Math.PI);
    const y = topY - env * 16 + waveTop(t * Math.PI) * env;
    pts.push([x, y]);
  }

  // Borda direita (topo -> base, sentido horário) com cerdas horizontais suaves
  for (let y = topY; y <= botY; y += 2.5) {
    const t = (y - topY) / (botY - topY);
    const env = Math.sin(t * Math.PI) ** 0.45;
    const stroke = Math.max(0, bristleR(t * Math.PI * 2)) ** 2 * 38;
    const x = W - 82 + env * 32 + (waveR(t * Math.PI * 2) + stroke) * env;
    pts.push([clamp(x, W - 160, W - 6), y]);
  }

  // Borda inferior (direita -> esquerda, sentido horário)
  for (let x = W - 80; x >= 80; x -= 8) {
    const t = (x - 80) / (W - 160);
    const env = Math.sin(t * Math.PI);
    const y = botY + env * 16 + waveBot(t * Math.PI) * env;
    pts.push([x, y]);
  }

  // Borda esquerda (base -> topo, sentido horário) com cerdas horizontais suaves
  for (let y = botY; y >= topY; y -= 2.5) {
    const t = (y - topY) / (botY - topY);
    const env = Math.sin(t * Math.PI) ** 0.45;
    const stroke = Math.max(0, bristleL(t * Math.PI * 2)) ** 2 * 38;
    const x = 82 - env * 32 - (waveL(t * Math.PI * 2) + stroke) * env;
    pts.push([clamp(x, 6, 160), y]);
  }

  let d = 'M' + pts.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join('L') + 'Z';

  // Filetes sutis de tinta seca nas extremidades (todos em sentido horário)
  for (let i = 0; i < 6; i++) {
    const isTop = i < 3;
    const y = isTop ? 14 + r() * 10 : H - 14 - r() * 10;
    const x1 = 160 + r() * 240;
    const x2 = x1 + 160 + r() * 240;
    d += streakCW(x1, x2, y, 5 + r() * 5);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#000" fill-rule="nonzero" d="${d}"/></svg>`;
}

// Hero desktop: transição orgânica em pinceladas horizontais suaves (sentido horário, sem furos)
function heroDesktop(seed) {
  const r = rng(seed);
  const W = 1000, H = 1000;
  const wave = makeOctaves(r, [[1.6, 26], [3.9, 20], [8.5, 15], [17.2, 12], [33.8, 8]]);
  const bristle = makeOctaves(r, [[11.4, 0.65], [24.8, 0.45]]);

  // Caminho em sentido horário: topo-direito -> base-direita -> subida pela borda esquerda
  const pts = [[W, 0], [W, H]];
  for (let y = H; y >= 0; y -= 2.5) {
    const t = y / H;
    // Diagonal editorial suave: mais recuada no topo (x~250) e avançando na base (x~150)
    const base = 250 - 95 * t + Math.sin(t * Math.PI) * 30;
    const stroke = Math.max(0, bristle(t * Math.PI * 2)) ** 2 * 68;
    const x = base + wave(t * Math.PI * 2) - stroke;
    pts.push([clamp(x, 70, 360), y]);
  }

  let d = 'M' + pts.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join('L') + 'Z';

  // Alguns traços finos soltos à esquerda da borda (sentido horário)
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7 + (r() - 0.5) * 0.05;
    const y = clamp(t * H, 40, H - 40);
    const base = 250 - 95 * t + Math.sin(t * Math.PI) * 30;
    const x1 = clamp(base - 95 - r() * 45, 35, 190);
    const x2 = base + 30;
    d += streakCW(x1, x2, y, 5 + r() * 6);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#000" fill-rule="nonzero" d="${d}"/></svg>`;
}

// Hero mobile: borda inferior orgânica suave (sentido horário)
function heroMobile(seed) {
  const r = rng(seed);
  const W = 1000, H = 1000;
  const wave = makeOctaves(r, [[2.1, 14], [5.3, 9], [11.8, 5]]);
  const pts = [[0, 0], [W, 0]];

  for (let x = W; x >= 0; x -= 8) {
    const t = x / W;
    const arch = Math.sin(t * Math.PI) * 24;
    const y = 915 + arch + wave(t * Math.PI * 2);
    pts.push([x, clamp(y, 870, 965)]);
  }

  const d = 'M' + pts.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join('L') + 'Z';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#000" fill-rule="nonzero" d="${d}"/></svg>`;
}

const dataUri = (svg) =>
  `url("data:image/svg+xml,${svg.replace(/"/g, "'").replace(/</g, '%3C').replace(/>/g, '%3E').replace(/#/g, '%23')}")`;

writeFileSync('public/masks/blob-a.svg', blob(7));
writeFileSync('public/masks/blob-b.svg', blob(21));

const css = `/* Arquivo gerado por scripts/gen-masks.mjs — não editar manualmente */
.hero-mask {
  -webkit-mask: ${dataUri(heroMobile(3))} center / 100% 100% no-repeat;
  mask: ${dataUri(heroMobile(3))} center / 100% 100% no-repeat;
}
@media (min-width: 1024px) {
  .hero-mask {
    -webkit-mask-image: ${dataUri(heroDesktop(11))};
    mask-image: ${dataUri(heroDesktop(11))};
  }
}
`;
writeFileSync('src/styles/masks.css', css);
console.log('Máscaras geradas.');
