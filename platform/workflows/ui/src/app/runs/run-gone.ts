// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// A run the server does not find: every surface says it with these words. The agent reads the same
// sentence (runs/run_state.lua).
import { httpStatus } from '../api/http-error'

export const RUN_GONE_CHIP = 'Not available'
export const RUN_GONE_TEXT = 'Information about this run was not found. This is normal: finished runs are removed after a while.'

export function isRunGone(cause: unknown): boolean {
  return httpStatus(cause) === 404
}
