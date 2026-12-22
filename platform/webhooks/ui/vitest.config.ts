// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  resolve: {
    dedupe: ['vue', 'primevue'],
    alias: {
      '@widgets': resolve(__dirname, '../../widgets/ui/src'),
      '@wippy-fe/proxy': resolve(__dirname, 'node_modules/@wippy-fe/proxy'),
    },
  },
  plugins: [vue()],
  test: {
    environment: 'happy-dom',
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.{test,spec}.ts'],
    coverage: {
      include: ['src/**'],
      reporter: ['text'],
      exclude: ['**/coverage/**', 'src/**/*.{test,spec}.ts', 'src/index.ts', 'src/index-installed.ts'],
    },
  },
})
