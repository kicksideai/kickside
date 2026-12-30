import { B as Ve, s as Ue, f as et, u as tt, P as nt } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as c, createElementBlock as g, mergeProps as ve, createElementVNode as x, defineComponent as ke, computed as re, withModifiers as he, Fragment as ne, createTextVNode as te, toDisplayString as K, createCommentVNode as _, createVNode as L, unref as o, watch as le, onBeforeUnmount as _e, createBlock as V, resolveDynamicComponent as ot, renderSlot as De, ref as D, nextTick as Ce, normalizeStyle as at, useId as st, onMounted as Fe, Teleport as it, withCtx as W, renderList as $e, withDirectives as rt, isRef as lt, vModelText as ct, normalizeClass as G } from "vue";
import { s as Q, e as ce, _ as dt } from "./KbDialog.vue_vue_type_script_setup_true_lang-wavRW1Jh.js";
import { on as Ye, api as ee, loadByTagName as Je, host as ut } from "@wippy-fe/proxy";
import { c as pt, a as ft, s as vt, u as gt, b as mt } from "./constants-CBuugbZG.js";
import { Icon as I } from "@iconify/vue";
var yt = `
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`, bt = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, ht = Ve.extend({
  name: "progressspinner",
  style: yt,
  classes: bt
}), kt = {
  name: "BaseProgressSpinner",
  extends: Ue,
  props: {
    strokeWidth: {
      type: String,
      default: "2"
    },
    fill: {
      type: String,
      default: "none"
    },
    animationDuration: {
      type: String,
      default: "2s"
    }
  },
  style: ht,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ge = {
  name: "ProgressSpinner",
  extends: kt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, _t = ["fill", "stroke-width"];
function wt(e, a, s, h, v, r) {
  return c(), g("div", ve({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(c(), g("svg", ve({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, e.ptm("spin")), [x("circle", ve({
    class: e.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: e.fill,
    "stroke-width": e.strokeWidth,
    strokeMiterlimit: "10"
  }, e.ptm("circle")), null, 16, _t)], 16))], 16);
}
Ge.render = wt;
const xt = { key: 0 }, Et = /* @__PURE__ */ ke({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const a = e, s = re(() => a.state.deletion_job === null || ["dead", "cancelled"].includes(a.state.deletion_job?.status || ""));
    return (h, v) => e.state.deleting_at ? (c(), g("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = he(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = he(() => {
      }, ["stop"]))
    }, [
      s.value ? (c(), g(ne, { key: 0 }, [
        x("span", null, [
          v[3] || (v[3] = te("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (c(), g("span", xt, ": " + K(e.state.deletion_job.last_error), 1)) : _("", !0)
        ]),
        L(o(Q), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = he((r) => h.$emit("retry"), ["stop"]))
        })
      ], 64)) : (c(), g(ne, { key: 1 }, [
        L(o(Ge), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = x("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : _("", !0);
  }
});
function St(e, a, s, h) {
  const v = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function $(w, k) {
    const m = e.value.find((H) => a(H) === w), d = r.get(w), b = k?.job_id || d?.state.deletion_job_id || m?.deletion_job_id, j = d ? d.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((d || m?.deleting_at) && b === j || b && d?.superseded.has(b)) return;
    const E = {
      deleting_at: d?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: b
    }, M = new Set(d?.superseded);
    for (const H of [d?.state.deletion_job_id, m?.deletion_job_id])
      H && H !== b && M.add(H);
    r.set(w, { state: E, superseded: M }), m && (Object.assign(m, E), m.deletion_job = void 0);
  }
  const P = le(() => e.value, (w, k = []) => {
    const m = w.filter((d) => !v.has(a(d)));
    for (const d of k)
      v.has(a(d)) || m.some((b) => a(b) === a(d)) || (s?.(a(d)), d.deleting_at && h?.(a(d)));
    if (m.length !== w.length) {
      e.value = m;
      return;
    }
    for (const d of w) {
      d.deleting_at && d.deletion_job === void 0 && !k.includes(d) && (d.deletion_job = null);
      const b = r.get(a(d));
      if (b) {
        const E = d.deletion_job_id;
        d.deleting_at && E && E !== b.state.deletion_job_id && !b.superseded.has(E) && (b.state.deletion_job_id && b.superseded.add(b.state.deletion_job_id), b.state.deletion_job_id = E), E !== b.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, b.state);
      }
      const j = k.find((E) => a(E) === a(d));
      d.deletion_job === void 0 && j?.deletion_job_id === d.deletion_job_id && (d.deletion_job = j?.deletion_job);
    }
  }, { immediate: !0 }), z = Ye("@message", (w) => {
    const k = pt(w);
    if (!k) return;
    const m = e.value.find((d) => a(d) === k.component_id);
    k.event === "component.deleted" ? (m && !v.has(k.component_id) && (s?.(k.component_id), h?.(k.component_id)), v.add(k.component_id), r.delete(k.component_id), e.value = e.value.filter((d) => a(d) !== k.component_id)) : m && $(k.component_id, { job_id: k.deletion_job_id });
  });
  return _e(() => {
    P(), typeof z == "function" && z();
  }), { acceptDeletion: $ };
}
var $t = `
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`, Ct = {
  root: function(a) {
    var s = a.props;
    return ["p-tag p-component", {
      "p-tag-info": s.severity === "info",
      "p-tag-success": s.severity === "success",
      "p-tag-warn": s.severity === "warn",
      "p-tag-danger": s.severity === "danger",
      "p-tag-secondary": s.severity === "secondary",
      "p-tag-contrast": s.severity === "contrast",
      "p-tag-rounded": s.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, Lt = Ve.extend({
  name: "tag",
  style: $t,
  classes: Ct
}), Dt = {
  name: "BaseTag",
  extends: Ue,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Lt,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function Ee(e) {
  "@babel/helpers - typeof";
  return Ee = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(a) {
    return typeof a;
  } : function(a) {
    return a && typeof Symbol == "function" && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a;
  }, Ee(e);
}
function jt(e, a, s) {
  return (a = Mt(a)) in e ? Object.defineProperty(e, a, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = s, e;
}
function Mt(e) {
  var a = Tt(e, "string");
  return Ee(a) == "symbol" ? a : a + "";
}
function Tt(e, a) {
  if (Ee(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var h = s.call(e, a);
    if (Ee(h) != "object") return h;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
}
var Te = {
  name: "Tag",
  extends: Dt,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return et(jt({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Ot = ["data-p"];
function Rt(e, a, s, h, v, r) {
  return c(), g("span", ve({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (c(), V(ot(e.$slots.icon), ve({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (c(), g("span", ve({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : _("", !0), e.value != null || e.$slots.default ? De(e.$slots, "default", {
    key: 2
  }, function() {
    return [x("span", ve({
      class: e.cx("label")
    }, e.ptm("label")), K(e.value), 17)];
  }) : _("", !0)], 16, Ot);
}
Te.render = Rt;
const Pt = 2e3;
function Ne(e) {
  const a = e.margin ?? 8, s = e.gap ?? 4, h = Math.max(0, e.viewportWidth), v = Math.max(0, e.viewportHeight), r = Math.max(0, h - a * 2), $ = Math.min(Math.max(0, e.requestedWidth), r), P = e.align === "right" ? e.anchor.right - $ : e.anchor.left, z = Math.max(a, Math.min(P, h - a - $)), w = Math.max(0, v - e.anchor.bottom - s - a), k = Math.max(0, e.anchor.top - s - a), m = w < e.requestedMaxHeight && k > w ? "above" : "below", d = m === "above" ? k : w, b = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), d)), j = Math.min(Math.max(0, e.panelHeight ?? b), b), E = m === "above" ? e.anchor.top - s - j : e.anchor.bottom + s, M = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(z - M.left),
    width: Math.round($),
    maxHeight: b,
    side: m,
    top: Math.round(E - M.top)
  };
}
const Qe = /* @__PURE__ */ ke({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Pt }
  },
  emits: ["update:open"],
  setup(e, { emit: a }) {
    const s = e, h = a, v = D(null), r = D({ position: "fixed", visibility: "hidden" });
    function $() {
      const E = s.anchor, M = v.value;
      if (!E || !M) return;
      const H = E.getBoundingClientRect(), N = s.width === "anchor" ? Math.max(s.minWidth, H.width) : Math.max(s.minWidth, s.width), O = {
        anchor: H,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: N,
        requestedMaxHeight: s.maxHeight,
        align: s.align,
        gap: s.gap
      }, F = Ne(O);
      Object.assign(M.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${F.width}px`,
        maxHeight: `${F.maxHeight}px`,
        visibility: "hidden"
      });
      const U = M.getBoundingClientRect(), q = Ne({
        ...O,
        containingBlockOrigin: { left: U.left, top: U.top },
        panelHeight: U.height
      }), J = {
        position: "fixed",
        left: `${q.left}px`,
        top: `${q.top}px`,
        width: `${q.width}px`,
        maxHeight: `${q.maxHeight}px`,
        "--anchored-panel-available-height": `${q.maxHeight}px`,
        margin: "0",
        zIndex: String(s.zIndex),
        visibility: "visible"
      };
      r.value = J;
    }
    let P = null, z = !1;
    function w() {
      z || !s.open || (z = !0, requestAnimationFrame(() => {
        z = !1, s.open && $();
      }));
    }
    function k() {
      typeof ResizeObserver > "u" || (P = new ResizeObserver(w), v.value && P.observe(v.value), s.anchor && P.observe(s.anchor));
    }
    function m() {
      P?.disconnect(), P = null, z = !1;
    }
    le(() => s.open, async (E) => {
      m(), E && (r.value = { position: "fixed", visibility: "hidden" }, await Ce(), $(), k());
    }, { immediate: !0 });
    function d(E) {
      if (!s.open) return;
      const M = E.composedPath();
      v.value && M.includes(v.value) || s.anchor && M.includes(s.anchor) || h("update:open", !1);
    }
    function b(E) {
      !s.open || E.key !== "Escape" || (E.preventDefault(), E.stopImmediatePropagation(), h("update:open", !1));
    }
    function j() {
      s.open && $();
    }
    return document.addEventListener("click", d), document.addEventListener("keydown", b, !0), window.addEventListener("resize", j), window.addEventListener("scroll", j, !0), _e(() => {
      m(), document.removeEventListener("click", d), document.removeEventListener("keydown", b, !0), window.removeEventListener("resize", j), window.removeEventListener("scroll", j, !0);
    }), (E, M) => e.open ? (c(), g("div", {
      key: 0,
      ref_key: "panel",
      ref: v,
      class: "anchored-panel",
      style: at(r.value)
    }, [
      De(E.$slots, "default")
    ], 4)) : _("", !0);
  }
}), Ht = ["id"], zt = { key: 0 }, At = { key: 1 }, It = 300, Be = 120, Ke = /* @__PURE__ */ ke({
  __name: "KbTip",
  props: {
    name: {},
    description: {}
  },
  setup(e) {
    const a = e, s = st(), h = D(null), v = D(null), r = D(null), $ = D(null), P = D(!1), z = D(!1);
    let w, k = null, m = null, d = !1, b = !1;
    const j = re(() => !!a.description?.trim() || z.value);
    function E() {
      const T = h.value?.getRootNode()?.activeElement;
      return !!(T && h.value?.contains(T));
    }
    function M() {
      const R = v.value ?? h.value;
      z.value = !!R && R.scrollWidth > R.clientWidth;
    }
    function H(R, T) {
      clearTimeout(w), w = setTimeout(R, T);
    }
    function N() {
      clearTimeout(w), M(), P.value = j.value;
    }
    function O() {
      clearTimeout(w), b = !1, P.value = !1;
    }
    function F() {
      d = !1, O();
    }
    function U() {
      d = !0, clearTimeout(w), P.value || H(N, It);
    }
    function q() {
      d = !1, !(E() || b) && H(O, Be);
    }
    function J() {
      b = !0, clearTimeout(w);
    }
    function X() {
      b = !1, !(E() || d) && H(O, Be);
    }
    function ie(R) {
      const T = R.relatedTarget;
      T && (h.value?.contains(T) || r.value?.contains(T)) || O();
    }
    function oe() {
      m && (m.removeEventListener("scroll", F), m = null);
    }
    return Fe(() => {
      const R = h.value;
      $.value = R?.closest(".kx") ?? null;
      const T = R?.querySelector("[data-kb-name]") ?? R;
      v.value = T, T && (T.addEventListener("mouseenter", U), T.addEventListener("mouseleave", q), typeof ResizeObserver < "u" && (k = new ResizeObserver(M), k.observe(T))), M();
    }), le(() => a.name, () => {
      Ce(M);
    }), le(j, (R) => {
      !R && P.value && O();
    }), le(P, (R) => {
      if (oe(), !R) {
        clearTimeout(w), b = !1;
        return;
      }
      $.value && (m = $.value, m.addEventListener("scroll", F, { passive: !0 }));
    }), _e(() => {
      clearTimeout(w), oe(), v.value && (v.value.removeEventListener("mouseenter", U), v.value.removeEventListener("mouseleave", q)), k?.disconnect(), k = null;
    }), (R, T) => (c(), g("span", {
      ref_key: "trigger",
      ref: h,
      class: "kx-tip-trigger",
      onFocusin: N,
      onFocusout: ie,
      onClick: O
    }, [
      De(R.$slots, "default", {
        describedby: P.value ? o(s) : void 0,
        hasTip: j.value,
        tabindex: j.value ? 0 : void 0
      }),
      P.value ? (c(), V(it, {
        key: 0,
        to: $.value,
        disabled: !$.value
      }, [
        L(Qe, {
          open: P.value,
          anchor: v.value ?? h.value,
          width: 320,
          "onUpdate:open": T[0] || (T[0] = (Z) => {
            Z || O();
          })
        }, {
          default: W(() => [
            x("div", {
              ref_key: "tipEl",
              ref: r,
              id: o(s),
              role: "tooltip",
              class: "kx-tip",
              onMouseenter: J,
              onMouseleave: X,
              onClick: he(O, ["stop"])
            }, [
              z.value ? (c(), g("strong", zt, K(e.name), 1)) : _("", !0),
              e.description?.trim() ? (c(), g("span", At, K(e.description), 1)) : _("", !0)
            ], 40, Ht)
          ]),
          _: 1
        }, 8, ["open", "anchor"])
      ], 8, ["to", "disabled"])) : _("", !0)
    ], 544));
  }
}), Nt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Bt = {
  key: 0,
  "aria-hidden": "true"
}, Kt = { class: "kx-header-stat" }, qt = { class: "kx-header-stat-label" }, Wt = /* @__PURE__ */ ke({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (a, s) => e.items.length ? (c(), g("span", Nt, [
      (c(!0), g(ne, null, $e(e.items, (h, v) => (c(), g(ne, { key: v }, [
        v ? (c(), g("span", Bt, " · ")) : _("", !0),
        x("span", Kt, [
          h.icon ? (c(), V(o(I), {
            key: 0,
            icon: h.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : _("", !0),
          x("span", qt, K(h.value.toLocaleString()) + " " + K(h.label), 1)
        ])
      ], 64))), 128))
    ])) : _("", !0);
  }
}), Vt = /* @__PURE__ */ ke({
  __name: "KxButton",
  props: {
    icon: {},
    variant: { default: "primary" },
    type: { default: "button" },
    loading: { type: Boolean },
    disabled: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["click"],
  setup(e, { emit: a }) {
    const s = e, h = a, v = re(
      () => s.variant === "danger" ? "danger" : s.variant === "primary" ? void 0 : "secondary"
    );
    return (r, $) => (c(), V(o(Q), {
      type: e.type,
      severity: v.value,
      outlined: e.variant === "ghost",
      loading: e.loading,
      disabled: e.disabled || e.loading,
      size: e.small ? "small" : void 0,
      onClick: $[0] || ($[0] = (P) => h("click"))
    }, {
      default: W(() => [
        e.icon && !e.loading ? (c(), V(o(I), {
          key: 0,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : _("", !0),
        De(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
function Ut() {
  let e = 0;
  return () => {
    const a = ++e;
    return () => a === e;
  };
}
const Re = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, qe = Object.keys(Re), Oe = [
  "document_count",
  "embedding_count",
  "claim_count",
  "failed_count",
  "node_count",
  "edge_count",
  "concept_count",
  "chunk_count",
  "summary_count"
];
function Le(e, a) {
  const s = { ...e, stat_items: a?.stat_items };
  for (const h of Oe) {
    const v = a?.[h];
    v === void 0 ? delete s[h] : s[h] = v;
  }
  return s;
}
const We = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Ft({ detail: e }) {
  const a = D(!1), s = D(""), h = D(""), v = D(!1), r = D(""), $ = D([]), P = D(""), z = D([]), w = D([]), k = D("");
  let m = !0;
  const d = Ut();
  let b = !1, j = !1, E = 0, M = !1;
  const H = /* @__PURE__ */ new Set(), N = re(() => {
    const n = P.value.trim().toLowerCase();
    return n ? $.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : $.value;
  });
  function O(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function F() {
    if (!m) return !1;
    const n = d();
    E++, a.value = !0, s.value = "", h.value = "", r.value = "";
    try {
      const { data: t } = await ee.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const l = t?.error || "failed to load knowledge bases";
        if (O(l))
          return n() && m && (r.value = We), !1;
        throw new Error(l);
      }
      return n() && m && ($.value = t.items || [], v.value = !0), !0;
    } catch (t) {
      const l = ce(t, "could not load knowledge bases");
      return n() && m && (O(l) ? r.value = We : h.value = l), !1;
    } finally {
      n() && (a.value = !1, m && j && !b && f(), H.size && ae());
    }
  }
  async function U() {
    try {
      const { data: n } = await ee.get("/api/v1/knowledge/engines");
      if (!n?.success) {
        const t = n?.error || "could not load knowledge engines";
        if (O(t)) {
          w.value = [];
          return;
        }
        throw new Error(t);
      }
      w.value = n.engines || [];
    } catch (n) {
      w.value = [];
      const t = n?.response?.status, l = ce(n, "could not load knowledge engines");
      t !== 404 && !O(l) && (s.value = l);
    }
  }
  function q(n) {
    return w.value.find((t) => t.kb_type === n);
  }
  async function J() {
    k.value = "";
    try {
      const [n, t] = await Promise.all([
        ee.get("/api/v1/knowledge/engines"),
        ee.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      w.value = n.data.engines || [], z.value = t.data.models || [];
    } catch (n) {
      w.value = [], z.value = [], k.value = ce(n, "Could not load knowledge engines.");
    }
  }
  function X(n) {
    return !!n && typeof n == "object" && !Array.isArray(n);
  }
  function ie(n) {
    if (X(n)) return n;
    if (!(typeof n != "string" || !n))
      try {
        const t = JSON.parse(n);
        return X(t) ? t : void 0;
      } catch {
        return;
      }
  }
  function oe(n, t) {
    if (!t) return;
    let l = n;
    for (const y of t.split(".")) {
      if (!X(l)) return;
      l = l[y];
    }
    return l;
  }
  function R(n, t) {
    if (!Array.isArray(t)) return [];
    const l = [];
    for (const y of t) {
      const A = oe(n, y.path), S = typeof A == "number" ? A : Number(A || 0);
      S < (y.min ?? 0) || l.push({ icon: y.icon, value: S, label: String(S === 1 ? y.singular : y.plural) });
    }
    return l;
  }
  function T(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function Z(n, t) {
    return qe.some((l) => T(n, l)) ? !0 : Array.isArray(t) ? t.some((l) => {
      const y = l.path || "";
      return y !== "" && T(n, y.split(".")[0]);
    }) : !1;
  }
  function Y(n, t, l) {
    const y = String(t.kb_type || l || ""), A = q(y), S = {
      kb_type: y || l,
      badge: A?.badge
    };
    for (const se of qe) {
      const ge = t[se];
      T(t, se) && typeof ge == "number" && (S[se] = ge);
    }
    return (Z(t, A?.stats_spec) || T(t, "kb_type")) && (S.stat_items = R({ ...n, ...t }, A?.stats_spec)), S;
  }
  function de(n, t, l = []) {
    const y = {};
    typeof t.title == "string" && (y.name = t.title), typeof t.comment == "string" && (y.description = t.comment), typeof t.icon == "string" && (y.icon = t.icon), typeof t.status == "string" && (y.status = t.status), typeof t.auto_summary == "string" && (y.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (y.auto_description = t.auto_description), typeof t.kb_type == "string" && (y.kb_type = t.kb_type), n.stats_from_store || Object.assign(y, Y(n, t, y.kb_type || n.kb_type));
    const A = { ...n, ...y };
    for (const S of l) {
      const se = S === "title" ? "name" : S;
      n.stats_from_store && Oe.some((ge) => ge === se) || delete A[se];
    }
    return A;
  }
  const ue = D(null);
  function pe(n, t) {
    const l = ie(t.meta) || {}, y = t.deleted || [], A = $.value.find((S) => S.id === n && S.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    A?.stats_from_store && (Oe.some((S) => T(l, S) || y.includes(S)) || Z(l, q(A.kb_type || "")?.stats_spec)) && (H.add(n), ae()), $.value = $.value.map((S) => S.id === n ? de(S, l, y) : S), e.value?.id === n && (e.value = de(e.value, l, y));
  }
  async function ae() {
    if (!(M || a.value || !m || !H.size)) {
      M = !0;
      try {
        for (await Promise.resolve(); m && !a.value && H.size; ) {
          const n = [...H].slice(0, 100);
          for (const S of n) H.delete(S);
          const t = E, { data: l } = await ee.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!m) return;
          if (t !== E) {
            for (const S of n) H.add(S);
            continue;
          }
          if (!l?.success) continue;
          const y = new Map(
            (l.items || []).map((S) => [S.id, S])
          ), A = new Set(n);
          $.value = $.value.map((S) => S.stats_from_store && A.has(S.id) ? Le(S, y.get(S.id)) : S), e.value?.stats_from_store && A.has(e.value.id) && (e.value = Le(e.value, y.get(e.value.id)));
        }
      } catch {
      } finally {
        M = !1, H.size && ae();
      }
    }
  }
  function fe() {
    m = !1, j = !1, H.clear(), C?.(), ue.value?.(), ue.value = null;
  }
  async function f() {
    if (m) {
      if (b || a.value) {
        j = !0;
        return;
      }
      b = !0;
      try {
        do
          j = !1, await F();
        while (m && j);
      } finally {
        b = !1;
      }
    }
  }
  const C = Ye("@message", (n) => {
    const t = ft(n, void 0, Re);
    if (!t) return;
    const l = $.value.some((y) => y.id === t.component_id);
    (l || e.value?.id === t.component_id) && pe(t.component_id, t), !l && typeof t.meta.kb_type == "string" && t.meta.kb_type && f();
  });
  return _e(fe), {
    loading: a,
    error: s,
    catalogError: h,
    catalogLoaded: v,
    notice: r,
    kbs: $,
    query: P,
    filtered: N,
    models: z,
    engines: w,
    dialogLoadError: k,
    load: F,
    loadEngines: U,
    engineFor: q,
    loadDialogCatalog: J,
    detailUnsub: ue,
    applyComponentMetaEvent: pe,
    clearComponentSubscriptions: fe
  };
}
function Yt({ detail: e, detailUnsub: a, kbs: s, engines: h, engineFor: v, applyComponentMetaEvent: r, route: $, navigate: P, loadEngines: z }) {
  const w = D(!1), k = D(""), m = D(null);
  let d = null, b = 0, j = 0;
  const E = re(() => e.value ? v(e.value.kb_type || "")?.manage_ui_id : void 0), M = re(() => (e.value ? v(e.value.kb_type || "")?.manage_views : void 0) || []), H = re(() => M.value.length > 1), N = D(""), O = D("");
  let F = !1, U = 0;
  function q() {
    const f = e.value?.kb_type;
    return f ? `kx:kb:detail-view:${f}` : null;
  }
  le(M, (f) => {
    if (!f.length) {
      N.value = "";
      return;
    }
    const C = f.map((l) => l.id);
    let n = "";
    try {
      const l = q();
      n = l && localStorage.getItem(l) || "";
    } catch {
    }
    const t = C.includes(n) ? n : C[0];
    t !== N.value && (N.value = t);
  }, { immediate: !0 });
  function J() {
    const f = { kb_id: e.value?.id, route: O.value };
    return N.value && (f.view = N.value), JSON.stringify(f);
  }
  function X(f) {
    if (f !== N.value) {
      N.value = f;
      try {
        const C = q();
        C && localStorage.setItem(C, f);
      } catch {
      }
      try {
        d?.setAttribute("config", J());
      } catch {
      }
    }
  }
  function ie(f) {
    f.stopPropagation();
    const C = e.value?.id;
    if (!C || F) return;
    const n = typeof f.detail == "string" ? f.detail : f.detail?.path ?? f.detail?.route ?? "", t = String(n || "").replace(/^\/+/, "");
    O.value = t, Z(t ? `${C}/${t}` : C);
  }
  function oe(f) {
    f.stopPropagation();
  }
  function R(f = !0) {
    f && j++, d && (d.removeEventListener("kb-changed", oe), d.removeEventListener("navigate", ie), d.remove(), d = null);
  }
  async function T() {
    const f = ++j;
    R(!1);
    const C = E.value, n = m.value, t = e.value?.id;
    if (!C || !n || !t) return;
    try {
      await Je(C, { timeoutMs: 8e3 });
    } catch {
    }
    if (f !== j || e.value?.id !== t || E.value !== C || m.value !== n) return;
    n.replaceChildren();
    const l = document.createElement(C);
    try {
      l.setAttribute("config", J());
    } catch {
    }
    l.addEventListener("kb-changed", oe), l.addEventListener("navigate", ie), n.appendChild(l), d = l;
  }
  function Z(f) {
    F || P(f);
  }
  function Y(f, C) {
    return b === f && e.value?.id === C;
  }
  async function de(f, C = !0) {
    const n = ++b, t = f.id;
    e.value = { ...f }, a.value?.(), a.value = t ? vt(t, (l) => r(t, l), Re) : null, k.value = "", w.value = !0, R(), C && Z(t);
    try {
      const { data: l } = await ee.get(`/api/v1/knowledge/${encodeURIComponent(t)}`);
      if (!Y(n, t)) return;
      if (l?.success) {
        const y = { ...e.value, ...l };
        e.value = l.stats_from_store ? Le(y, l) : y;
      } else k.value = l?.error || "could not load knowledge base";
    } catch (l) {
      if (!Y(n, t)) return;
      k.value = ce(l, "could not load knowledge base");
    } finally {
      Y(n, t) && (w.value = !1);
    }
    Y(n, t) && (h.value.length || await z(), Y(n, t) && (await Ce(), Y(n, t) && await T()));
  }
  async function ue() {
    const f = e.value?.id;
    if (!f) return;
    const C = ++b;
    k.value = "";
    try {
      const { data: n } = await ee.get(`/api/v1/knowledge/${encodeURIComponent(f)}`);
      if (!Y(C, f)) return;
      if (n?.success) {
        const t = { ...e.value, ...n };
        e.value = n.stats_from_store ? Le(t, n) : t;
      } else k.value = n?.error || "could not load knowledge base";
    } catch (n) {
      if (!Y(C, f)) return;
      k.value = ce(n, "could not load knowledge base");
    }
    if (Y(C, f) && (await Ce(), !!Y(C, f)))
      try {
        d?.setAttribute("config", J());
      } catch {
      }
  }
  function pe() {
    const f = e.value?.id;
    if (!f || !O.value) {
      ae();
      return;
    }
    P({ path: f, back: { within: f } });
  }
  function ae(f = !0) {
    b++, R(), a.value?.(), a.value = null, e.value = null, O.value = "", f && Z("");
  }
  async function fe(f) {
    const C = ++U, n = String(f || "").split("/").filter(Boolean), t = n[0] || "", l = n.slice(1).join("/");
    F = !0;
    try {
      if (C !== U) return;
      if (!t)
        e.value && ae(!1);
      else if (e.value?.id !== t) {
        O.value = l;
        const y = s.value.find((A) => A.id === t);
        if (await de(y || { id: t }, !1), C !== U) return;
      } else if (l !== O.value) {
        O.value = l;
        try {
          d?.setAttribute("config", J());
        } catch {
        }
      }
    } finally {
      C === U && (F = !1);
    }
  }
  return le($, (f) => {
    fe(f);
  }), _e(() => {
    R(), a.value?.(), a.value = null;
  }), {
    detailLoading: w,
    detailError: k,
    detailHost: m,
    detailManageTag: E,
    detailViews: M,
    detailHasViews: H,
    detailView: N,
    innerRoute: O,
    setDetailView: X,
    openDetail: de,
    refreshOpenDetail: ue,
    closeDetail: ae,
    backDetail: pe,
    applyRoute: fe,
    pushRoute: Z,
    unmountDetailWc: R
  };
}
const Jt = { class: "kx" }, Gt = { class: "kx-head" }, Qt = { class: "kx-head-icon" }, Xt = { class: "kx-head-actions" }, Zt = {
  key: 0,
  class: "kx-count-muted"
}, en = { class: "kx-search kx-search-bar" }, tn = {
  key: 0,
  class: "kx-err"
}, nn = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, on = {
  key: 2,
  class: "kx-notice"
}, an = { class: "kx-body" }, sn = {
  key: 0,
  class: "kx-loading"
}, rn = {
  key: 2,
  class: "kx-empty"
}, ln = { class: "kx-empty-ico" }, cn = {
  key: 3,
  class: "kx-empty"
}, dn = {
  key: 4,
  class: "kx-grid"
}, un = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, pn = { class: "kx-card-head" }, fn = { class: "kx-ficon" }, vn = { class: "kx-card-id" }, gn = ["aria-label", "aria-describedby", "disabled", "onClick"], mn = {
  "data-kb-name": "",
  class: "kx-card-name-text"
}, yn = {
  key: 0,
  class: "kx-sub"
}, bn = {
  key: 1,
  class: "kx-card-meta"
}, hn = { class: "kx-card-actions" }, kn = { class: "kx-card-desc" }, _n = {
  key: 2,
  class: "kx-stats"
}, wn = ["title", "aria-label"], xn = { class: "kx-bar" }, En = { class: "kx-bar-l" }, Sn = ["tabindex", "aria-describedby"], $n = {
  key: 0,
  class: "kx-sub"
}, Cn = { class: "kx-summary-pop-h" }, Ln = {
  key: 0,
  class: "kx-summary-pop-sum"
}, Dn = {
  key: 1,
  class: "kx-summary-pop-desc"
}, jn = { class: "kx-bar-r" }, Mn = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, Tn = ["aria-selected", "onClick"], On = {
  key: 0,
  class: "kx-err"
}, Rn = {
  key: 0,
  class: "kx-loading"
}, Pn = {
  key: 0,
  class: "kx-detail-meta"
}, Hn = {
  key: 0,
  class: "kx-detail-desc"
}, zn = { class: "kx-stats" }, An = {
  key: 0,
  class: "kx-stat"
}, we = 2, xe = 4, Se = 8, In = /* @__PURE__ */ ke({
  __name: "knowledge",
  setup(e) {
    const a = (p) => (p ?? 0).toLocaleString();
    function s(p, u) {
      return ((p.access_level ?? 0) & u) !== 0;
    }
    function h(p) {
      return typeof p.access_level == "number" && !s(p, we | xe | Se);
    }
    function v(p) {
      if (p === "neutral") return "secondary";
      if (p === "warning") return "warn";
      if (p === "info" || p === "success" || p === "danger") return p;
    }
    const r = D(null), $ = Ft({ detail: r }), {
      loading: P,
      error: z,
      catalogError: w,
      catalogLoaded: k,
      notice: m,
      kbs: d,
      query: b,
      filtered: j,
      models: E,
      engines: M,
      dialogLoadError: H,
      load: N,
      loadEngines: O,
      engineFor: F,
      loadDialogCatalog: U,
      detailUnsub: q,
      applyComponentMetaEvent: J
    } = $, X = gt(), ie = mt(), oe = Yt({
      detail: r,
      detailUnsub: q,
      kbs: d,
      engines: M,
      engineFor: F,
      applyComponentMetaEvent: J,
      route: re(() => X.value.route),
      navigate: (p) => ie("navigate", p),
      loadEngines: O
    }), {
      detailLoading: R,
      detailError: T,
      detailHost: Z,
      detailManageTag: Y,
      detailViews: de,
      detailHasViews: ue,
      detailView: pe,
      setDetailView: ae,
      openDetail: fe,
      refreshOpenDetail: f,
      closeDetail: C,
      backDetail: n,
      applyRoute: t
    } = oe;
    function l(p) {
      r.value ? T.value = p : z.value = p;
    }
    const y = D(!1), A = D(null);
    async function S() {
      A.value = null, await U(), y.value = !0;
    }
    async function se(p) {
      if (s(p, we)) {
        z.value = "", T.value = "", H.value = "", M.value.length || await O();
        try {
          const { data: u } = await ee.get(`/api/v1/knowledge/${encodeURIComponent(p.id)}`);
          if (!u?.success) throw new Error(u?.error || "could not load knowledge base settings");
          if (!s(u, we)) {
            await N(), r.value?.id === p.id && (r.value = { ...r.value, access_level: u.access_level }), l("You no longer have permission to edit this knowledge base.");
            return;
          }
          A.value = {
            id: p.id,
            name: u.name ?? p.name,
            description: u.description ?? p.description,
            icon: u.icon ?? p.icon,
            kb_type: u.kb_type ?? p.kb_type,
            embedding_model: u.embedding_model,
            config: u.config && typeof u.config == "object" ? u.config : {}
          }, y.value = !0;
        } catch (u) {
          A.value = null, y.value = !1, l(ce(u, "could not load knowledge base settings"));
        }
      }
    }
    async function ge() {
      y.value = !1;
      const p = r.value?.id;
      if (await N(), p && A.value && A.value.id === p)
        try {
          const { data: u } = await ee.get(`/api/v1/knowledge/${encodeURIComponent(p)}`);
          u?.success && r.value && r.value.id === p && (r.value = { ...r.value, ...u });
        } catch {
        }
      A.value = null;
    }
    async function je(p) {
      if (!(!s(p, xe) || !await ut.confirm({
        header: "Delete knowledge base",
        message: `Delete “${p.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }))) {
        l(""), z.value = "";
        try {
          const { data: i } = await ee.delete(`/api/v1/knowledge/${encodeURIComponent(p.id)}`);
          if (!i?.success) throw new Error(i?.error || "delete failed");
          Ze(p.id, i), r.value?.id === p.id && C(), await N();
        } catch (i) {
          l(ce(i, "delete failed"));
        }
      }
    }
    const me = D(!1), Me = D(null), ye = D(null);
    function Pe(p) {
      s(p, Se) && (Me.value = p, me.value = !0);
    }
    function He() {
      me.value = !1, Me.value = null;
    }
    const be = D(!1), ze = D(null);
    function Ae(p) {
      p.key === "Escape" && me.value && He();
    }
    Fe(() => {
      window.addEventListener("keydown", Ae);
    }), _e(() => {
      window.removeEventListener("keydown", Ae);
    });
    async function Xe() {
      const p = Me.value;
      if (!ye.value || !p) return;
      if (ye.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Je("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const u = document.createElement("kickside-share");
      u.setAttribute("config", JSON.stringify({
        resource_id: p.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(p.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(p.id)}`,
        title: p.name || ""
      })), u.style.display = "block", u.addEventListener("close", He), ye.value.appendChild(u);
    }
    le([me, ye], async () => {
      me.value && ye.value && await Xe();
    }), tt(async () => {
      try {
        await Promise.all([N(), O(), f()]), !r.value && X.value.route && await t(X.value.route);
      } catch (p) {
        z.value = ce(p, "host API unavailable");
      }
    });
    const { acceptDeletion: Ze } = St(d, (p) => p.id, (p) => {
      r.value?.id === p && C();
    }, N);
    return (p, u) => (c(), g("div", Jt, [
      r.value ? (c(), g(ne, { key: 1 }, [
        x("div", xn, [
          x("div", En, [
            L(Vt, {
              class: "kx-back",
              variant: "ghost",
              small: "",
              icon: "tabler:arrow-left",
              onClick: u[1] || (u[1] = (i) => o(n)())
            }, {
              default: W(() => [...u[15] || (u[15] = [
                te("Back", -1)
              ])]),
              _: 1
            }),
            L(Ke, {
              name: r.value.name || "(untitled)",
              description: r.value.description
            }, {
              default: W(({ describedby: i, tabindex: B }) => [
                x("h1", {
                  "data-kb-name": "",
                  class: "kx-title",
                  tabindex: B,
                  "aria-describedby": i
                }, K(r.value.name || "(untitled)"), 9, Sn)
              ]),
              _: 1
            }, 8, ["name", "description"]),
            h(r.value) ? (c(), g("span", $n, "Read only")) : _("", !0),
            r.value.badge ? (c(), V(o(Te), {
              key: 1,
              severity: v(r.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: W(() => [
                L(o(I), {
                  icon: r.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                te(K(r.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : _("", !0),
            L(Wt, {
              items: r.value.stat_items || []
            }, null, 8, ["items"]),
            r.value.auto_summary || r.value.auto_description ? (c(), g("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: ze,
              class: "kx-summary"
            }, [
              L(o(Q), {
                severity: "secondary",
                outlined: "",
                class: G(["kx-summary-btn", { on: be.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": be.value,
                onClick: u[2] || (u[2] = he((i) => be.value = !be.value, ["stop"]))
              }, {
                icon: W(({ class: i }) => [
                  L(o(I), {
                    icon: "tabler:sparkles",
                    class: G(i),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              L(Qe, {
                open: be.value,
                "onUpdate:open": u[4] || (u[4] = (i) => be.value = i),
                anchor: ze.value,
                width: 340
              }, {
                default: W(() => [
                  x("div", {
                    class: "kx-summary-pop",
                    onClick: u[3] || (u[3] = he(() => {
                    }, ["stop"]))
                  }, [
                    x("div", Cn, [
                      L(o(I), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      u[16] || (u[16] = x("span", null, "About this knowledge base", -1))
                    ]),
                    r.value.auto_summary ? (c(), g("p", Ln, K(r.value.auto_summary), 1)) : _("", !0),
                    r.value.auto_description ? (c(), g("p", Dn, K(r.value.auto_description), 1)) : _("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : _("", !0)
          ]),
          x("div", jn, [
            o(ue) ? (c(), g("div", Mn, [
              (c(!0), g(ne, null, $e(o(de), (i) => (c(), g("button", {
                key: i.id,
                class: G(["kx-viewseg-btn", { on: o(pe) === i.id }]),
                role: "tab",
                "aria-selected": o(pe) === i.id,
                onClick: (B) => o(ae)(i.id)
              }, [
                i.icon ? (c(), V(o(I), {
                  key: 0,
                  icon: i.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : _("", !0),
                te(" " + K(i.label), 1)
              ], 10, Tn))), 128))
            ])) : _("", !0),
            s(r.value, we) ? (c(), V(o(Q), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              title: "Edit",
              "aria-label": "Edit",
              onClick: u[5] || (u[5] = (i) => se(r.value))
            }, {
              icon: W(({ class: i }) => [
                L(o(I), {
                  icon: "tabler:pencil",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : _("", !0),
            s(r.value, Se) ? (c(), V(o(Q), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              title: "Share",
              "aria-label": "Share",
              onClick: u[6] || (u[6] = (i) => Pe(r.value))
            }, {
              icon: W(({ class: i }) => [
                L(o(I), {
                  icon: "tabler:share",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : _("", !0),
            s(r.value, xe) ? (c(), V(o(Q), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              title: "Delete",
              "aria-label": "Delete",
              onClick: u[7] || (u[7] = (i) => je(r.value))
            }, {
              icon: W(({ class: i }) => [
                L(o(I), {
                  icon: "tabler:trash",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : _("", !0)
          ])
        ]),
        o(T) ? (c(), g("div", On, K(o(T)), 1)) : _("", !0),
        x("div", {
          class: G(["kx-body", { "kx-body-bleed": o(Y) }])
        }, [
          o(R) ? (c(), g("div", Rn, [
            L(o(I), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            u[17] || (u[17] = te(" Loading… ", -1))
          ])) : (c(), g(ne, { key: 1 }, [
            o(Y) ? _("", !0) : (c(), g("div", Pn, [
              r.value.description ? (c(), g("div", Hn, K(r.value.description), 1)) : _("", !0),
              x("div", zn, [
                r.value.embedding_model ? (c(), g("span", An, [
                  L(o(I), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  te(K(r.value.embedding_model), 1)
                ])) : _("", !0)
              ])
            ])),
            x("div", {
              ref_key: "detailHost",
              ref: Z,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (c(), g(ne, { key: 0 }, [
        x("header", Gt, [
          x("div", Qt, [
            L(o(I), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          u[9] || (u[9] = x("div", { class: "kx-head-text" }, [
            x("h1", { class: "kx-head-title" }, "Knowledge"),
            x("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          x("div", Xt, [
            o(k) ? (c(), g("span", Zt, K(o(d).length) + " knowledge base" + K(o(d).length !== 1 ? "s" : ""), 1)) : _("", !0),
            x("div", en, [
              L(o(I), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              rt(x("input", {
                "onUpdate:modelValue": u[0] || (u[0] = (i) => lt(b) ? b.value = i : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search",
                "aria-label": "Search knowledge bases"
              }, null, 512), [
                [ct, o(b)]
              ])
            ]),
            o(d).length ? (c(), V(o(Q), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: S
            }, {
              icon: W(({ class: i }) => [
                L(o(I), {
                  icon: "tabler:plus",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : _("", !0)
          ])
        ]),
        o(z) ? (c(), g("div", tn, K(o(z)), 1)) : _("", !0),
        o(w) ? (c(), g("div", nn, K(o(w)), 1)) : _("", !0),
        o(m) ? (c(), g("div", on, [
          L(o(I), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          u[10] || (u[10] = x("span", null, [
            x("strong", null, "No knowledge engine installed."),
            te(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : _("", !0),
        x("div", an, [
          o(P) && !o(d).length ? (c(), g("div", sn, [
            L(o(I), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            u[11] || (u[11] = te(" Loading… ", -1))
          ])) : o(w) ? (c(), V(o(Q), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: o(N)
          }, null, 8, ["onClick"])) : o(k) && !o(m) && !o(d).length ? (c(), g("div", rn, [
            x("div", ln, [
              L(o(I), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            u[12] || (u[12] = x("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            u[13] || (u[13] = x("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            L(o(Q), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: S
            }, {
              icon: W(({ class: i }) => [
                L(o(I), {
                  icon: "tabler:plus",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : _("", !0),
          o(d).length && !o(j).length ? (c(), g("div", cn, [...u[14] || (u[14] = [
            x("div", { class: "kx-empty-title" }, "No matches", -1),
            x("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : o(j).length ? (c(), g("div", dn, [
            (c(!0), g(ne, null, $e(o(j), (i) => (c(), g("div", {
              key: i.id,
              class: "kx-card"
            }, [
              s(i, xe) ? (c(), V(Et, {
                key: 0,
                state: i,
                onRetry: (B) => je(i)
              }, null, 8, ["state", "onRetry"])) : i.deleting_at ? (c(), g("span", un, "Deletion requested")) : _("", !0),
              x("div", pn, [
                x("span", fn, [
                  L(o(I), {
                    icon: i.icon || i.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                x("div", vn, [
                  L(Ke, {
                    name: i.name || "(untitled)",
                    description: i.description
                  }, {
                    default: W(({ describedby: B }) => [
                      x("button", {
                        type: "button",
                        class: "kx-card-name kx-card-open",
                        "aria-label": `Open ${i.name || "knowledge base"}`,
                        "aria-describedby": B,
                        disabled: !!i.deleting_at,
                        onClick: (Ie) => o(fe)(i)
                      }, [
                        x("span", mn, K(i.name || "(untitled)"), 1)
                      ], 8, gn)
                    ]),
                    _: 2
                  }, 1032, ["name", "description"]),
                  h(i) ? (c(), g("span", yn, "Read only")) : _("", !0),
                  i.badge ? (c(), g("div", bn, [
                    L(o(Te), {
                      severity: v(i.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: W(() => [
                        L(o(I), {
                          icon: i.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        te(K(i.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : _("", !0)
                ]),
                x("div", hn, [
                  s(i, we) ? (c(), V(o(Q), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${i.name}`,
                    onClick: (B) => !i.deleting_at && se(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: W(({ class: B }) => [
                      L(o(I), {
                        icon: "tabler:pencil",
                        class: G(B),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : _("", !0),
                  s(i, Se) ? (c(), V(o(Q), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${i.name}`,
                    onClick: (B) => Pe(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: W(({ class: B }) => [
                      L(o(I), {
                        icon: "tabler:share",
                        class: G(B),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : _("", !0),
                  s(i, xe) ? (c(), V(o(Q), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${i.name}`,
                    onClick: (B) => je(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: W(({ class: B }) => [
                      L(o(I), {
                        icon: "tabler:trash",
                        class: G(B),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : _("", !0)
                ])
              ]),
              x("div", kn, K(i.description || "No description"), 1),
              i.stat_items && i.stat_items.length ? (c(), g("div", _n, [
                (c(!0), g(ne, null, $e(i.stat_items, (B, Ie) => (c(), g("span", {
                  key: Ie,
                  class: "kx-stat",
                  title: `${a(B.value)} ${B.label}`,
                  "aria-label": `${a(B.value)} ${B.label}`
                }, [
                  B.icon ? (c(), V(o(I), {
                    key: 0,
                    icon: B.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : _("", !0),
                  te(K(a(B.value)), 1)
                ], 8, wn))), 128))
              ])) : _("", !0)
            ]))), 128))
          ])) : _("", !0)
        ])
      ], 64)),
      L(dt, {
        open: y.value,
        api: o(ee),
        engines: o(M),
        models: o(E),
        target: A.value,
        "load-error": o(H),
        onRetry: o(U),
        onClose: u[8] || (u[8] = (i) => y.value = !1),
        onSaved: ge
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      me.value ? (c(), g("div", {
        key: 2,
        ref_key: "shareHost",
        ref: ye
      }, null, 512)) : _("", !0)
    ]));
  }
}), Un = {
  rootComponent: In,
  plugins: [nt]
};
export {
  Un as mountConfig
};
//# sourceMappingURL=lazy-mount-CUkbL0Pq.js.map
