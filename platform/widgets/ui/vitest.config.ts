// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { tablerIconNames } from './tabler-icon-names'
export default defineConfig({
  plugins: [vue(), tablerIconNames()],
  resolve: { dedupe: ['vue', '@wippy-fe/webcomponent-vue', '@wippy-fe/proxy'] },
  server: { fs: { allow: [fileURLToPath(new URL('./', import.meta.url)), fileURLToPath(new URL('../../../app/templates/plugin/ui/', import.meta.url))] } },
  test: {
    server: { deps: { inline: [/@wippy-fe\/webcomponent-/] } },
    environment: 'happy-dom',
    include: ['tests/**/*.test.ts', 'src/**/*.test.ts'],
  },
})
