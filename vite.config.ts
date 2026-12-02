import { copyFileSync } from 'node:fs';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** Static hosts such as GitHub Pages serve 404.html for unknown paths, which keeps direct URLs working. */
const spaFallback = (outDir: () => string): Plugin => ({ name: 'spa-404', apply: 'build', closeBundle: () => copyFileSync(`${outDir()}/index.html`, `${outDir()}/404.html`) });

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  let out = 'dist';
  return {
    base: env.VITE_BASE || '/',
    plugins: [react(), { name: 'out-dir', configResolved: (c) => { out = c.build.outDir; } }, spaFallback(() => out)],
    build: { chunkSizeWarningLimit: 950 },
  };
});
