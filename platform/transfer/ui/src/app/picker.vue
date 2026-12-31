<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import Dialog from 'primevue/dialog'
import { useComponentEvents, useComponentProps } from '../constants.ts'
import PickerBody from './PickerBody.vue'

// A host that gives the element an address shows it as a page. Without one it is a
// popup: `open` drives the Dialog, and any dismissal (mask click, header X, Cancel or
// Escape) ends in `close` for the host to dismiss the element.
const inPage = !!useComponentProps().value.basePath
const emit = useComponentEvents()
const open = ref(true)
function onVisible(visible: boolean) { if (!visible) emit('close', undefined) }
function onKey(e: KeyboardEvent) { if (e.key === 'Escape') open.value = false }

if (!inPage) {
  onMounted(() => window.addEventListener('keydown', onKey))
  onUnmounted(() => window.removeEventListener('keydown', onKey))
}
</script>

<template>
  <div v-if="inPage" class="ks-page"><PickerBody /></div>
  <Dialog
    v-else
    v-model:visible="open"
    modal
    header="Export / Import"
    :dismissable-mask="true"
    :close-on-escape="false"
    :style="{ width: '560px', maxWidth: 'calc(100vw - 48px)' }"
    aria-label="Export / Import components"
    class="ks-dialog"
    @update:visible="onVisible"
  >
    <PickerBody cancellable @cancel="open = false" />
  </Dialog>
</template>
