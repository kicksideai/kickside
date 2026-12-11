// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, ref } from 'vue'
import type { HubInstalledRequiredSetup, keeperHub } from '../keeper-hub.ts'
import { runRequiredSetups } from './requiredSetup.ts'

type SetupClient = Pick<ReturnType<typeof keeperHub>, 'installedRequiredSetups' | 'requiredSetupStatus' | 'applyRequiredSetup'>

// The required setup installed modules bind and that is not ready yet, as the
// Hub reports it, and the action that runs it again.
export function useInstalledRequiredSetups(hub: SetupClient, apiMessage: (cause: unknown, fallback: string) => string) {
  const pending = ref<HubInstalledRequiredSetup[]>([])
  const finishing = ref(false)
  const setupError = ref('')
  const runnable = computed(() => pending.value.flatMap(setup => setup.descriptor ? [setup.descriptor] : []))

  async function refreshSetups(): Promise<void> {
    try {
      pending.value = (await hub.installedRequiredSetups()).filter(setup => !setup.ready)
    } catch (cause) {
      setupError.value = apiMessage(cause, 'The required setup status could not be read. Try again.')
    }
  }

  async function finishSetups(): Promise<void> {
    if (finishing.value || !runnable.value.length) return
    finishing.value = true
    setupError.value = ''
    try {
      await runRequiredSetups(hub, runnable.value)
    } catch (cause) {
      setupError.value = `${apiMessage(cause, 'Required setup did not finish.')} Run the setup again, or continue and finish it later in Settings, Modules.`
    }
    await refreshSetups()
    finishing.value = false
  }

  return { pending, finishing, setupError, runnable, refreshSetups, finishSetups }
}
