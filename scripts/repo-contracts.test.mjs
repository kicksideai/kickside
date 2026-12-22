// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, lstatSync, mkdtempSync, readFileSync, realpathSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SKIP_DIRS = new Set(['.git', '.wippy', 'node_modules'])

function read(rel) {
  return readFileSync(join(ROOT, rel), 'utf8')
}

function walk(relDir, predicate, { skipTests = false } = {}) {
  const start = join(ROOT, relDir)
  if (!existsSync(start)) return []
  const out = []
  function visit(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (SKIP_DIRS.has(entry.name)) continue
      if (skipTests && (entry.name === 'test' || entry.name === 'tests')) continue
      const full = join(dir, entry.name)
      const rel = full.slice(ROOT.length + 1)
      if (entry.isDirectory()) visit(full)
      else if (!predicate || predicate(rel)) out.push(rel)
    }
  }
  visit(start)
  return out.sort()
}

function parseSemverFloor(raw) {
  const match = String(raw ?? '').trim().match(/^>=\s*v?(\d+)\.(\d+)\.(\d+)$/)
  assert.ok(match, `expected >=X.Y.Z floor, got ${raw}`)
  return match.slice(1).map(Number)
}

function atLeast(actual, min) {
  for (let i = 0; i < 3; i++) {
    if (actual[i] !== min[i]) return actual[i] > min[i]
  }
  return true
}

test('security module declares required dependency version floors', () => {
  const text = read('platform/security/src/_index.yaml')
  const required = [
    ['dep.kickside.contract', 'kickside/contract', [0, 3, 10]],
    ['dep.kickside.execution', 'kickside/execution', [0, 2, 9]],
  ]
  for (const [name, component, min] of required) {
    const escaped = name.replace(/\./g, '\\.')
    const block = text.match(new RegExp(`- name:\\s*${escaped}\\n([\\s\\S]*?)(?=\\n  - name:|\\n#|$)`))
    assert.ok(block, `missing ${name} in platform/security/src/_index.yaml`)
    assert.match(block[1], new RegExp(`component:\\s*${component.replace('/', '\\/')}`))
    const versionMatch = block[1].match(/version:\s*['"]?([^'"\n]+)['"]?/)
    assert.ok(versionMatch, `missing version on ${name}`)
    assert.ok(atLeast(parseSemverFloor(versionMatch[1]), min), `${name} floor ${versionMatch[1]} is below ${min.join('.')}`)
  }
})

test('allow policies avoid uncataloged pattern-matching conditions', () => {
  const allowlisted = new Set([
    'app/src/app/security/registry/user_runtime_policies/_index.yaml:141',
  ])
  const unexpected = []
  for (const root of ['core', 'platform', 'app/src']) {
    for (const file of walk(root, p => p.endsWith('.yaml'), { skipTests: true })) {
      const text = read(file)
      if (!text.includes('security.policy')) continue
      const lines = text.split('\n')
      let effect = null
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        if (/^\s*-\s*name:/.test(line)) effect = null
        const eff = line.match(/^\s*effect:\s*['"]?(allow|deny)['"]?\s*$/)
        if (eff) effect = eff[1]
        if (/^\s*operator:\s*['"]?(matches|starts_with|ends_with|contains)['"]?\s*$/.test(line) && effect === 'allow') {
          const ref = `${file}:${i + 1}`
          if (!allowlisted.has(ref)) unexpected.push(`${ref}: ${line.trim()}`)
        }
      }
    }
  }
  assert.deepEqual(unexpected, [])
})

test('encryption key reads stay inside owning module files', () => {
  const directKeyReaders = []
  const loadKeyCallers = []
  for (const root of ['core', 'platform', 'app/src']) {
    for (const file of walk(root, p => p.endsWith('.lua') && !p.endsWith('_test.lua'), { skipTests: true })) {
      const text = read(file)
      if (/env\.get\(\s*['"]ENCRYPTION_KEY['"]\s*\)/.test(text)) directKeyReaders.push(file)
      if (/\.load_key\(/.test(text) && !text.includes('function M.load_key(')) loadKeyCallers.push(file)
    }
  }
  assert.deepEqual(directKeyReaders, ['app/src/app/security/validate_encryption_key.lua'])
  assert.deepEqual(loadKeyCallers, [
    'core/component/src/secrets_cipher.lua',
    'platform/models/src/persist/secrets.lua',
    'platform/oauth/src/persist/oauth_repo_support.lua',
    'platform/settings/src/secrets.lua',
    'platform/uploads/src/migrations/10_callback_workload_identity.lua',
    'platform/uploads/src/persist/upload_tokens.lua',
  ])
  const client = read('platform/uploads/src/persist/upload_tokens_client.lua')
  assert.doesNotMatch(client, /\benv\.get\b|\bcrypto\./)
  for (const [method, target] of [
    ['pack', 'kickside.uploads.persist:token_pack'],
    ['unpack', 'kickside.uploads.persist:token_unpack'],
    ['pack_read', 'kickside.uploads.tokens:pack_read'],
    ['unpack_read', 'kickside.uploads.persist:token_unpack_read'],
  ]) {
    assert.ok(client.includes(`function M.${method}(`), `missing upload_tokens_client.${method}`)
    assert.ok(client.includes(`funcs.call("${target}"`), `missing delegation to ${target}`)
  }
})

test('modules.json declares every sqlite and postgres harness profile', () => {
  const plan = JSON.parse(read('.github/modules.json'))
  const missing = []
  for (const mod of Object.values(plan.modules)) {
    if (!mod.targets?.includes('test') || !mod.harness) continue
    const cfg = join(mod.path, mod.harness, '.wippy.yaml')
    if (!existsSync(join(ROOT, cfg))) continue
    const text = read(cfg)
    const declared = new Set(mod.profiles ?? [])
    for (const profile of ['sqlite', 'postgres']) {
      if (new RegExp(`^  ${profile}:`, 'm').test(text) && !declared.has(profile)) {
        missing.push(`${mod.organization}/${mod.module}: ${profile}`)
      }
    }
  }
  assert.deepEqual(missing, [])
})

test('release workflow pins external actions and matches app manifest version', () => {
  const release = read('.github/workflows/release.yml')
  const uses = [...release.matchAll(/uses:\s*([^\s]+)/g)].map(m => m[1])
  assert.ok(uses.length > 0)
  for (const ref of uses) {
    if (ref.startsWith('./')) continue
    assert.match(ref, /@[0-9a-f]{40}$/, `unpinned action in release.yml: ${ref}`)
  }
  assert.match(release, /persist-credentials:\s*false/)
  const manifest = JSON.parse(read('.release-please-manifest.json'))
  assert.equal(read('app/version.txt').trim(), manifest.app)
})

test('application does not replace wippy/facade locally', () => {
  assert.doesNotMatch(read('app/.wippy.yaml'), /wippy\/facade/)
  const replacements = join(ROOT, 'app/replacements')
  const facadeDirs = existsSync(replacements)
    ? readdirSync(replacements).filter(name => name.includes('facade'))
    : []
  assert.deepEqual(facadeDirs, [])
})

test('wire-ui-kit leaves an invalid package.json unchanged and make.ps1 matches Makefile', (t) => {
  const dir = mkdtempSync(join(ROOT, '.ui-kit-manifest-check-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  const pkgPath = join(dir, 'package.json')
  const invalid = JSON.stringify({ name: 'fixture', dependencies: {} }, null, 2)
  writeFileSync(pkgPath, invalid)
  assert.throws(() => {
    execFileSync(process.execPath, [join(ROOT, 'scripts/wire-ui-kit.mjs')], { cwd: dir, stdio: 'pipe' })
  })
  assert.equal(readFileSync(pkgPath, 'utf8'), invalid)

  const makefile = read('Makefile')
  const ps1 = read('make.ps1')
  assert.match(makefile, /^FE_MODULES\s*:=\s*app-main plugin-template \$\(patsubst platform\/%\/ui\/package\.json,%,\$\(wildcard platform\/\*\/ui\/package\.json\)\)/m)
  assert.match(ps1, /\$mods\s*=\s*@\('app-main',\s*'plugin-template'\)/)
  assert.match(ps1, /ui\/package\.json/)
})

test('fault-injection harness fixtures remain symlinks to src and stay registered', () => {
  const sources = {
    'core/component': {
      'access_subject_native_source.lua': 'persist/access_subjects.lua',
      'context_storage_native_source.lua': 'persist/context_ops.lua',
      'declaration_serial_native_source.lua': 'persist/declaration_ops.lua',
      'identity_prepare_native_source.lua': 'persist/context_ops.lua',
      'identity_read_cleanup_source.lua': 'identity_access.lua',
      'identity_replay_native_source.lua': 'persist/context_ops.lua',
      'metadata_retry_source.lua': 'meta_service.lua',
      'metadata_tx_command.lua': 'command.lua',
      'metadata_tx_source.lua': 'meta_service.lua',
      'notification_access_source.lua': 'meta_service.lua',
      'placement_retry_source.lua': 'binding/set_placement_func.lua',
      'placement_tx_source.lua': 'binding/set_placement_func.lua',
      'reader_native_source.lua': 'persist/component_reader.lua',
      'update_retry_source.lua': 'binding/update_component_func.lua',
      'update_tx_source.lua': 'binding/update_component_func.lua',
    },
    'core/jobs': {
      'cancellation_native_source.lua': 'persist/lifecycle_cancel.lua',
      'enqueue_native_source.lua': 'persist/lifecycle_enqueue.lua',
      'lease_status_native_source.lua': 'persist/lease_status.lua',
      'retention_native_source.lua': 'persist/retention.lua',
      'row_bytes_native_source.lua': 'persist/row_bytes.lua',
      'row_mutations_native_source.lua': 'persist/row_mutations.lua',
      'slot_purge_native_source.lua': 'persist/slot_purge.lua',
      'thread_cleanup_native_source.lua': 'persist/thread_teardown.lua',
    },
  }
  for (const [mod, map] of Object.entries(sources)) {
    const registered = new Set()
    for (const index of walk(`${mod}/test/src`, p => p.endsWith('_index.yaml'))) {
      for (const m of read(index).matchAll(/source:\s*file:\/\/([^\s'"#]+)/g)) {
        registered.add(resolve(ROOT, dirname(index), m[1]))
      }
    }
    for (const [fixture, canonical] of Object.entries(map)) {
      const fixturePath = join(ROOT, mod, 'test/src', fixture)
      const canonicalPath = join(ROOT, mod, 'src', canonical)
      assert.ok(lstatSync(fixturePath).isSymbolicLink(), `${mod}/test/src/${fixture} must be a symlink`)
      assert.equal(realpathSync(fixturePath), realpathSync(canonicalPath), `${mod}/test/src/${fixture} target mismatch`)
      assert.ok(registered.has(fixturePath), `${mod}/test/src/${fixture} must be registered in test/src/**/_index.yaml`)
    }
  }
})

test('core modules declare no dependencies on platform modules', () => {
  const violations = []
  for (const file of walk('core', p => p.endsWith('.yaml'), { skipTests: true })) {
    const text = read(file)
    if (!text.includes('kind: ns.dependency')) continue
    for (const m of text.matchAll(/component:\s*['"]?(kickside\/[a-z0-9-]+)['"]?/g)) {
      const mod = m[1].split('/')[1]
      if (existsSync(join(ROOT, 'platform', mod))) violations.push(`${file} -> ${m[1]}`)
    }
  }
  assert.deepEqual(violations, [])
})

test('login template and facade CSS reference no external origins', () => {
  for (const file of ['app/src/app/login/login.jet', 'app/static/custom-css.facade.generated.css']) {
    const urls = read(file).match(/https?:\/\/[^\s"'`)>]+/g) ?? []
    assert.deepEqual(urls, [], `unexpected remote URLs in ${file}: ${urls.join(', ')}`)
  }
})

test('product sources contain no local home directory paths', () => {
  const hits = []
  for (const root of ['core', 'platform', 'app/src']) {
    for (const file of walk(root, p => /\.(lua|yaml|yml|ts|js|mjs|vue|css|jet)$/.test(p) && !p.includes('/static/'), { skipTests: true })) {
      if (/\/home\/[a-z0-9._-]+\//i.test(read(file))) hits.push(file)
    }
  }
  assert.deepEqual(hits, [])
})

test('login page routes through app:web without /api/public/login references', () => {
  const appManifest = read('app/src/app/_index.yaml')
  const loginManifest = read('app/src/app/login/_index.yaml')
  const deps = read('app/src/app/deps/_index.yaml')
  const loginJet = read('app/src/app/login/login.jet')
  const seo = read('app/src/app/seo/serve.lua')

  const webRouter = appManifest.match(/-\s+name:\s+web\n([\s\S]*?)(?=\n  -\s+name:|\n#|$)/)
  assert.ok(webRouter, 'missing web router in app/src/app/_index.yaml')
  assert.match(webRouter[1], /kind:\s*http\.router/)
  assert.match(webRouter[1], /server:\s*gateway/)
  assert.doesNotMatch(webRouter[1], /^\s+prefix:/m)

  const loginEndpoint = loginManifest.match(/-\s+name:\s+endpoint\n([\s\S]*?)(?=\n  -\s+name:|\n#|$)/)
  assert.ok(loginEndpoint, 'missing login endpoint in app/src/app/login/_index.yaml')
  assert.match(loginEndpoint[1], /kind:\s*http\.endpoint/)
  assert.match(loginEndpoint[1], /router:\s*app:web/)
  assert.match(loginEndpoint[1], /method:\s*GET/)
  assert.match(loginEndpoint[1], /path:\s*\/login\b/)
  assert.doesNotMatch(loginManifest, /router:\s*app:api\.public/)

  assert.match(deps, /name:\s*login_path[\s\S]{0,40}value:\s*\/login\b/)
  assert.ok(loginJet.includes('encodeURIComponent("/login")'), 'login.jet must keep /login redirect')
  assert.ok(seo.includes('[Sign in](/login)'), 'seo/serve.lua must link to /login')
  assert.doesNotMatch(`${deps}\n${loginJet}\n${seo}`, /\/api\/public\/login/)
})

test('application postgres profiles configure postgres registry history', () => {
  const cfg = read('app/.wippy.yaml')
  assert.match(cfg, /^registry:\n[\s\S]*?^  history_type: sqlite$/m)
  for (const profile of ['postgres', 'postgres_large', 'postgres_enterprise']) {
    const block = cfg.match(new RegExp(`^  ${profile}:\\n([\\s\\S]*?)(?=^  [a-z_]+:|^workspace:)`, 'm'))
    assert.ok(block, `missing profile ${profile} in app/.wippy.yaml`)
    assert.match(block[1], /^    registry:\n      history_type: postgres\n      history_dsn: \$\{postgres_history_dsn\}\n      history_schema: \$\{postgres_history_schema\}$/m)
  }
})

test('every module in the application lock names its published artifact', () => {
  const rows = read('app/wippy.lock').split(/^\s*- name:\s*/m).slice(1)
  assert.ok(rows.length > 0, 'app/wippy.lock names no modules')
  const unpinned = rows.filter(row => !/^\s+hash:\s*['"]?[0-9a-f]{64}['"]?\s*$/m.test(row)).map(row => row.split('\n')[0].trim())
  assert.deepEqual(unpinned, [])
})

// Names the modules that the declarations below a directory depend on.
function declaredDependencies(relDir, options) {
  const found = new Set()
  for (const file of walk(relDir, p => /\.ya?ml$/.test(p) && !p.includes('/static/'), options)) {
    for (const entry of read(file).split(/^\s*-\s+(?=\{|name:|kind:)/m).slice(1)) {
      if (!/\bkind:\s*['"]?ns\.dependency\b/.test(entry)) continue
      const component = entry.match(/\bcomponent:\s*['"]?([\w-]+\/[\w-]+)/)
      if (component) found.add(component[1])
    }
  }
  return found
}

function moduleName(relDir) {
  const manifest = join(relDir, 'wippy.yaml')
  if (!existsSync(join(ROOT, manifest))) return null
  const field = name => read(manifest).match(new RegExp(`^${name}:\\s*['"]?([\\w-]+)`, 'm'))?.[1]
  return `${field('organization')}/${field('module')}`
}

test('every module harness takes the modules of this repository from their sources', () => {
  const modules = new Map()
  for (const group of ['core', 'platform']) {
    for (const directory of readdirSync(join(ROOT, group))) {
      const name = moduleName(join(group, directory))
      if (name) modules.set(name, join(group, directory))
    }
  }
  const needs = new Map([...modules].map(([name, path]) => [name, declaredDependencies(join(path, 'src'))]))
  const problems = []
  let harnesses = 0
  for (const path of modules.values()) {
    for (const config of walk(path, p => p.endsWith('/.wippy.yaml'))) {
      const harness = dirname(config)
      const manifest = join(ROOT, harness, 'wippy.yaml')
      if (harness === path || !existsSync(manifest) || !/^type:\s*application/m.test(readFileSync(manifest, 'utf8'))) continue
      harnesses += 1
      const replaced = new Map()
      const block = read(config).match(/^workspace:\n(?:[ \t]*#.*\n)*  replacements:\n((?:[ \t]+.*\n|\n)*)/m)?.[1] ?? ''
      for (const row of block.matchAll(/^ {4}['"]?([\w-]+\/[\w-]+)['"]?:\s*['"]?([^\s'"#]+)/gm)) replaced.set(row[1], row[2])
      const lock = existsSync(join(ROOT, harness, 'wippy.lock')) ? read(join(harness, 'wippy.lock')).split(/^\s*- name:\s*/m).slice(1) : []
      const fromHub = new Set(lock.filter(row => /^\s+hash:/m.test(row)).map(row => row.split('\n')[0].trim().replace(/['"]/g, '')))
      const source = read(join(harness, 'wippy.yaml')).match(/^directories:\n(?:[ \t]+.*\n)*?[ \t]+src:\s*(\S+)/m)?.[1]
        ?? (existsSync(join(ROOT, harness, 'src')) ? 'src' : '.')
      const pending = [...declaredDependencies(join(harness, source))]
      const seen = new Set()
      while (pending.length > 0) {
        const name = pending.pop()
        if (seen.has(name) || !modules.has(name)) continue
        seen.add(name)
        const target = replaced.get(name)
        if (!target) problems.push(`${harness}: ${name} has no replacement`)
        else if (moduleName(join(harness, target)) !== name) problems.push(`${harness}: the replacement of ${name} is another module`)
        if (fromHub.has(name)) problems.push(`${harness}: the lock takes ${name} from the Hub`)
        pending.push(...needs.get(name))
      }
    }
  }
  assert.ok(harnesses > 20, `only ${harnesses} harnesses found`)
  assert.deepEqual(problems, [])
})

test('the application is published only as its released version', () => {
  const make = args => spawnSync('make', ['-C', join(ROOT, 'app'), '-o', 'release-build', 'release-publish', 'WIPPY=true', ...args], { encoding: 'utf8' })
  const refused = make(['VERSION=0.0.1'])
  assert.notEqual(refused.status, 0)
  assert.match(refused.stderr, /Use the Release Please application version/)

  const version = read('app/version.txt').trim()
  const steps = make(['-n']).stdout.split('\n').filter(line => line.trim() !== '')
  const position = text => steps.findIndex(line => line.includes(text))
  assert.ok(position(`kickside-v${version}^{commit}`) >= 0, 'the release tag is compared')
  assert.ok(position('resolve-release-commit.py --repository .. --require-hosted') > position(`kickside-v${version}^{commit}`))
  assert.equal(steps.findIndex(line => line.startsWith('true publish')), position('resolve-release-commit.py') + 1)
  assert.match(steps[position('resolve-release-commit.py') + 1],
    new RegExp(`^true publish --config \\. --version "${version.replaceAll('.', '\\.')}" --registry "https://hub\\.wippy\\.ai" --embed app:app_fs$`))
})
