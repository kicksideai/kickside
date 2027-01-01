<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { RUN_GONE_CHIP, RUN_GONE_TEXT } from './run-gone'
</script>

<template>
  <div class="wf-run-gone kx-notice" role="status">
    <span class="wf-run-gone-chip kx-tag-sm">{{ RUN_GONE_CHIP }}</span>
    <p class="kx-notice-text">{{ RUN_GONE_TEXT }}</p>
    <slot />
  </div>
</template>
