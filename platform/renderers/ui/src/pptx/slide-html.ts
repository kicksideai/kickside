// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import sanitizeHtml, { type IOptions } from 'sanitize-html'

// The markup @jvmr/pptx-to-html writes for a slide, and nothing else.
const PAINT = ['fill', 'stroke', 'stroke-width', 'vector-effect']
const MARKERS = ['marker-start', 'marker-end']

// Numbers, units, keywords, hex colours and font names. No brackets, quotes or escapes, so no CSS function.
const PLAIN = [/^[\p{L}\p{N}\s#%.,_+-]+$/u]
const NUMBER = String.raw`-?[\d.]+(?:e[+-]?\d+)?`
const EMBEDDED_IMAGE = /^url\('data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]*'\)$/
const LOCAL_REFERENCE = /^url\(#[\w-]+\)$/

const plainStyles = [
  'left', 'top', 'width', 'height', 'z-index', 'box-sizing', 'overflow',
  'display', 'flex-direction', 'justify-content', 'margin', 'margin-left', 'padding', 'padding-left',
  'color', 'background-color', 'background-size', 'background-position', 'background-repeat', 'object-fit',
  'border', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-radius', 'border-collapse', 'table-layout',
  'font-family', 'font-size', 'font-weight', 'text-align', 'vertical-align', 'white-space', 'word-break',
  'list-style-position', 'list-style-type', 'transform-origin',
]

const slideOptions: IOptions = {
  allowedTags: [
    'div', 'br', 'ul', 'ol', 'li', 'img', 'table', 'colgroup', 'col', 'tbody', 'tr', 'td',
    'svg', 'defs', 'marker', 'path', 'polyline', 'polygon', 'line', 'rect', 'circle', 'text',
  ],
  // The parser lowers attribute names; the browser restores the SVG spelling.
  allowedAttributes: {
    '*': ['style'],
    img: ['src'],
    td: ['colspan', 'rowspan'],
    svg: ['viewbox', 'width', 'height', 'overflow'],
    marker: ['id', 'markerunits', 'markerwidth', 'markerheight', 'refx', 'refy', 'orient'],
    path: ['d', 'fill-opacity', ...PAINT, ...MARKERS],
    polyline: ['points', ...PAINT, ...MARKERS],
    polygon: ['points', ...PAINT],
    line: ['x1', 'y1', 'x2', 'y2', ...PAINT],
    rect: ['x', 'y', 'width', 'height', ...PAINT],
    circle: ['cx', 'cy', 'r', ...PAINT],
    text: ['x', 'y', 'text-anchor', 'font-size', 'fill'],
  },
  allowedClasses: { div: ['slide', 'slide-container'] },
  allowedStyles: {
    '*': {
      ...Object.fromEntries(plainStyles.map(name => [name, PLAIN])),
      position: [/^(?:absolute|relative)$/],
      transform: [new RegExp(String.raw`^(?:rotate\(${NUMBER}deg\)|scale\(${NUMBER}(?:, ${NUMBER})?\))$`)],
      'background-image': [EMBEDDED_IMAGE],
    },
  },
  allowedSchemesByTag: { img: ['data'] },
  exclusiveFilter: ({ tag, attribs }) => tag === 'img' && !attribs.src?.startsWith('data:image/'),
  transformTags: {
    '*': (tagName, attribs) => ({
      tagName,
      attribs: Object.fromEntries(Object.entries(attribs).filter(([name, value]) => {
        if (MARKERS.includes(name)) return LOCAL_REFERENCE.test(value)
        return !PAINT.includes(name) || PLAIN[0].test(value)
      })),
    }),
  },
}

export function sanitizeSlideHtml(html: string): string {
  return sanitizeHtml(html, slideOptions)
}
