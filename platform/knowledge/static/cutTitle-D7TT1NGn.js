const r = "data-kx-cut-title";
function n(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function u(t, i) {
  const e = (i ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (e && n(t))
    t.hasAttribute(r) || t.setAttribute(r, t.getAttribute("title") ?? ""), t.setAttribute("title", e);
  else if (t.hasAttribute(r)) {
    const s = t.getAttribute(r) ?? "";
    s ? t.setAttribute("title", s) : t.removeAttribute("title"), t.removeAttribute(r);
  }
}
const o = {
  mounted(t, i) {
    const e = { observer: null, text: i.value };
    t.__kxCut = e, typeof ResizeObserver < "u" && (e.observer = new ResizeObserver(() => u(t, e.text)), e.observer.observe(t)), u(t, e.text);
  },
  updated(t, i) {
    const e = t.__kxCut;
    e && (e.text = i.value), u(t, i.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
export {
  o as v
};
//# sourceMappingURL=cutTitle-D7TT1NGn.js.map
