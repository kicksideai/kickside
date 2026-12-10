// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The provider-profile form model shared by the Models editor and browser setup:
// the starting values for a spec, preset or stored profile, and the payload a
// save sends. Secret fields never echo a stored value and are sent only when
// the operator types one.
import type { Adapter, Preset, Profile, ProviderEditorSpec, ProviderField, ProfileMode } from './types.ts'

export type ProfileForm = Record<string, any>

export interface ProfileFormSource {
  spec: ProviderEditorSpec
  mode?: ProfileMode
  preset?: Preset
  adapter?: Adapter
  profile?: Profile | null
}

export function fieldSection(field: ProviderField): NonNullable<ProviderField['section']> {
  return field.section ?? 'endpoint'
}

function fieldValue(field: ProviderField, config: Record<string, any>) {
  if (field.secret) return ''
  const value = config[field.key]
  if (field.type === 'number') return value ?? ''
  return value || ''
}

export function profileFormValues({ spec, mode, preset, adapter, profile }: ProfileFormSource): ProfileForm {
  const cfg = (profile?.config || preset?.config || {}) as Record<string, any>
  const form: ProfileForm = {
    id: profile?.id || '',
    name: profile?.name || preset?.title || spec.title,
    provider_id: profile?.provider_id || preset?.provider_id || adapter?.id || spec.defaultProviderId,
    icon: mode === 'edit' ? profile?.icon || '' : preset?.icon || '',
    retry_attempts: cfg.retry?.attempts ?? '',
    retry_backoff_ms: cfg.retry?.backoff_ms ?? '',
    enabled: profile?.enabled !== false,
  }
  for (const field of spec.fields) form[field.key] = fieldValue(field, cfg)
  return form
}

function appendField(payload: Record<string, unknown>, form: ProfileForm, field: ProviderField, profile?: Profile | null) {
  const value = form[field.key]
  if (field.secret) {
    if (typeof value === 'string' && value.trim()) payload[field.key] = value
    return
  }
  if (field.type === 'number') {
    if (value !== '') payload[field.key] = Number(value)
    else if ((profile?.config as Record<string, unknown> | undefined)?.[field.key] != null) payload[field.key] = ''
    return
  }
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (trimmed) payload[field.key] = trimmed
    return
  }
  if (value !== undefined && value !== null && value !== '') payload[field.key] = value
}

export function profilePayload(form: ProfileForm, spec: ProviderEditorSpec, profile?: Profile | null): Record<string, unknown> {
  const payload: Record<string, unknown> = {
    id: form.id || undefined,
    name: form.name,
    provider_id: form.provider_id,
    icon: form.icon,
    enabled: form.enabled,
  }
  for (const field of spec.fields) appendField(payload, form, field, profile)
  const retry: Record<string, number> = {}
  if (form.retry_attempts !== '') retry.attempts = Number(form.retry_attempts)
  if (form.retry_backoff_ms !== '') retry.backoff_ms = Number(form.retry_backoff_ms)
  payload.retry = retry
  return payload
}
