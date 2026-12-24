function o() {
  let t = 0;
  return () => {
    const r = ++t;
    return () => r === t;
  };
}
const i = "data-kx-cut-title";
function n(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function s(t, r) {
  const e = (r ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (e && n(t))
    t.hasAttribute(i) || t.setAttribute(i, t.getAttribute("title") ?? ""), t.setAttribute("title", e);
  else if (t.hasAttribute(i)) {
    const u = t.getAttribute(i) ?? "";
    u ? t.setAttribute("title", u) : t.removeAttribute("title"), t.removeAttribute(i);
  }
}
const c = {
  mounted(t, r) {
    const e = { observer: null, text: r.value };
    t.__kxCut = e, typeof ResizeObserver < "u" && (e.observer = new ResizeObserver(() => s(t, e.text)), e.observer.observe(t)), s(t, e.text);
  },
  updated(t, r) {
    const e = t.__kxCut;
    e && (e.text = r.value), s(t, r.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
export {
  o as l,
  c as v
};
