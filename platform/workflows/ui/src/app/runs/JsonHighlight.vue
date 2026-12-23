<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'

interface JsonToken {
  kind: 'key' | 'str' | 'num' | 'bool' | 'punc'
  text: string
}

const props = defineProps<{
  text: string
}>()

const TOKEN_RE = /("(?:\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g

const tokens = computed<JsonToken[]>(() => {
  const raw = props.text || ''
  const out: JsonToken[] = []
  let last = 0
  TOKEN_RE.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = TOKEN_RE.exec(raw)) !== null) {
    if (match.index > last) {
      out.push({ kind: 'punc', text: raw.slice(last, match.index) })
    }
    const val = match[0]
    if (val.startsWith('"')) {
      if (val.endsWith(':')) {
        out.push({ kind: 'key', text: val.slice(0, -1) })
        out.push({ kind: 'punc', text: ':' })
      } else {
        out.push({ kind: 'str', text: val })
      }
    } else if (val === 'true' || val === 'false' || val === 'null') {
      out.push({ kind: 'bool', text: val })
    } else {
      out.push({ kind: 'num', text: val })
    }
    last = match.index + val.length
  }
  if (last < raw.length) {
    out.push({ kind: 'punc', text: raw.slice(last) })
  }
  return out
})
</script>

<template>
  <pre class="wf-json-box wf-mono"><template v-for="(tok, idx) in tokens" :key="idx"><span :class="`wf-j-${tok.kind}`">{{ tok.text }}</span></template></pre>
</template>
