// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { PROVIDER_SPECS } from './providerSpecs.ts'
import { profileFormValues, profilePayload } from './profileForm.ts'

describe('provider profile form', () => {
  const spec = PROVIDER_SPECS.openai_compat

  it('starts a new profile from the preset and never echoes a stored secret', () => {
    const form = profileFormValues({
      spec, mode: 'create',
      preset: { id: 'p', key: 'p', title: 'OpenRouter', provider_id: 'wippy.llm.openai_compat:provider', icon: 'tabler:route', config: { base_url: 'https://openrouter.ai/api/v1', api_key: 'stored' } as never },
    })
    expect(form.name).toBe('OpenRouter')
    expect(form.icon).toBe('tabler:route')
    expect(form.fields.base_url).toBe('https://openrouter.ai/api/v1')
    for (const field of spec.fields.filter(f => f.secret)) expect(form.fields[field.key]).toBe('')
  })

  it('sends typed secrets and trimmed values only', () => {
    const form = profileFormValues({ spec, mode: 'create' })
    const secret = spec.fields.find(f => f.secret)!
    form.fields[secret.key] = 'sk-typed'
    form.fields.base_url = '  https://example.test/v1  '
    const payload = profilePayload(form, spec)
    expect(payload[secret.key]).toBe('sk-typed')
    expect(payload.base_url).toBe('https://example.test/v1')
    expect(payload.retry).toEqual({})
  })

  it('sends an emptied field of a stored profile as empty so the save clears it', () => {
    const profile = { id: 'p', name: 'P', provider_id: spec.defaultProviderId, config: { base_url: 'https://wrong.test/v1', organization: 'org' } } as never
    const form = profileFormValues({ spec, mode: 'edit', profile })
    form.fields.base_url = '  '
    const payload = profilePayload(form, spec, profile)
    expect(payload.base_url).toBe('')
    expect(payload.organization).toBe('org')
    expect(payload).not.toHaveProperty('api_key_env')
  })
})
