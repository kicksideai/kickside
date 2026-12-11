// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// The setup page is a standalone document, not a web component inside the
// host. It bundles the owners' non-visual modules it reuses (Hub's Keeper
// client and install helpers, Models' API store and readiness rules, the
// Appearance logo upload) and supplies the authenticated API those modules
// import from the host proxy.
export default defineConfig({
  base: '/kickside-first-run/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@hub': resolve(__dirname, '../../hub/ui/src'),
      '@models': resolve(__dirname, '../../models/ui/src'),
      '@appearance': resolve(__dirname, '../../ui/ui/src/app'),
      '@wippy-fe/proxy': resolve(__dirname, 'src/host/proxy.ts'),
    },
    dedupe: ['vue', '@iconify/vue'],
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.spec.ts'],
  },
  build: {
    target: 'es2022',
    outDir: resolve(__dirname, '../static'),
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: 0,
    sourcemap: false,
    rollupOptions: {
      input: { setup: resolve(__dirname, 'src/main.ts') },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: (asset) => asset.names?.some(name => name.endsWith('.css')) ? 'setup.css' : '[name]-[hash][extname]',
      },
    },
  },
})
