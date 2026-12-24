#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Print the `--ns` arguments that make `wippy lint` check what a module's own tree declares. */

import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadAll } from './yaml_safe.mjs'

const SKIPPED = new Set(['node_modules', '.wippy', '.git', 'ui'])

export function declaredNamespaces(moduleDir) {
  const root = path.resolve(moduleDir)
  const found = new Set()
  const visit = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (SKIPPED.has(entry.name)) continue
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        visit(full)
      } else if (entry.isFile() && entry.name.endsWith('.yaml')) {
        for (const doc of loadAll(fs.readFileSync(full, 'utf8'))) {
          if (doc && typeof doc === 'object' && !Array.isArray(doc) && Object.hasOwn(doc, 'entries') && typeof doc.namespace === 'string') {
            found.add(doc.namespace)
          }
        }
      }
    }
  }
  visit(root)
  return [...found].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))
}

function main() {
  const moduleDir = process.argv[2]
  if (!moduleDir) throw new Error('Usage: node scripts/lint_namespaces.mjs <module_dir>')
  console.log(declaredNamespaces(moduleDir).map(ns => `--ns ${ns}`).join(' '))
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main()
}
