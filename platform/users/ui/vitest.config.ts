// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'

// Dates in the specs read the same on every machine.
process.env.LC_ALL = 'en_US.UTF-8'
process.env.TZ = 'UTC'

export default defineConfig({
  plugins: [vue()],
  resolve: { alias: { '@widgets': resolve(__dirname, '../../widgets/ui/src') } },
  test: { environment: 'happy-dom', include: ['src/**/*.{test,spec}.ts'], setupFiles: ['./vitest.setup.ts'], coverage: { include: ['src/**'], reporter: ['text'], exclude: ['**/coverage/**', 'src/**/*.{test,spec}.ts', 'src/*.ts'] } },
})
