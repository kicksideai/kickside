// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]'])

// Cloud connectors call from the internet and reach this workspace only at a public HTTPS address.
export const LOCAL_MCP_NOTICE = 'This address works for clients on this computer, such as Claude Code or Cursor. claude.ai and Claude Desktop connectors call from the internet, so they cannot reach it; they need a public HTTPS address for this workspace.'

export function isLocalMcpUrl(url: string): boolean {
  try {
    return LOCAL_HOSTS.has(new URL(url).hostname)
  } catch {
    return false
  }
}
