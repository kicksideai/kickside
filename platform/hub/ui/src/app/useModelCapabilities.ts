// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import type { Events } from '../constants.ts'
import type { ModelCapabilities } from '../onboardingSelection.ts'

type Emit = (event: 'instrumentModelCapabilities', payload: Events['instrumentModelCapabilities']) => void

const TIMEOUT_MS = 8000

// Hub never reads model providers itself. The app host owns the model read and
// answers for each requested capability; a capability nobody answers for is
// reported as unavailable.
export function useModelCapabilities(emit: Emit) {
  const capabilities = ref<ModelCapabilities>({})
  let controller: AbortController | null = null

  function settle(requested: string[], value: unknown) {
    const row = value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
    capabilities.value = Object.fromEntries(requested.map(name => [name, row[name] === true]))
  }

  function request(requested: string[]) {
    const names = Array.from(new Set(requested.filter(Boolean)))
    if (!names.length) return
    controller?.abort()
    const current = new AbortController()
    controller = current
    let settled = false
    let accepted = false
    const finish = (value: unknown) => {
      if (settled || controller !== current) return
      settled = true
      clearTimeout(timer)
      settle(names, value)
    }
    const timer = setTimeout(() => {
      current.abort()
      finish({})
    }, TIMEOUT_MS)
    emit('instrumentModelCapabilities', {
      capabilities: [...names],
      signal: current.signal,
      accept: () => { if (!settled) accepted = true },
      respond: finish,
    })
    // CustomEvent dispatch is synchronous: without a host listener nothing
    // will answer, so the capabilities are unavailable now.
    if (!accepted) finish({})
  }

  function abort() {
    controller?.abort()
    controller = null
  }

  return { capabilities, request, abort }
}
