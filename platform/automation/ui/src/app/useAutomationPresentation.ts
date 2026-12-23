// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, type Ref } from 'vue'
import { manageConfigOf, manageLocationOf, manageTagOf } from './custom-view'
import {
  collectMetrics, isTerminalStatus, rowMessage as rowMessageOf, statusPill, subtitleOf,
  type Metric, type RowMessage,
} from './row-status'
import { catalogActionNames, actionContextFor, buildActionItems, recoverMethod, runNowMethod, type ActionItem } from './action-model'
import {
  categoryOf, flowSummaryOf, groupAutomations, moduleSourceLabel, runHealthOf, statusBucketOf, toneOf,
  type AutomationCategory, type AutomationGroup, type CategoryFilter, type CategoryTone,
  type FlowSummary, type RunHealthSummary, type StatusFilter,
} from './automation-presentation-model'
import type { Automation, AutomationStatus, AutomationType } from './automation-types'

interface AutomationPresentationOptions {
  automations: Ref<Automation[]>
  types: Ref<AutomationType[]>
  query: Ref<string>
  categoryFilter?: Ref<CategoryFilter>
  statusFilter?: Ref<StatusFilter>
  drawerId: Ref<string>
}

export function useAutomationPresentation({
  automations, types, query, categoryFilter, statusFilter, drawerId,
}: AutomationPresentationOptions) {
  const typeById = computed(() => {
    const map: Record<string, AutomationType> = {}
    for (const type of types.value) map[type.id] = type
    return map
  })

  function pretty(automation: Automation): string { return automation.title || automation.id }
  function typeFor(automation: Automation): AutomationType | undefined {
    return automation.type ? typeById.value[automation.type] : undefined
  }
  function iconFor(automation: Automation): string {
    if (automation.icon) return automation.icon
    return typeFor(automation)?.icon || 'tabler:bolt'
  }

  function declaredActions(automation: Automation): Set<string> {
    return catalogActionNames(typeFor(automation))
  }
  function hasAction(automation: Automation, name: string): boolean { return declaredActions(automation).has(name) }
  function runNowFor(automation: Automation): string { return runNowMethod(declaredActions(automation)) }
  function actionItemsFor(automation: Automation): ActionItem[] {
    return buildActionItems(actionContextFor(typeFor(automation)))
  }
  function recoverFor(automation: Automation): string { return recoverMethod(declaredActions(automation)) }

  function manageTag(automation: Automation): string { return manageTagOf(typeFor(automation)) }
  function manageLocation(automation: Automation): string { return manageLocationOf(typeFor(automation)) }
  function manageConfig(automation: Automation | null): Record<string, unknown> {
    return automation ? manageConfigOf(automation, typeFor(automation)) : {}
  }

  function statusFor(automation: Automation): AutomationStatus | undefined { return automation.public_state }
  function metrics(automation: Automation): Metric[] {
    return collectMetrics(typeFor(automation)?.public_state_schema?.fields, statusFor(automation), false)
  }
  function detailMetrics(automation: Automation): Metric[] {
    return collectMetrics(typeFor(automation)?.public_state_schema?.fields, statusFor(automation), true)
  }
  function isTerminal(automation: Automation): boolean { return isTerminalStatus(statusFor(automation)) }
  function rowMessage(automation: Automation): RowMessage | null { return rowMessageOf(statusFor(automation), automation.availability) }
  function statusOf(automation: Automation) {
    return statusPill(statusFor(automation), hasAction(automation, 'status'), automation.drive_status, automation.availability)
  }
  function isPaused(automation: Automation): boolean { return statusOf(automation).kind === 'off' }
  function subtitleLine(automation: Automation): string {
    return subtitleOf(typeFor(automation)?.public_state_schema?.fields, statusFor(automation))
  }

  function categoryFor(automation: Automation): AutomationCategory {
    return categoryOf(automation, typeFor(automation))
  }
  function toneFor(automation: Automation): CategoryTone {
    return toneOf(categoryFor(automation), statusOf(automation).kind)
  }
  function flowFor(automation: Automation): FlowSummary | null {
    return flowSummaryOf(automation, subtitleLine(automation))
  }
  function healthFor(automation: Automation): RunHealthSummary | null {
    return runHealthOf(automation, statusOf(automation))
  }
  function moduleSourceFor(automation: Automation): string {
    return moduleSourceLabel(typeFor(automation))
  }

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    const cat = categoryFilter?.value || 'all'
    const st = statusFilter?.value || 'all'
    return automations.value.filter(automation => {
      if (cat !== 'all' && categoryFor(automation) !== cat) return false
      if (st !== 'all' && statusBucketOf(statusOf(automation).kind) !== st) return false
      if (!q) return true
      const flow = flowFor(automation)
      const haystack = [
        automation.title || '',
        automation.description || '',
        automation.type || '',
        typeFor(automation)?.title || '',
        subtitleLine(automation),
        flow?.source || '',
        flow?.target || '',
      ].join(' ').toLowerCase()
      return haystack.includes(q)
    })
  })

  const groups = computed<AutomationGroup[]>(() =>
    groupAutomations(filtered.value, statusOf, categoryFor),
  )

  const failingAutomations = computed(() =>
    automations.value.filter(automation => !automation.deleting_at && statusOf(automation).kind === 'warn'),
  )

  const drawerAutomation = computed(() => automations.value.find(automation => automation.id === drawerId.value) || null)
  const drawerType = computed(() => drawerAutomation.value ? typeFor(drawerAutomation.value) : undefined)

  return {
    typeById, filtered, groups, failingAutomations, pretty, typeFor, iconFor,
    declaredActions, hasAction, runNowFor, actionItemsFor, recoverFor,
    manageTag, manageLocation, manageConfig, statusFor, metrics, detailMetrics,
    isTerminal, rowMessage, statusOf, isPaused, subtitleLine,
    categoryFor, toneFor, flowFor, healthFor, moduleSourceFor,
    drawerAutomation, drawerType,
  }
}
