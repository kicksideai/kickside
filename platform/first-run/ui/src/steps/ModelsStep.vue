<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Icon } from '@iconify/vue'
import { profileEndpoint, statusLabel, statusSeverity } from '@models/app/presenters.ts'
import { editorTagFor, useModelSetup } from '@models/app/useModelSetup.ts'
import { isBuiltInEditorTag } from '@models/providerSpecs.ts'
import StepFrame from '../components/StepFrame.vue'
import Alert from '../components/Alert.vue'
import ConnectForm from '../models/ConnectForm.vue'

const props = defineProps<{ count: string }>()
const emit = defineEmits<{ done: [ready: boolean]; skip: []; back: [] }>()

const setup = useModelSetup()
const form = ref<InstanceType<typeof ConnectForm> | null>(null)
const loaded = ref(false)

// This page connects the providers whose editor Models ships; a provider with
// its own editor component is configured in Settings, Models.
const connectablePresets = computed(() => setup.onboardingPresets.value.filter(preset =>
  isBuiltInEditorTag(editorTagFor(preset, setup.lookups.adapterFor(preset.provider_id)?.profile_editor_tag))))
const settingsOnlyPresets = computed(() => setup.onboardingPresets.value.length - connectablePresets.value.length)

onMounted(async () => {
  await setup.load()
  loaded.value = true
})

const title = computed(() => setup.stage.value === 'connect'
  ? `Connect ${setup.selectedPreset.value?.title || setup.spec.value.title}`
  : setup.stage.value === 'review' ? 'Choose your default models' : 'Connect an AI model')
const lead = computed(() => {
  if (setup.stage.value === 'connect') return 'Enter the credential this provider needs. KickSide tests the connection and imports its models.'
  if (setup.stage.value === 'review') return 'Each capability uses the model you pick here. Defaults are filled in from what the provider offers.'
  return 'Agents, automations and module recommendations think with this model. You can continue without one and connect it later in Settings, Models.'
})

function primary() {
  if (setup.stage.value === 'connect') form.value?.submit()
  else if (setup.stage.value === 'review' && setup.ready.value) emit('done', true)
}

function back() {
  if (setup.stage.value === 'connect') setup.cancelConnect()
  else emit('back')
}
</script>

<template>
  <StepFrame
    :count="props.count"
    :title="title"
    :lead="lead"
    :error="setup.error.value"
    :primary="setup.stage.value === 'connect' ? 'Connect' : setup.stage.value === 'review' && setup.ready.value ? 'Continue' : undefined"
    :primary-busy="setup.busy.value"
    :busy="setup.saving.value"
    can-back
    :skip-label="setup.stage.value === 'connect' || setup.ready.value ? undefined : 'Skip for now'"
    @primary="primary"
    @back="back"
    @skip="emit('skip')"
  >
    <div v-if="!loaded" class="fr-loading"><span class="kx-spin" aria-hidden="true" /> Loading providers</div>

    <template v-else-if="setup.stage.value === 'pick'">
      <div class="fr-choices" role="list" aria-label="Model providers">
        <button
          v-for="preset in connectablePresets"
          :key="preset.id"
          type="button"
          role="listitem"
          class="fr-choice"
          @click="setup.pickPreset(preset)"
        >
          <span class="fr-choice-icon"><Icon :icon="preset.icon || 'tabler:plug'" aria-hidden="true" /></span>
          <span class="fr-choice-title">{{ preset.title }}</span>
          <span v-if="preset.description" class="fr-choice-text">{{ preset.description }}</span>
        </button>
      </div>
      <p v-if="settingsOnlyPresets" class="fr-hint">More providers are available in Settings, Models.</p>
      <div v-if="setup.profiles.value.length">
        <button type="button" class="fr-link" @click="setup.stage.value = 'review'">Use a provider that is already connected</button>
      </div>
    </template>

    <template v-else-if="setup.stage.value === 'connect'">
      <div v-if="setup.busy.value" class="fr-loading" role="status">
        <span class="kx-spin" aria-hidden="true" /> {{ setup.connectMessage.value }} Importing a provider's models can take a minute.
      </div>
      <template v-else>
        <ConnectForm ref="form" :spec="setup.spec.value" :preset="setup.selectedPreset.value || undefined" :adapter="setup.selectedAdapter.value" :busy="setup.busy.value" @save="setup.connect" />
        <label v-if="setup.offersGenerationCheck.value" class="fr-row fr-hint">
          <input v-model="setup.generationCheck.value" type="checkbox">
          Test generation with one output token. The provider may charge for it.
        </label>
      </template>
    </template>

    <template v-else>
      <Alert v-if="setup.connectFail.value">
        {{ setup.connectFail.value }}
        <template v-if="setup.connectBillingUrl.value" #actions>
          <a :href="setup.connectBillingUrl.value" target="_blank" rel="noopener noreferrer">Add credits</a>
        </template>
      </Alert>
      <div class="fr-section-head">
        <h2>Connected providers</h2>
        <button type="button" class="kx-btn kx-btn-ghost" :disabled="setup.saving.value" @click="setup.goPick()">
          <Icon icon="tabler:plus" aria-hidden="true" /> Add provider
        </button>
      </div>
      <ul class="fr-list">
        <li v-for="profile in setup.profiles.value" :key="profile.id">
          <span class="fr-list-icon"><Icon :icon="setup.lookups.providerIcon(profile.provider_id, profile.id)" aria-hidden="true" /></span>
          <span class="fr-list-body">
            <span class="fr-list-title">{{ profile.name }}</span>
            <span class="fr-list-sub">{{ profileEndpoint(profile) }}</span>
          </span>
          <span class="fr-list-state" :class="statusSeverity(profile.status) === 'success' ? 'ok' : statusSeverity(profile.status) === 'danger' ? 'bad' : ''">
            {{ statusLabel(profile.status) }}
          </span>
        </li>
      </ul>

      <template v-for="section in setup.sections.value" :key="section.key">
        <div class="fr-section-head">
          <h2>{{ section.title }}</h2>
          <button v-if="section.key === 'generate'" type="button" class="fr-link" :disabled="setup.saving.value" @click="setup.autoSelectDefaults(true)">Pick defaults again</button>
        </div>
        <div class="fr-grid-2">
          <div v-for="tier in section.classes" :key="tier.name" class="fr-field">
            <label :for="`fr-class-${tier.name}`">{{ tier.title || tier.name }}</label>
            <select
              :id="`fr-class-${tier.name}`"
              class="fr-input"
              :value="setup.selectedModelFor(tier.name, section.models)"
              :disabled="setup.saving.value || !section.models.length"
              @change="setup.setClassModel(tier.name, ($event.target as HTMLSelectElement).value)"
            >
              <option value="" disabled>{{ section.models.length ? 'Select a model' : 'No models yet' }}</option>
              <option v-for="model in section.models" :key="model.name" :value="model.name">{{ model.title || model.name }}</option>
            </select>
            <span v-if="tier.description" class="fr-hint">{{ tier.description }}</span>
          </div>
        </div>
      </template>
      <Alert v-if="!setup.ready.value" tone="info">No model backs the fast capability yet. Pick one above, or skip and connect a model later.</Alert>
    </template>
  </StepFrame>
</template>
