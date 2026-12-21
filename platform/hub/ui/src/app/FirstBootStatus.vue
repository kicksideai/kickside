<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { api } from '@wippy-fe/proxy'
import { keeperHub, type FirstBootInstallStatus, type FirstBootModuleStatus, type InstallRunStatus } from '../keeper-hub.ts'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import InstallFailure from './InstallFailure.vue'
import type { InstallRunRow } from './useInstallRun.ts'

// The page follows the module install run setup starts and hands it in.
const props = defineProps<{ run?: InstallRunStatus | null; runRows?: InstallRunRow[] }>()

const POLL_MS = 3000
const hub = keeperHub(api)
const state = ref<FirstBootInstallStatus | null>(null)
let timer: ReturnType<typeof setTimeout> | undefined
let stopped = false
let watching = false
let retryDelay = POLL_MS

const ICONS: Record<FirstBootModuleStatus, string> = {
  pending: 'tabler:clock',
  installing: 'tabler:loader-2',
  installed: 'tabler:circle-check',
  failed: 'tabler:alert-circle',
}
const LABELS: Record<FirstBootModuleStatus, string> = {
  pending: 'Waiting',
  installing: 'Installing',
  installed: 'Installed',
  failed: 'Failed',
}

const runState = computed(() => {
  const run = props.run
  if (!run || run.status === 'none') return null
  if (run.status === 'running') return run.active ? 'running' : 'interrupted'
  return (props.runRows || []).some(row => row.status === 'failed') ? 'failed' : null
})
const RUN_TITLES = {
  running: 'Installing modules',
  interrupted: 'The module install stopped before it finished',
  failed: 'Some modules could not be installed',
}

async function load() {
  try {
    const next = await hub.firstBootStatus()
    if (stopped) return
    state.value = next
    const invalidSelection = next.retryable === false && next.modules.length === 0
    if (next.configured && next.status !== 'completed' && !invalidSelection) {
      watching = true
      retryDelay = next.status === 'failed' ? Math.min(30000, retryDelay * 2) : POLL_MS
      timer = setTimeout(load, retryDelay)
    } else if (watching) {
      watching = false
      window.dispatchEvent(new CustomEvent('kickside:modules-changed'))
    }
  } catch {
    if (stopped) return
    timer = setTimeout(load, retryDelay)
    retryDelay = Math.min(30000, retryDelay * 2)
  }
}

onMounted(load)
onBeforeUnmount(() => {
  stopped = true
  if (timer) clearTimeout(timer)
})
</script>

<template>
  <section v-if="state?.configured && state.status !== 'completed'" class="km-first-boot" aria-live="polite">
    <p class="km-first-boot-title">
      {{ state.status === 'failed' ? 'Review the modules chosen at signup' : 'Installing the modules chosen at signup' }}
    </p>
    <p v-if="state.message" class="km-first-boot-msg">{{ state.message }}</p>
    <ul class="km-first-boot-list">
      <li v-for="item in state.modules" :key="item.component" class="km-first-boot-item">
        <Icon :icon="ICONS[item.status]" :class="['km-i', item.status === 'installing' && 'spin', `km-first-boot-${item.status}`]" aria-hidden="true" />
        <span v-cut-title class="km-first-boot-name kx-cut">{{ item.component }}</span>
        <span class="km-first-boot-state">{{ LABELS[item.status] }}</span>
        <InstallFailure v-if="item.status === 'failed'" :code="item.code" :detail="item.message" />
        <span v-else-if="item.message" v-cut-title class="km-first-boot-detail kx-cut">{{ item.message }}</span>
      </li>
    </ul>
    <p v-if="state.retryable === false && state.modules.length === 0" class="km-first-boot-msg">Correct the module list in the workspace configuration.</p>
    <p v-else-if="state.status === 'failed' && state.retryable === true" class="km-first-boot-msg">Pending modules retry automatically. Review the failed modules separately.</p>
    <p v-else-if="state.status === 'failed'" class="km-first-boot-msg">Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.</p>
  </section>
  <section v-if="runState" class="km-first-boot km-install-run" aria-live="polite">
    <p class="km-first-boot-title">{{ RUN_TITLES[runState] }}</p>
    <ul class="km-first-boot-list">
      <li v-for="row in runRows" :key="row.component" class="km-first-boot-item">
        <Icon :icon="ICONS[row.status]" :class="['km-i', row.status === 'installing' && runState === 'running' && 'spin', `km-first-boot-${row.status}`]" aria-hidden="true" />
        <span v-cut-title class="km-first-boot-name kx-cut">{{ row.component }}</span>
        <span class="km-first-boot-state">{{ row.needsSettings ? 'Needs settings' : LABELS[row.status] }}</span>
        <InstallFailure v-if="row.status === 'failed'" :code="row.code" :detail="row.detail" :missing="row.missing" />
      </li>
    </ul>
    <p v-if="runState === 'running'" class="km-first-boot-msg">Install and Update wait until these modules finish.</p>
    <p v-else-if="runState === 'interrupted'" class="km-first-boot-msg">Open setup and resume the install to finish the rest.</p>
  </section>
</template>
