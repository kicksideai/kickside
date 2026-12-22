<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onUnmounted, ref, watch, watchEffect } from 'vue'
import { Icon } from '@iconify/vue'
import { useHost, useProps } from '@wippy-fe/webcomponent-vue'
import type { host as proxyHost } from '@wippy-fe/proxy'
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { parseMeta, readOutcome, readRequest, readValues, timeLeft, type ApprovalValue } from './approvalItem.ts'
import { useSessionsApi } from './useSessionsApi.ts'

export interface ApprovalItemProps {
  itemId?: string
  content?: string
  dataMeta?: string
  dataStatus?: string
  dataAction?: string
  dataCreatedAt?: string
  dataResolvedAt?: string
}

// The tool approval an assistant waits for, read in the order a person decides:
// what will happen, every value of the call, who asks and where, how long is left, and what the author
// says about it, while it waits. The Inbox header names the tool. After a decision or the end
// of the wait, the clock gives way to the outcome.
const props = useProps<ApprovalItemProps>()
const host = useHost<typeof proxyHost>()

const meta = computed(() => parseMeta(props.value.dataMeta))
const request = computed(() => readRequest(meta.value))
const outcome = computed(() => readOutcome(props.value.dataStatus ?? '', props.value.dataAction ?? '', meta.value.outcome))
const headline = computed(() => request.value.sentence || `Run ${request.value.tool}?`)
const startedAt = computed(() => {
  const seconds = Number(props.value.dataCreatedAt)
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : null
})
// The note helps to decide, so it leaves with the wait. Its place stays when the
// request ends while the person reads it: the buttons below must not move up.
const waitedHere = !outcome.value
const link = computed(() => (request.value.sessionId ? `/sessions/${request.value.sessionId}` : ''))

// The conversation holds the full values, so the item reads them there. The call
// that waits is among its newest messages.
const RECENT = 50
const values = ref<ApprovalValue[]>([])
const valuesState = ref<'loading' | 'ready' | 'missing'>('ready')
const { messages } = useSessionsApi()
watch(() => request.value.approvalId, async (id) => {
  values.value = []
  valuesState.value = id ? 'loading' : 'ready'
  if (!id) return
  const found = await messages(request.value.sessionId, RECENT)
    .then(rows => readValues(rows, id, meta.value.arguments), () => null)
  if (request.value.approvalId !== id) return
  values.value = found ?? []
  valuesState.value = found ? 'ready' : 'missing'
}, { immediate: true })

const now = ref(Date.now())
let ticker: ReturnType<typeof setInterval> | undefined
watchEffect(() => {
  const counting = !outcome.value && request.value.expiresAt !== null
  if (counting && ticker === undefined) ticker = setInterval(() => { now.value = Date.now() }, 1000)
  if (!counting && ticker !== undefined) { clearInterval(ticker); ticker = undefined }
})
onUnmounted(() => { if (ticker !== undefined) clearInterval(ticker) })

const left = computed(() => (request.value.expiresAt === null ? null : timeLeft(request.value.expiresAt, startedAt.value, now.value)))

function openConversation(event: MouseEvent) {
  if (!host || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  host.openSession(request.value.sessionId)
}
</script>

<template>
  <article class="kx-approval" :data-state="outcome ? 'ended' : 'waiting'">
    <p class="kx-approval-sentence" data-testid="approval-sentence">{{ headline }}</p>

    <p v-if="valuesState !== 'ready'" class="kx-approval-values-state" role="status" data-testid="approval-values-state">
      {{ valuesState === 'loading' ? 'Loading the full values…' : 'The full values cannot be shown here. Open the conversation to read them.' }}
    </p>
    <dl v-if="values.length" class="kx-approval-values" data-testid="approval-values">
      <div v-for="value in values" :key="value.key" class="kx-approval-value" :class="{ 'is-text': value.text }">
        <dt>{{ value.label }}</dt>
        <dd v-if="value.text" class="kx-approval-text" tabindex="0" role="region" :aria-label="value.label">{{ value.text }}</dd>
        <dd v-else><span v-for="(line, index) in value.lines" :key="index">{{ line }}</span></dd>
      </div>
    </dl>

    <dl v-if="request.agent || link" class="kx-approval-facts">
      <div v-if="request.agent" class="kx-approval-fact">
        <dt>Asked by</dt>
        <dd><span v-cut-title class="kx-cut" data-testid="approval-agent">{{ request.agent }}</span></dd>
      </div>
      <div v-if="link" class="kx-approval-fact">
        <dt>Conversation</dt>
        <dd>
          <a class="kx-approval-link" :href="link" data-testid="approval-conversation" @click="openConversation">
            <span v-cut-title class="kx-cut">{{ request.conversation || 'Open the conversation' }}</span>
            <Icon icon="tabler:arrow-up-right" aria-hidden="true" />
          </a>
        </dd>
      </div>
    </dl>

    <section
      v-if="outcome"
      class="kx-approval-outcome"
      :class="`is-${outcome.tone}`"
      role="status"
      data-testid="approval-outcome"
    >
      <Icon :icon="outcome.icon" class="kx-approval-outcome-icon" aria-hidden="true" />
      <div class="kx-approval-outcome-text">
        <strong>{{ outcome.title }}</strong>
        <span>{{ outcome.detail }}</span>
      </div>
    </section>
    <section
      v-else-if="left"
      class="kx-approval-clock"
      :class="{ 'is-urgent': left.urgent, 'is-over': left.over }"
      data-testid="approval-clock"
    >
      <div class="kx-approval-clock-line">
        <Icon :icon="left.over ? 'tabler:hourglass-off' : 'tabler:hourglass-high'" aria-hidden="true" />
        <span role="timer" aria-live="off">{{ left.label }}</span>
      </div>
      <div class="kx-approval-track" aria-hidden="true">
        <span class="kx-approval-fill" :style="{ transform: `scaleX(${left.fraction})` }" />
      </div>
    </section>

    <p
      v-if="request.note && (!outcome || waitedHere)"
      class="kx-approval-note"
      :data-testid="outcome ? 'approval-note-place' : 'approval-note'"
      :aria-hidden="outcome ? 'true' : undefined"
      :style="{ visibility: outcome ? 'hidden' : undefined }"
    >
      <Icon icon="tabler:info-circle" aria-hidden="true" />
      <span>{{ request.note }}</span>
    </p>
  </article>
</template>
