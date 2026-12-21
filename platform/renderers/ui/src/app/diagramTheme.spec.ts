// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, describe, expect, it } from 'vitest'
import mermaid from 'mermaid'
import { contrast, diagramTheme, groundUnder, labelAuthorFills, SLICES } from './diagramTheme'

type Theme = Record<string, string> & { xyChart: Record<string, string> }
// The page in both schemes, and the ground the Web Host puts under a component in a chat.
const SCHEMES = [
  ['light', '#ffffff', 'rgb(64, 64, 64)'], ['dark', '#0c0e12', 'rgb(201, 209, 217)'],
  ['a light chat answer', '#fbf7ff', 'rgb(64, 64, 64)'], ['a dark chat answer', '#211631', 'rgb(201, 209, 217)'],
] as const

// The colours Mermaid ends up with: the ones named here and the ones its base theme derives from them.
function derived(surface: string, ink: string): Theme {
  mermaid.initialize({ startOnLoad: false, theme: 'base', themeVariables: diagramTheme({ surface, ink, fontFamily: 'Inter', fontSize: '13px' }) })
  return mermaid.mermaidAPI.getConfig().themeVariables as Theme
}
const sections = Array.from({ length: 12 }, (_, at) => at)

describe.each(SCHEMES)('a diagram in %s', (_scheme, surface, ink) => {
  it('keeps every text readable on its shape', () => {
    const t = derived(surface, ink)
    const pairs: [string, string, string][] = [
      ['class and state note, on the page colour text', t.textColor, t.noteBkgColor], ['sequence note', t.noteTextColor, t.noteBkgColor],
      ['entity row, odd', t.textColor, t.rowOdd], ['entity row, even', t.textColor, t.rowEven],
      ['gantt task', t.taskTextColor, t.taskBkgColor], ['gantt active', t.taskTextDarkColor, t.activeTaskBkgColor],
      ['gantt done', t.taskTextDarkColor, t.doneTaskBkgColor], ['gantt critical', t.taskTextDarkColor, t.critBkgColor],
      ['gantt link', t.taskTextClickableColor, t.taskBkgColor], ['kanban card', t.textColor, t.background],
      ['commit', t.commitLabelColor, t.commitLabelBackground], ['tag', t.tagLabelColor, t.tagLabelBackground], ['edge label', t.textColor, t.edgeLabelBackground],
      ...['titleColor', 'legendTextColor', 'xAxisTitleColor', 'xAxisLabelColor', 'yAxisTitleColor', 'yAxisLabelColor'].map((name): [string, string, string] => [`chart ${name}`, t.xyChart[name], t.xyChart.backgroundColor]),
      ...sections.map((at): [string, string, string] => [`section ${at}`, t[`cScaleLabel${at}`], t[`cScale${at}`]]),
      ...sections.slice(0, 8).map((at): [string, string, string] => [`branch ${at}`, t[`gitBranchLabel${at}`], t[`git${at}`]]),
      ...['1', '2', '3', '4'].map((at): [string, string, string] => [`quadrant ${at}`, t[`quadrant${at}TextFill`], t[`quadrant${at}Fill`]]),
    ]
    for (const [where, text, ground] of pairs) expect(contrast(text, ground), `${where}: ${text} on ${ground}`).toBeGreaterThanOrEqual(4.5)
  })

  it('draws lines, outlines and marks that stand out from the page', () => {
    const t = derived(surface, ink)
    const lines: [string, string][] = [
      ...['lineColor', 'arrowheadColor', 'signalColor', 'activationBorderColor', 'activeTaskBorderColor', 'doneTaskBorderColor', 'critBorderColor', 'todayLineColor', 'vertLineColor', 'noteBorderColor', 'archGroupBorderColor', 'pieStrokeColor']
        .map((name): [string, string] => [name, t[name]]),
      ...sections.slice(0, 11).map((at): [string, string] => [`branch of a mind map ${at}`, t[`cScale${at}`]]),
      ...sections.map((at): [string, string] => [`line under a section ${at}`, t[`cScaleInv${at}`]]),
      ...sections.slice(0, 8).map((at): [string, string] => [`git branch ${at}`, t[`git${at}`]]),
      ...t.xyChart.plotColorPalette.split(',').map((color): [string, string] => ['chart series', color]),
      ['timeline line', t.cScaleLabel11],
    ]
    for (const [where, color] of lines) expect(contrast(color, surface), `${where}: ${color}`).toBeGreaterThanOrEqual(3)
  })
})

it('takes the chart palette for series, sections and branches', () => {
  const t = derived('#ffffff', 'rgb(64, 64, 64)')
  expect(t.xyChart.plotColorPalette.split(',')).toEqual(SLICES)
  expect([0, 1, 2, 3, 4, 5, 6, 7].map(at => t[`git${at}`])).toEqual(SLICES)
})

describe('a fill the author sets', () => {
  const node = (shape: string, text = '') => `<svg><g class="node"><rect style="${shape}"></rect><g class="label"><text style="${text}"><tspan>Marked</tspan></text></g></g></svg>`
  const label = (html: string) => {
    const block = document.createElement('div')
    block.innerHTML = html
    labelAuthorFills(block)
    return (block.querySelector('text') as SVGTextElement).style
  }

  it.each([['#e04c4d', '#000000'], ['rgb(20, 30, 90)', '#ffffff'], ['#ffe08a', '#000000'], ['#0c0e12', '#ffffff']])('%s gets the label colour that reads on it', (fill, wanted) => {
    expect(label(node(`fill:${fill} !important`)).getPropertyValue('fill')).toBe(wanted)
    expect(contrast(wanted, fill)).toBeGreaterThanOrEqual(4.5)
  })

  it('keeps the label colour the author sets beside it', () => {
    expect(label(node('fill:#e04c4d !important', 'fill:#fff !important')).getPropertyValue('fill')).toBe('#fff')
  })

  it('leaves a node without a fill, and a see-through one, as they are', () => {
    expect(label(node('')).getPropertyValue('fill')).toBe('')
    expect(label(node('fill:rgba(224, 76, 77, 0.2) !important')).getPropertyValue('fill')).toBe('')
  })

  it('reads a subgraph the same way', () => {
    const style = label('<svg><g class="cluster"><rect style="fill:#ffe08a !important"></rect><g class="cluster-label"><g><text style=""><tspan>Depot</tspan></text></g></g></g></svg>')
    expect(style.getPropertyValue('fill')).toBe('#000000')
  })
})

describe('the ground a diagram stands on', () => {
  afterEach(() => { document.body.replaceChildren() })
  const stand = (outer: string, inner = '') => {
    const card = document.createElement('div')
    card.setAttribute('style', outer)
    const host = document.createElement('div')
    const block = document.createElement('div')
    block.setAttribute('style', inner)
    host.attachShadow({ mode: 'open' }).append(block)
    card.append(host)
    document.body.append(card)
    return block
  }

  it('is the nearest solid one, also outside the component', () => {
    expect(groundUnder(stand('background-color: rgb(33, 22, 49)'), '#0c0e12')).toBe('#211631')
    expect(groundUnder(stand('background-color: rgb(33, 22, 49)', 'background-color: #ffffff'), '#0c0e12')).toBe('#ffffff')
  })

  it('counts a see-through layer over it', () => {
    expect(groundUnder(stand('background-color: rgb(0, 0, 0)', 'background-color: rgba(255, 255, 255, 0.2)'), '#0c0e12')).toBe('#333333')
  })

  it('is the page colour where nothing is painted', () => {
    expect(groundUnder(stand(''), '#0c0e12')).toBe('#0c0e12')
  })
})
