// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, expect, it, vi } from 'vitest'
import { host } from '@wippy-fe/proxy'
import { confirmPasswordChange, endSessionAfterPasswordChange } from './sessionEnd.ts'

vi.mock('@wippy-fe/proxy', () => ({
  host: { confirm: vi.fn(), toast: vi.fn(), logout: vi.fn() },
}))

afterEach(() => vi.resetAllMocks())

it('tells the person the change signs every session out before it is made', async () => {
  vi.mocked(host.confirm).mockResolvedValue(true)

  expect(await confirmPasswordChange()).toBe(true)
  expect(host.confirm).toHaveBeenCalledWith(expect.objectContaining({
    header: 'Change your password?',
    message: expect.stringContaining('signed out'),
    acceptLabel: 'Change password',
    rejectLabel: 'Cancel',
  }))
})

it('confirms the saved change and signs out', () => {
  endSessionAfterPasswordChange()

  expect(host.toast).toHaveBeenCalledWith(expect.objectContaining({ severity: 'success', summary: 'Password changed' }))
  expect(host.logout).toHaveBeenCalledTimes(1)
})
