// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The items of the Finish setup checklist. First-run's server works out each
// item's state from its owner's data (GET /first-run/setup); the page names
// the items and shows what the server reports.

export type ItemId = 'workspace' | 'branding' | 'models' | 'instruments' | 'agent'

// done: the owner's data shows a result. optional: the default applies.
// attention: something the person started needs finishing.
export type ItemState = 'done' | 'optional' | 'attention'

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

// The facts the server read the states from.
export interface Facts {
  // Settings: the owner saved these workspace settings.
  appearance: { title: boolean; logo: boolean; layout: boolean }
  // Models: the fast model class runs on a usable model.
  model_ready: boolean
  // Onboarding profiles placed as included, and how many of them Keeper reports installed.
  included: number
  included_installed: number
  // Hub: required setups of installed modules that are not ready.
  pending_setups: PendingSetup[]
  // Keeper MCP: tokens issued for external agents.
  agent_tokens: number
  // The owner went through the module picker (stored in the workspace).
  modules_reviewed: boolean
}

export interface SetupState {
  items: { id: ItemId; state: ItemState }[]
  remaining: number
  facts: Facts
}
