// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/* Which self-hosted runner set a CI job gets. */

import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { load } from '../scripts/yaml_safe.mjs'

const WORKFLOW = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '.github/workflows/ci.yml')
const OURS = 'kicksideai/kickside'

function evaluate(expression, context) {
  const js = expression.replace(/\b(?:github|matrix)\.[\w.*-]+/g, name => `context(${JSON.stringify(name)})`)
  const fn = new Function('context', 'startsWith', 'contains', `return (${js});`)
  return fn(
    key => context[key],
    (value, prefix) => (value || '').startsWith(prefix),
    (values, item) => (values || []).includes(item),
  )
}

function pullRequest(labels = [], head = OURS, ref = '7/merge', event = 'pull_request') {
  return {
    'github.event_name': event,
    'github.repository': OURS,
    'github.ref_name': ref,
    'github.event.pull_request.labels.*.name': labels,
    'github.event.pull_request.head.repo.full_name': head,
  }
}

function getChoices() {
  const text = fs.readFileSync(WORKFLOW, 'utf8')
  const choices = [...text.matchAll(/^\s*runs-on: \$\{\{ (.*'kickside-k3s'.*) \}\}$/gm)].map(m => m[1])
  assert.ok(choices.length > 0)
  return choices
}

const chosen = (choices, context) => [...new Set(choices.map(choice => evaluate(choice, context)))]

test('the release branch takes the release set', () => {
  const choices = getChoices()
  const push = { 'github.event_name': 'push', 'github.repository': OURS, 'github.ref_name': 'release-please--branches--main' }
  assert.deepEqual(chosen(choices, push), ['kickside-k3s-release'])
})

test('a pull request of ours labelled release takes the release set', () => {
  const choices = getChoices()
  assert.deepEqual(chosen(choices, pullRequest(['module:app', 'release'])), ['kickside-k3s-release'])
})

test('other pull requests and pushes take the common set', () => {
  const choices = getChoices()
  for (const ctx of [
    pullRequest(),
    pullRequest(['autorelease: pending']),
    { 'github.event_name': 'push', 'github.repository': OURS, 'github.ref_name': 'main' },
  ]) {
    assert.deepEqual(chosen(choices, ctx), ['kickside-k3s'])
  }
})

test('a pull request from outside takes the common set whatever its label', () => {
  const choices = getChoices()
  assert.deepEqual(chosen(choices, pullRequest(['release'], 'someone/kickside')), ['kickside-k3s'])
})

test('load rows keep their own set', () => {
  const choices = getChoices()
  const ctx = { ...pullRequest(['release']), 'matrix.runner': 'large' }
  assert.ok(chosen(choices, ctx).includes('kickside-k3s-large'))
})

test('external fork pull requests never run on self-hosted k3s runners', () => {
  const workflow = load(fs.readFileSync(WORKFLOW, 'utf8'))
  const forkPr = pullRequest(['release'], 'someone/kickside')
  const samePr = pullRequest(['release'], OURS)
  const push = { 'github.event_name': 'push', 'github.repository': OURS, 'github.ref_name': 'main' }
  for (const [name, job] of Object.entries(workflow.jobs)) {
    const runsOn = String(job['runs-on'] ?? '')
    if (!runsOn.includes('kickside-k3s')) continue
    const guard = job.if ?? ''
    assert.ok(guard.includes('github.event.pull_request.head.repo.full_name == github.repository'), name)
    const clause = "!startsWith(github.event_name, 'pull_request') || github.event.pull_request.head.repo.full_name == github.repository"
    assert.ok(guard.includes(clause), name)
    assert.equal(evaluate(clause, forkPr), false, name)
    assert.equal(evaluate(clause, samePr), true, name)
    assert.equal(evaluate(clause, push), true, name)
    const forkJob = workflow.jobs[`${name}-fork`]
    assert.ok(forkJob, `missing hosted fork job for ${name}`)
    assert.equal(forkJob['runs-on'], 'ubuntu-24.04', `${name}-fork`)
    assert.equal(Object.hasOwn(forkJob, 'container'), false, `${name}-fork`)
    const forkClause = "startsWith(github.event_name, 'pull_request') && github.event.pull_request.head.repo.full_name != github.repository"
    assert.ok((forkJob.if ?? '').includes(forkClause), `${name}-fork`)
    assert.equal(evaluate(forkClause, forkPr), true, `${name}-fork`)
    assert.equal(evaluate(forkClause, samePr), false, `${name}-fork`)
    assert.equal(evaluate(forkClause, push), false, `${name}-fork`)
    const postgres = forkJob.services?.postgres
    if (postgres) {
      assert.ok((postgres.ports ?? []).includes('5433:5433'), `${name}-fork postgres must publish port 5433`)
    }
  }
})

const LIMITS = {
  'ci.yml': { modules: 30, 'app-release-assets': 20 },
  'release.yml': { 'release-please': 10, 'publish-modules': 30, 'publish-app': 20 },
}

test('time limits on cluster jobs cover every step and leave the wait for a machine out', () => {
  for (const [file, limits] of Object.entries(LIMITS)) {
    const workflow = load(fs.readFileSync(path.join(path.dirname(WORKFLOW), file), 'utf8'))
    const cluster = Object.entries(workflow.jobs).filter(([, job]) => String(job['runs-on'] ?? '').includes('kickside-k3s'))
    assert.deepEqual(cluster.map(([name]) => name).sort(), Object.keys(limits).sort(), file)
    for (const [name, job] of cluster) {
      assert.equal(job['timeout-minutes'], undefined, `${file} ${name}`)
      for (const step of job.steps) {
        assert.equal(step['timeout-minutes'], limits[name], `${file} ${name}: ${step.name ?? step.uses ?? step.id}`)
      }
    }
  }
})

test('the install scripts are tested on every system when one of their files changes', () => {
  const root = path.resolve(path.dirname(WORKFLOW), '../..')
  const workflow = load(fs.readFileSync(path.join(path.dirname(WORKFLOW), 'install-scripts.yml'), 'utf8'))
  const files = ['install.sh', 'install.ps1', 'scripts/install-scripts.test.mjs', '.github/workflows/install-scripts.yml']
  for (const event of ['push', 'pull_request']) assert.deepEqual(workflow.on[event].paths, files, event)
  for (const file of files) assert.ok(fs.existsSync(path.join(root, file)), file)
  const job = workflow.jobs['install-scripts']
  assert.equal(job['runs-on'], '${{ matrix.os }}')
  assert.deepEqual(job.strategy.matrix.include.map(row => [row.os, row.require]), [
    ['ubuntu-latest', 'sh,bash,pwsh'],
    ['macos-latest', 'sh,bash'],
    ['windows-latest', 'pwsh,powershell'],
  ])
  const run = job.steps.find(step => step.run === 'node --test scripts/install-scripts.test.mjs')
  assert.equal(run?.env?.INSTALL_TEST_REQUIRE, '${{ matrix.require }}')
})
