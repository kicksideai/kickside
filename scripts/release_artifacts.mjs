// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Native, exact-version artifact installs shared by release publication gates. */

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

export const DEFAULT_HUB_REGISTRY = 'https://hub.wippy.ai'

export function registryEnv(registry = DEFAULT_HUB_REGISTRY) {
  const env = { ...process.env, WIPPY_REGISTRY: registry }
  delete env.WIPPY_REGISTRY_URL
  return env
}

function cmpStr(a, b) {
  return a < b ? -1 : a > b ? 1 : 0
}

export function approvedManifest(repository, commit) {
  const key = 'Hub-Artifact-Manifest-SHA256'
  const message = execFileSync('git', ['show', '-s', '--format=%B', commit], { cwd: repository, encoding: 'utf8' })
  const mentions = message.match(new RegExp(`^${key}\\b.*$`, 'gim')) || []
  if (mentions.length === 0) return null
  const trailers = execFileSync('git', ['interpret-trailers', '--parse'], {
    cwd: repository,
    input: message,
    encoding: 'utf8',
  })
  const values = [...trailers.matchAll(new RegExp(`^${key}: ([0-9a-f]{64})$`, 'gim'))].map(m => m[1])
  if (mentions.length !== 1 || values.length !== 1) {
    throw new Error(`Expected one valid ${key} trailer on the release commit`)
  }
  return values[0].toLowerCase()
}

export function withPreparedArtifact(repository, mod, wippy, fn) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'kickside-release-pack-'))
  try {
    const lock = path.join(root, 'wippy.lock')
    fs.writeFileSync(lock, JSON.stringify({
      directories: { src: 'empty', modules: '.wippy' },
      modules: [{ name: mod.name, version: mod.version }],
    }))
    const config = path.join(root, '.wippy.yaml')
    fs.writeFileSync(config, JSON.stringify({
      version: '1.0',
      workspace: { replacements: { [mod.name]: path.join(repository, mod.path) } },
    }))
    const output = path.join(root, 'module.wapp')
    const args = ['pack', '--lock-file', lock, '--config', config, '--module', mod.name]
    for (const entry of mod.embed || []) args.push('--embed', entry)
    args.push(output)
    execFileSync(wippy, args, { cwd: repository, stdio: 'inherit' })
    return fn(output)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
}

export function companionModules(repository, paths) {
  if (!Array.isArray(paths) || paths.length === 0 || paths.some(p => typeof p !== 'string')) {
    throw new Error('Release Please must supply the released paths')
  }
  const catalog = JSON.parse(fs.readFileSync(path.join(repository, '.github/modules.json'), 'utf8')).modules
  const versions = JSON.parse(fs.readFileSync(path.join(repository, '.release-please-manifest.json'), 'utf8'))
  const uniquePaths = [...new Set(paths)].filter(p => p !== 'app').sort(cmpStr)
  return uniquePaths.map(p => {
    if (!Object.hasOwn(catalog, p)) throw new Error(`Unknown release module path: ${p}`)
    const mod = catalog[p]
    return { ...mod, path: p, name: `${mod.organization}/${mod.module}`, version: versions[p] }
  })
}

export function declaredDependencies(wippy, { source, module = null }) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'kickside-release-deps-'))
  try {
    const lock = path.join(root, 'wippy.lock')
    const config = path.join(root, '.wippy.yaml')
    const modules = []
    const replacements = {}
    let srcDir = source
    if (module !== null) {
      modules.push({ name: module.name, version: module.version })
      replacements[module.name] = source
      srcDir = path.join(root, 'empty')
      fs.mkdirSync(srcDir)
    }
    fs.writeFileSync(lock, JSON.stringify({
      directories: { src: srcDir, modules: path.join(root, '.wippy') },
      modules,
    }))
    fs.writeFileSync(config, JSON.stringify({
      version: '1.0',
      workspace: { replacements },
    }))
    const inspect = (...args) => JSON.parse(execFileSync(
      wippy,
      ['--config', config, 'registry', ...args, '--lock-file', lock, '--json'],
      { cwd: root, encoding: 'utf8' },
    ))
    const entries = inspect('list', '--kind', 'ns.dependency')
    return new Set(entries.map(entry => inspect('show', entry.id).data.component))
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
}

export function withInstalledArtifacts(modules, wippy, fn, { registry = DEFAULT_HUB_REGISTRY } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'kickside-release-artifacts-'))
  try {
    fs.mkdirSync(path.join(root, 'empty'))
    const lock = path.join(root, 'wippy.lock')
    const vendor = path.join(root, 'modules/vendor')
    fs.writeFileSync(lock, JSON.stringify({
      directories: { src: path.join(root, 'empty'), modules: path.join(root, 'modules') },
      modules: modules.map(item => ({ name: item.name, version: item.version })),
    }))
    const config = path.join(root, '.wippy.yaml')
    fs.writeFileSync(config, JSON.stringify({
      version: '1.0',
      registry: { dependency_lock_path: lock, dependency_vendor_dir: vendor },
      workspace: { include_host_dependencies: false },
    }))
    execFileSync(wippy, ['--config', config, 'install'], {
      cwd: root,
      env: registryEnv(registry),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    return fn(vendor)
  } finally {
    fs.rmSync(root, { recursive: true, force: true })
  }
}
