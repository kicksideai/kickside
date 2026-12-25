import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'
import { hostExternals, wcRuntimeChunk } from '../../widgets/ui/wc-build'
import { sessionsHostIcons } from './host-tabler-icons'

export default defineConfig({
  resolve: { alias: { '@widgets': resolve(__dirname, '../../widgets/ui/src') } },
  plugins: [
    vue({
      template: {
        compilerOptions: {
          isCustomElement: tag => tag === 'w-artifact',
        },
      },
    }),
    wippyComponentPlugin({ required: true, lazyEntries: ['index', 'artifacts', 'chat_empty_state'] }),
    sessionsHostIcons(__dirname),
  ],
  // Lib builds don't auto-replace process.env; provide it so deps that read
  // NODE_ENV don't throw "process is not defined" in the browser/shadow DOM.
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': '{}',
  },
  build: {
    target: 'esnext',
    // Build into the module's own served directory so kickside/sessions ships and
    // serves its own UI bundle (no dependency on the app to host it).
    outDir: resolve(__dirname, '../static'),
    emptyOutDir: true,
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        artifacts: resolve(__dirname, 'src/artifacts.ts'),
        artifact_panel: resolve(__dirname, 'src/artifact_panel.ts'),
        artifact_coordinator: resolve(__dirname, 'src/artifact_coordinator.ts'),
        chat_coordinator: resolve(__dirname, 'src/chat_coordinator.ts'),
        chat_empty_state: resolve(__dirname, 'src/chat_empty_state.ts'),
        approval_item: resolve(__dirname, 'src/approval_item.ts'),
      },
      name: 'KicksideSessions',
      formats: ['es'],
    },
    rollupOptions: {
      preserveEntrySignatures: 'strict',
      input: {
        index: resolve(__dirname, 'src/index.ts'),
        artifacts: resolve(__dirname, 'src/artifacts.ts'),
        artifact_panel: resolve(__dirname, 'src/artifact_panel.ts'),
        artifact_coordinator: resolve(__dirname, 'src/artifact_coordinator.ts'),
        chat_coordinator: resolve(__dirname, 'src/chat_coordinator.ts'),
        chat_empty_state: resolve(__dirname, 'src/chat_empty_state.ts'),
        approval_item: resolve(__dirname, 'src/approval_item.ts'),
      },
      external: [...hostExternals, 'markdown-it'],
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
