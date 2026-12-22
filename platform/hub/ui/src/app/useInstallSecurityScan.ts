// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, ref, type Ref } from 'vue'
import { KeeperHubError, type HubInstallPlan, type HubPlanGraphNode } from '../keeper-hub.ts'
import { errorMessage } from '../lib.ts'
import { emptyScan, parseScanResponse, isSoftFinding, isNote, type ScanResult, type ScanFinding } from '../scan.ts'
import type { InstallDialogProps } from './useInstallDialog.ts'

interface InstallSecurityScanOptions {
  props: InstallDialogProps
  hub: Pick<ReturnType<typeof import('../keeper-hub.ts').keeperHub>, 'scan'>
  plan: Ref<Pick<HubInstallPlan, 'graph' | 'install_payload'> | null>
  planCurrent: Ref<boolean>
}

function planArtifactFingerprint(graph: Pick<HubPlanGraphNode, 'module' | 'version'>[]): string {
  return graph.map(node => [node.module, node.version || ''].join('\u0000')).sort().join('\u0001')
}

export function useInstallSecurityScan({ props, hub, plan, planCurrent }: InstallSecurityScanOptions) {
  // ── Security scan ────────────────────────────────────────────────────────
  const scan = ref<ScanResult>(emptyScan())
  const acknowledged = ref<Set<string>>(new Set())
  const criticalConfirmed = ref(false)
  let scanGen = 0
  let scanPlanFingerprint: string | null = null
  const softFindings = computed(() => scan.value.findings.filter(isSoftFinding))
  const notes = computed(() => scan.value.findings.filter(isNote))
  const unacknowledgedSoft = computed(() => softFindings.value.filter(f => !acknowledged.value.has(f.id)))
  function acknowledge(f: ScanFinding) {
    const next = new Set(acknowledged.value); next.add(f.id); acknowledged.value = next
  }
  function acknowledgeAllSoft() {
    const next = new Set(acknowledged.value)
    for (const f of softFindings.value) next.add(f.id)
    acknowledged.value = next
  }

  function resetScanForPlan(graph?: HubPlanGraphNode[]) {
    const fingerprint = graph ? planArtifactFingerprint(graph) : null
    if (fingerprint === scanPlanFingerprint) return
    scanGen++
    scanPlanFingerprint = fingerprint
    scan.value = { ...emptyScan(), total: graph?.length || 0 }
    acknowledged.value = new Set()
    criticalConfirmed.value = false
  }

  async function runScanNow() {
    const payload = plan.value?.install_payload
    if (!hub || !props.component || !planCurrent.value || !payload) return
    const graph = plan.value?.graph || []
    const fingerprint = planArtifactFingerprint(graph)
    const gen = ++scanGen
    acknowledged.value = new Set()
    criticalConfirmed.value = false
    scan.value = { status: 'scanning', modules: [], findings: [], scanned: 0, total: graph.length }
    try {
      const res = await hub.scan({ component: payload.component, version: payload.version })
      if (gen !== scanGen) return
      const result = parseScanResponse(res)
      if (planArtifactFingerprint(result.modules) !== fingerprint) {
        throw new Error('Security scan resolved different module versions. Refresh the install plan and scan again.')
      }
      scan.value = result
    } catch (e) {
      if (gen === scanGen) {
        let status: ScanResult['status'] = 'error'
        let reason = errorMessage(e, 'The reviewer did not return a result.')
        if (e instanceof KeeperHubError) {
          if (e.code === 'TIMEOUT' || e.status === 504) {
            status = 'timed_out'
            if (e.code !== 'TIMEOUT') reason = 'The reviewer did not respond before the deadline.'
          }
          else if (e.code === 'UNAVAILABLE' || e.code === 'UNKNOWN' || e.code === 'NETWORK'
            || e.status === 404 || e.status === 503) status = 'unavailable'
        }
        scan.value = { ...emptyScan(), status, total: graph.length, error: reason }
      }
    }
  }

  function skipScan() {
    if (!planCurrent.value || !plan.value) return
    const graph = plan.value.graph || []
    scanGen++
    scanPlanFingerprint = planArtifactFingerprint(graph)
    scan.value = {
      status: 'skipped',
      modules: [],
      findings: [],
      scanned: 0,
      total: graph.length,
      summary: 'Security scan skipped by operator.',
    }
    acknowledged.value = new Set()
    criticalConfirmed.value = false
  }


  function cancelScan() {
    scanGen++
  }

  return { scan, acknowledged, criticalConfirmed, softFindings, notes, unacknowledgedSoft, acknowledge, acknowledgeAllSoft, resetScanForPlan, runScanNow, skipScan, cancelScan }
}
