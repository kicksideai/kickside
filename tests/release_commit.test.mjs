// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Resolve Release Please tags even when the workflow checkout is older. */

import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, it } from 'node:test'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const MANIFEST_TRAILER = 'Hub-Artifact-Manifest-SHA256'
const MANIFEST_DIGEST = 'a'.repeat(64)

describe('ReleaseCommit', () => {
  let root
  let trigger
  let release
  let outputs
  let output

  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim()

  function tagRelease(...trailers) {
    let message = 'release'
    if (trailers.length > 0) message += '\n\n' + trailers.join('\n')
    release = git('commit-tree', 'HEAD^{tree}', '-p', 'HEAD', '-m', message)
    git('tag', '-f', 'component-v1.2.3', release)
    git('tag', '-fa', 'uploads-v2.3.4', release, '-m', 'uploads release')
    git('tag', '-f', 'kickside-v3.4.5', release)
  }

  function resolveCommit() {
    return spawnSync(process.execPath, [path.join(ROOT, 'scripts/resolve-release-commit.mjs'), '--repository', root], {
      encoding: 'utf8',
      env: { ...process.env, RELEASE_OUTPUTS_JSON: JSON.stringify(outputs), GITHUB_OUTPUT: output },
    })
  }

  function assertResolution(publication) {
    const result = resolveCommit()
    assert.equal(result.status, 0, result.stderr)
    assert.equal(fs.readFileSync(output, 'utf8'), `released_commit=${release}\npublication=${publication}\n`)
  }

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-commit-'))
    git('init', '-q')
    git('config', 'user.name', 'Test')
    git('config', 'user.email', 'test@example.test')
    git('commit', '--allow-empty', '-qm', 'trigger')
    trigger = git('rev-parse', 'HEAD')
    tagRelease()
    outputs = {
      paths_released: JSON.stringify(['core/component', 'platform/uploads', 'app']),
      'core/component--tag_name': 'component-v1.2.3',
      'platform/uploads--tag_name': 'uploads-v2.3.4',
      'app--tag_name': 'kickside-v3.4.5',
    }
    output = path.join(root, 'github-output')
  })

  afterEach(() => {
    fs.rmSync(root, { recursive: true, force: true })
  })

  it('cohort outputs release commit instead of trigger commit', () => {
    assertResolution('hosted')
    assert.equal(git('rev-parse', 'HEAD'), trigger)
    assert.notEqual(trigger, release)
  })

  it('exact tagged commit can opt the cohort into qualified publication', () => {
    tagRelease(`${MANIFEST_TRAILER}: ${MANIFEST_DIGEST}`)
    assertResolution('qualified')
    assert.equal(git('rev-parse', 'HEAD'), trigger)
  })

  it('trailer on workflow checkout does not opt in the tagged commit', () => {
    git('commit', '--allow-empty', '-qm', `trigger\n\n${MANIFEST_TRAILER}: ${MANIFEST_DIGEST}`)
    assertResolution('hosted')
  })

  it('malformed manifest digest refuses resolution', () => {
    for (const value of ['not-a-digest', 'g'.repeat(64), 'a'.repeat(63)]) {
      tagRelease(`${MANIFEST_TRAILER}: ${value}`)
      const result = resolveCommit()
      assert.notEqual(result.status, 0, value)
      assert.ok(result.stderr.includes(MANIFEST_TRAILER))
      assert.equal(fs.existsSync(output), false)
    }
  })

  it('duplicate manifest trailer refuses resolution', () => {
    const trailer = `${MANIFEST_TRAILER}: ${MANIFEST_DIGEST}`
    tagRelease(trailer, trailer)
    const result = resolveCommit()
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes(MANIFEST_TRAILER))
    assert.equal(fs.existsSync(output), false)
  })

  it('manual app publish requires hosted mode', () => {
    const app = path.join(root, 'app')
    fs.mkdirSync(app)
    fs.copyFileSync(path.join(ROOT, 'app/Makefile'), path.join(app, 'Makefile'))
    fs.writeFileSync(path.join(app, 'version.txt'), '3.4.5\n')
    const scripts = path.join(root, 'scripts')
    fs.mkdirSync(scripts)
    for (const script of ['resolve-release-commit.mjs', 'release_artifacts.mjs']) {
      fs.copyFileSync(path.join(ROOT, 'scripts', script), path.join(scripts, script))
    }
    const wippy = path.join(root, 'fixture-wippy')
    const called = path.join(root, 'wippy-called')
    fs.writeFileSync(wippy, `#!/usr/bin/env node\nimport fs from 'node:fs'\nfs.writeFileSync(${JSON.stringify(called)}, '')\n`, { mode: 0o755 })
    git('add', 'app', 'scripts')
    for (const qualified of [false, true]) {
      let message = 'application release'
      if (qualified) message += `\n\n${MANIFEST_TRAILER}: ${MANIFEST_DIGEST}`
      git('commit', '--allow-empty', '-qm', message)
      git('tag', '-f', 'kickside-v3.4.5')
      const result = spawnSync('make', ['-o', 'release-build', '-C', app, 'release-publish', `WIPPY=${wippy}`], { encoding: 'utf8' })
      if (qualified) {
        assert.notEqual(result.status, 0)
        assert.ok(result.stderr.includes('requires qualified publication with --evidence'), result.stderr)
        assert.equal(fs.existsSync(called), false)
      } else {
        assert.equal(result.status, 0, result.stderr)
        assert.equal(fs.existsSync(called), true)
        fs.unlinkSync(called)
      }
    }
  })

  it('app only release outputs its tag commit', () => {
    outputs.paths_released = '["app"]'
    assertResolution('hosted')
  })

  it('module only release ignores unreleased tags', () => {
    outputs.paths_released = '["core/component", "platform/uploads"]'
    git('tag', 'old-app', trigger)
    outputs['app--tag_name'] = 'old-app'
    assertResolution('hosted')
  })

  it('different tag commits refuse entire cohort', () => {
    for (const [p, tag] of [['platform/uploads', 'old-uploads'], ['app', 'old-app']]) {
      git('tag', tag, trigger)
      const original = outputs[`${p}--tag_name`]
      outputs[`${p}--tag_name`] = tag
      const result = resolveCommit()
      assert.notEqual(result.status, 0)
      assert.ok(result.stderr.includes('Released tags must point to one commit'))
      assert.equal(fs.existsSync(output), false)
      outputs[`${p}--tag_name`] = original
    }
  })

  it('missing tag output refuses resolution', () => {
    delete outputs['platform/uploads--tag_name']
    const result = resolveCommit()
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes('platform/uploads--tag_name'))
    assert.equal(fs.existsSync(output), false)
  })

  it('missing git tag refuses resolution', () => {
    outputs['platform/uploads--tag_name'] = 'missing-v1.0.0'
    const result = resolveCommit()
    assert.notEqual(result.status, 0)
    assert.ok(result.stderr.includes('refs/tags/missing-v1.0.0'))
    assert.equal(fs.existsSync(output), false)
  })

  it('invalid paths refuse resolution', () => {
    for (const paths of [[], null, 'core/component', [42]]) {
      outputs.paths_released = JSON.stringify(paths)
      const result = resolveCommit()
      assert.notEqual(result.status, 0)
      assert.ok(result.stderr.includes('Release Please must supply the released paths'))
      assert.equal(fs.existsSync(output), false)
    }
  })
})

describe('ReleaseWorkflow', () => {
  it('publishers check out the resolved release commit', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/release.yml'), 'utf8')
    const jobs = Object.fromEntries([...workflow.matchAll(/^  ([\w-]+):\n([\s\S]*?)(?=^  [\w-]+:|\Z)/gm)].map(m => [m[1], m[2]]))
    // Parse with end-of-string fallback since JS doesn't have \Z
    const jobMap = {}
    const parts = workflow.split(/^(?=  [\w-]+:\n)/m)
    for (const part of parts) {
      const m = /^  ([\w-]+):\n([\s\S]*)$/.exec(part)
      if (m) jobMap[m[1]] = m[2]
    }
    void jobs
    for (const name of ['publish-modules', 'publish-app']) {
      const checkout = /uses: actions\/checkout@[^\n]+\n([\s\S]*?)(?=\n    -|$)/.exec(jobMap[name])
      assert.ok(checkout, name)
      assert.ok(checkout[1].includes('fetch-depth: 0'))
      assert.ok(checkout[1].includes('ref: ${{ needs.release-please.outputs.released_commit }}'))
    }
    assert.ok(jobMap['release-please'].includes('released_commit: ${{ steps.release-commit.outputs.released_commit }}'))
    assert.ok(jobMap['release-please'].includes('RELEASE_OUTPUTS_JSON: ${{ toJSON(steps.release.outputs) }}'))
    assert.ok(jobMap['release-please'].includes('fetch-depth: 0'))
    assert.ok(jobMap['release-please'].includes('node scripts/resolve-release-commit.mjs --repository .'))
  })

  it('release please publishes metadata while hub jobs require hosted mode', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/release.yml'), 'utf8')
    const jobsSection = workflow.split('jobs:\n')[1]
    const jobMap = {}
    for (const part of jobsSection.split(/^(?=  [\w-]+:\n)/m)) {
      const m = /^  ([\w-]+):\n([\s\S]*)$/.exec(part)
      if (m) jobMap[m[1]] = m[2]
    }
    assert.ok(jobMap['release-please'].includes('googleapis/release-please-action@'))
    assert.ok(jobMap['release-please'].includes('publication: ${{ steps.release-commit.outputs.publication }}'))
    for (const name of ['publish-modules', 'publish-app']) {
      const condition = /^    if:[^\n]*(?:\n      [^\n]+)*/m.exec(jobMap[name])
      assert.ok(condition, name)
      assert.ok(condition[0].includes("needs.release-please.outputs.publication == 'hosted'"))
      assert.ok(jobMap[name].includes('WIPPY_HUB_TOKEN'))
    }
    assert.ok(jobMap['publish-modules'].includes('released_paths'))
    assert.ok(jobMap['publish-app'].includes('app_created'))
    assert.ok(jobMap['publish-app'].includes('publish-modules'))
  })

  it('publication runs on a runner set no test job takes', () => {
    const workflows = path.join(ROOT, '.github/workflows')
    const release = fs.readFileSync(path.join(workflows, 'release.yml'), 'utf8')
    assert.deepEqual([...release.matchAll(/^    runs-on: (.*)$/gm)].map(m => m[1]), Array(3).fill('kickside-k3s-publish'))
    for (const file of fs.readdirSync(workflows).filter(f => f.endsWith('.yml') && f !== 'release.yml')) {
      assert.equal(fs.readFileSync(path.join(workflows, file), 'utf8').includes('kickside-k3s-publish'), false, file)
    }
  })
})
