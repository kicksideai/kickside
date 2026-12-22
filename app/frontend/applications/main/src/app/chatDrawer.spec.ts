// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { HOST_CHAT_PANEL, isChatDrawerOpen } from './chatDrawer'

// The host `chat` panel is a drawer on a narrow screen and a column on a wide
// one. The shell only cares about the drawer: an open chat drawer and the
// shell's own mobile drawers must not be open together.
function snapshot(overrides: Record<string, unknown> = {}) {
  return {
    activeBreakpoint: 'default',
    layouts: {
      default: { children: [{ panel: 'main' }, { panel: 'chat', display: 'drawer-right' }] },
      md: { children: [{ panel: 'main' }, { children: [{ panel: 'chat', collapsible: true, collapsed: false }] }] },
    },
    panels: { chat: { drawerOpen: true } },
    ...overrides,
  }
}

describe('isChatDrawerOpen', () => {
  it('names the host chat panel', () => {
    expect(HOST_CHAT_PANEL).toBe('chat')
  })

  it('is true for an open drawer slot', () => {
    expect(isChatDrawerOpen(snapshot())).toBe(true)
  })

  it('is false for a closed drawer slot', () => {
    expect(isChatDrawerOpen(snapshot({ panels: { chat: { drawerOpen: false } } }))).toBe(false)
    expect(isChatDrawerOpen(snapshot({ panels: { chat: {} } }))).toBe(false)
    expect(isChatDrawerOpen(snapshot({ panels: {} }))).toBe(false)
  })

  it('is false for the inline column, even when a drawer flag was left set', () => {
    expect(isChatDrawerOpen(snapshot({ activeBreakpoint: 'md' }))).toBe(false)
  })

  it('reads the layout of the active breakpoint and falls back to default', () => {
    expect(isChatDrawerOpen(snapshot({ activeBreakpoint: 'unknown' }))).toBe(true)
    expect(isChatDrawerOpen(snapshot({ activeBreakpoint: undefined }))).toBe(true)
  })

  it('is false without a snapshot, layouts or a chat slot', () => {
    expect(isChatDrawerOpen(null)).toBe(false)
    expect(isChatDrawerOpen(undefined)).toBe(false)
    expect(isChatDrawerOpen({})).toBe(false)
    expect(isChatDrawerOpen(snapshot({ layouts: { default: { children: [{ panel: 'main' }] } } }))).toBe(false)
    expect(isChatDrawerOpen(snapshot({ layouts: { default: 'oops' } }))).toBe(false)
  })

  it('finds the chat slot inside a nested split', () => {
    const nested = snapshot({
      layouts: { default: { children: [{ children: [{ panel: 'chat', display: 'drawer-left' }] }] } },
    })

    expect(isChatDrawerOpen(nested)).toBe(true)
  })
})
