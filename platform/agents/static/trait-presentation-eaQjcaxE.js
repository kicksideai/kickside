import { defineComponent as O, ref as x, watch as k, nextTick as z, onBeforeUnmount as T, openBlock as $, createElementBlock as W, normalizeStyle as B, renderSlot as R, createCommentVNode as S } from "vue";
const _ = 2e3;
function H(t) {
  const o = t.margin ?? 8, e = t.gap ?? 4, s = Math.max(0, t.viewportWidth), n = Math.max(0, t.viewportHeight), r = Math.max(0, s - o * 2), l = Math.min(Math.max(0, t.requestedWidth), r), a = t.align === "right" ? t.anchor.right - l : t.anchor.left, d = Math.max(o, Math.min(a, s - o - l)), m = Math.max(0, n - t.anchor.bottom - e - o), v = Math.max(0, t.anchor.top - e - o), h = m < t.requestedMaxHeight && v > m ? "above" : "below", g = h === "above" ? v : m, f = Math.round(Math.min(Math.max(0, t.requestedMaxHeight), g)), u = Math.min(Math.max(0, t.panelHeight ?? f), f), i = h === "above" ? t.anchor.top - e - u : t.anchor.bottom + e, c = t.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(d - c.left),
    width: Math.round(l),
    maxHeight: f,
    side: h,
    top: Math.round(i - c.top)
  };
}
const I = /* @__PURE__ */ O({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: _ }
  },
  emits: ["update:open"],
  setup(t, { emit: o }) {
    const e = t, s = o, n = x(null), r = x({ position: "fixed", visibility: "hidden" });
    function l() {
      const i = e.anchor, c = n.value;
      if (!i || !c) return;
      const b = i instanceof HTMLElement ? i.getBoundingClientRect() : new DOMRect(i.x, i.y, 0, 0), E = e.width === "anchor" ? Math.max(e.minWidth, b.width) : Math.max(e.minWidth, e.width), M = {
        anchor: b,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: e.maxHeight,
        align: e.align,
        gap: e.gap
      }, y = H(M);
      Object.assign(c.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${y.width}px`,
        maxHeight: `${y.maxHeight}px`,
        visibility: "hidden"
      });
      const w = c.getBoundingClientRect(), p = H({
        ...M,
        containingBlockOrigin: { left: w.left, top: w.top },
        panelHeight: w.height
      }), L = {
        position: "fixed",
        left: `${p.left}px`,
        top: `${p.top}px`,
        width: `${p.width}px`,
        maxHeight: `${p.maxHeight}px`,
        "--anchored-panel-available-height": `${p.maxHeight}px`,
        margin: "0",
        zIndex: String(e.zIndex),
        visibility: "visible"
      };
      r.value = L;
    }
    let a = null, d = !1;
    function m() {
      d || !e.open || (d = !0, requestAnimationFrame(() => {
        d = !1, e.open && l();
      }));
    }
    function v() {
      typeof ResizeObserver > "u" || (a = new ResizeObserver(m), n.value && a.observe(n.value), e.anchor instanceof HTMLElement && a.observe(e.anchor));
    }
    function h() {
      a?.disconnect(), a = null, d = !1;
    }
    k(() => e.open, async (i) => {
      h(), i && (r.value = { position: "fixed", visibility: "hidden" }, await z(), l(), v());
    }, { immediate: !0 });
    function g(i) {
      if (!e.open) return;
      const c = i.composedPath();
      n.value && c.includes(n.value) || e.anchor instanceof HTMLElement && c.includes(e.anchor) || s("update:open", !1);
    }
    function f(i) {
      !e.open || i.key !== "Escape" || (i.preventDefault(), i.stopImmediatePropagation(), s("update:open", !1));
    }
    function u() {
      e.open && l();
    }
    return document.addEventListener("click", g), document.addEventListener("keydown", f, !0), window.addEventListener("resize", u), window.addEventListener("scroll", u, !0), T(() => {
      h(), document.removeEventListener("click", g), document.removeEventListener("keydown", f, !0), window.removeEventListener("resize", u), window.removeEventListener("scroll", u, !0);
    }), (i, c) => t.open ? ($(), W("div", {
      key: 0,
      ref_key: "panel",
      ref: n,
      class: "anchored-panel",
      style: B(r.value)
    }, [
      R(i.$slots, "default")
    ], 4)) : S("", !0);
  }
}), q = [
  { key: "tools", label: "tools", tone: "kx-tone-blue" },
  { key: "behavior", label: "behavior", tone: "kx-tone-violet" },
  { key: "memory", label: "memory", tone: "kx-tone-amber" }
];
function D(t) {
  const o = x(/* @__PURE__ */ new Set()), e = (n) => o.value.has(n);
  function s(n) {
    const r = new Set(o.value);
    r.has(n) ? r.delete(n) : r.add(n), o.value = r;
  }
  return k(() => [...t()], (n) => {
    o.value = new Set([...o.value].filter((r) => n.includes(r)));
  }), { isTraitOpen: e, toggleTraitOpen: s };
}
function P(t) {
  const o = t.affects || {};
  return o.memory ? "memory" : o.behavior ? "behavior" : o.tools ? "tools" : "plain";
}
function A(t) {
  const o = t.affects || {};
  return q.filter((e) => o[e.key]);
}
function j(t, o) {
  const e = /* @__PURE__ */ new Map(), s = new Map(o.map((n) => [n.id, n]));
  for (const n of t.tool_details || []) s.set(n.id, n);
  for (const n of t.tools || []) {
    const r = new RegExp("^" + n.split("*").map((a) => a.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*") + "$"), l = [...s.values()].filter((a) => r.test(a.id));
    l.length || e.set(n, { id: n });
    for (const a of l) e.set(a.id, { id: a.id, tool: a });
  }
  return [...e.values()];
}
export {
  I as _,
  A as b,
  j as r,
  P as t,
  D as u
};
//# sourceMappingURL=trait-presentation-eaQjcaxE.js.map
