// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import { automationCreatePath } from '../../../../automation/ui/src/app/createRoute'

type AutomationType = {
  id: string
  installable: boolean
  component?: { create?: { preset?: string } }
}

export async function syncCreatePath(kbId: string): Promise<string | undefined> {
  const [catalog, navigation] = await Promise.all([
    api.get<{ types?: AutomationType[] }>('/api/v1/automations/types'),
    api.get<{ items?: { route_name: string; path: string }[] }>('/api/v1/nav/list'),
  ])
  const types: AutomationType[] = catalog.data?.types ?? []
  const items: { route_name: string; path: string }[] = navigation.data?.items ?? []
  const sync = types.find(type => type.installable && type.component?.create?.preset === 'data-sync')
  const surface = items.find(item => item.route_name === 'automations')
  if (!sync || !surface?.path) return
  return automationCreatePath(surface.path, sync.id, {
    sink_port: 'kickside.knowledge.sink:kb_upload', sink_config: { kb_id: kbId },
  })
}
