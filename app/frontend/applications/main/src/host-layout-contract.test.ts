// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it, vi } from 'vitest'
import { parse } from 'yaml'

vi.unmock('@iconify/vue')
import { addCollection, getIcon } from '@iconify/vue'
import tabler from '@iconify-json/tabler/icons.json'

// The host layout. Kickside declares a `chat` panel in the Web
// Host's managed layout, rendered by the host's `@HOST/chat-wrapper` and driven
// by Kickside's own chat coordinator, so chat works whatever page `main` shows.
// This pins the declaration: the panel, its breakpoints, the edge tab and the
// three coordinators, with the compat coordinator's props left as they were.

const appRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../../../../')

type Json = Record<string, any>

const facade = (parse(readFileSync(join(appRoot, 'src/app/deps/_index.yaml'), 'utf8')) as { entries: Json[] })
  .entries.find(entry => entry.name === 'facade')!
const parameter = (name: string): string => facade.parameters.find((item: Json) => item.name === name)?.value
const layout: Json = JSON.parse(parameter('host_config_layout'))

const sessionsRegistry = readFileSync(join(appRoot, '../platform/sessions/src/_index.yaml'), 'utf8')

const slots = (name: string): Json[] => layout.layouts[name].children
const slot = (name: string, panel: string): Json => slots(name).find(child => child.panel === panel)!

describe('host layout declaration', () => {
  it('is the managed layout with the breakpoints the chat panel relies on', () => {
    expect(parameter('fe_mode')).toBe('managed')
    expect(layout.breakpoints).toEqual({ sm: 1, md: 768, lg: 1280 })
    expect(Object.keys(layout.layouts)).toEqual(['default', 'sm', 'md', 'lg'])
  })

  it('places main, chat and artifact in that order at every width', () => {
    for (const name of ['default', 'md', 'lg']) {
      expect(slots(name).map(child => child.panel)).toEqual(['main', 'chat', 'artifact'])
      expect(slot(name, 'main')).toMatchObject({ main: true, fixed: true, size: '1fr' })
    }
  })

  it('makes the chat a right drawer below the md breakpoint, same width as today\'s sidebar', () => {
    expect(slot('default', 'chat')).toEqual({
      panel: 'chat',
      display: 'drawer-right',
      drawerSize: { width: '480px' },
    })
  })

  it.each(['md', 'lg'])('makes the chat a collapsed, collapsible column at %s', (name) => {
    expect(slot(name, 'chat')).toEqual({
      panel: 'chat',
      size: '416px',
      minSize: '320px',
      maxSize: '672px',
      collapsible: true,
      collapsed: true,
      collapseSize: '0px',
    })
  })

  it('keeps the artifact slots as they were', () => {
    expect(slot('default', 'artifact')).toEqual({
      panel: 'artifact', size: '0px', display: 'drawer-right', drawerSize: { width: '320px' },
    })
    expect(slot('md', 'artifact')).toMatchObject({ size: '42%', minSize: '360px', maxSize: '720px', collapsible: true, collapsed: true })
    expect(slot('lg', 'artifact')).toMatchObject({ size: '520px', minSize: '400px', maxSize: '800px', collapsible: true, collapsed: true })
  })

  it('declares every panel a layout names, and no panel the layouts omit', () => {
    const named = new Set(Object.values(layout.layouts).flatMap((tree: any) => tree.children.map((child: Json) => child.panel)))

    expect([...named].sort()).toEqual(Object.keys(layout.panels).sort())
  })
})

describe('chat panel', () => {
  it('is the host chat wrapper with a selector, a close button and the Kickside empty state', () => {
    expect(layout.panels.chat).toEqual({
      kind: 'builtin',
      id: '@HOST/chat-wrapper',
      props: {
        showSelector: true,
        closable: true,
        emptyState: { kind: 'component', tagName: 'kickside-chat-empty-state' },
      },
    })
  })

  it('leaves main on the app page and the artifact panel on its own component', () => {
    expect(layout.panels.main).toEqual({ kind: 'page', id: 'app.views:main' })
    expect(layout.panels.artifact).toEqual({ kind: 'component', tagName: 'kickside-artifact-panel' })
  })

  it('starts with no session or token: the coordinator supplies them', () => {
    expect(layout.panels.chat.props).not.toHaveProperty('sessionId')
    expect(layout.panels.chat.props).not.toHaveProperty('startToken')
  })
})

describe('chat tab', () => {
  it('is installed only when the drawer coordinator is available', () => {
    expect(layout.floating?.['chat-tab']).toBeUndefined()
  })
})

describe('coordinators', () => {
  it('declares exactly compat, artifact and chat', () => {
    expect(Object.keys(layout.coordinators)).toEqual(['compat', 'artifact', 'chat'])
  })

  it('leaves the compat coordinator\'s props unchanged', () => {
    // The chat and artifact panels are Kickside's own; the compat coordinator
    // only keeps the routes in sync.
    expect(layout.coordinators.compat).toEqual({
      kind: 'builtin',
      id: '@HOST/compat-coordinator',
      props: { artifactPanel: false, chatPanel: false, routeSync: true, wsActions: false },
    })
  })

  it('adds the chat coordinator as a component beside the artifact coordinator', () => {
    expect(layout.coordinators.artifact).toEqual({
      kind: 'component', tagName: 'kickside-managed-coordinator', props: { component: 'artifact' },
    })
    expect(layout.coordinators.chat).toEqual({
      kind: 'component', tagName: 'kickside-managed-coordinator', props: { component: 'chat' },
    })
  })

  it('ships the coordinator with the app so published Sessions versions can fall back', () => {
    const views = readFileSync(join(appRoot, 'src/app/views/_index.yaml'), 'utf8')
    expect(views).toContain('tag_name: kickside-managed-coordinator')
    expect(views).toContain('entry_point: managed-coordinator.js')
    expect(sessionsRegistry).toContain(`tag_name: ${layout.panels.artifact.tagName}`)
    expect(sessionsRegistry).toContain(`tag_name: ${layout.panels.chat.props.emptyState.tagName}`)
    // The coordinator requires at least 0.6.53; a later minimum is valid too.
    // Restrict the declaration to a simple lower bound so no older version
    // can satisfy it, and check that the release lock actually satisfies it.
    const minimum = /^>=(\d+)\.(\d+)\.(\d+)$/.exec(facade.version)
    expect(minimum, 'facade must declare a simple inclusive lower bound').not.toBeNull()
    const toParts = (version: string) => version.split('.').map(Number)
    const compare = (a: number[], b: number[]) => {
      for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i]
      return 0
    }
    const floor = minimum!.slice(1).map(Number)
    expect(compare(floor, [0, 6, 53])).toBeGreaterThanOrEqual(0)
    const lock = parse(readFileSync(join(appRoot, 'wippy.lock'), 'utf8'))
    const locked = lock.modules.find((module: Json) => module.name === 'wippy/facade')
    expect(locked?.version).toMatch(/^\d+\.\d+\.\d+$/)
    expect(compare(toParts(locked.version), floor)).toBeGreaterThanOrEqual(0)
  })

  it('registers the components the host loads eagerly as announced and auto-registered', () => {
    for (const tag of ['kickside-chat-coordinator', 'kickside-chat-empty-state']) {
      const block = sessionsRegistry.split(/^ {2}- name: /m).find(candidate => candidate.includes(`tag_name: ${tag}`))!

      expect(block).toMatch(/^ {6}announced: true$/m)
      expect(block).toMatch(/^ {6}auto_register: true$/m)
      expect(block).toMatch(/^ {6}base_path: kickside-sessions$/m)
    }
  })
})

describe('facade parameters around the layout', () => {
  it('delivers the host-only bundle through host_custom_css, from the generated file', () => {
    expect(parameter('host_custom_css')).toBe('fs://host-custom-css.facade.generated.css')
  })

  it('leaves the other two bundles where they were', () => {
    expect(parameter('custom_css')).toBe('fs://custom-css.facade.generated.css')
    expect(parameter('children_custom_css')).toBe('fs://children-custom-css.facade.generated.css')
    expect(parameter('css_variables')).toBe('fs://css-variables.facade.json')
  })

  it('serves the generated host bundle from the app filesystem', () => {
    expect(parameter('content_fs')).toBe('app:app_fs')
    expect(readFileSync(join(appRoot, 'static/host-custom-css.facade.generated.css'), 'utf8').length).toBeGreaterThan(0)
  })

  it('registers host chrome and chat-wrapper Tabler icons synchronously via host_icon_sets', () => {
    const raw = parameter('host_icon_sets')
    expect(typeof raw).toBe('string')
    const iconSets = JSON.parse(raw) as Record<string, Record<string, { body: string, width: number, height: number }>>
    const hostTabler = iconSets.tabler
    expect(hostTabler).toBeDefined()

    const required = [
      'x',
      'chevron-down',
      'chevron-left',
      'chevron-right',
      'chevron-up',
      'alert-circle',
      'check',
      'copy',
      'loader-2',
      'paperclip',
      'player-stop',
      'refresh',
      'send',
      'shield-check',
      'shield-off',
      'shield-question',
      'shield-x',
      'tool',
      'upload',
    ]
    for (const name of required) {
      expect(hostTabler[name], `missing host_icon_sets tabler:${name}`).toBeDefined()
    }

    for (const [name, glyph] of Object.entries(hostTabler)) {
      const canonical = (tabler.icons as Record<string, { body: string, width?: number, height?: number }>)[name]
      expect(canonical, `unknown Tabler glyph in host_icon_sets: ${name}`).toBeDefined()
      expect(glyph).toEqual({
        body: canonical.body,
        width: canonical.width ?? tabler.width ?? 24,
        height: canonical.height ?? tabler.height ?? 24,
      })
    }

    // Mirror Web Host's initWippyApp registration loop: addCollection({ prefix, icons }).
    expect(addCollection({ prefix: 'tabler', icons: hostTabler })).toBe(true)
    expect(getIcon('tabler:x')).toMatchObject({
      body: (tabler.icons as Record<string, { body: string }>).x.body,
      width: 24,
      height: 24,
    })
  })
})
