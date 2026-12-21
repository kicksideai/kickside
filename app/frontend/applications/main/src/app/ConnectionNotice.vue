<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
</script>

<template>
  <div class="connection-notice">
    <div class="kx-notice warn" role="alert">
      <Icon icon="tabler:plug-connected-x" aria-hidden="true" />
      <span class="kx-notice-text"><strong>KickSide does not answer.</strong> If you stopped it, start it again in the terminal; this page then continues by itself.</span>
    </div>
  </div>
</template>

<style scoped src="@kickside/ui-kit/kx-overlay.css"></style>
<style scoped>
.connection-notice { flex: none; padding: 8px 12px; background: var(--p-content-background); }
</style>
