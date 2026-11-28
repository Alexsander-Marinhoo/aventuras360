import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// O código é escrito em React, mas no bundle usamos o Preact (API compatível, ~4 KB):
// reduz o JavaScript da página em ~70% sem mudar nada nos componentes.
const preactAlias = [
  { find: /^react-dom\/server$/, replacement: 'preact-render-to-string' },
  { find: /^react-dom\/client$/, replacement: 'preact/compat/client' },
  { find: /^react\/jsx-(dev-)?runtime$/, replacement: 'preact/jsx-runtime' },
  { find: /^react-dom$/, replacement: 'preact/compat' },
  { find: /^react$/, replacement: 'preact/compat' },
];

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: preactAlias, dedupe: ['preact'] },
  ssr: { noExternal: ['lucide-react'] },
  css: {
    transformer: 'lightningcss',
  },
  build: {
    target: 'es2022',
    cssMinify: 'lightningcss',
    modulePreload: { polyfill: false },
    reportCompressedSize: true,
  },
});
