// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { finishSetup } from '../../src/wizard/finish.ts'

const FINISH = '/api/v1/first-run/finish'
const SETUP = '/api/v1/first-run/setup'
const DEPENDENCIES = '/api/v1/keeper/hub/dependencies'
const UNINSTALL = `${DEPENDENCIES}/uninstall`
const FIRST_RUN = 'kickside/first-run'

function backend() {
  const state = { open: true, installed: true }
  const api = {
    post: vi.fn(async (url: string, _body?: unknown) => {
      if (url === FINISH) {
        const outcome = state.open ? 'completed' : 'already_closed'
        state.open = false
        return { data: { success: true, outcome } }
      }
      if (url === UNINSTALL) state.installed = false
      return { data: { success: true } }
    }),
    get: vi.fn(async (url: string, _options?: unknown) => ({
      data: url === SETUP
        ? { open: state.open }
        : { success: true, modules: state.installed ? [{ name: FIRST_RUN }] : [] },
    })),
  }
  return { api, state }
}

describe('enter workspace', () => {
  it('closes setup before uninstalling first-run through Keeper', async () => {
    const { api, state } = backend()
    await finishSetup(api as never)
    expect(api.post.mock.calls).toEqual([[FINISH], [UNINSTALL, { component: FIRST_RUN }]])
    expect(api.get).toHaveBeenCalledWith(DEPENDENCIES, { params: { entries: '0', migrations: '0' } })
    expect(state).toEqual({ open: false, installed: false })
  })

  it('retries the same finish endpoint after a lost completion response', async () => {
    const { api, state } = backend()
    state.open = false
    api.post.mockRejectedValueOnce(new Error('Network Error'))
    await expect(finishSetup(api as never)).rejects.toThrow('Network Error')
    expect(api.get).not.toHaveBeenCalled()
    expect(state.installed).toBe(true)
    await expect(finishSetup(api as never)).resolves.toBeUndefined()
    expect(api.get).not.toHaveBeenCalledWith(SETUP)
    expect(state.installed).toBe(false)
  })

  it('leaves first-run installed when setup could not be closed', async () => {
    const { api, state } = backend()
    api.post.mockRejectedValueOnce(new Error('Network Error'))
    await expect(finishSetup(api as never)).rejects.toThrow('Network Error')
    expect(api.post.mock.calls).toEqual([[FINISH]])
    expect(state.installed).toBe(true)
  })

  it('accepts a lost uninstall response when Keeper confirms removal', async () => {
    const { api, state } = backend()
    api.post.mockImplementationOnce(async () => {
      state.open = false
      return { data: { success: true, outcome: 'completed' } }
    }).mockImplementationOnce(async () => {
      state.installed = false
      throw new Error('Network Error')
    })
    await expect(finishSetup(api as never)).resolves.toBeUndefined()
  })

  it('permits retry when Keeper still lists first-run after uninstall', async () => {
    const { api, state } = backend()
    api.post.mockImplementationOnce(async () => {
      state.open = false
      return { data: { success: true, outcome: 'completed' } }
    }).mockRejectedValueOnce(new Error('Network Error'))
    await expect(finishSetup(api as never)).rejects.toThrow('Setup could not remove itself.')
    expect(state.open).toBe(false)
    await expect(finishSetup(api as never)).resolves.toBeUndefined()
    expect(state.installed).toBe(false)
  })
})
