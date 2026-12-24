// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// YAML for the repository checks, from the application's dependency (npm ci --prefix app).
import { createRequire } from 'node:module'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const { parseAllDocuments, stringify } = createRequire(new URL('../app/package.json', import.meta.url))('yaml')

export { stringify }

export function loadAll(source) {
  return [...parseAllDocuments(source, { version: '1.1' })].map((document) => {
    if (document.errors.length) throw document.errors[0]
    return document.toJS()
  })
}

export function load(source) {
  const documents = loadAll(source)
  if (documents.length > 1) throw new Error('expected a single YAML document')
  return documents[0] ?? null
}

export const loadFile = (path) => load(readFileSync(path, 'utf8'))

// Files under a directory, without entering symlinked directories or the named ones.
export function files(directory, accept, skipped = new Set()) {
  const found = []
  const visit = (current) => {
    for (const item of readdirSync(current, { withFileTypes: true })) {
      if (skipped.has(item.name)) continue
      const path = join(current, item.name)
      if (item.isDirectory()) visit(path)
      else if (accept(item.name) && !(item.isSymbolicLink() && statSync(path).isDirectory())) found.push(path)
    }
  }
  visit(directory)
  return found.sort()
}
