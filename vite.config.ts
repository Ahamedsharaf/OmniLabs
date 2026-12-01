import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import cmsJsx from './scripts/cms-jsx.mjs';

export default defineConfig(({ mode }) => {
  const worker = mode === 'worker';
  return {
    plugins: [react({ jsxImportSource: '@orsen-jsx', babel: { plugins: [cmsJsx] } })],
    resolve: {
      alias: [
        { find: '@orsen-jsx', replacement: fileURLToPath(new URL('./src/cms/jsx', import.meta.url)) },
        ...(worker ? [{ find: /^react-dom\/server$/, replacement: fileURLToPath(new URL('./node_modules/react-dom/server.edge.js', import.meta.url)) }] : []),
      ],
    },
    define: worker ? {
      __ORSEN_BUILD_VERSION__: JSON.stringify(createHash('sha256')
        .update(readFileSync('dist/index.html')).update(readdirSync('dist/assets').sort().join(','))
        .digest('hex').slice(0, 16)),
    } : undefined,
    ssr: worker ? { target: 'webworker', noExternal: true } : undefined,
    build: {
      target: 'es2022',
      sourcemap: false,
      manifest: !worker,
      rollupOptions: worker ? {
        output: { inlineDynamicImports: true, entryFileNames: 'worker.mjs' },
      } : {
        input: { website: 'index.html', admin: 'admin/index.html' },
      },
    },
    server: { host: '0.0.0.0', port: 5173 },
  };
});
