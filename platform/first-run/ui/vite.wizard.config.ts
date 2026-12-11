// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { aliases } from './vite.config.ts'

// The setup wizard as a workspace page (`kickside.first-run:wizard_page`). The
// workspace host injects its import map, so Vue, Iconify and the host proxy
// stay external and the page shares them with the components it mounts.
export default defineConfig({
  root: resolve(__dirname, 'wizard-page'),
  base: './',
  plugins: [vue()],
  resolve: { alias: aliases },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    target: 'es2022',
    outDir: resolve(__dirname, '../static/wizard'),
    emptyOutDir: true,
    assetsInlineLimit: 0,
    sourcemap: false,
    rollupOptions: {
      input: { index: resolve(__dirname, 'wizard-page/index.html') },
      external: ['vue', '@iconify/vue', '@wippy-fe/proxy'],
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash][extname]',
      },
    },
  },
})
