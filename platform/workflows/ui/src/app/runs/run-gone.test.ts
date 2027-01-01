// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, it } from 'vitest'
import { RUN_GONE_TEXT, isRunGone } from './run-gone'

it('says of a run that is not found what the agent is told', () => {
  const server = readFileSync(resolve('../src/runs/run_state.lua'), 'utf8')
  expect(server).toContain(`M.GONE = "${RUN_GONE_TEXT}"`)
})

it('takes only a not-found answer for a run that is not found', () => {
  expect(isRunGone({ response: { status: 404 } })).toBe(true)
  for (const status of [401, 403, 500]) expect(isRunGone({ response: { status } })).toBe(false)
  expect(isRunGone(new Error('Network Error'))).toBe(false)
})
