import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'
import { hostExternals, wcRuntimeChunk } from '../../widgets/ui/wc-build'

export default defineConfig({
  resolve: { alias: { '@widgets': resolve(__dirname, '../../widgets/ui/src') } },
  plugins: [vue(), wippyComponentPlugin({ required: true, lazyEntries: ['index', 'model_setup'] })],
  base: '',
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': '{}',
  },
  build: {
    target: 'esnext',
    outDir: resolve(__dirname, '../static'),
    emptyOutDir: true,
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        model_setup: resolve(__dirname, 'src/model-setup.ts'),
        model_readiness: resolve(__dirname, 'src/model-readiness.ts'),
      },
      name: 'KicksideModels',
      formats: ['es'],
    },
    rollupOptions: {
      preserveEntrySignatures: 'strict',
      input: {
        index: resolve(__dirname, 'src/index.ts'),
        model_setup: resolve(__dirname, 'src/model-setup.ts'),
        model_readiness: resolve(__dirname, 'src/model-readiness.ts'),
      },
      external: hostExternals,
      output: {
        manualChunks: (id, graph) => (id.endsWith('/providerTags.ts') ? 'provider-tags' : wcRuntimeChunk(id, graph)),
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
    },
    sourcemap: true,
  },
})
