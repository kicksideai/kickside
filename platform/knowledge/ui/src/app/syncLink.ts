// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export function syncCreatePath(kbId: string): string {
  const input = { sink_port: 'kickside.knowledge.sink:kb_upload', sink_config: { kb_id: kbId } }
  return '/automations/create/kickside.sync%3Async/' + encodeURIComponent(JSON.stringify(input))
}
