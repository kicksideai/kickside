// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { configDefaults, defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// Specs written against the shared host mocks and fake clock in src/test-setup.ts.
const setupTests = [
  'src/app/ArtifactCoordinator.spec.ts',
  'src/app/ArtifactPanel.spec.ts',
  'src/app/ChatEmptyState.interactions.spec.ts',
  'src/app/chatDrafts.spec.ts',
  'src/app/hostRoute.spec.ts',
  'src/app/sessions.contract.spec.ts',
  'src/app/useSessionsApi.spec.ts',
  'src/managed-coordinator.spec.ts',
  'src/managed-entry.test.ts',
]

export default defineConfig({
  test: {
    projects: [
      {
        extends: './vite.config.ts',
        // Keep the test runner's environment; the inherited production build define must not mutate it.
        define: { 'process.env.NODE_ENV': 'process.env.NODE_ENV' },
        test: {
          name: 'unit',
          environment: 'happy-dom',
          include: ['src/**/*.{test,spec}.ts'],
          exclude: [...configDefaults.exclude, ...setupTests],
        },
      },
      {
        plugins: [vue()],
        resolve: {
          alias: {
            '@widgets': resolve(__dirname, '../../widgets/ui/src'),
            '@iconify/vue': resolve(__dirname, 'node_modules/@iconify/vue'),
            '@wippy-fe/proxy': resolve(__dirname, 'node_modules/@wippy-fe/proxy'),
            '@wippy-fe/webcomponent-vue': resolve(__dirname, 'node_modules/@wippy-fe/webcomponent-vue'),
          },
        },
        test: {
          name: 'mocked',
          environment: 'happy-dom',
          setupFiles: ['src/test-setup.ts'],
          include: setupTests,
        },
      },
    ],
  },
})
