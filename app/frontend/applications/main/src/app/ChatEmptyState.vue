<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'

const message = defineModel<string>({ required: true })
const modelReady = ref<boolean | null>(null)

const QUICK_LINKS = [
  { label: 'Models', detail: 'Connect an AI provider', href: '/system/models', icon: 'tabler:sparkles' },
  { label: 'Modules', detail: 'Docs, wikis, dashboards & boards', href: '/system/modules', icon: 'tabler:packages' },
  { label: 'Apps', detail: 'Connect Slack, GitHub & CRM', href: '/connections', icon: 'tabler:plug-connected' },
  { label: 'Appearance', detail: 'Name, logo & layout', href: '/system/appearance', icon: 'tabler:palette' },
]

onMounted(async () => {
  try {
    const proxy = await import('@wippy-fe/proxy')
    const res = await proxy.api.get<{ success?: boolean; classes?: { models?: unknown[] }[] }>('/api/v1/models/classes')
    if (res?.data?.success && Array.isArray(res.data.classes)) {
      modelReady.value = res.data.classes.some(c => Array.isArray(c.models) && c.models.length > 0)
    }
  } catch {
    // Keep neutral when running standalone or before auth/proxy settles.
  }
})
</script>

<template>
  <div class="kx-chat-empty">
    <h2 class="kx-chat-empty__title">What can I help you with?</h2>

    <div v-if="modelReady === false" class="kx-chat-empty__model" role="status">
      <Icon icon="tabler:sparkles" aria-hidden="true" />
      <div>
        <strong>Connect an AI model to start chatting</strong>
        <span>Add an OpenAI, Anthropic, Google, or local provider key to activate chat and agents.</span>
      </div>
      <a class="kx-chat-empty__cta" href="/system/models">Connect model</a>
    </div>

    <textarea
      v-model="message"
      class="kx-chat-empty__input"
      placeholder="How can I help you today?"
      aria-label="Message"
      rows="3"
    />

    <nav class="kx-chat-empty__links" aria-label="Workspace shortcuts">
      <a v-for="link in QUICK_LINKS" :key="link.href" class="kx-chat-empty__link" :href="link.href">
        <Icon :icon="link.icon" aria-hidden="true" />
        <span class="kx-chat-empty__link-text">
          <strong>{{ link.label }}</strong>
          <span>{{ link.detail }}</span>
        </span>
      </a>
    </nav>
  </div>
</template>

<style scoped>
.kx-chat-empty { width: min(760px, 100%); display: flex; flex-direction: column; gap: 16px; }
.kx-chat-empty__title { margin: 0 0 8px; color: var(--p-text-color); font-size: clamp(1.9rem, 4vw, 2.8rem); font-weight: 500; line-height: 1.08; text-align: center; }
.kx-chat-empty__model { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 12px 14px; border: 1px solid color-mix(in srgb, var(--p-primary-color) 40%, var(--p-content-border-color)); border-radius: 12px; background: color-mix(in srgb, var(--p-primary-color) 8%, var(--p-content-background)); color: var(--p-text-color); }
.kx-chat-empty__model > svg { flex: none; font-size: 20px; color: var(--p-primary-color); }
.kx-chat-empty__model > div { flex: 1 1 220px; display: flex; flex-direction: column; gap: 2px; font-size: 13px; line-height: 1.35; }
.kx-chat-empty__model > div span { color: var(--p-text-muted-color); font-size: 12.5px; }
.kx-chat-empty__cta { flex: none; padding: 7px 12px; border-radius: 8px; background: var(--p-primary-color); color: var(--p-primary-contrast-color); font-size: 13px; font-weight: 600; text-decoration: none; white-space: nowrap; }
.kx-chat-empty__cta:hover { filter: brightness(1.06); }
.kx-chat-empty__input { display: block; width: 100%; padding: 16px; border: 1px solid var(--p-content-border-color); border-radius: 14px; background: var(--p-content-background); color: var(--p-text-color); font: inherit; font-size: 1.08rem; line-height: 1.45; resize: vertical; }
.kx-chat-empty__input::placeholder { color: var(--p-text-muted-color); }
.kx-chat-empty__links { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
.kx-chat-empty__link { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: 1px solid var(--p-content-border-color); border-radius: 12px; background: var(--p-content-background); color: var(--p-text-color); text-decoration: none; transition: border-color .14s ease, background-color .14s ease; }
.kx-chat-empty__link:hover { border-color: var(--p-primary-color); background: color-mix(in srgb, var(--p-primary-color) 5%, var(--p-content-background)); }
.kx-chat-empty__link > svg { flex: none; font-size: 18px; color: var(--p-text-muted-color); }
.kx-chat-empty__link-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; font-size: 12.5px; line-height: 1.3; }
.kx-chat-empty__link-text strong { font-weight: 600; }
.kx-chat-empty__link-text span { color: var(--p-text-muted-color); font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (max-width: 560px) {
  .kx-chat-empty__links { grid-template-columns: minmax(0, 1fr); }
}
</style>
