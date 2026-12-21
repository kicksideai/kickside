<script setup lang="ts">
import { ref, shallowRef, computed, nextTick, watch, onBeforeUnmount, onMounted } from 'vue'
import { Icon } from '@iconify/vue'
import { api, on } from '@wippy-fe/proxy'
import { useProps } from '@wippy-fe/webcomponent-vue'
import { usePreview } from '../preview/usePreview'
import { needsPaging } from '../preview/protocol'
import TablePager from './TablePager.vue'

const props = useProps<{ source?: string; sourceUrl?: string }>()
const preview = usePreview()
const { result, loading, error } = preview
const fetching = ref(false)
let loadSequence = 0
let diagramGeneration = 0
const body = ref<HTMLElement | null>(null)
onBeforeUnmount(() => { loadSequence++; diagramGeneration++ })
async function load() {
  const sequence = ++loadSequence
  preview.clear()
  fetching.value = false
  const inline = props.value?.source
  if (typeof inline === 'string' && inline.trim()) { preview.markdown(inline); return }
  const url = props.value?.sourceUrl
  if (!url) return
  fetching.value = true
  try {
    const { data } = await api.get(url, { responseType: 'text' })
    if (sequence !== loadSequence) return
    preview.markdown(typeof data === 'string' ? data : String(data ?? ''))
  } catch (cause: unknown) {
    if (sequence !== loadSequence) return
    error.value = cause instanceof Error ? cause.message : 'Could not load content'
  } finally {
    if (sequence === loadSequence) fetching.value = false
  }
}
watch(() => [props.value?.source, props.value?.sourceUrl], load, { immediate: true })
const html = computed(() => result.value?.kind === 'markdown' ? result.value.html : '')
// The palette of the chart component (chart_svg.PALETTE in kickside/agents): 3:1 or better on a light and on a dark
// page. Mermaid names twelve slices; the ninth starts over. Black is the label colour that reads on all eight.
const SLICES = ['#2f7fe0', '#e0661f', '#079e80', '#c2850a', '#d6548d', '#2e9e3a', '#7e6ae6', '#e04c4d']
const PIE = {
  ...Object.fromEntries(Array.from({ length: 12 }, (_, at) => [`pie${at + 1}`, SLICES[at % SLICES.length]])),
  pieOpacity: '1', pieSectionTextColor: '#000000',
}
// The source of each diagram block; drawing replaces it in the block.
const diagramSources = new WeakMap<HTMLElement, string>()
async function drawDiagrams() {
  const generation = ++diagramGeneration
  await nextTick()
  if (generation !== diagramGeneration) return
  const blocks = [...(body.value?.querySelectorAll<HTMLElement>('.md-mermaid') ?? [])]
  for (const block of blocks) {
    const source = diagramSources.get(block) ?? block.textContent ?? ''
    diagramSources.set(block, source)
    try {
      const { default: mermaid } = await import('mermaid')
      if (generation !== diagramGeneration) return
      const theme = getComputedStyle(block)
      const surface = theme.getPropertyValue('--p-content-background').trim()
      mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', htmlLabels: false, theme: 'base',
        themeVariables: {
          primaryColor: surface, secondaryColor: surface, tertiaryColor: surface,
          primaryBorderColor: theme.color, secondaryBorderColor: theme.color, tertiaryBorderColor: theme.color,
          noteBorderColor: theme.color, primaryTextColor: theme.color,
          secondaryTextColor: theme.color, tertiaryTextColor: theme.color,
          textColor: theme.color, lineColor: theme.color, pieStrokeColor: theme.color, pieOuterStrokeColor: theme.color,
          fontFamily: theme.fontFamily, fontSize: theme.fontSize, ...PIE,
        },
      })
      const { svg } = await mermaid.render(`md-mermaid-${crypto.randomUUID()}`, source)
      if (generation !== diagramGeneration) return
      block.innerHTML = svg
    } catch (cause: unknown) {
      if (generation !== diagramGeneration) return
      const note = document.createElement('div')
      note.className = 'md-mermaid-error'
      note.textContent = `Diagram could not render: ${cause instanceof Error ? cause.message : String(cause)}`
      block.replaceChildren(source, note)
    }
  }
}
watch(html, drawDiagrams, { immediate: true })
// Mermaid writes the colours of the moment into the drawing, so the diagrams are drawn again when the scheme changes:
// the system's, or the theme mode chosen in the app.
const systemScheme = window.matchMedia('(prefers-color-scheme: dark)')
let stopThemeMode: (() => void) | undefined
onMounted(() => {
  systemScheme.addEventListener('change', drawDiagrams)
  stopThemeMode = on('@theme', drawDiagrams)
})
onBeforeUnmount(() => {
  systemScheme.removeEventListener('change', drawDiagrams)
  stopThemeMode?.()
})
// Each table mounts into its own placeholder in the body, with a pager only when it
// spans more than one page. Paging replaces that table alone; the body stays in place.
const tableSlots = shallowRef<HTMLElement[]>([])
watch(html, () => {
  tableSlots.value = [...(body.value?.querySelectorAll<HTMLElement>('.md-table') ?? [])]
}, { flush: 'post', immediate: true })
</script>
<template>
  <div>
    <div v-if="fetching || (loading && !result)" class="rv-state"><Icon icon="tabler:loader-2" class="spin" aria-hidden="true" /><span>Loading…</span></div>
    <div v-if="error" class="rv-state err"><Icon icon="tabler:alert-circle" aria-hidden="true" /><span>{{ error }}</span></div>
    <template v-if="result?.kind === 'markdown'">
      <!-- eslint-disable-next-line vue/no-v-html -- worker renders html:false markdown then sanitizes -->
      <div ref="body" class="md markdown-body" :aria-busy="loading" v-html="result.html" />
      <Teleport v-for="(slot, i) in tableSlots" :key="i" :to="slot">
        <TablePager v-if="needsPaging(result.tables[i])" :size="result.tables[i]" :page="result.pages[i]" :busy="loading" @change="preview.page(i, $event)" />
        <!-- eslint-disable-next-line vue/no-v-html -- worker renders html:false markdown then sanitizes -->
        <div class="md-table-page" v-html="result.tableHtml[i]" />
      </Teleport>
    </template>
  </div>
</template>
