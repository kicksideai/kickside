// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'

// The Tabler icon set, emitted once at a stable path both pages fetch.
function tablerIcons(): Plugin {
  return {
    name: 'first-run-tabler-icons',
    apply: 'build',
    generateBundle() {
      const file = createRequire(import.meta.url).resolve('@iconify-json/tabler/icons.json')
      this.emitFile({ type: 'asset', fileName: 'icons/tabler.json', source: readFileSync(file) })
    },
  }
}

// The /setup page before the workspace opens. It is a standalone document
// served by first-run, so it bundles Vue and its icon set.
export const aliases = {
  '@hub': resolve(__dirname, '../../hub/ui/src'),
  '@models': resolve(__dirname, '../../models/ui/src'),
  '@appearance': resolve(__dirname, '../../ui/ui/src/app'),
}

export default defineConfig({
  base: '/kickside-first-run/',
  plugins: [vue(), tablerIcons()],
  resolve: { alias: aliases, dedupe: ['vue', '@iconify/vue', '@wippy-fe/proxy'] },
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  test: {
    environment: 'happy-dom',
    include: ['test/**/*.spec.ts'],
  },
  build: {
    target: 'es2022',
    outDir: resolve(__dirname, '../static'),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    sourcemap: false,
    rollupOptions: {
      input: { setup: resolve(__dirname, 'src/standalone/main.ts') },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: (asset) => asset.names?.some(name => name.endsWith('.css')) ? 'setup.css' : '[name]-[hash][extname]',
      },
    },
  },
})
