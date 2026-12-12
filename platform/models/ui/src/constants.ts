import { useEvents, useProps } from '@wippy-fe/webcomponent-vue'
import type { ComponentProps } from './types.ts'
import type { FastModel } from './types.ts'

export interface Events {
  load: undefined
  unload: undefined
  error: { message: string, error: unknown }
  // Emitted by the model setup element to drive its host: `done` when the
  // step is finished or skipped, `back` to return to the previous step.
  done: { status: 'completed' | 'skipped', model_configured: boolean, model?: FastModel }
  back: undefined
}

// Events a provider_profile_editor web component emits to its host.
export interface ProviderEditorEvents {
  save: Record<string, unknown>
  cancel: undefined
  test: undefined
}

export const useComponentProps = () => useProps<ComponentProps>()
export const useComponentEvents = () => useEvents<Events>()
