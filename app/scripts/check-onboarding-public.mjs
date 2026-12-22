#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Check onboarding package roots, add-ons and provider choices against the anonymous public Hub.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

const APP_SOURCE = fileURLToPath(new URL('../src', import.meta.url))
const HUB_MODULES = 'https://hub.wippy.ai/api/v1/modules'
const PROFILE_TYPE = 'kickside.hub:onboarding_profile'
const COMPONENT_ID = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/

function* packages() {
  const paths = readdirSync(APP_SOURCE, { recursive: true }).filter((path) => path.endsWith('.yaml')).sort()
  for (const path of paths) {
    const document = parse(readFileSync(join(APP_SOURCE, path), 'utf8'), { version: '1.1' })
    if (document === null || typeof document !== 'object' || Array.isArray(document)) continue
    for (const entry of document.entries ?? []) {
      // Saved profile IDs that are no longer menu cards are validated too.
      const { name } = entry
      if (entry.meta?.type !== PROFILE_TYPE && !name.startsWith('onboarding_profile.')) continue
      const roots = [...(entry.packages ?? []), ...(entry.addons ?? [])]
      for (const group of entry.choose_one ?? []) roots.push(...(group.options ?? []))
      for (const item of roots) {
        yield [name, item !== null && typeof item === 'object' ? item : { component: item }]
      }
    }
  }
}

async function verifyPackage(component) {
  if (typeof component !== 'string' || !COMPONENT_ID.test(component)) throw new Error('Invalid package ID')
  const response = await fetch(`${HUB_MODULES}/${component}`, { signal: AbortSignal.timeout(15000) })
  if (!response.ok) throw new Error(`HTTP Error ${response.status}: ${response.statusText}`)
  const module = await response.json()
  if (`${module.org_name}/${module.name}` !== component
    || module.visibility !== 'public'
    || module.status !== 'published'
    || module.deprecated !== false
    || !module.latest_version) {
    throw new Error('Expected a public, published, non-deprecated release')
  }
  return new Set((module.requirements ?? []).map((requirement) => requirement.name))
}

const checked = new Map()
const failures = []
for (const [profile, item] of packages()) {
  const { component } = item
  try {
    if (!checked.has(component)) checked.set(component, await verifyPackage(component))
    const unknown = [...new Set((item.parameters ?? []).map((param) => param.name))]
      .filter((name) => !checked.get(component).has(name))
    if (unknown.length) throw new Error(`Undeclared requirements: ${unknown.sort().join(', ')}`)
  } catch (error) {
    failures.push(`${profile} / ${component}: ${error.message}`)
  }
}
if (failures.length) {
  console.error(failures.join('\n'))
  process.exit(1)
}
if (!checked.size) {
  console.error('No onboarding package roots found')
  process.exit(1)
}
console.log(`Verified ${checked.size} public onboarding package roots`)
