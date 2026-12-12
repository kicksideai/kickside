// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// The setup resume splash step (`kickside-first-run-resume`), served at
// /kickside-first-run/resume.js. The workspace host injects its import map, so
// the host proxy stays external.
export default defineConfig({
  build: {
    target: 'es2022',
    outDir: resolve(__dirname, '../static'),
    emptyOutDir: false,
    sourcemap: false,
    rollupOptions: {
      input: { resume: resolve(__dirname, 'src/resume/main.ts') },
      external: ['@wippy-fe/proxy'],
      preserveEntrySignatures: 'exports-only',
      output: { entryFileNames: '[name].js', chunkFileNames: '[name]-[hash].js' },
    },
  },
})
