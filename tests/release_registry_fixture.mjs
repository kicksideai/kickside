// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Wippy subprocess fixture used by hosted and qualified release tests. */

export const FAKE_WIPPY = `#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const args = process.argv.slice(2)
const state = process.env.RELEASE_TEST_STATE
const option = name => args[args.indexOf(name) + 1]
const record = value => fs.appendFileSync(path.join(state, 'events'), JSON.stringify(value) + '\\n')

if (args.includes('registry')) {
  if (process.env.RELEASE_TEST_REGISTRY_ERROR) process.exit(1)
  const cfg = JSON.parse(fs.readFileSync(option('--config'), 'utf8'))
  const lock = JSON.parse(fs.readFileSync(option('--lock-file'), 'utf8'))
  const replacements = cfg.workspace.replacements
  const replValues = Object.values(replacements)
  let deps
  if (replValues.length > 0) {
    deps = JSON.parse(fs.readFileSync(path.join(replValues[0], 'module.json'), 'utf8')).dependencies || []
  } else {
    deps = JSON.parse(fs.readFileSync(path.join(lock.directories.src, 'dependencies.json'), 'utf8'))
  }
  if (args.includes('list')) {
    console.log(JSON.stringify(deps.map((_, index) => ({ id: 'fixture:dep.' + index }))))
  } else {
    const index = Number.parseInt(option('show').split('.').pop(), 10)
    console.log(JSON.stringify({ data: { component: deps[index] } }))
  }
  process.exit(0)
}

if (args.includes('install')) {
  if (process.env.RELEASE_TEST_INSTALL_ERROR) {
    process.stderr.write('registry authorization failed\\n')
    process.exit(1)
  }
  const cfg = JSON.parse(fs.readFileSync(option('--config'), 'utf8'))
  const lock = JSON.parse(fs.readFileSync(cfg.registry.dependency_lock_path, 'utf8'))
  for (const item of lock.modules) {
    const { name, version } = item
    const stored = path.join(state, name.replaceAll('/', '-') + '-' + version)
    if (!fs.existsSync(stored)) {
      process.stderr.write(\`failed to download module: \${name}@\${version}: module not found\\n\`)
      process.exit(1)
    }
    const [organization, mod] = name.split('/')
    const output = path.join(cfg.registry.dependency_vendor_dir, organization, mod + '-' + version + '.wapp')
    fs.mkdirSync(path.dirname(output), { recursive: true })
    fs.copyFileSync(stored, output)
  }
  record({ step: 'install', envRegistry: process.env.WIPPY_REGISTRY || null, envRegistryUrl: process.env.WIPPY_REGISTRY_URL || null })
  process.exit(0)
}

if (args.includes('pack')) {
  if (process.env.RELEASE_TEST_VERIFY_ARCHIVE) throw new Error('must reuse the qualified archive')
  const cfg = JSON.parse(fs.readFileSync(option('--config'), 'utf8'))
  const name = option('--module')
  const directory = cfg.workspace.replacements[name]
  const item = JSON.parse(fs.readFileSync(path.join(directory, 'module.json'), 'utf8'))
  if (item.build && !fs.existsSync(path.join(directory, 'built'))) throw new Error('frontend was not built')
  const lock = JSON.parse(fs.readFileSync(option('--lock-file'), 'utf8'))
  const payload = JSON.stringify({ name, version: lock.modules[0].version, envelope: 'module-pack' })
  fs.writeFileSync(args[args.length - 1], payload)
  record({ step: 'pack', name: item.name })
  process.exit(0)
}

if (!args.includes('--wapp')) throw new Error('publication must use the prepared artifact')
if (!args.includes('--registry')) throw new Error('publication must specify --registry')
const registry = option('--registry')
let payload = fs.readFileSync(option('--wapp'))
const item = JSON.parse(payload.toString('utf8'))
if (item.version !== option('--version')) throw new Error('wrong version')
if (process.env.RELEASE_TEST_FAIL_UPLOAD === item.name) {
  process.stderr.write('transient upload failure\\n')
  process.exit(1)
}
const stored = path.join(state, item.name.replaceAll('/', '-') + '-' + item.version)
if (fs.existsSync(stored)) throw new Error('immutable version already exists')
if (process.env.RELEASE_TEST_CORRUPT_UPLOAD) payload = Buffer.concat([payload, Buffer.from('changed in transit')])
fs.writeFileSync(stored, payload)
record({ step: 'publish', name: item.name, registry, envRegistry: process.env.WIPPY_REGISTRY || null, envRegistryUrl: process.env.WIPPY_REGISTRY_URL || null })
`
