// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { ref } from 'vue'
import type { Events } from '../constants.ts'
import type { ModelCapabilities } from '../onboardingSelection.ts'

type Emit = (event: 'instrumentModelCapabilities', payload: Events['instrumentModelCapabilities']) => void

const TIMEOUT_MS = 8000

// Hub never reads model providers itself. The app host owns the model read and
// answers for each requested capability. An unanswered check is recorded as null.
export function useModelCapabilities(emit: Emit) {
  const capabilities = ref<ModelCapabilities>({})
  let controller: AbortController | null = null

  function settle(requested: string[], value: unknown) {
    const row = value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {}
    capabilities.value = Object.fromEntries(requested.map(name => {
      const result = Object.hasOwn(row, name) ? row[name] : null
      return [name, typeof result === 'boolean' ? result : null]
    }))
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
      if (settled || current.signal.aborted || controller !== current) return
      settled = true
      clearTimeout(timer)
      settle(names, value)
    }
    const timer = setTimeout(() => {
      finish({})
      current.abort()
    }, TIMEOUT_MS)
    current.signal.addEventListener('abort', () => clearTimeout(timer), { once: true })
    emit('instrumentModelCapabilities', {
      capabilities: [...names],
      signal: current.signal,
      accept: () => { if (!settled) accepted = true },
      respond: finish,
    })
    // CustomEvent dispatch is synchronous, so an unaccepted request has no host to answer it.
    if (!accepted) finish({})
  }

  function abort() {
    controller?.abort()
    controller = null
  }

  return { capabilities, request, abort }
}
