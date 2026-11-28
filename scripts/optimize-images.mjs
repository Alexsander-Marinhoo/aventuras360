// Converte as imagens originais (assets-src/) em WebP responsivo (public/)
// e gera src/data/images.json com dimensões, srcset e placeholder (LQIP).
import sharp from 'sharp';
import { readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const groups = [
  // Artes dos passeios (verticais com texto) -> /imagenspost/*.webp
  { dir: 'assets-src/posts', out: 'public/imagenspost', url: '/imagenspost', widths: [400, 720, 1080], quality: 80, filter: (f) => !f.startsWith('extra-') },
  // Fotos limpas do Hero (paisagem larga em alta definição 2.5K)
  { dir: 'assets-src/photos', out: 'public/images', url: '/images', widths: [1024, 1920, 2560], quality: 90, filter: (f) => f.startsWith('hero-') },
  // Foto da seção Sobre
  { dir: 'assets-src/photos', out: 'public/images', url: '/images', widths: [480, 800, 1200], quality: 78, filter: (f) => !f.startsWith('hero-') },
  // Fotos reais do slider da Galeria -> /imagensslider/*.webp
  { dir: 'assets-src/slider', out: 'public/imagensslider', url: '/imagensslider', widths: [320, 600], quality: 80, filter: () => true },
];

const manifest = {};

for (const g of groups) {
  if (!existsSync(g.dir)) continue;
  mkdirSync(g.out, { recursive: true });
  const files = readdirSync(g.dir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).filter(g.filter);
  for (const file of files) {
    const name = path.parse(file).name;
    const src = path.join(g.dir, file);
    const meta = await sharp(src).rotate().metadata();
    const widths = [...new Set(g.widths.map((w) => Math.min(w, meta.width)))];
    for (const w of widths) {
      await sharp(src).rotate().resize({ width: w }).webp({ quality: g.quality, effort: 6 }).toFile(path.join(g.out, `${name}-${w}.webp`));
    }
    const lqip = await sharp(src).rotate().resize({ width: 24 }).webp({ quality: 45 }).toBuffer();
    const maxW = widths[widths.length - 1];
    manifest[name] = {
      w: maxW,
      h: Math.round((meta.height * maxW) / meta.width),
      src: `${g.url}/${name}-${maxW}.webp`,
      srcset: widths.map((w) => `${g.url}/${name}-${w}.webp ${w}w`).join(', '),
      lqip: `data:image/webp;base64,${lqip.toString('base64')}`,
    };
    console.log(`✓ ${name} (${widths.join(', ')})`);
  }
}

mkdirSync('src/data', { recursive: true });
writeFileSync('src/data/images.json', JSON.stringify(manifest, null, 2));
console.log(`\n${Object.keys(manifest).length} imagens otimizadas.`);
