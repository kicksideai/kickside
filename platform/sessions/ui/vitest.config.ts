// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'
import { configDefaults, defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

const sourceTests = 'src/**/*.{test,spec}.ts'
// Restore copies private tests alongside the public source without tracking
// them. Let each suite use its own setup, including its unmount hooks.
const publicTests = execFileSync('git', ['ls-files', '-z', '--', 'src'], { cwd: __dirname, encoding: 'utf8' })
  .split('\0')
  .filter(path => /\.(test|spec)\.ts$/.test(path))

export default defineConfig({
  test: {
    projects: [
      {
        extends: './vite.config.ts',
        // Keep the test runner's environment; the inherited production build define must not mutate it.
        define: { 'process.env.NODE_ENV': 'process.env.NODE_ENV' },
        test: { name: 'public', environment: 'happy-dom', include: publicTests },
      },
      {
        plugins: [vue()],
        resolve: {
          alias: {
            '@widgets': resolve(__dirname, '../../widgets/ui/src'),
            '@wippy-fe/proxy': resolve(__dirname, 'node_modules/@wippy-fe/proxy'),
            '@wippy-fe/webcomponent-vue': resolve(__dirname, 'node_modules/@wippy-fe/webcomponent-vue'),
          },
        },
        test: {
          name: 'private',
          environment: 'happy-dom',
          setupFiles: ['src/test-setup.ts'],
          include: [sourceTests],
          exclude: [...configDefaults.exclude, ...publicTests],
        },
      },
    ],
  },
})
