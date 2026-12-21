// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { ChatAgentGroup } from '../types.ts'
import { isSessionsPath } from './hostRoute.ts'

/**
 * The chat edge tab opens a chat, so it is offered only where one can start:
 * to a person with an agent to chat with, and off Sessions, which holds its
 * own chat.
 */
export function offersChatTab(path: string, hasAgent: boolean): boolean {
  return hasAgent && !isSessionsPath(path)
}

/** Whether the chat agent list the person sees holds at least one agent. */
export async function hasChatAgent(load: () => Promise<{ groups: ChatAgentGroup[] }>): Promise<boolean> {
  const { groups } = await load()
  return groups.some(group => group.agents.length > 0)
}
