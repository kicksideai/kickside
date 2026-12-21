// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue({
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith('wc-') || tag.startsWith('kx-'),
      },
    },
  })],
  resolve: {
    alias: {
      '@wippy-fe/proxy': resolve(__dirname, 'node_modules/@wippy-fe/proxy'),
      '@wippy-fe/webcomponent-vue': resolve(__dirname, 'node_modules/@wippy-fe/webcomponent-vue'),
      '@widgets': resolve(__dirname, '../../widgets/ui/src'),
    },
  },
  test: {
    css: true,
    environment: 'happy-dom',
    setupFiles: ['src/test-setup.ts'],
    include: ['src/**/*.{test,spec}.ts'],
    coverage: {
      reporter: ['text'],
      include: ['src/**'],
      exclude: ['**/coverage/**', 'src/**/*.{test,spec}.ts', 'src/*.ts', 'src/test-setup.ts'],
    },
  },
})
