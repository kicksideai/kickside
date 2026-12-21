// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The colours of a Mermaid diagram, from the page it stands on. Mermaid's base theme derives what is not named here from
// light defaults of its own (a near-white ground, a yellow note, black and grey literals), so every colour a diagram type
// draws text or lines with is named.

type Rgb = [number, number, number]

// The palette of the chart component (chart_svg.PALETTE in kickside/agents): 3:1 or better on a light and on a dark
// page. Black is the label colour that reads on all eight.
export const SLICES = ['#2f7fe0', '#e0661f', '#079e80', '#c2850a', '#d6548d', '#2e9e3a', '#7e6ae6', '#e04c4d']
const ON_SLICE = '#000000'
const [ACTIVE, , , , , , , CRITICAL] = SLICES

/** The channels of an opaque hex or rgb() colour; null for anything else. */
function channels(color: string): Rgb | null {
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(color.trim())?.[1]
  if (hex) return [0, 1, 2].map(at => Number.parseInt(hex.length === 3 ? hex[at].repeat(2) : hex.slice(at * 2, at * 2 + 2), 16)) as Rgb
  const rgb = /^rgb\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*\)$/i.exec(color.trim())
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3])] : null
}

function luminance([r, g, b]: Rgb): number {
  const [x, y, z] = [r, g, b].map(value => value / 255).map(unit => unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4)
  return 0.2126 * x + 0.7152 * y + 0.0722 * z
}

export function contrast(a: string, b: string): number {
  const [first, second] = [channels(a), channels(b)]
  if (!first || !second) return Number.NaN
  const [low, high] = [luminance(first), luminance(second)].sort((x, y) => x - y)
  return (high + 0.05) / (low + 0.05)
}

/** `share` of one colour over the other. */
function mix(front: string, back: string, share: number): string {
  const [a, b] = [channels(front), channels(back)]
  if (!a || !b) return back
  return `#${a.map((channel, at) => Math.round(channel * share + b[at] * (1 - share)).toString(16).padStart(2, '0')).join('')}`
}

const numbered = (name: string, count: number, color: (at: number) => string) =>
  Object.fromEntries(Array.from({ length: count }, (_, at) => [`${name}${at}`, color(at)]))

export interface DiagramPage { surface: string; ink: string; fontFamily: string; fontSize: string }

export function diagramTheme({ surface, ink, fontFamily, fontSize }: DiagramPage): Record<string, unknown> {
  const raised = mix(ink, surface, 0.08)
  const quiet = mix(ink, surface, 0.6)
  const slice = (at: number) => SLICES[at % SLICES.length]
  // Mermaid names twelve sections and takes the label colour of the last one for the lines of a timeline, so that one is
  // drawn in the page's own colours.
  const section = (at: number) => at < 11 ? slice(at) : raised
  const onSection = (at: number) => at < 11 ? ON_SLICE : ink
  return {
    fontFamily, fontSize, background: surface,
    primaryColor: surface, secondaryColor: surface, tertiaryColor: surface,
    primaryBorderColor: ink, secondaryBorderColor: ink, tertiaryBorderColor: ink,
    primaryTextColor: ink, secondaryTextColor: ink, tertiaryTextColor: ink, textColor: ink,
    lineColor: ink, arrowheadColor: ink, edgeLabelBackground: surface,
    // Notes, sequence, entities, architecture
    noteBkgColor: raised, noteTextColor: ink, noteBorderColor: quiet,
    activationBkgColor: raised, activationBorderColor: ink,
    rowOdd: surface, rowEven: raised,
    archEdgeColor: quiet, archEdgeArrowColor: quiet, archGroupBorderColor: quiet,
    // Gantt
    altSectionBkgColor: raised, excludeBkgColor: raised, gridColor: mix(ink, surface, 0.3),
    activeTaskBkgColor: mix(ACTIVE, surface, 0.2), activeTaskBorderColor: ACTIVE,
    doneTaskBkgColor: raised, doneTaskBorderColor: quiet,
    critBkgColor: mix(CRITICAL, surface, 0.2), critBorderColor: CRITICAL,
    todayLineColor: CRITICAL, vertLineColor: ink, taskTextClickableColor: ink,
    // Mind map, timeline, kanban, git
    ...numbered('cScale', 12, section), ...numbered('cScaleLabel', 12, onSection), ...numbered('cScaleInv', 12, () => ink),
    ...numbered('git', 8, slice), ...numbered('gitBranchLabel', 8, () => ON_SLICE), ...numbered('gitInv', 8, () => ink),
    commitLabelColor: ink, commitLabelBackground: raised, tagLabelColor: ink, tagLabelBackground: raised, tagLabelBorder: quiet,
    // Pie and chart
    ...Object.fromEntries(Array.from({ length: 12 }, (_, at) => [`pie${at + 1}`, slice(at)])),
    pieOpacity: '1', pieSectionTextColor: ON_SLICE, pieStrokeColor: ink, pieOuterStrokeColor: ink,
    xyChart: {
      backgroundColor: surface, titleColor: ink, dataLabelColor: ON_SLICE, legendTextColor: ink,
      xAxisTitleColor: ink, xAxisLabelColor: ink, xAxisTickColor: ink, xAxisLineColor: ink,
      yAxisTitleColor: ink, yAxisLabelColor: ink, yAxisTickColor: ink, yAxisLineColor: ink,
      plotColorPalette: SLICES.join(','),
    },
    radar: { axisColor: ink, axisStrokeWidth: 2, axisLabelFontSize: 12, curveOpacity: 0.5, curveStrokeWidth: 2, graticuleColor: quiet, graticuleStrokeWidth: 1, graticuleOpacity: 0.15, legendBoxSize: 12, legendFontSize: 12 },
    packet: { startByteColor: ink, endByteColor: ink, labelColor: ink, titleColor: ink, blockStrokeColor: quiet, blockFillColor: raised },
  }
}

/** What Mermaid's own style sheets leave open and no theme colour reaches. */
export function diagramCss(ink: string): string {
  return [
    // The line of an edge runs behind its label, not through it.
    '.edgeLabel rect { opacity: 1 !important; }',
    // The label of these mind map shapes is placed by its middle, as in a flowchart.
    '.mindmap-node > :is(rect, circle, polygon):first-child ~ .label text { text-anchor: middle; }',
    // The flows of a sankey multiply with the page, which leaves nothing on a dark one. They lie over the labels, so they
    // are drawn light.
    '.links .link { mix-blend-mode: normal !important; stroke-opacity: 0.25; }',
    // C4 writes the grey of its relations into the drawing.
    `text[fill="#444444"] { fill: ${ink}; }`,
    `:is(line, path)[stroke="#444444"] { stroke: ${ink}; }`,
  ].join('\n')
}

/** Gives the label on a fill the author sets (classDef, style) black or white, whichever reads better on it. An author who
 *  sets the label colour as well keeps it; Mermaid writes both into the drawing as inline styles. */
export function labelAuthorFills(block: Element): void {
  for (const shape of block.querySelectorAll<SVGElement>(':is(.node, .cluster) > [style*="fill"]')) {
    if (!shape.style.getPropertyValue('fill')) continue
    const fill = getComputedStyle(shape).getPropertyValue('fill') || shape.style.getPropertyValue('fill')
    if (!channels(fill)) continue
    const color = contrast('#000000', fill) >= contrast('#ffffff', fill) ? '#000000' : '#ffffff'
    for (const text of shape.parentElement?.querySelectorAll<SVGTextElement>(':scope > :is(.label, .cluster-label) text') ?? []) {
      if (!text.style.getPropertyValue('fill')) text.style.setProperty('fill', color, 'important')
    }
  }
}
