// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Serves the viewer sources to a real browser, with the host's proxy and element base replaced by small stand-ins.
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const HOST_MODULES = {
  '@wippy-fe/proxy': 'export const api = { get: async url => ({ data: await (await fetch(url)).arrayBuffer() }) }',
  '@wippy-fe/webcomponent-vue': 'import { ref } from "vue"\nexport const useProps = () => ref(window.viewerProps)',
}

export async function startViewers(plugins = []) {
  const server = await createServer({
    root: fileURLToPath(new URL('..', import.meta.url)),
    logLevel: 'error',
    server: { port: 0, host: '127.0.0.1', hmr: false },
    optimizeDeps: { include: ['vue', '@iconify/vue', '@jvmr/pptx-to-html', 'sanitize-html', 'xlsx'] },
    plugins: [...plugins, {
      name: 'viewer-page',
      enforce: 'pre',
      resolveId: id => id in HOST_MODULES ? `\0${id}` : null,
      load: id => HOST_MODULES[id.slice(1)] ?? null,
      configureServer({ middlewares }) {
        middlewares.use('/viewer', (_request, response) => {
          response.setHeader('content-type', 'text/html')
          response.end('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body>')
        })
      },
    }],
  })
  await server.listen()
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH }).catch(async error => {
    await server.close()
    throw error
  })
  return {
    async page(options) {
      const page = await browser.newPage(options)
      await page.goto(`http://127.0.0.1:${server.httpServer.address().port}/viewer`)
      return page
    },
    async close() {
      await browser.close()
      await server.close()
    },
  }
}
