<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
// A single message with its next action, beside the outline of what setup
// covers.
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
      <h2>Your workspace, set up in a few steps.</h2>
      <ol>
        <li><b>1</b> Create the administrator account</li>
        <li><b>2</b> Name the workspace and add its logo</li>
        <li><b>3</b> Connect an AI model</li>
        <li><b>4</b> Install the modules you need</li>
        <li><b>5</b> Connect an external agent</li>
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
