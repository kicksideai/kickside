<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { host } from '@wippy-fe/proxy'
import { followChatIntroLink, renderChatIntro } from '@widgets/chatIntroMarkdown'
import { readable } from './run-state-view'

// What a run or a step returned: prose as Markdown, a small record as labelled facts,
// anything deeper as one line that opens to its JSON.
const props = defineProps<{ value: unknown }>()
const view = computed(() => readable(props.value))
const open = ref(false)
const html = computed(() => (view.value.kind === 'text' ? renderChatIntro(view.value.text) : ''))
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div v-if="view.kind === 'text'" class="kx-chat-intro-markdown" @click="followChatIntroLink($event, host.navigate)" v-html="html" />
  <dl v-else-if="view.kind === 'facts'" class="rs-facts">
    <template v-for="fact in view.facts" :key="fact.label">
      <dt>{{ fact.label }}</dt>
      <dd>{{ fact.value }}</dd>
    </template>
  </dl>
  <div v-else-if="view.kind === 'json'">
    <p>{{ view.summary }} <button type="button" class="rs-inline" :aria-expanded="open" @click="open = !open">{{ open ? 'Hide data' : 'Show data' }}</button></p>
    <pre v-if="open" class="rs-json">{{ view.text }}<template v-if="view.hiddenLines">
… {{ view.hiddenLines }} more lines</template></pre>
  </div>
</template>
