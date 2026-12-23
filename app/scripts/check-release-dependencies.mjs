#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Require co-released module artifacts before application publication. */

import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { companionModules, withInstalledArtifacts } from '../../scripts/release_artifacts.mjs'

export function check(repository, paths, wippy) {
  const modules = companionModules(repository, paths)
  if (modules.length === 0) {
    console.log('No companion modules in this release')
    return
  }
  try {
    withInstalledArtifacts(modules, wippy, () => {})
    console.log(`Verified ${modules.length} companion module artifacts`)
  } catch (err) {
    if (err.stdout) process.stderr.write(String(err.stdout))
    if (err.stderr) process.stderr.write(String(err.stderr))
    throw err
  }
}

function main() {
  let repository = null
  let wippy = 'wippy'
  const args = process.argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--repository' && args[i + 1]) repository = args[++i]
    else if (args[i] === '--wippy' && args[i + 1]) wippy = args[++i]
    else throw new Error(`Unknown argument: ${args[i]}`)
  }
  if (!repository) throw new Error('Usage: node app/scripts/check-release-dependencies.mjs --repository DIR [--wippy BIN]')
  check(path.resolve(repository), JSON.parse(process.env.RELEASE_PATHS_JSON), wippy)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main()
}
