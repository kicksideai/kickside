import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'
import { hostExternals, wcRuntimeChunk } from '../../widgets/ui/wc-build'

const entries = {
  sync_create: resolve(__dirname, 'src/sync_create.ts'),
  sync_manage: resolve(__dirname, 'src/sync_manage.ts'),
}

export default defineConfig({
  resolve: {
    alias: { '@widgets': resolve(__dirname, '../../widgets/ui/src') },
    // PickerSelect is compiled from the shared widgets source tree. Resolve
    // its bare PrimeVue imports from this package's declared dependency
    // instead of walking upward from platform/widgets.
    dedupe: ['@iconify/vue', 'primevue', '@wippy-fe/proxy', 'vue'],
  },
  plugins: [
    vue({ template: { compilerOptions: { isCustomElement: (t) => t.startsWith('wc-') || t.startsWith('kickside-') } } }),
    wippyComponentPlugin({ required: true, lazyEntries: ['sync_manage'] }),
  ],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': '{}',
  },
  build: {
    target: 'esnext',
    outDir: resolve(__dirname, '../static'),
    emptyOutDir: true,
    lib: {
      entry: entries,
      name: 'KicksideSync',
      fileName: (_format, entryName) => `${entryName}.js`,
      formats: ['es'],
    },
    rollupOptions: {
      preserveEntrySignatures: 'strict',
      input: entries,
      external: hostExternals,
      output: {
        manualChunks: wcRuntimeChunk,
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
    },
    sourcemap: true,
  },
})
