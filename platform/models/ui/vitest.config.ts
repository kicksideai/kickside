// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  server: { fs: { allow: [resolve(__dirname, '..'), resolve(__dirname, '../../widgets/ui')] } },
  resolve: {
    alias: {
      '@widgets': resolve(__dirname, '../../widgets/ui/src'),
      // Shared Widget sources must resolve the proxy the Models tests mock.
      '@wippy-fe/proxy': resolve(__dirname, 'node_modules/@wippy-fe/proxy'),
    },
  },
  test: {
    css: true,
    environment: 'happy-dom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
})
