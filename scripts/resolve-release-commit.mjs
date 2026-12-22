#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Resolve the single commit tagged by a Release Please release cohort. */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { approvedManifest } from './release_artifacts.mjs'

export function releasedCommit(repository, outputs) {
  const paths = JSON.parse(outputs.paths_released)
  if (!Array.isArray(paths) || paths.length === 0 || paths.some(p => typeof p !== 'string')) {
    throw new Error('Release Please must supply the released paths')
  }
  const commits = new Set()
  for (const p of paths) {
    const key = `${p}--tag_name`
    if (!Object.hasOwn(outputs, key)) throw new Error(`Missing output: ${key}`)
    const tag = outputs[key]
    const commit = execFileSync(
      'git',
      ['rev-parse', '--verify', `refs/tags/${tag}^{commit}`],
      { cwd: repository, encoding: 'utf8' },
    ).trim()
    commits.add(commit)
  }
  if (commits.size !== 1) {
    throw new Error('Released tags must point to one commit')
  }
  return [...commits][0]
}

function main() {
  let repository = null
  let requireHosted = false
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--repository' && args[i + 1]) repository = args[++i]
    else if (args[i] === '--require-hosted') requireHosted = true
    else throw new Error(`Unknown argument: ${args[i]}`)
  }
  if (!repository) throw new Error('Usage: node scripts/resolve-release-commit.mjs --repository DIR [--require-hosted]')
  const resolved = path.resolve(repository)
  if (requireHosted) {
    if (approvedManifest(resolved, 'HEAD')) {
      process.stderr.write('This release requires qualified publication with --evidence\n')
      process.exit(1)
    }
    return
  }
  const commit = releasedCommit(resolved, JSON.parse(process.env.RELEASE_OUTPUTS_JSON))
  const publication = approvedManifest(resolved, commit) ? 'qualified' : 'hosted'
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `released_commit=${commit}\npublication=${publication}\n`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main()
  } catch (err) {
    process.stderr.write(`${err.stderr || ''}${err.message}\n`)
    process.exit(1)
  }
}
