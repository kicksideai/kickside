// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The items of the Finish setup checklist and how each item's state derives
// from facts. Every item is optional: it is done when its owner's API shows a
// result, and until then the workspace runs on its defaults.

export type ItemId = 'workspace' | 'branding' | 'models' | 'instruments' | 'agent'

// done: the owner's API shows a result. optional: the default applies.
// installing: the server is installing the modules the person chose.
// attention: something the person started needs finishing.
export type ItemState = 'done' | 'optional' | 'installing' | 'attention'

export interface ItemInfo {
  id: ItemId
  label: string
}

export const ITEMS: ItemInfo[] = [
  { id: 'workspace', label: 'Workspace name' },
  { id: 'branding', label: 'Logo and layout' },
  { id: 'models', label: 'AI model' },
  { id: 'instruments', label: 'Modules' },
  { id: 'agent', label: 'External agent' },
]

// A required setup an installed module binds that the Hub reports as not ready.
export interface PendingSetup {
  requirement: string
  title: string
}

// The latest module install run the Hub executes; interrupted: running without its worker.
export interface InstallRunFact {
  id?: string
  state: 'none' | 'running' | 'interrupted' | 'completed' | 'failed'
  modules: { component: string; status: string }[]
}

export interface Facts {
  // Settings: the owner saved these workspace settings.
  appearance: { title: boolean; logo: boolean; layout: boolean }
  // Models: an enabled generation model backs a declared class.
  modelReady: boolean
  // Keeper inventory: component IDs installed as dependencies, lower case.
  installed: ReadonlySet<string>
  // Onboarding profiles: component IDs every workspace includes, lower case.
  included: readonly string[]
  // Onboarding profiles: component IDs the module picker offers, lower case.
  offered: readonly string[]
  // Hub: required setups of installed modules that are not ready.
  pendingSetups: readonly PendingSetup[]
  // Hub: the latest module install run, lower-case component IDs.
  installRun: InstallRunFact
  // Keeper MCP: tokens issued for external agents.
  agentTokens: number
  // The owner went through the module picker in this browser; the included
  // modules are installed before setup starts, so the installed facts alone
  // say nothing about it.
  modulesReviewed: boolean
}

export function includedInstalled(facts: Pick<Facts, 'installed' | 'included'>): string[] {
  return facts.included.filter(component => facts.installed.has(component))
}

// addedInstalled lists the installed modules a person added: the ones the module picker offers and the
// ones the latest install run brought. The rest of the inventory comes with every workspace.
export function addedInstalled(facts: Pick<Facts, 'installed' | 'included' | 'offered' | 'installRun'>): string[] {
  const candidates = new Set([...facts.offered, ...facts.installRun.modules.map(module => module.component)])
  return [...candidates].filter(component => facts.installed.has(component) && !facts.included.includes(component))
}

// installRunCounts counts the run's modules. A failed module installed since then counts as installed.
export function installRunCounts(facts: Pick<Facts, 'installed' | 'installRun'>): { total: number; installed: number; failed: number } {
  const modules = facts.installRun.modules
  const failed = modules.filter(module => module.status === 'failed' && !facts.installed.has(module.component)).length
  const installed = modules.filter(module => module.status === 'installed').length + modules.filter(module => module.status === 'failed').length - failed
  return { total: modules.length, installed, failed }
}

// installRunNeedsAttention: the run stopped before its end or left failed modules.
export function installRunNeedsAttention(facts: Pick<Facts, 'installed' | 'installRun'>): boolean {
  return facts.installRun.state === 'interrupted' || installRunCounts(facts).failed > 0
}

export function itemState(item: ItemId, facts: Facts): ItemState {
  switch (item) {
    case 'workspace': return facts.appearance.title ? 'done' : 'optional'
    case 'branding': return facts.appearance.logo || facts.appearance.layout ? 'done' : 'optional'
    case 'models': return facts.modelReady ? 'done' : 'optional'
    case 'instruments':
      if (facts.installRun.state === 'running') return 'installing'
      if (facts.pendingSetups.length > 0 || installRunNeedsAttention(facts)) return 'attention'
      return facts.modulesReviewed && includedInstalled(facts).length === facts.included.length ? 'done' : 'optional'
    case 'agent': return facts.agentTokens > 0 ? 'done' : 'optional'
  }
}
