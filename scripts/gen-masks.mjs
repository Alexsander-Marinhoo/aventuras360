// Gera a máscara orgânica estilo pincelada de aquarela (usada na seção Sobre Nós).
import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('public/masks', { recursive: true });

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

function streakCW(x1, x2, y, h) {
  const hh = h / 2;
  const xm = (x1 + x2) / 2;
  return `M${fmt(x1)} ${fmt(y)}Q${fmt(xm)} ${fmt(y - hh * 1.3)} ${fmt(x2)} ${fmt(y)}Q${fmt(xm)} ${fmt(y + hh * 1.3)} ${fmt(x1)} ${fmt(y)}Z`;
}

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

  for (let x = 80; x <= W - 80; x += 8) {
    const t = (x - 80) / (W - 160);
    const env = Math.sin(t * Math.PI);
    const y = topY - env * 16 + waveTop(t * Math.PI) * env;
    pts.push([x, y]);
  }

  for (let y = topY; y <= botY; y += 2.5) {
    const t = (y - topY) / (botY - topY);
    const env = Math.sin(t * Math.PI) ** 0.45;
    const stroke = Math.max(0, bristleR(t * Math.PI * 2)) ** 2 * 38;
    const x = W - 82 + env * 32 + (waveR(t * Math.PI * 2) + stroke) * env;
    pts.push([clamp(x, W - 160, W - 6), y]);
  }

  for (let x = W - 80; x >= 80; x -= 8) {
    const t = (x - 80) / (W - 160);
    const env = Math.sin(t * Math.PI);
    const y = botY + env * 16 + waveBot(t * Math.PI) * env;
    pts.push([x, y]);
  }

  for (let y = botY; y >= topY; y -= 2.5) {
    const t = (y - topY) / (botY - topY);
    const env = Math.sin(t * Math.PI) ** 0.45;
    const stroke = Math.max(0, bristleL(t * Math.PI * 2)) ** 2 * 38;
    const x = 82 - env * 32 - (waveL(t * Math.PI * 2) + stroke) * env;
    pts.push([clamp(x, 6, 160), y]);
  }

  let d = 'M' + pts.map(([x, y]) => `${fmt(x)} ${fmt(y)}`).join('L') + 'Z';

  for (let i = 0; i < 6; i++) {
    const isTop = i < 3;
    const y = isTop ? 14 + r() * 10 : H - 14 - r() * 10;
    const x1 = 160 + r() * 240;
    const x2 = x1 + 160 + r() * 240;
    d += streakCW(x1, x2, y, 5 + r() * 5);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#000" fill-rule="nonzero" d="${d}"/></svg>`;
}

writeFileSync('public/masks/blob-a.svg', blob(7));
console.log('Máscara gerada.');
