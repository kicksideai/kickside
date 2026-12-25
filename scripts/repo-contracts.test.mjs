// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkRepoModuleReadmes, validateModuleReadme } from './module-readmes.mjs'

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
    'app/src/app/security/registry/user_runtime_policies/_index.yaml:180',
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
  assert.ok(position('resolve-release-commit.mjs --repository .. --require-hosted') > position(`kickside-v${version}^{commit}`))
  assert.equal(steps.findIndex(line => line.startsWith('true publish')), position('resolve-release-commit.mjs') + 1)
  assert.match(steps[position('resolve-release-commit.mjs') + 1],
    new RegExp(`^true publish --config \\. --version "${version.replaceAll('.', '\\.')}" --registry "https://hub\\.wippy\\.ai" --embed app:app_fs$`))
})

// ---- Minimal dependency-free YAML parser for Wippy manifests, configs, and _index.yaml ----
function stripYamlComment(line) {
  let quote = null
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i += 1; continue }
      if (quote === "'" && ch === "'" && line[i + 1] === "'") { i += 1; continue }
      if (ch === quote) quote = null
    } else if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '#' && (i === 0 || /\s/.test(line[i - 1]))) {
      return line.slice(0, i)
    }
  }
  return line
}

function unquoteScalar(raw) {
  const s = raw.trim()
  if (s === '' || s === 'null' || s === '~') return null
  if (s === 'true') return true
  if (s === 'false') return false
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) {
    return s.slice(1, -1).replace(/''/g, "'")
  }
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    try { return JSON.parse(s) } catch { return s.slice(1, -1) }
  }
  if (/^-?\d+(?:\.\d+)?$/.test(s)) return Number(s)
  return s
}

function splitTopLevel(text, sep) {
  const parts = []
  let depth = 0
  let quote = null
  let start = 0
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i += 1; continue }
      if (quote === "'" && ch === "'" && text[i + 1] === "'") { i += 1; continue }
      if (ch === quote) quote = null
    } else if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '{' || ch === '[') {
      depth += 1
    } else if (ch === '}' || ch === ']') {
      depth -= 1
    } else if (ch === sep && depth === 0) {
      parts.push(text.slice(start, i))
      start = i + 1
    }
  }
  parts.push(text.slice(start))
  return parts
}

function findMappingColon(line) {
  let depth = 0
  let quote = null
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (quote) {
      if (quote === '"' && ch === '\\') { i += 1; continue }
      if (quote === "'" && ch === "'" && line[i + 1] === "'") { i += 1; continue }
      if (ch === quote) quote = null
    } else if (ch === '"' || ch === "'") {
      quote = ch
    } else if (ch === '{' || ch === '[') {
      depth += 1
    } else if (ch === '}' || ch === ']') {
      depth -= 1
    } else if (ch === ':' && depth === 0 && (i + 1 === line.length || /\s/.test(line[i + 1]))) {
      return i
    }
  }
  return -1
}

function parseFlow(raw, anchors) {
  const s = raw.trim()
  if (s.startsWith('&')) {
    const m = s.match(/^&([A-Za-z0-9_.-]+)\s+([\s\S]*)$/)
    if (m) {
      const val = parseFlow(m[2], anchors)
      anchors.set(m[1], val)
      return val
    }
  }
  if (s.startsWith('*')) {
    const name = s.slice(1).trim()
    return anchors.has(name) ? structuredClone(anchors.get(name)) : null
  }
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim()
    if (!inner) return []
    return splitTopLevel(inner, ',').filter(p => p.trim() !== '').map(p => parseFlow(p, anchors))
  }
  if (s.startsWith('{') && s.endsWith('}')) {
    const inner = s.slice(1, -1).trim()
    const obj = {}
    if (!inner) return obj
    for (const part of splitTopLevel(inner, ',')) {
      if (!part.trim()) continue
      const idx = findMappingColon(part)
      if (idx < 0) continue
      const key = String(unquoteScalar(part.slice(0, idx)))
      const val = parseFlow(part.slice(idx + 1), anchors)
      if (key === '<<') {
        if (Array.isArray(val)) for (const item of val) if (item && typeof item === 'object') Object.assign(obj, item)
        else if (val && typeof val === 'object') Object.assign(obj, val)
      } else {
        obj[key] = val
      }
    }
    return obj
  }
  return unquoteScalar(s)
}

function parseYaml(text) {
  const rawLines = text.replace(/^\uFEFF/, '').split(/\r?\n/)
  const tokens = []
  for (let i = 0; i < rawLines.length; i += 1) {
    const stripped = stripYamlComment(rawLines[i]).trimEnd()
    if (stripped.trim() === '' || stripped.trim() === '---' || stripped.trim() === '...') continue
    const indent = stripped.match(/^ */)[0].length
    tokens.push({ indent, text: stripped.slice(indent), raw: rawLines[i], index: i })
  }
  const anchors = new Map()
  let pos = 0

  function consumeBlockScalar(parentIndent) {
    const startRawIdx = tokens[pos - 1].index + 1
    const parts = []
    let blockIndent = null
    for (let i = startRawIdx; i < rawLines.length; i += 1) {
      const rl = rawLines[i]
      if (rl.trim() === '') { parts.push(''); continue }
      const ind = rl.match(/^ */)[0].length
      if (ind <= parentIndent) break
      if (blockIndent === null) blockIndent = ind
      parts.push(rl.slice(Math.min(ind, blockIndent)))
      while (pos < tokens.length && tokens[pos].index <= i) pos += 1
    }
    while (parts.length && parts.at(-1) === '') parts.pop()
    return parts.join('\n')
  }

  function parseInline(rest, parentIndent) {
    let s = rest.trim()
    let anchor = null
    if (s.startsWith('&')) {
      const m = s.match(/^&([A-Za-z0-9_.-]+)(?:\s+([\s\S]*))?$/)
      if (m) {
        anchor = m[1]
        s = (m[2] ?? '').trim()
      }
    }
    let val
    if (s === '' || s === '|' || s === '>-' || s === '|-' || s === '>' || s === '|+' || s === '>+') {
      if (s.startsWith('|') || s.startsWith('>')) {
        val = consumeBlockScalar(parentIndent)
      } else if (pos < tokens.length && tokens[pos].indent > parentIndent) {
        val = parseNode(tokens[pos].indent)
      } else if (pos < tokens.length && tokens[pos].indent === parentIndent && /^-(?:\s|$)/.test(tokens[pos].text)) {
        val = parseSequence(parentIndent)
      } else {
        val = null
      }
    } else if (s.startsWith('[') && !s.endsWith(']')) {
      let buf = s
      while (pos < tokens.length && !buf.trimEnd().endsWith(']')) {
        buf += ' ' + tokens[pos].text.trim()
        pos += 1
      }
      val = parseFlow(buf, anchors)
    } else if (s.startsWith('{') && !s.endsWith('}')) {
      let buf = s
      while (pos < tokens.length && !buf.trimEnd().endsWith('}')) {
        buf += ' ' + tokens[pos].text.trim()
        pos += 1
      }
      val = parseFlow(buf, anchors)
    } else {
      val = parseFlow(s, anchors)
      if (typeof val === 'string' && !s.startsWith("'") && !s.startsWith('"') && !s.startsWith('*') && !s.startsWith('[' ) && !s.startsWith('{')) {
        while (pos < tokens.length && tokens[pos].indent > parentIndent) {
          val += ' ' + tokens[pos].text.trim()
          pos += 1
        }
      }
    }
    if (anchor) anchors.set(anchor, val)
    return val
  }

  function parseSequence(indent) {
    const arr = []
    while (pos < tokens.length) {
      const tok = tokens[pos]
      if (tok.indent < indent) break
      if (tok.indent > indent) break
      if (!/^-(?:\s|$)/.test(tok.text)) break
      pos += 1
      const afterDash = tok.text.slice(1)
      const trimmed = afterDash.trim()
      if (!trimmed) {
        if (pos < tokens.length && tokens[pos].indent > indent) arr.push(parseNode(tokens[pos].indent))
        else arr.push(null)
        continue
      }
      const colon = findMappingColon(trimmed)
      if (colon > 0 && !trimmed.startsWith('{') && !trimmed.startsWith('[')) {
        const leadingSpaces = afterDash.match(/^ */)[0].length
        const itemIndent = indent + 1 + leadingSpaces
        const obj = {}
        const key = String(unquoteScalar(trimmed.slice(0, colon)))
        const val = parseInline(trimmed.slice(colon + 1), itemIndent)
        if (key === '<<') {
          if (Array.isArray(val)) for (const it of val) if (it && typeof it === 'object') Object.assign(obj, it)
          else if (val && typeof val === 'object') Object.assign(obj, val)
        } else {
          obj[key] = val
        }
        if (pos < tokens.length && tokens[pos].indent === itemIndent && !/^-(?:\s|$)/.test(tokens[pos].text)) {
          Object.assign(obj, parseMap(itemIndent))
        }
        arr.push(obj)
      } else {
        arr.push(parseInline(trimmed, indent))
      }
    }
    return arr
  }

  function parseMap(indent) {
    const obj = {}
    const merges = []
    while (pos < tokens.length) {
      const tok = tokens[pos]
      if (tok.indent < indent) break
      if (tok.indent > indent) break
      if (/^-(?:\s|$)/.test(tok.text)) break
      const colon = findMappingColon(tok.text)
      if (colon < 0) { pos += 1; continue }
      pos += 1
      const key = String(unquoteScalar(tok.text.slice(0, colon)))
      const val = parseInline(tok.text.slice(colon + 1), indent)
      if (key === '<<') merges.push(val)
      else obj[key] = val
    }
    for (const m of merges) {
      const list = Array.isArray(m) ? m : [m]
      for (const item of list) {
        if (item && typeof item === 'object') {
          for (const [k, v] of Object.entries(item)) {
            if (!(k in obj)) obj[k] = v
          }
        }
      }
    }
    return obj
  }

  function parseNode(indent) {
    if (pos >= tokens.length) return null
    return /^-(?:\s|$)/.test(tokens[pos].text) ? parseSequence(indent) : parseMap(indent)
  }

  if (!tokens.length) return {}
  return parseNode(tokens[0].indent) ?? {}
}

// ---- Pure rule helpers (each accepts a root dir so planted-fault tests stay isolated) ----
const EXACT_VERSION_RE = /^v?\d+\.\d+\.\d+(?:[-+].+)?$/
const FLOATING_VERSION_RE = /^(\*|>=\d+\.\d+\.\d+[0-9A-Za-z.-]*)$/
const PUBLIC_FORBIDDEN_APP_COMPONENTS = new Set(['kickside/orders', 'kickside/pim'])
const VALID_VALUE_KINDS = new Set([
  'db.sql', 'env.storage', 'fs.directory', 'function.lua', 'http.router',
  'http.service', 'library.lua', 'process.host', 'security.policy', 'security.scope',
])
const NON_RESOURCE_REQUIREMENTS = new Set([
  'admin_lifecycle_grant', 'bot_account_consumers', 'credential_eligibility', 'host_credential_guard',
  'membership_aliases', 'archive_max_zip_bytes', 'database_resource', 'component_lifecycle_impl',
  'document_image_artifacts_enabled', 'encryption_key', 'facade_static_no_store', 'lifecycle_impl',
  'login_role_resource', 'storage_s3', 'target_db', 'user_lifecycle_grant',
])
const CONTRACT_EXCLUDED_PARTS = new Set([
  'test', 'tests', 'live-test', 'lint-harness', 'migration-test', 'fixtures',
  'testing', 'node_modules', '.wippy', 'static', 'dist', 'migrations',
])
const WORKFLOWS_IDENT_RE = /kickside(?:\/|\.)workflows(?=[:./\s'"]|$)/
const KNOWN_SIBLING_REPOS = new Set(['providers', 'converters', 'components', 'crm', 'chestor'])

function walkAt(root, relDir, predicate, { skipDirs = SKIP_DIRS } = {}) {
  const start = join(root, relDir)
  if (!existsSync(start)) return []
  const out = []
  function visit(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (skipDirs.has(entry.name)) continue
      const full = join(dir, entry.name)
      const rel = full.slice(root.length + 1).replaceAll('\\', '/')
      if (entry.isDirectory()) visit(full)
      else if (!predicate || predicate(rel)) out.push(rel)
    }
  }
  visit(start)
  return out.sort()
}

function listModules(root) {
  const out = []
  for (const group of ['core', 'platform']) {
    const dir = join(root, group)
    if (!existsSync(dir)) continue
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && existsSync(join(dir, entry.name, 'wippy.yaml'))) {
        out.push(`${group}/${entry.name}`)
      }
    }
  }
  if (existsSync(join(root, 'app/wippy.yaml'))) out.push('app')
  return out.sort()
}

function loadYamlFile(root, rel) {
  const val = parseYaml(readFileSync(join(root, rel), 'utf8'))
  return (val && typeof val === 'object' && !Array.isArray(val)) ? val : {}
}

function makeValue(makefilePath, key) {
  if (!existsSync(makefilePath)) return null
  const text = readFileSync(makefilePath, 'utf8')
  const re = new RegExp(`^${key}\\s*[:?]?=\\s*([^#\\s]+)`, 'm')
  const m = text.match(re)
  if (m) return m[1]
  const flag = { TYPE: '--module-type', VIS: '--module-visibility' }[key]
  if (flag) {
    const fm = text.match(new RegExp(`${flag}\\s+([^#\\s]+)`))
    if (fm && !fm[1].startsWith('$(')) return fm[1]
  }
  return null
}

function checkTestLocks(root) {
  const errors = []
  for (const mod of listModules(root)) {
    for (const rel of walkAt(root, mod, p => p.endsWith('/wippy.lock') && p.slice(mod.length + 1).split('/').includes('test'))) {
      const lock = loadYamlFile(root, rel)
      if (lock.replacements) errors.push(`${rel}: test replacements belong in .wippy.yaml workspace.replacements, not the lock`)
      const mods = Array.isArray(lock.modules) ? lock.modules : []
      if (!mods.length) errors.push(`${rel}: test lock must retain a non-empty module graph`)
      for (const row of mods) {
        if (!row || typeof row !== 'object') { errors.push(`${rel}: test lock modules must be maps`); continue }
        const version = row.version
        if (typeof version !== 'string' || !EXACT_VERSION_RE.test(version.trim())) {
          errors.push(`${rel}:${row.name || '<unnamed>'}: test lock must pin an exact Hub version, not ${JSON.stringify(version)}`)
        }
      }
    }
  }
  return errors
}

function isWithin(target, base) {
  const t = resolve(target)
  const b = resolve(base)
  return t === b || t.startsWith(b + '/')
}

function declaredSiblingSource(root, siblingsRoot, target, component) {
  if (!existsSync(siblingsRoot)) return false
  for (const entry of readdirSync(siblingsRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const sibling = join(siblingsRoot, entry.name)
    if (resolve(sibling) === resolve(root)) continue
    const rpPath = join(sibling, 'release-please-config.json')
    if (!existsSync(rpPath)) continue
    const packages = JSON.parse(readFileSync(rpPath, 'utf8')).packages ?? {}
    for (const rel of Object.keys(packages)) {
      const dir = resolve(sibling, rel)
      if (dir === resolve(target)) {
        const mf = join(dir, 'wippy.yaml')
        if (!existsSync(mf)) return false
        const m = parseYaml(readFileSync(mf, 'utf8'))
        return `${m.organization}/${m.module}` === component
      }
    }
  }
  return false
}

function checkTestReplacements(root, siblingsRoot = process.env.REPO_SIBLINGS_DIR ?? dirname(root)) {
  const hasAnySiblingCheckout = existsSync(siblingsRoot) && readdirSync(siblingsRoot, { withFileTypes: true })
    .some(e => e.isDirectory() && resolve(join(siblingsRoot, e.name)) !== resolve(root) && existsSync(join(siblingsRoot, e.name, 'release-please-config.json')))
  const errors = []
  for (const mod of listModules(root)) {
    for (const rel of walkAt(root, mod, p => p.endsWith('/.wippy.yaml') && p.slice(mod.length + 1).split('/').some(s => s === 'test' || s.startsWith('test-') || s === 'live-test' || s === 'eval'))) {
      const cfg = loadYamlFile(root, rel)
      const replacements = cfg.workspace?.replacements
      if (!replacements || typeof replacements !== 'object') continue
      for (const [component, replacement] of Object.entries(replacements)) {
        if (typeof replacement !== 'string') {
          errors.push(`${rel}:${component}: replacement path must be a string`)
          continue
        }
        const target = resolve(dirname(join(root, rel)), replacement)
        if (isWithin(target, root)) continue
        if (declaredSiblingSource(root, siblingsRoot, target, component)) continue
        if (!hasAnySiblingCheckout) {
          const siblingName = resolve(target).slice(resolve(siblingsRoot).length + 1).split('/')[0]
          if (isWithin(target, siblingsRoot) && KNOWN_SIBLING_REPOS.has(siblingName)) continue
        }
        errors.push(`${rel}:${component}: test replacement '${replacement}' escapes the repository`)
      }
    }
  }
  return errors
}

function checkManifestVersions(root) {
  const errors = []
  const rpPath = join(root, 'release-please-config.json')
  const packages = existsSync(rpPath) ? (JSON.parse(readFileSync(rpPath, 'utf8')).packages ?? {}) : {}
  for (const mod of listModules(root)) {
    const manifest = loadYamlFile(root, `${mod}/wippy.yaml`)
    if (!('version' in manifest)) continue
    const extraFiles = packages[mod]?.['extra-files'] ?? []
    if (!extraFiles.includes('wippy.yaml')) {
      errors.push(`${mod}: a manifest version must be managed by Release Please`)
      continue
    }
    const marker = join(root, mod, 'version.txt')
    if (typeof manifest.version !== 'string' || !EXACT_VERSION_RE.test(manifest.version) || !existsSync(marker) || readFileSync(marker, 'utf8').trim() !== manifest.version) {
      errors.push(`${mod}: manifest version must match version.txt`)
    }
  }
  return errors
}

function checkApplicationType(root) {
  const errors = []
  for (const mod of listModules(root)) {
    const manifest = loadYamlFile(root, `${mod}/wippy.yaml`)
    const makeType = makeValue(join(root, mod, 'Makefile'), 'TYPE')
    if (mod === 'app' && manifest.type !== 'application') errors.push(`${mod}: root app must be type application`)
    if (mod !== 'app' && (manifest.type === 'application' || makeType === 'application')) {
      errors.push(`${mod}: only the root app may be type application`)
    }
  }
  return errors
}

function checkMakefileEmbeds(root) {
  const errors = []
  for (const mod of listModules(root)) {
    const mfPath = join(root, mod, 'Makefile')
    if (!existsSync(mfPath)) continue
    const manifest = loadYamlFile(root, `${mod}/wippy.yaml`)
    const embeddedIds = new Set((manifest.embed ?? []).map(String))
    const text = readFileSync(mfPath, 'utf8')
    const assignMatch = text.match(/^EMBED\s*[:?]?=\s*(.*)$/m)
    const values = []
    if (assignMatch) for (const m of assignMatch[1].matchAll(/--embed\s+([^\s]+)/g)) values.push(m[1])
    for (const line of text.split('\n')) {
      if (line.startsWith('\t') && line.includes('publish') && line.includes('--embed')) {
        for (const m of line.matchAll(/--embed\s+([^\s]+)/g)) values.push(m[1])
      }
    }
    if (!values.length) continue
    const suffixMap = new Map()
    for (const id of embeddedIds) {
      const suffix = id.split(':').at(-1)
      if (!suffixMap.has(suffix)) suffixMap.set(suffix, [])
      suffixMap.get(suffix).push(id)
    }
    const overrideIds = new Set(values.map(v => {
      if (v.includes(':')) return v
      const matches = suffixMap.get(v) ?? []
      return matches.length === 1 ? matches[0] : v
    }))
    const same = overrideIds.size === embeddedIds.size && [...overrideIds].every(v => embeddedIds.has(v))
    if (!same) errors.push(`${mod}: Makefile publish --embed ${JSON.stringify([...overrideIds].sort())} != wippy.yaml embed ${JSON.stringify([...embeddedIds].sort())}`)
  }
  return errors
}

function checkAppManifestAndLock(root) {
  const errors = []
  const manifest = loadYamlFile(root, 'app/wippy.yaml')
  const excluded = new Set(manifest.exclude ?? [])
  if (!excluded.has('wippy.lock')) errors.push('app: published application must exclude wippy.lock')
  const sections = manifest.publish?.runtime?.sections ?? []
  if (!sections.includes('registry')) errors.push('app: published application must include registry in publish.runtime.sections')
  for (const name of readdirSync(join(root, 'app'))) {
    if (!name.startsWith('wippy.lock') || name === 'wippy.lock') continue
    const full = join(root, 'app', name)
    const st = lstatSync(full)
    if (!(name === 'wippy.lock.runtime.lock' && st.isFile() && !st.isSymbolicLink() && st.size === 0)) {
      errors.push(`app: remove alternate application lock ${name}`)
    }
  }
  const lock = loadYamlFile(root, 'app/wippy.lock')
  if (lock.replacements) errors.push('app: application lock must not contain replacements')
  const locked = new Set((lock.modules ?? []).filter(r => r && typeof r.name === 'string').map(r => r.name))
  const declared = new Set()
  for (const rel of walkAt(root, 'app/src', p => p.endsWith('.yaml') && !p.includes('/static/'))) {
    const doc = loadYamlFile(root, rel)
    for (const entry of doc.entries ?? []) {
      if (entry?.kind === 'ns.dependency' && typeof entry.component === 'string') declared.add(entry.component)
    }
  }
  const missingRoots = [...declared].filter(c => !locked.has(c)).sort()
  if (missingRoots.length) errors.push(`app: lock is missing declared roots: ${missingRoots.join(', ')}`)
  return errors
}

function checkAppRootsAndForbidden(root) {
  const errors = []
  const forbidden = new Set(PUBLIC_FORBIDDEN_APP_COMPONENTS)
  const extraPath = join(root, 'release/private-app-components.txt')
  if (existsSync(extraPath)) {
    for (const line of readFileSync(extraPath, 'utf8').split('\n')) {
      const val = line.split('#')[0].trim()
      if (val) forbidden.add(val)
    }
  }
  for (const rel of walkAt(root, 'app/src', p => p.endsWith('.yaml') && !p.includes('/static/'))) {
    const doc = loadYamlFile(root, rel)
    for (const entry of doc.entries ?? []) {
      if (entry?.kind !== 'ns.dependency') continue
      const { component, version, name } = entry
      if (typeof component === 'string' && component.startsWith('kickside/') && !FLOATING_VERSION_RE.test(String(version ?? ''))) {
        errors.push(`${rel}:${name}: KickSide app root ${component} must float ('*' or '>=' floor), got ${JSON.stringify(version)}`)
      }
      if (forbidden.has(component)) errors.push(`${rel}: lean app must not include ${component}`)
    }
  }
  return errors
}

function checkApplicationHistory(root) {
  const errors = []
  const config = loadYamlFile(root, 'app/.wippy.yaml')
  const profiles = { application: config, postgres: {}, ...(config.profiles ?? {}) }
  for (const [name, profile] of Object.entries(profiles)) {
    const registry = { ...(config.registry ?? {}), ...(profile?.registry ?? {}) }
    const storage = registry.history_type
    if (!['memory', 'sqlite', 'postgres'].includes(storage)) {
      errors.push(`${name} registry history must select memory, sqlite or postgres`)
    } else if (storage === 'memory') {
      for (const k of ['history_dsn', 'history_path', 'history_schema']) {
        if (k in registry) errors.push(`${name} memory history must not configure ${k}`)
      }
    } else if (storage === 'sqlite') {
      if (!registry.history_path) errors.push(`${name} sqlite history must configure history_path`)
    } else if (storage === 'postgres') {
      const dsn = registry.history_dsn
      const derived = typeof dsn === 'string' && ['host', 'port', 'database', 'username', 'password', 'sslmode'].every(f => dsn.includes(`\${postgres_${f}}`))
      if (dsn !== '${postgres_history_dsn}' && !derived) {
        errors.push(`${name} postgres history DSN must derive from connection vars or \${postgres_history_dsn}`)
      } else if (dsn === '${postgres_history_dsn}' && !(config.vars && 'postgres_history_dsn' in config.vars)) {
        errors.push(`${name} explicit postgres_history_dsn must be declared in vars`)
      }
      if (registry.history_schema !== '${postgres_history_schema}') {
        errors.push(`${name} postgres history must map \${postgres_history_schema}`)
      }
    }
    const overrides = profile?.override ?? {}
    if ((name === 'postgres' || overrides['app:db:kind'] === 'db.sql.postgres') && storage !== 'postgres') {
      errors.push(`${name} must select postgres history`)
    }
  }
  return errors
}

function checkLuaContractUsage(root) {
  const errors = []
  const forwardRe = /local\s+function\s+([A-Za-z_][A-Za-z0-9_]*)\(([^)]*)\)(?:\s*:\s*[^\n]+)?\n\s*return\s+([A-Za-z_][A-Za-z0-9_.:]*)\(([^()]*)\)\s*\nend/g
  const reqRe = /^\s*local\s+([A-Za-z_][A-Za-z0-9_]*)\s*=\s*require\(["'][^"']+["']\)/gm
  const errShapeRe = /type\([^\n]*(?:\.message|\.kind|\.code)\)\s*(?:==|~=)\s*["']function["']/
  const paramsOf = s => s.trim() ? s.split(',').map(p => p.trim().split(':')[0].trim()) : []
  const argsOf = s => s.trim() ? s.split(',').map(p => p.trim()) : []
  for (const mod of listModules(root)) {
    const srcRel = `${mod}/src`
    if (!existsSync(join(root, srcRel))) continue
    for (const rel of walkAt(root, srcRel, p => p.endsWith('.lua') && !p.endsWith('_test.lua') && !p.slice(srcRel.length + 1).split('/').includes('testing'))) {
      const text = readFileSync(join(root, rel), 'utf8')
      const aliases = new Set([...text.matchAll(reqRe)].map(m => m[1]))
      for (const alias of aliases) {
        const esc = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        if (new RegExp(`type\\(\\s*\\(?${esc}(?:\\s*::\\s*[^)]+)?\\)?\\.[A-Za-z_][A-Za-z0-9_]*\\s*\\)\\s*(?:==|~=)\\s*["']function["']`).test(text)) {
          errors.push(`${rel}: required module '${alias}' must not be probed for method existence`)
        }
        const availRe = new RegExp(`\\bif\\s+not\\s+${esc}\\s+(?:then|and|or)`, 'g')
        for (const m of text.matchAll(availRe)) {
          const before = text.slice(0, m.index)
          const fnIdx = Math.max(before.lastIndexOf('\nfunction '), before.lastIndexOf('\nlocal function '))
          const scope = fnIdx >= 0 ? before.slice(fnIdx) : ''
          const shadowedByLocal = new RegExp(`\\blocal\\s+${esc}\\s*=\\s*(?!require\\()`).test(scope)
          const fnHeader = scope.match(/\bfunction[^(]*\(([^)]*)\)/)?.[1] ?? ''
          const shadowedByParam = new RegExp(`(?:^|,)\\s*${esc}\\s*(?::|,|$)`).test(fnHeader)
          if (!shadowedByLocal && !shadowedByParam) {
            errors.push(`${rel}: required module '${alias}' cannot be optional at runtime`)
            break
          }
        }
      }
      if (errShapeRe.test(text)) errors.push(`${rel}: error method-shape probing is forbidden`)
      for (const m of text.matchAll(forwardRe)) {
        const ps = paramsOf(m[2])
        const as = argsOf(m[4])
        if (ps.length === as.length && ps.every((p, i) => p === as[i])) {
          errors.push(`${rel}: remove trivial ${m[1]} wrapper forwarding to ${m[3]}`)
        }
      }
    }
  }
  return errors
}

function checkRequirementValueKinds(root) {
  const errors = []
  for (const area of ['core', 'platform']) {
    for (const rel of walkAt(root, area, p => p.endsWith('/_index.yaml') && !p.split('/').some(s => s === 'node_modules' || s === '.wippy' || s === 'dist' || s === '.git'))) {
      const doc = loadYamlFile(root, rel)
      for (const entry of doc.entries ?? []) {
        if (!entry || entry.kind !== 'ns.requirement') continue
        const name = String(entry.name ?? '')
        const vk = entry.meta?.value_kind
        if (vk === undefined || vk === null) {
          if (!NON_RESOURCE_REQUIREMENTS.has(name)) errors.push(`${rel}: requirement '${name}' declares no meta.value_kind`)
        } else if (!VALID_VALUE_KINDS.has(vk)) {
          errors.push(`${rel}: requirement '${name}' declares invalid value_kind '${vk}'`)
        }
      }
    }
  }
  return errors
}

function uncommentSource(source) {
  return source.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|--\[(=*)\[[\s\S]*?\]\2\]|\/\*[\s\S]*?\*\/|--[^\n]*|\/\/[^\n]*/g, (_, quoted) => quoted ?? '')
}

function checkContractSurface(root) {
  const errors = []
  const definitions = new Map()
  const requirements = new Set()
  const defaults = new Set()
  const parameters = new Set()
  const sources = new Map()
  const shortParameters = []
  const moduleRequirements = new Map()
  const declaredComponents = new Set()

  for (const base of ['core', 'platform', 'app/src']) {
    for (const rel of walkAt(root, base, p => p.endsWith('.yaml') && p.split('/').includes('src') && !p.split('/').some(s => CONTRACT_EXCLUDED_PARTS.has(s)))) {
      const doc = loadYamlFile(root, rel)
      const ns = doc.namespace ?? ''
      const inApp = rel.startsWith('app/src/')
      for (const entry of doc.entries ?? []) {
        if (!entry || typeof entry !== 'object') continue
        const entryId = `${ns}:${entry.name ?? ''}`
        if (entry.meta?.type === 'test' || entry.meta?.type === 'test_dependency') continue
        if (entry.kind === 'contract.definition' && !inApp) {
          definitions.set(entryId, new Set((entry.methods ?? []).map(m => m.name)))
        } else if (entry.kind === 'ns.requirement' && !inApp) {
          requirements.add(entryId)
          if (entry.default !== undefined && entry.default !== null) defaults.add(entryId)
          const pkg = `kickside/${rel.split('/')[1]}`
          if (!moduleRequirements.has(pkg)) moduleRequirements.set(pkg, new Set())
          moduleRequirements.get(pkg).add(entryId)
        }
        if (inApp && entry.kind === 'ns.dependency') {
          declaredComponents.add(entry.component)
          for (const param of entry.parameters ?? []) {
            if (param?.value === undefined || param?.value === null) continue
            if (String(param.name).includes(':')) parameters.add(param.name)
            else shortParameters.push([entry.component, param.name])
          }
        }
        if (inApp) {
          for (const pkg of entry.packages ?? []) {
            declaredComponents.add(pkg.component)
            for (const param of pkg.parameters ?? []) {
              if (param?.value === undefined || param?.value === null) continue
              if (String(param.name).includes(':')) parameters.add(param.name)
              else shortParameters.push([pkg.component, param.name])
            }
          }
        }
        if (['library.lua', 'function.lua', 'process.lua'].includes(entry.kind) && typeof entry.source === 'string' && entry.source.startsWith('file://')) {
          const full = resolve(dirname(join(root, rel)), entry.source.slice(7))
          if (existsSync(full) && isWithin(full, root)) {
            const srcRel = full.slice(resolve(root).length + 1).replaceAll('\\', '/')
            sources.set(srcRel, uncommentSource(readFileSync(full, 'utf8')))
          }
        }
      }
    }
  }
  const activeReqs = new Set()
  for (const comp of declaredComponents) {
    for (const r of moduleRequirements.get(comp) ?? []) if (requirements.has(r)) activeReqs.add(r)
  }
  const activeDefaults = new Set([...defaults].filter(r => activeReqs.has(r)))
  for (const [pkg, name] of shortParameters) {
    for (const r of moduleRequirements.get(pkg) ?? []) if (r.split(':').at(-1) === name) parameters.add(r)
  }
  const allSources = [...sources.values()]
  const invoked = new Set()
  for (const [contract, methods] of definitions) {
    const re = new RegExp(`["']${contract.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`)
    if (allSources.some(s => re.test(s))) {
      for (const method of methods) invoked.add(`${contract}.${method}`)
    }
  }
  const dispatchPath = join(root, 'scripts/contract-dispatch.json')
  const dispatches = existsSync(dispatchPath) ? JSON.parse(readFileSync(dispatchPath, 'utf8')) : []
  const methodErrors = []
  for (const dispatch of dispatches) {
    if ((!sources.has(dispatch.source) && !dispatch.module) || !String(dispatch.reason ?? '').trim()) {
      methodErrors.push(`invalid generic dispatch declaration: ${dispatch.source}`)
      continue
    }
    for (const [contract, methods] of Object.entries(dispatch.contracts ?? {})) {
      for (const method of methods) {
        if (!definitions.get(contract)?.has(method)) methodErrors.push(`unknown dispatched method: ${contract}.${method}`)
        else invoked.add(`${contract}.${method}`)
      }
    }
  }
  for (const [contract, methods] of [...definitions.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    for (const method of [...methods].sort()) {
      if (!invoked.has(`${contract}.${method}`)) methodErrors.push(`no production invocation: ${contract}.${method}`)
    }
  }
  const reqErrors = [...activeReqs].filter(r => !activeDefaults.has(r) && !parameters.has(r)).sort().map(r => `unbound app requirement: ${r}`)
  return { methodErrors, reqErrors }
}

function checkJobsLayering(root) {
  const errors = []
  for (const rel of walkAt(root, 'core/jobs/src', p => p.endsWith('.yaml'))) {
    const doc = loadYamlFile(root, rel)
    for (const entry of doc.entries ?? []) {
      if (!entry || typeof entry !== 'object') continue
      if (entry.kind === 'ns.dependency' && entry.component === 'kickside/core') {
        errors.push(`${rel}: Jobs must not declare a dependency on Core`)
      }
      for (const target of Object.values(entry.imports ?? {})) {
        if (typeof target === 'string' && /^kickside\.core(?:[.:/]|$)/.test(target) && !/^kickside\.core\.jobs(?:[.:/]|$)/.test(target)) {
          errors.push(`${rel}: Jobs must not import Core: ${target}`)
        }
      }
    }
  }
  return errors
}

function checkWorkflowFreeLayers(root) {
  const errors = []
  const skip = new Set(['node_modules', 'static', 'dist', 'coverage', 'test', 'live-test', '.wippy'])
  const suffixes = /\.(?:lua|yaml|yml|ts|vue|js|md)$/
  for (const [title, relDir] of [['Core', 'core'], ['Automation', 'platform/automation'], ['Blocks', 'platform/blocks'], ['Sync', 'platform/sync']]) {
    for (const rel of walkAt(root, relDir, p => suffixes.test(p), { skipDirs: skip })) {
      const lines = readFileSync(join(root, rel), 'utf8').split('\n')
      for (let i = 0; i < lines.length; i += 1) {
        if (WORKFLOWS_IDENT_RE.test(lines[i])) errors.push(`${rel}:${i + 1}: ${title} must not reference Workflows`)
      }
    }
  }
  return errors
}

function checkImportsWithinDependencyClosure(root) {
  const mods = new Map()
  for (const group of ['core', 'platform']) {
    const dir = join(root, group)
    if (!existsSync(dir)) continue
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const mf = join(dir, entry.name, 'wippy.yaml')
      if (entry.isDirectory() && existsSync(mf)) {
        const m = parseYaml(readFileSync(mf, 'utf8'))
        mods.set(`${m.organization}/${m.module}`, `${group}/${entry.name}`)
      }
    }
  }
  const deps = new Map()
  const nsToMod = new Map()
  for (const [name, relDir] of mods) {
    const ds = new Set()
    for (const rel of walkAt(root, `${relDir}/src`, p => p.endsWith('.yaml'))) {
      const doc = loadYamlFile(root, rel)
      if (doc.namespace) nsToMod.set(doc.namespace, name)
      for (const entry of doc.entries ?? []) {
        if (entry?.kind === 'ns.dependency' && typeof entry.component === 'string') ds.add(entry.component)
      }
    }
    deps.set(name, ds)
  }
  const resolveMod = target => {
    const ns = target.split(':')[0]
    let best = null
    for (const [knownNs, m] of nsToMod) {
      if (ns === knownNs || ns.startsWith(`${knownNs}.`)) {
        if (!best || knownNs.length > best[0].length) best = [knownNs, m]
      }
    }
    return best ? best[1] : null
  }
  const closureOf = name => {
    const seen = new Set([name])
    const stack = [...(deps.get(name) ?? [])]
    while (stack.length) {
      const cur = stack.pop()
      if (!seen.has(cur)) { seen.add(cur); stack.push(...(deps.get(cur) ?? [])) }
    }
    return seen
  }
  const errors = []
  for (const [name, relDir] of mods) {
    const closure = closureOf(name)
    for (const rel of walkAt(root, `${relDir}/src`, p => p.endsWith('.yaml'))) {
      const doc = loadYamlFile(root, rel)
      for (const entry of doc.entries ?? []) {
        if (!entry?.imports || typeof entry.imports !== 'object') continue
        for (const [key, target] of Object.entries(entry.imports)) {
          if (typeof target !== 'string' || !target.startsWith('kickside.')) continue
          const targetMod = resolveMod(target)
          if (targetMod && !closure.has(targetMod)) {
            errors.push(`${rel}:${entry.name ?? '<unnamed>'}.imports.${key}: ${target} (${targetMod}) is outside ${name} dependency closure`)
          }
        }
      }
    }
  }
  return errors
}

function checkWorkflowDependencies(root) {
  const counts = new Map([['kickside/automation', 0], ['kickside/blocks', 0]])
  for (const rel of walkAt(root, 'platform/workflows/src', p => p.endsWith('.yaml'))) {
    const doc = loadYamlFile(root, rel)
    for (const entry of doc.entries ?? []) {
      if (entry?.kind === 'ns.dependency' && counts.has(entry.component)) {
        counts.set(entry.component, counts.get(entry.component) + 1)
      }
    }
  }
  const errors = []
  for (const [dep, count] of counts) {
    if (count !== 1) errors.push(`platform/workflows: expected exactly 1 dependency on ${dep}, found ${count}`)
  }
  return errors
}

function checkNoLatestFlowFallback(root) {
  const rel = 'platform/workflows/src/runs/launch.lua'
  const full = join(root, rel)
  if (!existsSync(full)) return []
  return readFileSync(full, 'utf8').includes('versions.head(workflow_id)')
    ? [`${rel}: published execution must not substitute the latest Flow version`]
    : []
}

// ---- Repository rule tests (Rules 9-12, 14-19, 21-26) ----
test('rule 9: test locks pin exact Hub versions, are non-empty, and have no replacements', () => {
  assert.deepEqual(checkTestLocks(ROOT), [])
})

test('rule 10: test replacements stay in the repo or target a declared sibling release', () => {
  assert.deepEqual(checkTestReplacements(ROOT), [])
})

test('rule 11: manifest versions are managed by Release Please and match version.txt', () => {
  assert.deepEqual(checkManifestVersions(ROOT), [])
})

test('rule 12: only the root app has type application', () => {
  assert.deepEqual(checkApplicationType(ROOT), [])
})

test('rule 14: Makefile publish --embed overrides match wippy.yaml embed', () => {
  assert.deepEqual(checkMakefileEmbeds(ROOT), [])
})

test('rule 15: app manifest excludes wippy.lock, publishes registry, and lock covers declared roots', () => {
  assert.deepEqual(checkAppManifestAndLock(ROOT), [])
})

test('rule 16: app kickside/* roots float and lean app excludes forbidden components', () => {
  assert.deepEqual(checkAppRootsAndForbidden(ROOT), [])
})

test('rule 17: all application profiles configure valid registry history settings', () => {
  assert.deepEqual(checkApplicationHistory(ROOT), [])
})

test('rule 18: Lua avoids required-module probes, error-shape probes, and trivial forwarding wrappers', () => {
  assert.deepEqual(checkLuaContractUsage(ROOT), [])
})

test('rule 19: every requirement declares a known meta.value_kind or is a named non-resource exception', () => {
  assert.deepEqual(checkRequirementValueKinds(ROOT), [])
})

test('rule 21: every contract method has a production call or declared dispatch', () => {
  assert.deepEqual(checkContractSurface(ROOT).methodErrors, [])
})

test('rule 22: every requirement needed by the app has a default or bound value', () => {
  assert.deepEqual(checkContractSurface(ROOT).reqErrors, [])
})

test('rule 23: Jobs neither depends on nor imports Core', () => {
  assert.deepEqual(checkJobsLayering(ROOT), [])
})

test('rule 24: Core, Automation, Blocks and Sync never name Workflows; imports stay in declared dependency closure', () => {
  assert.deepEqual(checkWorkflowFreeLayers(ROOT), [])
  assert.deepEqual(checkImportsWithinDependencyClosure(ROOT), [])
})

test('rule 25: Workflows declares exactly one dependency each on Automation and Blocks', () => {
  assert.deepEqual(checkWorkflowDependencies(ROOT), [])
})

test('rule 26: published flow runs never fall back to versions.head(workflow_id)', () => {
  assert.deepEqual(checkNoLatestFlowFallback(ROOT), [])
})

// Rule 13: reusable modules must not select host-owned app:* / app.* resources directly,
// except documented host defaults on ns.requirement entries needed for first-boot / Hub upgrades.
const HOST_DOC_KEYS = new Set(['comment', 'description', 'title', 'input_schema', 'output_schema'])
const STANDARD_HOST_DEFAULTS = {
  'process.host': new Set(['app:processes']),
  'http.router': new Set(['app:api', 'app:web']),
  'http.service': new Set(['app:gateway']),
  'security.scope': new Set(['app.security:admin']),
  'fs.directory': new Set(['app:data_dir']),
}
// Frozen ratchet of existing upgrade/first-boot/transitive ns.requirement host defaults.
// New requirements in reusable core/* and platform/* packages must not add app:* defaults.
const LEGACY_HOST_DEFAULT_ALLOWLIST = new Set([
  'kickside.blocks:process_host',
  'kickside.first-run:web_router',
  'kickside.first-run:api_router',
  'kickside.first-run:ui_server',
  'kickside.hub:process_host',
  'kickside.inbox:api_router',
  'kickside.inbox:ui_server',
  'kickside.knowledge:api_router',
  'kickside.knowledge:ui_server',
  'kickside.security:process_host',
  'kickside.self_reflection.security:admin_scope',
  'kickside.settings:process_host',
  'kickside.users:data_dir',
  'kickside.users:process_host',
])

function findHostOwnedBindings(value, path = []) {
  const out = []
  if (Array.isArray(value)) {
    value.forEach((child, i) => out.push(...findHostOwnedBindings(child, [...path, `[${i}]`])))
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (HOST_DOC_KEYS.has(key)) continue
      out.push(...findHostOwnedBindings(child, [...path, key]))
    }
  } else if (typeof value === 'string' && /^(?:app:|app\.)/.test(value.trim())) {
    out.push([path.join('.'), value.trim()])
  }
  return out
}

function checkHostOwnedResources(root, { allowLegacyDefaults = LEGACY_HOST_DEFAULT_ALLOWLIST } = {}) {
  const errors = []
  for (const mod of listModules(root)) {
    if (mod === 'app' || !existsSync(join(root, mod, 'src'))) continue
    for (const rel of walkAt(root, `${mod}/src`, p => p.endsWith('.yaml'))) {
      const doc = loadYamlFile(root, rel)
      const ns = doc.namespace
      for (const entry of doc.entries ?? []) {
        if (!entry || typeof entry !== 'object') continue
        if (entry.meta?.type === 'test' || entry.meta?.type === 'test_helper') continue
        const entryId = ns ? `${ns}:${entry.name}` : String(entry.name)
        for (const [field, value] of findHostOwnedBindings(entry)) {
          if (
            entry.kind === 'ns.requirement'
            && field === 'default'
            && allowLegacyDefaults.has(entryId)
            && STANDARD_HOST_DEFAULTS[entry.meta?.value_kind]?.has(value)
          ) continue
          errors.push(`${rel}:${entryId}:${field}: reusable package must not select host-owned resource '${value}'`)
        }
      }
    }
  }
  return errors
}

test('rule 13: reusable modules do not select host-owned resources directly or add new app:* defaults', () => {
  assert.deepEqual(checkHostOwnedResources(ROOT), [])
})

test('rule 13: host-owned resource guard rejects new app:* defaults and direct bindings', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'kickside-rule13-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'platform/demo/src'), { recursive: true })
  writeFileSync(join(dir, 'platform/demo/wippy.yaml'), 'organization: kickside\nmodule: demo\ntype: plugin\n')
  writeFileSync(join(dir, 'platform/demo/src/_index.yaml'), [
    'version: "1.0"',
    'namespace: kickside.demo',
    'entries:',
    '  - name: api_router',
    '    kind: ns.requirement',
    '    default: app:api',
    '    meta:',
    '      value_kind: http.router',
    '  - name: status.endpoint',
    '    kind: http.endpoint',
    '    meta:',
    '      router: app:api',
  ].join('\n'))
  const violations = checkHostOwnedResources(dir, { allowLegacyDefaults: new Set() })
  assert.equal(violations.length, 2)
  assert.match(violations[0], /kickside\.demo:api_router:default/)
  assert.match(violations[1], /kickside\.demo:status\.endpoint:meta\.router/)
})

test('rule 27: module README guard rejects missing, traversing, empty, or dev-stub Hub READMEs', () => {
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: undefined, readmeFile: 'demo/src/README.md', readmeContent: '# Demo\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://../README.md', readmeFile: 'demo/src/README.md', readmeContent: '# Demo\n' + 'x'.repeat(100) }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: null }).length > 0)
  assert.ok(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: '# Demo source\n\nSee the package README for installation and usage across hosts.' }).length > 0)
  assert.deepEqual(validateModuleReadme({ modulePath: 'demo', definitionFile: 'demo/src/_index.yaml', readmeDecl: 'file://README.md', readmeFile: 'demo/src/README.md', readmeContent: '# kickside/demo\n\nUser-facing overview of what this module provides and how to install it.' }), [])
})

test('rule 27: every published module declares and ships a non-empty user-facing Hub README', () => {
  // platform/workflows is under active development in its own lane and excluded from the dev-stub check for now.
  const findings = checkRepoModuleReadmes(ROOT, { parseYaml, allowLegacySourceStubs: new Set(['platform/workflows']) })
  assert.deepEqual(findings, [])
})

test('rule 28: view.component entries declare props, events, and css inside meta (not top-level data)', () => {
  const misplaced = []
  for (const mod of listModules(ROOT)) {
    if (!existsSync(join(ROOT, mod, 'src'))) continue
    for (const rel of walkAt(ROOT, `${mod}/src`, p => p.endsWith('.yaml'))) {
      const doc = loadYamlFile(ROOT, rel)
      const ns = doc.namespace
      for (const entry of doc.entries ?? []) {
        if (!entry || typeof entry !== 'object') continue
        if (entry.meta?.type !== 'view.component') continue
        const entryId = ns ? `${ns}:${entry.name}` : String(entry.name)
        for (const field of ['props', 'events', 'css']) {
          if (Object.prototype.hasOwnProperty.call(entry, field)) {
            misplaced.push(`${rel}:${entryId}: move top-level "${field}" under meta.${field}`)
          }
        }
      }
    }
  }
  assert.deepEqual(misplaced, [])
})

// Rule 29: modules with checked-in static/*.map source maps must exclude them from published packages.
function checkSourceMapExcludes(root) {
  const errors = []
  for (const mod of listModules(root)) {
    const staticDir = join(root, mod, 'static')
    if (!existsSync(staticDir)) continue
    const maps = walkAt(root, `${mod}/static`, p => p.endsWith('.map'))
    if (!maps.length) continue
    const manifest = loadYamlFile(root, `${mod}/wippy.yaml`)
    const excludes = new Set((manifest.exclude ?? []).map(String))
    const coversAll = excludes.has('**/*.map') || (excludes.has('static/*.map') && excludes.has('static/**/*.map'))
    if (!coversAll) {
      errors.push(`${mod}/wippy.yaml: static/ contains ${maps.length} .map file(s) without excluding both "static/*.map" and "static/**/*.map"`)
    }
  }
  return errors
}

test('rule 29: modules with static/*.map files exclude source maps in wippy.yaml', () => {
  assert.deepEqual(checkSourceMapExcludes(ROOT), [])
})

test('rule 29: source-map exclude guard rejects unexcluded static/*.map files', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'kickside-rule29-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'platform/demo/static'), { recursive: true })
  writeFileSync(join(dir, 'platform/demo/wippy.yaml'), 'organization: kickside\nmodule: demo\ntype: plugin\nexclude:\n  - "test/**"\n')
  writeFileSync(join(dir, 'platform/demo/static/index.js.map'), '{}')
  assert.equal(checkSourceMapExcludes(dir).length, 1)

  writeFileSync(join(dir, 'platform/demo/wippy.yaml'), 'organization: kickside\nmodule: demo\ntype: plugin\nexclude:\n  - "static/*.map"\n  - "static/**/*.map"\n')
  assert.deepEqual(checkSourceMapExcludes(dir), [])
})

// Rule 30: ban bare :retryable() ternary truthiness in non-test Lua.
// Wippy's err:retryable() returns true | false | nil; treating it as a bare boolean
// (especially `not err:retryable()`) misclassifies unset (nil) retryability as permanent.
function maskLuaCommentsAndStrings(source) {
  const re = /(?<comment>--\[(?<ce>=*)\[[\s\S]*?\]\k<ce>\]|--[^\n]*)|(?<long>\[(?<se>=*)\[[\s\S]*?\]\k<se>\])|(?<str>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g
  return source.replace(re, (...args) => {
    const groups = args.at(-1)
    const raw = args[0]
    if (groups.comment !== undefined) return raw.replace(/[^\n]/g, ' ')
    return `"${raw.slice(1, -1).replace(/[^\n]/g, ' ')}"`
  })
}

function findBareRetryableViolations(source) {
  const masked = maskLuaCommentsAndStrings(source)
  const lines = masked.split('\n')
  const rawLines = source.split('\n')
  const found = []
  const negatedRe = /\bnot\s+(?:\([^)\n]+\)|[A-Za-z_][A-Za-z0-9_.]*)\s*:\s*retryable\s*\(\s*\)/
  const bareBranchRe = /\b(?:if|elseif)\b[^\n]*?(?:\([^)\n]+\)|[A-Za-z_][A-Za-z0-9_.]*)\s*:\s*retryable\s*\(\s*\)(?!\s*(?:==|~=))/
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]
    if (!line.includes(':retryable')) continue
    if (negatedRe.test(line)) {
      found.push(`${i + 1}: negated ternary :retryable() (compare explicitly to == false or ~= false): ${rawLines[i].trim()}`)
      continue
    }
    if (bareBranchRe.test(line)) {
      // Allow assignment/return/table value inside a single-line `if <cond> then x = err:retryable() end`
      const condPart = line.split(/\bthen\b/)[0]
      if (/(?:\([^)\n]+\)|[A-Za-z_][A-Za-z0-9_.]*)\s*:\s*retryable\s*\(\s*\)(?!\s*(?:==|~=))/.test(condPart)) {
        found.push(`${i + 1}: bare ternary :retryable() in branch condition (compare explicitly to == true or ~= false): ${rawLines[i].trim()}`)
      }
    }
  }
  return found
}

// Existing legacy sites tracked for follow-up cleanup; new code must always compare :retryable() explicitly.
const LEGACY_BARE_RETRYABLE_FILES = new Set([
  'core/component/src/persist/delete_custody.lua',
  'core/core/src/lifecycle/boot.lua',
  'core/core/src/lifecycle/reaper.lua',
  'core/core/src/retention/service/owner_hooks.lua',
  'core/jobs/src/persist/lifecycle_transition.lua',
  'platform/oauth/src/refresh_worker.lua',
  'platform/security/src/api/delegation.lua',
  'platform/uploads/src/pipeline.lua',
  'platform/uploads/src/retention.lua',
  'platform/uploads/src/service/process_job.lua',
])

function checkNoBareRetryableTruthiness(root, { allowLegacyFiles = LEGACY_BARE_RETRYABLE_FILES } = {}) {
  const errors = []
  const roots = ['core', 'platform', 'app/src']
  for (const base of roots) {
    for (const rel of walkAt(root, base, p => p.endsWith('.lua') && !p.endsWith('_test.lua') && !p.split('/').some(s => CONTRACT_EXCLUDED_PARTS.has(s)))) {
      if (allowLegacyFiles.has(rel)) continue
      const source = readFileSync(join(root, rel), 'utf8')
      for (const detail of findBareRetryableViolations(source)) {
        errors.push(`${rel}:${detail}`)
      }
    }
  }
  return errors
}

test('rule 30: non-test Lua avoids bare ternary :retryable() truthiness checks', () => {
  assert.deepEqual(checkNoBareRetryableTruthiness(ROOT), [])
})

test('rule 30: bare :retryable() guard catches ternary traps and allows explicit comparisons', () => {
  const bad = [
    'if not err:retryable() then return end',
    'if err:retryable() then return err end',
    'if committed and errors.is(err, errors.CONFLICT) and err:retryable() then retry() end',
    'return type(err) == "userdata" and not err:retryable()',
  ]
  for (const snippet of bad) {
    assert.ok(findBareRetryableViolations(snippet).length > 0, `expected violation for: ${snippet}`)
  }

  const good = [
    'if err:retryable() == false then return end',
    'if err:retryable() == true then return err end',
    'if err:retryable() ~= false then retry() end',
    'local out = { retryable = err:retryable() }',
    'if type(err) == "userdata" then retryable = (err :: error):retryable() end',
    'local r = typed and err:retryable() or false',
    '-- if not err:retryable() then end',
    'local msg = "if not err:retryable() then end"',
  ]
  for (const snippet of good) {
    assert.deepEqual(findBareRetryableViolations(snippet), [], `unexpected violation for: ${snippet}`)
  }
})

// Rule 31: contract.binding entries must not declare deprecated meta.ports
// (automation ports belong on standalone meta.type: kickside.automation.port entries).
function checkNoDeprecatedBindingMetaPorts(root) {
  const errors = []
  for (const mod of listModules(root)) {
    if (mod === 'app' || !existsSync(join(root, mod, 'src'))) continue
    for (const rel of walkAt(root, `${mod}/src`, p => p.endsWith('.yaml'))) {
      const doc = loadYamlFile(root, rel)
      const ns = doc.namespace
      for (const entry of doc.entries ?? []) {
        if (!entry || entry.kind !== 'contract.binding') continue
        if (entry.meta && Object.prototype.hasOwnProperty.call(entry.meta, 'ports')) {
          const entryId = ns ? `${ns}:${entry.name}` : String(entry.name)
          errors.push(`${rel}:${entryId}: contract.binding must not declare deprecated meta.ports`)
        }
      }
    }
  }
  return errors
}

test('rule 31: contract.binding entries do not declare deprecated meta.ports', () => {
  assert.deepEqual(checkNoDeprecatedBindingMetaPorts(ROOT), [])
})

test('rule 31: deprecated meta.ports guard rejects contract.binding ports and allows block descriptors', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'kickside-rule31-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'platform/demo/src'), { recursive: true })
  writeFileSync(join(dir, 'platform/demo/wippy.yaml'), 'organization: kickside\nmodule: demo\ntype: plugin\n')
  writeFileSync(join(dir, 'platform/demo/src/_index.yaml'), [
    'version: "1.0"',
    'namespace: kickside.demo',
    'entries:',
    '  - name: bad_binding',
    '    kind: contract.binding',
    '    meta:',
    '      ports: [out]',
    '  - name: ok_block',
    '    kind: registry.entry',
    '    meta:',
    '      ports: [out]',
  ].join('\n'))
  const violations = checkNoDeprecatedBindingMetaPorts(dir)
  assert.equal(violations.length, 1)
  assert.match(violations[0], /kickside\.demo:bad_binding/)
})

// Rule 32: sibling test/harness directories in non-app modules must be excluded from wippy.yaml.
function isTestHarnessDirName(name) {
  return name === 'test' || name.startsWith('test-') || name.endsWith('-test') || name === 'lint-harness' || name === 'eval'
}

function checkTestHarnessExcludes(root) {
  const errors = []
  for (const mod of listModules(root)) {
    if (mod === 'app') continue
    const manifest = loadYamlFile(root, `${mod}/wippy.yaml`)
    const excludes = new Set((manifest.exclude ?? []).map(String))
    for (const entry of readdirSync(join(root, mod), { withFileTypes: true })) {
      if (!entry.isDirectory() || !isTestHarnessDirName(entry.name)) continue
      if (!excludes.has(`${entry.name}/**`)) {
        errors.push(`${mod}/wippy.yaml: exclude harness directory "${entry.name}/**"`)
      }
    }
  }
  return errors
}

test('rule 32: every sibling test harness directory is excluded in wippy.yaml', () => {
  assert.deepEqual(checkTestHarnessExcludes(ROOT), [])
})

test('rule 32: test harness exclude guard rejects unexcluded sibling harness directories', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'kickside-rule32-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  mkdirSync(join(dir, 'platform/demo/one-scope-test'), { recursive: true })
  writeFileSync(join(dir, 'platform/demo/wippy.yaml'), 'organization: kickside\nmodule: demo\ntype: plugin\nexclude:\n  - "test/**"\n')
  assert.equal(checkTestHarnessExcludes(dir).length, 1)

  writeFileSync(join(dir, 'platform/demo/wippy.yaml'), 'organization: kickside\nmodule: demo\ntype: plugin\nexclude:\n  - "test/**"\n  - "one-scope-test/**"\n')
  assert.deepEqual(checkTestHarnessExcludes(dir), [])
})
