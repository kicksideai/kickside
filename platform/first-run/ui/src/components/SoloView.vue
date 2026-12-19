<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
// A single message with its next action, beside the outline of the two setup
// screens.
defineProps<{ title: string; lead?: string }>()
</script>

<template>
  <div class="fr-solo">
    <aside class="fr-solo-aside">
      <div class="fr-identity">
        <span class="fr-mark">K</span>
        <span class="fr-identity-text">
          <span v-cut-title class="fr-identity-name kx-cut">KickSide</span>
          <span v-cut-title class="fr-identity-sub kx-cut">Workspace setup</span>
        </span>
      </div>
      <h2>Your workspace, set up in two screens.</h2>
      <ol>
        <li><b>1</b> Create the administrator account</li>
        <li><b>2</b> Open your workspace. Name, logo, AI model, modules and an external agent are optional and wait there.</li>
      </ol>
    </aside>
    <main class="fr-solo-main">
      <section class="fr-solo-card" aria-labelledby="fr-solo-title">
        <h1 id="fr-solo-title" class="fr-title">{{ title }}</h1>
        <p v-if="lead" class="fr-lead">{{ lead }}</p>
        <div v-if="$slots.default" class="fr-body"><slot /></div>
        <div v-if="$slots.actions" class="fr-actions"><slot name="actions" /></div>
      </section>
    </main>
  </div>
</template>
