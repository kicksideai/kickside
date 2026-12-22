import { s as n } from "./index-B-DKLdju.js";
const e = ["fill", "stroke", "stroke-width", "vector-effect"], i = ["marker-start", "marker-end"], a = [/^[\p{L}\p{N}\s#%.,_+-]+$/u], o = String.raw`-?[\d.]+(?:e[+-]?\d+)?`, d = /^url\('data:image\/[a-z+]+;base64,[A-Za-z0-9+/=]*'\)$/, c = /^url\(#[\w-]+\)$/, g = [
  "left",
  "top",
  "width",
  "height",
  "z-index",
  "box-sizing",
  "overflow",
  "display",
  "flex-direction",
  "justify-content",
  "margin",
  "margin-left",
  "padding",
  "padding-left",
  "color",
  "background-color",
  "background-size",
  "background-position",
  "background-repeat",
  "object-fit",
  "border",
  "border-top",
  "border-right",
  "border-bottom",
  "border-left",
  "border-radius",
  "border-collapse",
  "table-layout",
  "font-family",
  "font-size",
  "font-weight",
  "text-align",
  "vertical-align",
  "white-space",
  "word-break",
  "list-style-position",
  "list-style-type",
  "transform-origin"
], p = {
  allowedTags: [
    "div",
    "br",
    "ul",
    "ol",
    "li",
    "img",
    "table",
    "colgroup",
    "col",
    "tbody",
    "tr",
    "td",
    "svg",
    "defs",
    "marker",
    "path",
    "polyline",
    "polygon",
    "line",
    "rect",
    "circle",
    "text"
  ],
  // The parser lowers attribute names; the browser restores the SVG spelling.
  allowedAttributes: {
    "*": ["style"],
    img: ["src"],
    td: ["colspan", "rowspan"],
    svg: ["viewbox", "width", "height", "overflow"],
    marker: ["id", "markerunits", "markerwidth", "markerheight", "refx", "refy", "orient"],
    path: ["d", "fill-opacity", ...e, ...i],
    polyline: ["points", ...e, ...i],
    polygon: ["points", ...e],
    line: ["x1", "y1", "x2", "y2", ...e],
    rect: ["x", "y", "width", "height", ...e],
    circle: ["cx", "cy", "r", ...e],
    text: ["x", "y", "text-anchor", "font-size", "fill"]
  },
  allowedClasses: { div: ["slide", "slide-container"] },
  allowedStyles: {
    "*": {
      ...Object.fromEntries(g.map((t) => [t, a])),
      position: [/^(?:absolute|relative)$/],
      transform: [new RegExp(String.raw`^(?:rotate\(${o}deg\)|scale\(${o}(?:, ${o})?\))$`)],
      "background-image": [d]
    }
  },
  allowedSchemesByTag: { img: ["data"] },
  exclusiveFilter: ({ tag: t, attribs: r }) => t === "img" && !r.src?.startsWith("data:image/"),
  transformTags: {
    "*": (t, r) => ({
      tagName: t,
      attribs: Object.fromEntries(Object.entries(r).filter(([l, s]) => i.includes(l) ? c.test(s) : !e.includes(l) || a[0].test(s)))
    })
  }
};
function b(t) {
  return n(t, p);
}
export {
  b as sanitizeSlideHtml
};
//# sourceMappingURL=slide-html-CFx2Vi-D.js.map
