<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

// Why something failed: a plain sentence, and the server's own text behind Error details with
// a copy button for whoever has to look into it.
const props = defineProps<{ sentence: string; detail: string }>()

const open = ref(false)
const copy = ref<'idle' | 'copied' | 'failed'>('idle')
let reset: ReturnType<typeof setTimeout> | undefined
const detailId = `run-failure-${Math.random().toString(36).slice(2, 10)}`

async function copyDetail(): Promise<void> {
  clearTimeout(reset)
  copy.value = await navigator.clipboard.writeText(props.detail).then(() => 'copied' as const, () => 'failed' as const)
  reset = setTimeout(() => { copy.value = 'idle' }, 2000)
}
onBeforeUnmount(() => clearTimeout(reset))
</script>

<template>
  <div class="rs-failure">
    <p class="rs-sentence">
      {{ sentence }}
      <button v-if="detail" type="button" class="rs-inline" :aria-expanded="open" :aria-controls="detailId" @click="open = !open">{{ open ? 'Hide details' : 'Error details' }}</button>
    </p>
    <div v-if="detail && open" :id="detailId" class="rs-raw">
      <pre>{{ detail }}</pre>
      <button type="button" class="rs-inline" @click="copyDetail">{{ copy === 'copied' ? 'Copied' : copy === 'failed' ? 'Could not copy' : 'Copy' }}</button>
    </div>
  </div>
</template>
