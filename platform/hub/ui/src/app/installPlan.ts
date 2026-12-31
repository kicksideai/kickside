// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import {
  KeeperHubError,
  type HubDependency,
  type HubInstallBatchPlan,
  type HubInstallPlan,
  type HubMutationResponse,
  type HubParameter,
  type keeperHub,
} from '../keeper-hub.ts'

type Hub = Pick<ReturnType<typeof keeperHub>, 'install'>

// Readiness is Keeper's: the plan must be applicable and no row missing or invalid.
export function planBlocker(plan: HubInstallPlan): string | null {
  const missing = Array.from(new Set([...plan.missing_requirements || [],
    ...(plan.requirements || []).filter(requirement => requirement.missing)
      .map(requirement => requirement.full_id || requirement.parameter_name || requirement.name || 'unknown requirement')]))
  const invalid = (plan.requirements || []).filter(requirement => requirement.invalid)
    .map(requirement => `${requirement.id || requirement.parameter_name}: ${requirement.invalid_reason || 'invalid value'}`)
  if (missing.length || invalid.length) {
    return [
      missing.length ? `Missing required settings: ${missing.join(', ')}` : '',
      invalid.length ? `Invalid settings: ${invalid.join(', ')}` : '',
    ].filter(Boolean).join('. ')
  }
  return plan.applicable === true ? null : 'Install plan cannot be applied'
}

function batchBlocker(plan: HubInstallBatchPlan): string | null {
  for (const root of plan.plans || []) {
    const blocker = planBlocker(root)
    if (blocker) return blocker
  }
  return plan.applicable === true ? null : 'Install plan cannot be applied'
}

// `restart` carries Keeper's message when the new versions are in force and a restart completes them.
export type InstallOutcome = HubMutationResponse & { restart?: string }

function restartRequired(error: unknown): InstallOutcome {
  if (error instanceof KeeperHubError && (error.details as { installed?: boolean } | undefined)?.installed === true) {
    return { success: true, restart: error.message }
  }
  throw error
}

// Submits the request Keeper planned, verbatim. Preview adds only dry_run.
export async function installPlanned(hub: Hub, plan: HubInstallPlan | HubInstallBatchPlan, dryRun = false): Promise<InstallOutcome> {
  const blocker = 'plans' in plan ? batchBlocker(plan) : planBlocker(plan)
  if (blocker) throw new KeeperHubError('PLAN_NOT_APPLICABLE', blocker)
  const payload = plan.install_payload
  if (!payload) throw new KeeperHubError('INSTALL_PAYLOAD_MISSING', 'Install plan returned no install payload')
  let result: InstallOutcome
  try {
    result = await hub.install(dryRun ? { ...payload, dry_run: true } : payload)
  } catch (e) {
    return restartRequired(e)
  }
  if (result.success !== true) {
    throw new KeeperHubError('INSTALL_INCOMPLETE', 'Keeper does not confirm a successful install.', undefined, result)
  }
  return result
}

export function parameterList(parameters: HubDependency['parameters']): HubParameter[] {
  if (!parameters) return []
  return Array.isArray(parameters) ? parameters : Object.entries(parameters).map(([name, value]) => ({
    name, value: value as HubParameter['value'],
  }))
}
