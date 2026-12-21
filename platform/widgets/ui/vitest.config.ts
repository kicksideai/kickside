// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import { tablerIconNames } from './tabler-icon-names'

// Tests (*.test.ts) mount the real host packages; specs (*.spec.ts) run against the mocks of src/test-setup.ts.
export default defineConfig({
  plugins: [vue(), tablerIconNames()],
  server: { fs: { allow: [fileURLToPath(new URL('./', import.meta.url)), fileURLToPath(new URL('../../../app/templates/plugin/ui/', import.meta.url))] } },
  test: {
    projects: [
      {
        extends: true,
        resolve: { dedupe: ['vue', '@wippy-fe/webcomponent-vue', '@wippy-fe/proxy'] },
        test: {
          name: 'test',
          server: { deps: { inline: [/@wippy-fe\/webcomponent-/] } },
          environment: 'happy-dom',
          include: ['tests/**/*.test.ts', 'src/**/*.test.ts'],
        },
      },
      {
        extends: true,
        test: { name: 'spec', environment: 'happy-dom', setupFiles: ['src/test-setup.ts'], include: ['src/**/*.spec.ts'] },
      },
    ],
  },
})
