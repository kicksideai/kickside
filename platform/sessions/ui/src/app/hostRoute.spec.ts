// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Route and layout helpers shared by the two host-realm coordinators.
 *
 * These are pure functions, so the cases are small facts. The ones that guard a
 * shipped decision are named for it: a malformed encoded id must still read as
 * a session route (never as the blank `/sessions`), the page section is the
 * first path segment, and artifact session broadcasts are accepted only from
 * the current app page while it owns Sessions.
 */
import { describe, expect, it } from 'vitest'
import {
  acceptsArtifactSession,
  appOwnsSessions,
  eventArtifactId,
  eventSessionId,
  isArtifactsView,
  isBareSessions,
  isDrawerSlot,
  isPanelDrawerOpen,
  isPanelOpen,
  isRecord,
  isSessionsPath,
  layoutName,
  layoutSnapshot,
  mainAppRoute,
  panelProps,
  parseRoute,
  pathSection,
  sessionIdFromPath,
  sessionPath,
  slotFor,
} from './hostRoute.ts'
import type { LayoutLike } from './hostRoute.ts'

const APP_PAGE = 'app.views:main'

function layoutFixture(overrides: Partial<LayoutLike> = {}): LayoutLike {
  return {
    layouts: {
      default: {
        children: [
          { panel: 'main', size: '1fr' },
          { panel: 'chat', display: 'drawer-right' },
        ],
      },
      lg: {
        children: [
          { panel: 'main', size: '1fr' },
          // A panel inside a nested split must still be found.
          { children: [{ panel: 'chat', size: '416px', collapsible: true, collapsed: true }] },
        ],
      },
    },
    panels: {
      main: { kind: 'page', id: APP_PAGE },
      chat: { kind: 'builtin', props: { sessionId: 's-1', startToken: 't-1' } },
    },
    ...overrides,
  }
}

describe('parseRoute', () => {
  it.each([
    ['/sessions', { path: '/sessions', search: '', hash: '' }],
    ['/sessions?view=artifacts', { path: '/sessions', search: '?view=artifacts', hash: '' }],
    ['/sessions/s-1#top', { path: '/sessions/s-1', search: '', hash: '#top' }],
    ['/sessions/s-1?a=1&b=2#top', { path: '/sessions/s-1', search: '?a=1&b=2', hash: '#top' }],
    // A `?` after the `#` belongs to the fragment, not to the query.
    ['/x#frag?not=query', { path: '/x', search: '', hash: '#frag?not=query' }],
    ['', { path: '', search: '', hash: '' }],
  ])('splits %s into path, query and hash', (value, expected) => {
    expect(parseRoute(value)).toEqual(expected)
  })
})

describe('isSessionsPath', () => {
  it.each([
    ['/sessions', true],
    ['/sessions/', true],
    ['/sessions/s-1', true],
    ['/sessions/s-1/deeper', true],
    // A prefix match would let other pages read as Sessions.
    ['/sessionsX', false],
    ['/sessions-archive', false],
    ['/agents', false],
    ['/', false],
    ['', false],
  ])('%s -> %s', (path, expected) => {
    expect(isSessionsPath(path)).toBe(expected)
  })
})

describe('sessionIdFromPath', () => {
  it('reads the first segment after /sessions/', () => {
    expect(sessionIdFromPath('/sessions/s-1')).toBe('s-1')
    expect(sessionIdFromPath('/sessions/s-1/more')).toBe('s-1')
  })

  it('decodes percent encoding', () => {
    expect(sessionIdFromPath('/sessions/a%20b%2Fc')).toBe('a b/c')
  })

  it('is empty for the blank chat and for other pages', () => {
    expect(sessionIdFromPath('/sessions')).toBe('')
    expect(sessionIdFromPath('/sessions/')).toBe('')
    expect(sessionIdFromPath('/agents/s-1')).toBe('')
    expect(sessionIdFromPath('/sessionsX/s-1')).toBe('')
  })

  it('keeps a malformed encoded id as written, so it stays a session route', () => {
    // decodeURIComponent throws on these. Swallowing the id would make the
    // route read as the blank `/sessions`, which carries a session in and
    // wipes the page the reader is on.
    expect(sessionIdFromPath('/sessions/%E0%A4%A')).toBe('%E0%A4%A')
    expect(sessionIdFromPath('/sessions/%')).toBe('%')
  })
})

describe('isBareSessions and isArtifactsView', () => {
  const route = (value: string) => parseRoute(value)

  it('the blank chat is /sessions with no session and no gallery view', () => {
    expect(isBareSessions(route('/sessions'))).toBe(true)
    expect(isBareSessions(route('/sessions/'))).toBe(true)
    expect(isBareSessions(route('/sessions?other=1#h'))).toBe(true)
  })

  it('a session route is not blank, even when its id is malformed', () => {
    expect(isBareSessions(route('/sessions/s-1'))).toBe(false)
    expect(isBareSessions(route('/sessions/%E0%A4%A'))).toBe(false)
  })

  it('the artifacts gallery is not the blank chat', () => {
    expect(isArtifactsView(route('/sessions?view=artifacts'))).toBe(true)
    expect(isBareSessions(route('/sessions?view=artifacts'))).toBe(false)
    expect(isBareSessions(route('/sessions?view=artifacts#h'))).toBe(false)
  })

  it('the gallery view only counts on the bare route', () => {
    expect(isArtifactsView(route('/sessions/s-1?view=artifacts'))).toBe(false)
    expect(isArtifactsView(route('/agents?view=artifacts'))).toBe(false)
    expect(isArtifactsView(route('/sessions?view=other'))).toBe(false)
  })

  it('other pages are not Sessions at all', () => {
    expect(isBareSessions(route('/agents'))).toBe(false)
  })
})

describe('pathSection and sessionPath', () => {
  it('the section is the first path segment', () => {
    expect(pathSection('/keeper/x/y')).toBe('keeper')
    expect(pathSection('/keeper')).toBe('keeper')
    expect(pathSection('/sessions/s-1')).toBe('sessions')
    expect(pathSection('/')).toBe('')
    expect(pathSection('')).toBe('')
  })

  it('a session path encodes the id', () => {
    expect(sessionPath('s-1')).toBe('/sessions/s-1')
    expect(sessionPath('a b/c')).toBe('/sessions/a%20b%2Fc')
    // Round trip.
    expect(sessionIdFromPath(sessionPath('a b/c?d#e'))).toBe('a b/c?d#e')
  })
})

describe('mainAppRoute and appOwnsSessions', () => {
  it('reads the full route of the app page in main', () => {
    const layout = layoutFixture({ panels: { main: { kind: 'page', id: APP_PAGE, route: '/sessions/s-1?a=1#h' } } })
    expect(mainAppRoute(layout)).toBe('/sessions/s-1?a=1#h')
  })

  it('is null for another page, another kind, no report or a malformed route', () => {
    expect(mainAppRoute(layoutFixture({ panels: { main: { kind: 'page', id: 'keeper:main', route: '/keeper' } } }))).toBeNull()
    expect(mainAppRoute(layoutFixture({ panels: { main: { kind: 'component', id: APP_PAGE, route: '/sessions' } } }))).toBeNull()
    expect(mainAppRoute(layoutFixture())).toBeNull()
    expect(mainAppRoute(layoutFixture({ panels: { main: { kind: 'page', id: APP_PAGE, route: 'sessions' } } }))).toBeNull()
    expect(mainAppRoute(layoutFixture({ panels: { main: { kind: 'page', id: APP_PAGE, route: 7 } } }))).toBeNull()
    expect(mainAppRoute(null)).toBeNull()
    expect(mainAppRoute(undefined)).toBeNull()
    expect(mainAppRoute({})).toBeNull()
  })

  it('the app page owns Sessions when its route is a Sessions route', () => {
    const on = (route: string) => layoutFixture({ panels: { main: { kind: 'page', id: APP_PAGE, route } } })
    expect(appOwnsSessions(on('/sessions'), '/agents')).toBe(true)
    expect(appOwnsSessions(on('/sessions/s-1'), '/agents')).toBe(true)
    // The page's own report wins over the host path.
    expect(appOwnsSessions(on('/agents'), '/sessions/s-1')).toBe(false)
  })

  it('falls back to the host path before the page reports its first route', () => {
    const silent = layoutFixture()
    expect(appOwnsSessions(silent, '/sessions/s-1')).toBe(true)
    expect(appOwnsSessions(silent, '/agents')).toBe(false)
  })

  it('another page in main never owns Sessions', () => {
    const keeper = layoutFixture({ panels: { main: { kind: 'page', id: 'keeper:main' } } })
    expect(appOwnsSessions(keeper, '/sessions/s-1')).toBe(false)
    expect(appOwnsSessions(null, '/sessions/s-1')).toBe(false)
  })
})

describe('acceptsArtifactSession', () => {
  const sessions = layoutFixture({ panels: { main: { kind: 'page', id: APP_PAGE, route: '/sessions/s-1' } } })

  it('accepts the current main app page while it owns Sessions', () => {
    expect(acceptsArtifactSession('main', sessions, '/agents')).toBe(true)
  })

  it.each([
    ['a retired page', null],
    ['an unattributed host-realm sender', undefined],
    ['the chat panel', 'chat'],
    ['the artifact panel', 'artifact'],
  ])('refuses %s', (_label, source) => {
    expect(acceptsArtifactSession(source, sessions, '/sessions/s-1')).toBe(false)
  })

  it('refuses main when the app page no longer owns Sessions', () => {
    const agents = layoutFixture({ panels: { main: { kind: 'page', id: APP_PAGE, route: '/agents' } } })
    expect(acceptsArtifactSession('main', agents, '/sessions/s-1')).toBe(false)
    const keeper = layoutFixture({ panels: { main: { kind: 'page', id: 'keeper:main' } } })
    expect(acceptsArtifactSession('main', keeper, '/sessions/s-1')).toBe(false)
  })

  it('uses the host path before the first route report', () => {
    const silent = layoutFixture()
    expect(acceptsArtifactSession('main', silent, '/sessions/s-1')).toBe(true)
    expect(acceptsArtifactSession('main', silent, '/agents')).toBe(false)
  })
})

describe('layout lookups', () => {
  it('resolves a known breakpoint to its layout and unknown ones to default', () => {
    const layout = layoutFixture()
    expect(layoutName(layout, 'lg')).toBe('lg')
    expect(layoutName(layout, 'default')).toBe('default')
    expect(layoutName(layout, 'md')).toBe('default')
    expect(layoutName(layout, undefined)).toBe('default')
  })

  it('finds a slot at the top level and inside a nested split', () => {
    const layout = layoutFixture()
    expect(slotFor(layout, 'default', 'chat')).toMatchObject({ panel: 'chat', display: 'drawer-right' })
    expect(slotFor(layout, 'lg', 'chat')).toMatchObject({ panel: 'chat', collapsed: true })
    expect(slotFor(layout, 'lg', 'missing')).toBeNull()
    expect(slotFor({}, 'lg', 'chat')).toBeNull()
  })

  it('recognises drawer slots by their display', () => {
    expect(isDrawerSlot({ panel: 'chat', display: 'drawer-right' })).toBe(true)
    expect(isDrawerSlot({ panel: 'chat', display: 'drawer-left' })).toBe(true)
    expect(isDrawerSlot({ panel: 'chat', display: 'inline' })).toBe(false)
    expect(isDrawerSlot({ panel: 'chat' })).toBe(false)
    expect(isDrawerSlot(null)).toBe(false)
  })
})

describe('isPanelOpen and isPanelDrawerOpen', () => {
  function withDrawer(open: boolean | undefined) {
    return layoutFixture({
      panels: { chat: { kind: 'builtin', drawerOpen: open } },
    })
  }

  it('a drawer slot is open only when drawerOpen is true', () => {
    expect(isPanelOpen(withDrawer(true), 'default', 'chat')).toBe(true)
    expect(isPanelOpen(withDrawer(false), 'default', 'chat')).toBe(false)
    expect(isPanelOpen(withDrawer(undefined), 'default', 'chat')).toBe(false)
  })

  it('an inline slot is open unless it is collapsed', () => {
    const layout = layoutFixture()
    expect(isPanelOpen(layout, 'lg', 'chat')).toBe(false)
    const open = layoutFixture({
      layouts: { lg: { children: [{ panel: 'chat', collapsible: true, collapsed: false }] } },
    })
    expect(isPanelOpen(open, 'lg', 'chat')).toBe(true)
  })

  it('drawerOpen on an inline slot is ignored', () => {
    // A flag left over from the other slot type must not show an inline panel.
    const layout = layoutFixture({ panels: { chat: { kind: 'builtin', drawerOpen: true } } })
    expect(isPanelOpen(layout, 'lg', 'chat')).toBe(false)
    expect(isPanelDrawerOpen(layout, 'lg', 'chat')).toBe(false)
  })

  it('a panel with no slot is never open', () => {
    expect(isPanelOpen(layoutFixture(), 'lg', 'artifact')).toBe(false)
    expect(isPanelDrawerOpen(layoutFixture(), 'lg', 'artifact')).toBe(false)
  })

  it('isPanelDrawerOpen is true only for an open drawer', () => {
    expect(isPanelDrawerOpen(withDrawer(true), 'default', 'chat')).toBe(true)
    expect(isPanelDrawerOpen(withDrawer(false), 'default', 'chat')).toBe(false)
  })
})

describe('panelProps and isRecord', () => {
  it('returns the panel props or an empty object', () => {
    expect(panelProps(layoutFixture(), 'chat')).toEqual({ sessionId: 's-1', startToken: 't-1' })
    expect(panelProps(layoutFixture(), 'artifact')).toEqual({})
    expect(panelProps(layoutFixture({ panels: { chat: { kind: 'builtin', props: 'oops' } } }), 'chat')).toEqual({})
    expect(panelProps(null, 'chat')).toEqual({})
    expect(panelProps(undefined, 'chat')).toEqual({})
  })

  it('isRecord accepts objects and arrays but not null or primitives', () => {
    expect(isRecord({})).toBe(true)
    expect(isRecord([])).toBe(true)
    expect(isRecord(null)).toBe(false)
    expect(isRecord('x')).toBe(false)
    expect(isRecord(undefined)).toBe(false)
  })
})

describe('event readers and layoutSnapshot', () => {
  it('eventArtifactId reads uuid, then artifactId, and nothing from a non-object', () => {
    expect(eventArtifactId({ uuid: 'a-1', artifactId: 'a-2' })).toBe('a-1')
    expect(eventArtifactId({ artifactId: 'a-2' })).toBe('a-2')
    expect(eventArtifactId({})).toBe('')
    expect(eventArtifactId(null)).toBe('')
    expect(eventArtifactId('a-1')).toBe('')
  })

  it('eventSessionId reads sessionId, then session_id, and nothing from a non-object', () => {
    expect(eventSessionId({ sessionId: 's-1', session_id: 's-2' })).toBe('s-1')
    expect(eventSessionId({ session_id: 's-2' })).toBe('s-2')
    expect(eventSessionId({ sessionId: '' })).toBe('')
    expect(eventSessionId(undefined)).toBe('')
    expect(eventSessionId('s-1')).toBe('')
  })

  it('layoutSnapshot returns the host snapshot, or null without a host or a snapshot', () => {
    const snapshot = layoutFixture()
    expect(layoutSnapshot({ layout: { snapshot } })).toBe(snapshot)
    expect(layoutSnapshot({ layout: { snapshot: null } })).toBeNull()
    expect(layoutSnapshot({ layout: { snapshot: undefined } })).toBeNull()
    expect(layoutSnapshot(null)).toBeNull()
    expect(layoutSnapshot(undefined)).toBeNull()
  })
})
