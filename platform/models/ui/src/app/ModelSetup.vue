<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { vCutTitle } from '@kickside/ui-kit/cutTitle'
import { onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import type { ModelCard } from '../types.ts'
import { useComponentEvents } from '../constants.ts'
import ExternalProviderEditor from './ExternalProviderEditor.vue'
import { profileEndpoint, statusLabel, statusSeverity } from './presenters.ts'
import { Avatar, Button, Notice, SelectField, Spinner, Toggle } from './shared'
import ModelEditor from './ModelEditor.vue'
import ProviderProfileEditor from './ProviderProfileEditor.vue'
import { useModelSetup } from './useModelSetup.ts'

// kickside-model-setup — a focused setup screen over the model
// admin API. It is deliberately NOT the full Models surface: pick a provider,
// enter just the credential it needs, connect; then choose which model backs
// each capability class, or configure one imported model. Browser setup and
// agent onboarding mount it; it drives its host with `done`/`back`. Admin is
// assumed (endpoints are admin-gated).
const emit = useComponentEvents()
const {
  profiles, failedProfile, loading, saving, error, lookups, stage, selectedPreset, selectedAdapter, selectedEditorTag,
  spec, useBuiltInEditor, connectMessage: connectMsg, connectFail, connectBillingUrl, busy, generationCheck,
  offersGenerationCheck, onboardingPresets, discoveredModels, sections, configuredFastModel,
  ready: hasUsableConfiguredModel, selectedModelFor, goPick, pickPreset, cancelConnect, setClassModel,
  autoSelectDefaults, connect, saveDiscoveredModel: saveDiscovered, load, models,
} = useModelSetup()
const editingModel = ref<ModelCard | null>(null)

function modelOptions(sectionModels: ModelCard[]): { label: string; value: string }[] {
  return sectionModels.map(m => ({ label: m.title || m.name, value: m.name }))
}

function editDiscoveredModel(name: string) {
  editingModel.value = discoveredModels.value.find(model => model.name === name) ?? null
}

async function saveDiscoveredModel(payload: Record<string, unknown>) {
  if (await saveDiscovered(payload)) editingModel.value = null
}

// The next onboarding step may use the normal agent/session path only after a
// persisted, enabled generation model is actually assigned to a declared class
// through an enabled provider profile. A click on Continue alone is not proof.
function finish() {
  emit('done', {
    status: hasUsableConfiguredModel.value ? 'completed' : 'skipped',
    model_configured: hasUsableConfiguredModel.value,
    ...(configuredFastModel.value ? { model: configuredFastModel.value } : {}),
  })
}

function skipModelSetup() {
  finish()
}

onMounted(load)
</script>

<template>
  <div class="ob">
    <Notice v-if="error && stage !== 'connect'" severity="danger" @dismiss="error = ''">{{ error }}</Notice>
    <Spinner v-if="loading && !profiles.length && !models.length" label="Loading…" />

    <template v-else>
      <div v-if="stage === 'pick' && !hasUsableConfiguredModel" class="ob-model-warning" role="note">
        <Icon icon="tabler:brain" aria-hidden="true" />
        <span><strong>KickSide works without an AI model, but it is better with one.</strong> Recommendations and AI-powered automations will be unavailable until you connect a provider. You can skip this step and finish it later under System → Models.</span>
      </div>

      <!-- Pick a provider -->
      <section v-if="stage === 'pick'" class="ob-stage">
        <div class="ob-grid">
          <button
            v-for="p in onboardingPresets"
            :key="p.id"
            type="button"
            class="ob-tile"
            @click="pickPreset(p)"
          >
            <span class="ob-tile-ico"><Icon :icon="p.icon || 'tabler:plug'" aria-hidden="true" /></span>
            <span class="ob-tile-name">{{ p.title }}</span>
            <span v-if="p.description" class="ob-tile-desc">{{ p.description }}</span>
          </button>
        </div>
        <div class="ob-foot">
          <button type="button" class="kx-btn kx-btn-ghost" @click="emit('back', undefined)">‹ Back</button>
          <span class="ob-foot-sp" />
          <button v-if="profiles.length" type="button" class="kx-btn kx-btn-ghost" @click="stage = 'review'">Skip — already connected</button>
          <button v-else type="button" class="kx-btn kx-btn-ghost" @click="skipModelSetup">Skip for now</button>
        </div>
      </section>

      <!-- Connect: the provider's own profile-editor web component (correct
           schema: base URL editable, API key optional). -->
      <section v-else-if="stage === 'connect'" class="ob-stage">
        <!-- While connecting, the form is replaced so there is nothing to
             double-submit; the import can take ~30s. -->
        <div v-if="busy" class="ob-connecting">
          <Spinner :label="connectMsg || 'Connecting…'" />
          <p class="ob-connecting-note">Importing the provider's models — this can take up to a minute. Please don't close this.</p>
        </div>

        <template v-else>
          <Toggle v-if="offersGenerationCheck" v-model="generationCheck"
            label="Test generation with one output token (provider charges may apply)" />
          <ProviderProfileEditor
            v-if="useBuiltInEditor"
            :spec-key="spec.key"
            :preset="selectedPreset || undefined"
            :adapter="selectedAdapter || undefined"
            mode="create"
            :profile="failedProfile"
            :saving="busy"
            @save="connect"
            @cancel="cancelConnect"
          />
          <ExternalProviderEditor
            v-else
            :tag="selectedEditorTag"
            mode="create"
            :profile="failedProfile"
            :preset="selectedPreset || undefined"
            :adapter="selectedAdapter || undefined"
            :saving="busy"
            @save="connect"
            @cancel="cancelConnect"
          />
          <div v-if="connectFail" class="ob-result fail">
            <Icon icon="tabler:circle-x" aria-hidden="true" /><span>{{ connectFail }}</span>
            <a v-if="connectBillingUrl" class="ob-billing-link" :href="connectBillingUrl" target="_blank" rel="noopener noreferrer">Add credits</a>
          </div>
        </template>
      </section>

      <section v-else-if="editingModel" class="ob-stage">
        <h3 class="km-editor-head-title">Configure {{ editingModel.title || editingModel.name }}</h3>
        <ModelEditor
          :aria-label="`Configure ${editingModel.title || editingModel.name}`"
          :model="editingModel"
          :profiles="profiles"
          :saving="saving"
          @save="saveDiscoveredModel"
          @cancel="editingModel = null"
        />
      </section>

      <!-- Review: connected providers + per-class default model -->
      <section v-else class="ob-stage">
        <div v-if="connectFail" class="ob-result fail">
          <Icon icon="tabler:circle-x" aria-hidden="true" /><span>{{ connectFail }}</span>
          <a v-if="connectBillingUrl" class="ob-billing-link" :href="connectBillingUrl" target="_blank" rel="noopener noreferrer">Add credits</a>
        </div>

        <div class="ob-block">
          <div class="ob-block-head">
            <span>Connected</span>
            <Button variant="soft" small icon="tabler:plus" :disabled="saving" @click="goPick">Add provider</Button>
          </div>
          <div class="ob-providers">
            <div v-for="p in profiles" :key="p.id" class="ob-prov">
              <Avatar :icon="lookups.providerIcon(p.provider_id, p.id)" size="sm" />
              <div class="ob-prov-body">
                <div v-cut-title class="ob-prov-name kx-cut">{{ p.name }}</div>
                <div v-cut-title class="ob-prov-sub kx-cut">{{ profileEndpoint(p) }}</div>
              </div>
              <span class="ob-dot" :class="statusSeverity(p.status)" :title="statusLabel(p.status)" />
            </div>
          </div>
        </div>

        <div v-if="discoveredModels.length" class="ob-block">
          <div class="ob-block-head"><span>Model settings</span></div>
          <SelectField
            model-value=""
            :options="modelOptions(discoveredModels)"
            placeholder="Choose a model to configure"
            aria-label="Model to configure"
            @update:model-value="editDiscoveredModel"
          />
        </div>

        <div v-if="sections.length" class="ob-autobar">
          <span class="ob-auto-hint">Defaults are picked for you — adjust any below.</span>
          <Button variant="soft" small icon="tabler:wand" :disabled="saving" @click="autoSelectDefaults(true)">Auto-select</Button>
        </div>

        <div v-for="sec in sections" :key="sec.key" class="ob-block">
          <div class="ob-block-head"><span>{{ sec.title }}</span></div>
          <div class="ob-classes">
            <div v-for="c in sec.classes" :key="c.name" class="ob-class" :title="c.description || ''">
              <div class="ob-class-top">
                <span class="ob-class-ico"><Icon :icon="c.icon || 'tabler:layers-subtract'" aria-hidden="true" /></span>
                <span v-cut-title class="ob-class-name kx-cut">{{ c.title || c.name }}</span>
              </div>
              <SelectField
                :model-value="selectedModelFor(c.name, sec.models)"
                :options="modelOptions(sec.models)"
                :placeholder="sec.models.length ? 'Select a model' : 'No models yet'"
                :aria-label="`Model for ${c.title || c.name}`"
                @update:model-value="setClassModel(c.name, $event)"
              />
            </div>
          </div>
        </div>

        <div class="ob-foot">
          <button type="button" class="kx-btn kx-btn-ghost" @click="emit('back', undefined)">‹ Back</button>
          <span class="ob-foot-sp" />
          <button v-if="hasUsableConfiguredModel" type="button" class="kx-btn kx-btn-primary" :disabled="saving" @click="finish">Continue ›</button>
          <button v-else type="button" class="kx-btn kx-btn-ghost" @click="skipModelSetup">Skip for now</button>
        </div>
      </section>
    </template>
  </div>
</template>
