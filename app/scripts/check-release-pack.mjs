// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The application pack is the same for the same source, and it carries the declared start profiles.
// check-release-pack.mjs <version>  (WIPPY names the runtime)
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const app = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const version = process.argv[2]
if (!version) throw new Error('usage: check-release-pack.mjs <version>')
const work = mkdtempSync(join(tmpdir(), 'release-pack-'))

function source(name) {
  const tree = join(work, name)
  cpSync(app, tree, { recursive: true, filter: (path) => !['node_modules', '.wippy'].includes(basename(path)) })
  return tree
}

function digest(tree) {
  const output = execFileSync(process.env.WIPPY ?? 'wippy', ['publish', '--config', '.', '--version', version, '--dry-run', '--embed', 'app:app_fs'],
    { cwd: tree, encoding: 'utf8', env: { ...process.env, TMPDIR: work } })
  const found = /Digest: sha256:([0-9a-f]{64})/.exec(output)
  if (!found) throw new Error(`the dry run names no pack digest:\n${output}`)
  return found[1]
}

try {
  const first = digest(source('first'))
  const second = digest(source('second'))
  if (first !== second) throw new Error(`the same source packs twice with different digests: ${first} and ${second}`)

  const changed = source('changed-profile')
  const config = join(changed, '.wippy.yaml')
  const text = readFileSync(config, 'utf8')
  const edited = text.replace(/^( {2}silent:\n {4}logmanager:\n {6}stream_to_events: )false$/m, '$1true')
  if (edited === text) throw new Error('.wippy.yaml declares no silent profile that turns event streaming off')
  writeFileSync(config, edited)
  if (digest(changed) === first) throw new Error('the pack does not carry the start profiles: a changed profile leaves it the same')
  console.log(`release pack ${version}: sha256:${first}, reproducible, carries the start profiles`)
} finally {
  rmSync(work, { recursive: true, force: true })
}
