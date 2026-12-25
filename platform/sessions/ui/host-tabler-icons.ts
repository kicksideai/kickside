// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import type { Plugin } from 'vite'

const MODULE_ID = 'virtual:sessions-host-icons'

// Components mounted directly in the top-level Facade host document (outside
// the app.views:main iframe, where registerShellIcons runs). Their Iconify
// glyphs must be registered offline so the host never reaches api.iconify.design.
const HOST_COMPONENT_FILES = [
  'src/app/ArtifactPanel.vue',
  'src/app/ChatEmptyState.vue',
  'src/app/MessagesDrawer.vue',
]

// Icons the host chat wrapper chrome renders alongside the sessions components.
const HOST_CHROME_ICONS = ['x', 'chevron-down']

const TABLER_PATTERN = /\btabler:([a-z0-9-]+)\b/g

interface TablerJson {
  prefix: string
  width?: number
  height?: number
  icons: Record<string, Record<string, unknown>>
  aliases?: Record<string, { parent: string } & Record<string, unknown>>
}

function collectHostIcons(rootDir: string) {
  const names = new Set<string>(HOST_CHROME_ICONS)
  for (const rel of HOST_COMPONENT_FILES) {
    const source = readFileSync(resolve(rootDir, rel), 'utf8')
    for (const match of source.matchAll(TABLER_PATTERN)) {
      names.add(match[1])
    }
  }

  const tabler = createRequire(import.meta.url)('@iconify-json/tabler/icons.json') as TablerJson
  const icons: Record<string, Record<string, unknown>> = {}
  const aliases: Record<string, { parent: string } & Record<string, unknown>> = {}

  for (const name of [...names].sort()) {
    if (tabler.icons[name]) {
      icons[name] = tabler.icons[name]
      continue
    }
    const alias = tabler.aliases?.[name]
    if (alias && tabler.icons[alias.parent]) {
      aliases[name] = alias
      icons[alias.parent] = tabler.icons[alias.parent]
      continue
    }
    throw new Error(`Host component references unknown Tabler icon: tabler:${name}`)
  }

  return {
    prefix: 'tabler',
    width: tabler.width ?? 24,
    height: tabler.height ?? 24,
    icons,
    ...(Object.keys(aliases).length ? { aliases } : {}),
  }
}

export function sessionsHostIcons(rootDir: string = __dirname): Plugin {
  return {
    name: 'sessions-host-icons',
    resolveId: (id) => (id === MODULE_ID ? '\0' + MODULE_ID : undefined),
    load(id) {
      if (id !== '\0' + MODULE_ID) return undefined
      const subset = collectHostIcons(rootDir)
      return `export default ${JSON.stringify(subset)}`
    },
  }
}
