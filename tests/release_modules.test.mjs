// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Exercise release failure/recovery with real subprocesses and a fixture registry. */

import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { publish } from '../scripts/publish-release-modules.mjs'
import { FAKE_WIPPY } from './release_registry_fixture.mjs'

describe('ReleasePublication', () => {
  let root
  let state
  let wippy
  let modules
  let prevState

  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' })

  function tagRelease() {
    git('add', '.')
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '-qm', 'release fixture')
    for (const mod of Object.values(modules)) {
      git('tag', '-f', `${mod.module}-v1.2.3`)
    }
  }

  function setDependencies(modPath, dependencies) {
    const declaration = path.join(root, modPath, 'module.json')
    const mod = JSON.parse(fs.readFileSync(declaration, 'utf8'))
    mod.dependencies = dependencies
    fs.writeFileSync(declaration, JSON.stringify(mod))
  }

  function runPublication(paths = ['platform/first', 'platform/page']) {
    publish(root, paths, wippy)
  }

  function events() {
    const eventsPath = path.join(state, 'events')
    if (!fs.existsSync(eventsPath)) return []
    return fs.readFileSync(eventsPath, 'utf8').trim().split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line))
  }

  function withEnv(overrides, fn) {
    const saved = {}
    for (const [k, v] of Object.entries(overrides)) {
      saved[k] = process.env[k]
      process.env[k] = v
    }
    try {
      return fn()
    } finally {
      for (const [k, v] of Object.entries(saved)) {
        if (v === undefined) delete process.env[k]
        else process.env[k] = v
      }
    }
  }

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-modules-'))
    state = path.join(root, 'registry')
    fs.mkdirSync(state)
    wippy = path.join(root, 'fixture-wippy')
    fs.writeFileSync(wippy, FAKE_WIPPY, { mode: 0o755 })
    prevState = process.env.RELEASE_TEST_STATE
    process.env.RELEASE_TEST_STATE = state
    fs.writeFileSync(path.join(root, '.gitignore'), 'registry/\nfixture-wippy\n')
    modules = {
      'platform/first': { path: 'platform/first', organization: 'fixture', module: 'first', type: 'library', visibility: 'public', embed: [], targets: [] },
      'platform/page': { path: 'platform/page', organization: 'fixture', module: 'page', type: 'plugin', visibility: 'public', embed: ['fixture.page:ui_fs'], targets: ['build'] },
      'platform/runtime': { path: 'platform/runtime', organization: 'fixture', module: 'runtime', type: 'library', visibility: 'public', embed: [], targets: [] },
      'platform/tool': { path: 'platform/tool', organization: 'fixture', module: 'tool', type: 'library', visibility: 'public', embed: [], targets: ['build'] },
    }
    fs.mkdirSync(path.join(root, '.github'))
    fs.writeFileSync(path.join(root, '.github/modules.json'), JSON.stringify({ modules }))
    fs.writeFileSync(path.join(root, '.release-please-manifest.json'), JSON.stringify(Object.fromEntries(Object.keys(modules).map(p => [p, '1.2.3']))))
    fs.writeFileSync(path.join(root, 'release-please-config.json'), JSON.stringify({
      packages: Object.fromEntries(Object.entries(modules).map(([p, m]) => [p, { component: m.module }])),
    }))
    fs.writeFileSync(path.join(root, 'Makefile'), 'release-build-inputs:\n\t@if [ "$(MOD)" = page ]; then echo build-inputs/src; fi\n')
    const buildInputs = path.join(root, 'build-inputs/src')
    fs.mkdirSync(buildInputs, { recursive: true })
    fs.writeFileSync(path.join(buildInputs, 'dependencies.json'), '["fixture/tool"]')
    for (const [p, mod] of Object.entries(modules)) {
      const dir = path.join(root, p)
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, 'module.json'), JSON.stringify({ name: `fixture/${mod.module}`, build: mod.targets.includes('build') }))
      if (mod.targets.includes('build')) {
        fs.writeFileSync(path.join(dir, '.gitignore'), 'built\n')
        fs.writeFileSync(
          path.join(dir, 'Makefile'),
          'build:\n\t@test "$$RELEASE_TEST_BUILD_ERROR" != 1\n' +
          '\t@test -z "$$RELEASE_TEST_BUILD_INPUT" || test "$(notdir $(CURDIR))" != page ' +
          '|| test -f "$$RELEASE_TEST_STATE/$$RELEASE_TEST_BUILD_INPUT"\n\t@echo built > built\n',
        )
      }
    }
    git('init', '-q')
    tagRelease()
  })

  afterEach(() => {
    if (prevState === undefined) delete process.env.RELEASE_TEST_STATE
    else process.env.RELEASE_TEST_STATE = prevState
    fs.rmSync(root, { recursive: true, force: true })
  })

  it('build publish verify and resume without overwriting', () => {
    runPublication(['app', 'platform/page', 'platform/first'])
    assert.deepEqual(events().filter(e => e.step === 'publish').map(e => e.name), ['fixture/first', 'fixture/page'])
    assert.equal(fs.existsSync(path.join(root, 'platform/page/built')), true)
    runPublication()
    assert.equal(events().filter(e => e.step === 'publish').length, 2)
  })

  it('partial publication resumes at missing artifact', () => {
    runPublication(['platform/first'])
    runPublication()
    assert.deepEqual(events().filter(e => e.step === 'publish').map(e => e.name), ['fixture/first', 'fixture/page'])
  })

  it('runtime and build dependencies precede their consumers', () => {
    setDependencies('platform/first', ['fixture/runtime', 'external/library'])
    tagRelease()
    withEnv({ RELEASE_TEST_BUILD_INPUT: 'fixture-tool-1.2.3' }, () => {
      runPublication(Object.keys(modules).reverse())
    })
    assert.deepEqual(
      events().filter(e => e.step === 'publish').map(e => e.name),
      ['fixture/runtime', 'fixture/first', 'fixture/tool', 'fixture/page'],
    )
  })

  it('dependency cycle prevents all builds and publication', () => {
    setDependencies('platform/first', ['fixture/page'])
    setDependencies('platform/tool', ['fixture/first'])
    tagRelease()
    assert.throws(() => runPublication(Object.keys(modules)), /Companion publication dependency cycle/)
    assert.deepEqual(events(), [])
    assert.equal(fs.existsSync(path.join(root, 'platform/page/built')), false)
    assert.equal(fs.existsSync(path.join(root, 'platform/tool/built')), false)
  })

  it('dependency inspection failure prevents all builds and publication', () => {
    withEnv({ RELEASE_TEST_REGISTRY_ERROR: '1' }, () => {
      assert.throws(() => runPublication())
    })
    assert.deepEqual(events(), [])
  })

  it('single module does not need cohort inspection', () => {
    withEnv({ RELEASE_TEST_REGISTRY_ERROR: '1' }, () => {
      runPublication(['platform/first'])
    })
    assert.deepEqual(events().filter(e => e.step === 'publish').map(e => e.name), ['fixture/first'])
  })

  it('different existing artifact is not overwritten', () => {
    const occupied = path.join(state, 'fixture-first-1.2.3')
    fs.writeFileSync(occupied, 'previously published bytes')
    assert.throws(() => runPublication(), /Published artifact differs/)
    assert.equal(fs.readFileSync(occupied, 'utf8'), 'previously published bytes')
    assert.equal(events().some(e => e.step === 'publish'), false)
  })

  it('build failure prevents that publication', () => {
    withEnv({ RELEASE_TEST_BUILD_ERROR: '1' }, () => {
      assert.throws(() => runPublication(['platform/page']))
    })
    assert.deepEqual(events(), [])
  })

  it('changed uploaded bytes fail verification', () => {
    withEnv({ RELEASE_TEST_CORRUPT_UPLOAD: '1' }, () => {
      assert.throws(() => runPublication(['platform/first']), /Published artifact differs/)
    })
  })

  it('source changes prevent entire cohort', () => {
    fs.writeFileSync(path.join(root, 'platform/page/module.json'), '{}')
    assert.throws(() => runPublication(), /clean checkout/)
    assert.deepEqual(events(), [])
  })

  it('untracked source prevents entire cohort', () => {
    fs.writeFileSync(path.join(root, 'platform/page/unreviewed.lua'), 'return {}')
    assert.throws(() => runPublication(), /clean checkout/)
    assert.deepEqual(events(), [])
  })

  it('registry failure does not become missing artifact', () => {
    withEnv({ RELEASE_TEST_INSTALL_ERROR: 'true' }, () => {
      assert.throws(() => runPublication())
    })
    assert.equal(events().some(e => e.step === 'publish'), false)
  })

  it('mismatched release tag prevents entire cohort', () => {
    git('-c', 'user.name=Test', '-c', 'user.email=test@example.test', 'commit', '--allow-empty', '-qm', 'new head')
    assert.throws(() => runPublication(), /exact release tag/)
    assert.deepEqual(events(), [])
  })

  it('app only release is left to its own publisher', () => {
    runPublication(['app'])
    assert.deepEqual(events(), [])
  })

  it('invalid release paths do not publish', () => {
    for (const paths of [[], null, 'platform/first', [42]]) {
      assert.throws(() => publish(root, paths, wippy))
    }
    assert.throws(() => runPublication(['../unknown']))
    assert.deepEqual(events(), [])
  })

  it('targets the authoritative registry even when runner cache env vars are set', () => {
    withEnv({
      WIPPY_REGISTRY: 'https://hub-cache.arc-cache.svc.cluster.local:8443',
      WIPPY_REGISTRY_URL: 'https://stale-cache.example',
    }, () => {
      runPublication(['platform/first'])
    })
    const published = events().filter(e => e.step === 'publish')
    const installed = events().filter(e => e.step === 'install')
    assert.equal(published.length, 1)
    assert.equal(published[0].registry, 'https://hub.wippy.ai')
    assert.equal(published[0].envRegistry, 'https://hub.wippy.ai')
    assert.equal(published[0].envRegistryUrl, null)
    assert.ok(installed.length >= 1)
    for (const ev of installed) {
      assert.equal(ev.envRegistry, 'https://hub.wippy.ai')
      assert.equal(ev.envRegistryUrl, null)
    }
  })

  it('forwards an explicit custom --registry URL to publish and verification', () => {
    withEnv({ WIPPY_REGISTRY: 'https://hub-cache.arc-cache.svc.cluster.local:8443' }, () => {
      publish(root, ['platform/first'], wippy, { registry: 'https://hub.example.test' })
    })
    const published = events().filter(e => e.step === 'publish')
    const installed = events().filter(e => e.step === 'install')
    assert.equal(published.length, 1)
    assert.equal(published[0].registry, 'https://hub.example.test')
    assert.equal(published[0].envRegistry, 'https://hub.example.test')
    assert.ok(installed.length >= 1)
    for (const ev of installed) {
      assert.equal(ev.envRegistry, 'https://hub.example.test')
    }
  })
})
