// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The setup sequence and how progress derives from facts. A step is complete
// when its owner's API shows the result; an optional step the owner skipped in
// this browser counts as passed until its facts complete it.

export type StepId = 'account' | 'password' | 'workspace' | 'branding' | 'models' | 'instruments' | 'agent' | 'done'
export type WizardStep = 'workspace' | 'branding' | 'models' | 'instruments' | 'agent'
export type OptionalStep = Exclude<WizardStep, 'workspace'>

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

export const WIZARD_STEPS: WizardStep[] = ['workspace', 'branding', 'models', 'instruments', 'agent']
export const OPTIONAL_STEPS: OptionalStep[] = ['branding', 'models', 'instruments', 'agent']

export function isOptionalStep(step: unknown): step is OptionalStep {
  return OPTIONAL_STEPS.includes(step as OptionalStep)
}

// A required setup an installed module binds that the Hub reports as not ready.
export interface PendingSetup {
  requirement: string
  title: string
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
  // Onboarding profiles: component IDs every workspace includes, lower case.
  included: readonly string[]
  // Hub: required setups of installed modules that are not ready.
  pendingSetups: readonly PendingSetup[]
  // Keeper MCP: tokens issued for external agents.
  agentTokens: number
  // The owner passed the modules step in this browser; the included modules are
  // installed before setup starts, so the installed facts alone say nothing about it.
  modulesReviewed: boolean
}

export function instrumentsReady(facts: Pick<Facts, 'installed' | 'included' | 'pendingSetups'>): boolean {
  return facts.included.every(component => facts.installed.has(component)) && facts.pendingSetups.length === 0
}

// factComplete reports whether the owner's APIs show the step's result.
export function factComplete(step: WizardStep, facts: Facts): boolean {
  switch (step) {
    case 'workspace': return facts.appearance.title
    case 'branding': return facts.appearance.logo || facts.appearance.layout
    case 'models': return facts.modelReady
    case 'instruments': return facts.modulesReviewed && instrumentsReady(facts)
    case 'agent': return facts.agentTokens > 0
  }
}

export function stepComplete(step: WizardStep, skipped: readonly OptionalStep[], facts: Facts): boolean {
  return factComplete(step, facts) || (isOptionalStep(step) && skipped.includes(step))
}

// sequence lists the steps the owner walks through. The account step appears
// on a local instance that created its owner in this browser; a hosted owner
// still on the generated password sets one first.
export function sequence(entry: 'account' | 'password' | 'none'): StepId[] {
  const lead: StepId[] = entry === 'none' ? [] : [entry]
  return [...lead, ...WIZARD_STEPS, 'done']
}

// resumeStep is the first step that is not complete yet.
export function resumeStep(steps: StepId[], skipped: readonly OptionalStep[], facts: Facts, accountDone: boolean): StepId {
  for (const step of steps) {
    if (step === 'account') { if (!accountDone) return step; continue }
    if (step === 'password') { if (facts.passwordPending) return step; continue }
    if (step === 'done') return step
    if (!stepComplete(step, skipped, facts)) return step
  }
  return 'done'
}
