// Pré-renderiza o HTML da página no build (site 100% estático, sem servidor).
import { readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const entry = readdirSync('dist-ssr').find((f) => /^entry-server\.(m?js)$/.test(f));
const { render } = await import(pathToFileURL(`dist-ssr/${entry}`).href);
const images = JSON.parse(readFileSync('src/data/images.json', 'utf8'));

const hero = images['hero-cataratas'];
const preload = hero
  ? `<link rel="preload" as="image" type="image/webp" fetchpriority="high" imagesrcset="${hero.srcset}" imagesizes="100vw" />`
  : '';

let html = readFileSync('dist/index.html', 'utf8');
// Pré-carrega apenas as fontes latinas (títulos e texto acima da dobra)
const fonts = readdirSync('dist/assets')
  .filter((f) => /^(fraunces|plus-jakarta-sans)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${f}" crossorigin />`)
  .join('');
html = html.replace('<!--preload-hero-->', preload + fonts).replace('<!--app-html-->', render());
writeFileSync('dist/index.html', html);
rmSync('dist-ssr', { recursive: true, force: true });
console.log('✓ HTML pré-renderizado em dist/index.html');
