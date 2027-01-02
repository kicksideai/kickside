<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref } from 'vue'
import Dialog from 'primevue/dialog'
import { useComponentEvents, useComponentProps } from '../constants.ts'
import LinksBody from './LinksBody.vue'

// A host that gives the element an address shows it as a page. Without one it is a
// popup: Dialog owns the scrim, the close button and Escape, and closing it emits
// `close` for the host to dismiss the element.
const inPage = !!useComponentProps().value.basePath
const emit = useComponentEvents()
const open = ref(true)
function onVisible(visible: boolean) { if (!visible) emit('close', undefined) }
</script>

<template>
  <div v-if="inPage" class="ks-page"><LinksBody /></div>
  <Dialog
    v-else
    v-model:visible="open"
    modal
    header="Linked accounts"
    :dismissable-mask="true"
    :style="{ width: '520px', maxWidth: 'calc(100vw - 48px)' }"
    aria-label="Linked accounts"
    @update:visible="onVisible"
  >
    <LinksBody />
  </Dialog>
</template>
