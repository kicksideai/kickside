// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The setup sequence and how progress derives from facts. A step is complete
// when its owner's API shows the result, or when the checkpoint records that the
// owner skipped it or kept the defaults.

export type StepId = 'account' | 'password' | 'workspace' | 'branding' | 'models' | 'instruments' | 'agent' | 'done'
export type SkippableStep = 'workspace' | 'branding' | 'models' | 'instruments' | 'agent'

export interface StepInfo {
  id: StepId
  label: string
  optional: boolean
}

export const STEPS: Record<StepId, StepInfo> = {
  account: { id: 'account', label: 'Your account', optional: false },
  password: { id: 'password', label: 'Your password', optional: false },
  workspace: { id: 'workspace', label: 'Workspace', optional: false },
  branding: { id: 'branding', label: 'Logo and layout', optional: true },
  models: { id: 'models', label: 'AI model', optional: true },
  instruments: { id: 'instruments', label: 'Modules', optional: true },
  agent: { id: 'agent', label: 'External agent', optional: true },
  done: { id: 'done', label: 'Ready', optional: false },
}

export const WIZARD_STEPS: SkippableStep[] = ['workspace', 'branding', 'models', 'instruments', 'agent']

export interface Checkpoint {
  skipped: SkippableStep[]
  roots: string[]
  setups: Record<string, string[]>
}

export interface Facts {
  // Users: the account still signs in with the password the hosting platform generated.
  passwordPending: boolean
  // Settings: the owner saved these workspace settings.
  appearance: { title: boolean; logo: boolean; layout: boolean }
  // Models: an enabled generation model backs a declared class.
  modelReady: boolean
  // Keeper inventory: component IDs installed as dependencies, lower case.
  installed: ReadonlySet<string>
  // Keeper MCP: tokens issued for external agents.
  agentTokens: number
}

export function emptyCheckpoint(): Checkpoint {
  return { skipped: [], roots: [], setups: {} }
}

export function normalizeCheckpoint(value: unknown): Checkpoint {
  const row = value && typeof value === 'object' ? value as Record<string, unknown> : {}
  const skipped = Array.isArray(row.skipped)
    ? row.skipped.filter((step): step is SkippableStep => WIZARD_STEPS.includes(step as SkippableStep))
    : []
  const roots = Array.isArray(row.roots) ? row.roots.filter((id): id is string => typeof id === 'string') : []
  const setups: Record<string, string[]> = {}
  if (row.setups && typeof row.setups === 'object' && !Array.isArray(row.setups)) {
    for (const [component, descriptors] of Object.entries(row.setups as Record<string, unknown>)) {
      if (Array.isArray(descriptors) && descriptors.length) {
        setups[component] = descriptors.filter((d): d is string => typeof d === 'string')
      }
    }
  }
  return { skipped: [...new Set(skipped)], roots: [...new Set(roots)], setups }
}

export function instrumentsInstalled(checkpoint: Checkpoint, facts: Pick<Facts, 'installed'>): boolean {
  return checkpoint.roots.length > 0
    && checkpoint.roots.every(root => facts.installed.has(root.toLowerCase()))
    && Object.keys(checkpoint.setups).length === 0
}

export function stepComplete(step: SkippableStep, checkpoint: Checkpoint, facts: Facts): boolean {
  if (checkpoint.skipped.includes(step)) return true
  switch (step) {
    case 'workspace': return facts.appearance.title
    case 'branding': return facts.appearance.logo || facts.appearance.layout
    case 'models': return facts.modelReady
    case 'instruments': return instrumentsInstalled(checkpoint, facts)
    case 'agent': return facts.agentTokens > 0
  }
}

// sequence lists the steps the owner walks through. The account step appears
// on a local instance that created its owner in this browser; a hosted owner
// still on the generated password sets one first.
export function sequence(entry: 'account' | 'password' | 'none'): StepId[] {
  const lead: StepId[] = entry === 'none' ? [] : [entry]
  return [...lead, ...WIZARD_STEPS, 'done']
}

// resumeStep is the first step that is not complete yet.
export function resumeStep(steps: StepId[], checkpoint: Checkpoint, facts: Facts, accountDone: boolean): StepId {
  for (const step of steps) {
    if (step === 'account') { if (!accountDone) return step; continue }
    if (step === 'password') { if (facts.passwordPending) return step; continue }
    if (step === 'done') return step
    if (!stepComplete(step, checkpoint, facts)) return step
  }
  return 'done'
}
