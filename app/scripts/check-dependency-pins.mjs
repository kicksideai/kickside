#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Guard high-risk app dependency pins before boot or release.
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { parse } from 'yaml'

const FORBIDDEN_COMPONENTS = [
  'kickside/code-execution',
  'kickside/code_execution',
  'kickside/kb10',
  'kickside/knowledge',
  'kickside/orders',
  'kickside/pim',
  'kickside/products',
]
const NON_DEFAULT_ROOT_COMPONENTS = ['kickside/workflows']
const REQUIRED_AUTH_COMPONENTS = ['kickside/sso', 'kickside/sso-google']
// Doc2MD is supplied transitively by uploads. PDF rasterization is a capability plugin and therefore must be an
// explicit root.
const REQUIRED_CONVERTER_COMPONENTS = ['kickside/pdf2image']
const BOOTLOADER_OWNED_ENV = new Set(['ENCRYPTION_KEY'])
const EXACT_SEMVER = /^v?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/

const isMap = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const isFile = (path) => existsSync(path) && statSync(path).isFile()
const literal = (value) => value === null ? 'None' : `'${value}'`

function loadYaml(path) {
  let data
  try {
    data = parse(readFileSync(path, 'utf8'), { version: '1.1' })
  } catch (error) {
    throw new Error(`failed to parse ${path}: ${error.message}`)
  }
  if (!isMap(data)) throw new Error(`${path} must contain a YAML map`)
  return data
}

export function dependencyComponents(indexPath) {
  const components = new Map()
  for (const entry of loadYaml(indexPath).entries ?? []) {
    if (!isMap(entry) || entry.kind !== 'ns.dependency') continue
    const { component, version } = entry
    if (typeof component === 'string' && component) {
      components.set(component, typeof version === 'string' ? version : null)
    }
  }
  return components
}

function lockModules(lockPath) {
  const rows = loadYaml(lockPath).modules ?? []
  return new Set(rows.filter((row) => isMap(row) && typeof row.name === 'string' && row.name).map((row) => row.name))
}

function lockReplacements(lockPath) {
  const { replacements } = loadYaml(lockPath)
  return Boolean(replacements && Object.keys(replacements).length)
}

function privateOrganizations(root) {
  const path = join(root, 'release', 'private-orgs.txt')
  if (!isFile(path)) return new Set()
  return new Set(readFileSync(path, 'utf8').split('\n').map((line) => line.split('#')[0].trim()).filter(Boolean))
}

export function check(indexPath, lockPath, envIndexPath, privateOrgs = new Set()) {
  const roots = dependencyComponents(indexPath)
  const hasLock = isFile(lockPath)
  const modules = hasLock ? lockModules(lockPath) : new Set()
  const errors = []

  for (const entry of loadYaml(envIndexPath).entries ?? []) {
    if (isMap(entry) && entry.kind === 'env.variable' && BOOTLOADER_OWNED_ENV.has(entry.variable)) {
      errors.push(`bootloader-owned environment variable must not be redeclared in ${envIndexPath}: ${entry.variable}`)
    }
  }

  const onboarding = roots.has('kickside/agent-onboarding')
  for (const component of FORBIDDEN_COMPONENTS) {
    if (onboarding && component === 'kickside/knowledge') continue
    if (roots.has(component)) errors.push(`forbidden root dependency in ${indexPath}: ${component}`)
    if (modules.has(component)) errors.push(`forbidden module in ${lockPath}: ${component}`)
  }

  const names = [...roots.keys()].sort()
  const organization = (component) => component.split('/')[0]
  for (const component of names) {
    if (privateOrgs.has(organization(component))) {
      errors.push(`private-organization package must not be a default root dependency in ${indexPath}: ${component}`)
    }
  }
  for (const component of [...modules].sort()) {
    if (privateOrgs.has(organization(component))) {
      errors.push(`private-organization package must not be present in the default app lock ${lockPath}: ${component}`)
    }
  }

  for (const component of NON_DEFAULT_ROOT_COMPONENTS) {
    if (roots.has(component)) {
      errors.push(`optional module must not be a default root dependency in ${indexPath}: ${component}`)
    }
  }

  for (const component of names) {
    const version = roots.get(component)
    if (version === null || !version.trim()) {
      errors.push(`root dependency version must be a non-empty range: ${component} has ${literal(version)}`)
    } else if (EXACT_SEMVER.test(version.trim())) {
      errors.push(`root dependency must not use a concrete version: ${component} has ${literal(version)}`)
    }
  }

  if (hasLock) {
    const missing = names.filter((component) => !modules.has(component))
    if (missing.length) errors.push(`lock is missing declared roots: ${missing.join(', ')}`)
  }
  const missingAuth = REQUIRED_AUTH_COMPONENTS.filter((component) => !roots.has(component))
  if (missingAuth.length) errors.push(`default authentication roots are missing: ${missingAuth.join(', ')}`)
  const missingConverters = REQUIRED_CONVERTER_COMPONENTS.filter((component) => !roots.has(component))
  if (missingConverters.length) errors.push(`default converter roots are missing: ${missingConverters.join(', ')}`)
  if (hasLock && lockReplacements(lockPath)) errors.push(`application lock must not contain replacements: ${lockPath}`)

  return errors
}

function main() {
  const { values } = parseArgs({
    options: {
      'app-dir': { type: 'string', default: '.' },
      'deps-index': { type: 'string', default: 'src/app/deps/_index.yaml' },
      'lock-file': { type: 'string', default: 'wippy.lock' },
      'env-index': { type: 'string', default: 'src/app/env/_index.yaml' },
    },
  })
  const appDir = realpathSync(resolve(values['app-dir']))
  const errors = check(
    resolve(appDir, values['deps-index']),
    resolve(appDir, values['lock-file']),
    resolve(appDir, values['env-index']),
    privateOrganizations(dirname(appDir)),
  )
  if (errors.length) {
    console.error('dependency pin check failed:')
    for (const error of errors) console.error(`  ${error}`)
    process.exitCode = 1
  }
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) main()
