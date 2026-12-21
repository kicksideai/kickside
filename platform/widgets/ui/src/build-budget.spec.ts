// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { rollup } from 'rollup'
import { hostExternals, wcRuntimeChunk } from '../wc-build'

// The wrapper is shared with lazy roots, but an eager root needs no local chunk.
const wrapper = '/node_modules/@wippy-fe/webcomponent-vue/index.js'

describe('web component build contract', () => {
  it('keeps the established host externals instead of widening to the host snapshot', () => {
    expect([...hostExternals].sort()).toEqual(['vue', '@iconify/vue', '@wippy-fe/proxy'].sort())
  })

  it('emits an eager component as one self-contained local module', async () => {
    const bundle = await rollup({
      input: 'entry',
      external: hostExternals,
      preserveEntrySignatures: 'strict',
      plugins: [{
        name: 'component-fixture',
        resolveId: id => id,
        load(id) {
          if (id === 'entry') return `import { token } from '${wrapper}'; export function webComponent() { return token }`
          if (id === wrapper) return `import { ref } from 'vue'; export const token = ref(Symbol('component'))`
        },
      }],
    })
    try {
      const { output } = await bundle.generate({ format: 'es', manualChunks: wcRuntimeChunk })
      const chunks = output.filter(file => file.type === 'chunk')
      expect(chunks).toHaveLength(1)
      expect(chunks[0].imports).toEqual(['vue'])
      expect(chunks[0].exports).toContain('webComponent')
    } finally {
      await bundle.close()
    }
  })
})
