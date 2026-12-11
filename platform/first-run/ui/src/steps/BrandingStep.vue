<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'
import { useMountedElement } from '../components/useMountedElement.ts'
import type { NavLayout } from '../wizard/identity.ts'

// Appearance owns the logo and layout form: the step mounts its element, shows
// each edit in the rail, and moves on when it reports done or skip. When the
// element cannot load, the step itself offers Back and Skip.
const props = defineProps<{ count: string }>()
// done reports whether a setting changed; an unchanged step keeps the defaults.
const emit = defineEmits<{ done: [changed: boolean]; skip: []; back: []; change: [edit: { logoUrl: string; layout: NavLayout }] }>()

const { hostEl, loading, failed, mount } = useMountedElement('kickside-appearance-branding', {
  done: event => emit('done', (event as CustomEvent<{ changed?: boolean }>).detail?.changed === true),
  skip: () => emit('skip'),
  back: () => emit('back'),
  change: event => {
    const detail = (event as CustomEvent<{ logo_url?: string; layout?: string }>).detail || {}
    emit('change', { logoUrl: detail.logo_url || '', layout: detail.layout === 'horizontal' ? 'horizontal' : 'vertical' })
  },
}, 'The logo and layout settings could not load. Check the connection and try again.')
</script>

<template>
  <StepFrame
    :count="props.count"
    title="Add your logo and choose a layout"
    lead="Both show in the workspace header and on the sign-in page. Settings, Appearance changes them any time."
    :can-back="Boolean(failed)"
    :skip-label="failed ? 'Skip for now' : undefined"
    @back="emit('back')"
    @skip="emit('skip')"
  >
    <div v-if="loading" class="fr-loading" role="status"><span class="kx-spin" aria-hidden="true" /> Loading the logo and layout settings</div>
    <Alert v-if="failed">
      {{ failed }}
      <template #actions>
        <button type="button" class="kx-btn kx-btn-primary" @click="mount">Retry</button>
      </template>
    </Alert>
    <div ref="hostEl" class="fr-component" />
  </StepFrame>
</template>
