import { B as Ke, s as qe, f as Ge, u as Qe, P as Xe } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as d, createElementBlock as f, mergeProps as ce, createElementVNode as k, defineComponent as $e, computed as ue, withModifiers as _e, Fragment as ee, createTextVNode as Z, toDisplayString as z, createCommentVNode as h, createVNode as j, unref as a, watch as we, onBeforeUnmount as Se, createBlock as q, resolveDynamicComponent as Ze, renderSlot as Oe, renderList as Ce, ref as L, nextTick as Le, normalizeStyle as et, withCtx as V, onMounted as tt, withDirectives as nt, isRef as at, vModelText as ot, normalizeClass as G } from "vue";
import { s as Q, e as pe, _ as st } from "./KbDialog.vue_vue_type_script_setup_true_lang-RJ-sF_if.js";
import { on as Ve, api as X, loadByTagName as We, host as it } from "@wippy-fe/proxy";
import { c as rt, a as lt, s as dt, u as ct, b as ut } from "./constants-CBuugbZG.js";
import { Icon as R } from "@iconify/vue";
var pt = `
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
`, ft = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, vt = Ke.extend({
  name: "progressspinner",
  style: pt,
  classes: ft
}), gt = {
  name: "BaseProgressSpinner",
  extends: qe,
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
  style: vt,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ue = {
  name: "ProgressSpinner",
  extends: gt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, yt = ["fill", "stroke-width"];
function mt(e, o, s, x, g, r) {
  return d(), f("div", ce({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(d(), f("svg", ce({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, e.ptm("spin")), [k("circle", ce({
    class: e.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: e.fill,
    "stroke-width": e.strokeWidth,
    strokeMiterlimit: "10"
  }, e.ptm("circle")), null, 16, yt)], 16))], 16);
}
Ue.render = mt;
const ht = { key: 0 }, bt = /* @__PURE__ */ $e({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const o = e, s = ue(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (x, g) => e.state.deleting_at ? (d(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: g[1] || (g[1] = _e(() => {
      }, ["stop"])),
      onKeydown: g[2] || (g[2] = _e(() => {
      }, ["stop"]))
    }, [
      s.value ? (d(), f(ee, { key: 0 }, [
        k("span", null, [
          g[3] || (g[3] = Z("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (d(), f("span", ht, ": " + z(e.state.deletion_job.last_error), 1)) : h("", !0)
        ]),
        j(a(Q), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: g[0] || (g[0] = _e((r) => x.$emit("retry"), ["stop"]))
        })
      ], 64)) : (d(), f(ee, { key: 1 }, [
        j(a(Ue), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        g[4] || (g[4] = k("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : h("", !0);
  }
});
function kt(e, o, s, x) {
  const g = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function D(C, _) {
    const m = e.value.find((A) => o(A) === C), c = r.get(C), b = _?.job_id || c?.state.deletion_job_id || m?.deletion_job_id, M = c ? c.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((c || m?.deleting_at) && b === M || b && c?.superseded.has(b)) return;
    const $ = {
      deleting_at: c?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: b
    }, P = new Set(c?.superseded);
    for (const A of [c?.state.deletion_job_id, m?.deletion_job_id])
      A && A !== b && P.add(A);
    r.set(C, { state: $, superseded: P }), m && (Object.assign(m, $), m.deletion_job = void 0);
  }
  const I = we(() => e.value, (C, _ = []) => {
    const m = C.filter((c) => !g.has(o(c)));
    for (const c of _)
      g.has(o(c)) || m.some((b) => o(b) === o(c)) || (s?.(o(c)), c.deleting_at && x?.(o(c)));
    if (m.length !== C.length) {
      e.value = m;
      return;
    }
    for (const c of C) {
      c.deleting_at && c.deletion_job === void 0 && !_.includes(c) && (c.deletion_job = null);
      const b = r.get(o(c));
      if (b) {
        const $ = c.deletion_job_id;
        c.deleting_at && $ && $ !== b.state.deletion_job_id && !b.superseded.has($) && (b.state.deletion_job_id && b.superseded.add(b.state.deletion_job_id), b.state.deletion_job_id = $), $ !== b.state.deletion_job_id && (c.deletion_job = void 0), Object.assign(c, b.state);
      }
      const M = _.find(($) => o($) === o(c));
      c.deletion_job === void 0 && M?.deletion_job_id === c.deletion_job_id && (c.deletion_job = M?.deletion_job);
    }
  }, { immediate: !0 }), O = Ve("@message", (C) => {
    const _ = rt(C);
    if (!_) return;
    const m = e.value.find((c) => o(c) === _.component_id);
    _.event === "component.deleted" ? (m && !g.has(_.component_id) && (s?.(_.component_id), x?.(_.component_id)), g.add(_.component_id), r.delete(_.component_id), e.value = e.value.filter((c) => o(c) !== _.component_id)) : m && D(_.component_id, { job_id: _.deletion_job_id });
  });
  return Se(() => {
    I(), typeof O == "function" && O();
  }), { acceptDeletion: D };
}
var _t = `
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
`, wt = {
  root: function(o) {
    var s = o.props;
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
}, xt = Ke.extend({
  name: "tag",
  style: _t,
  classes: wt
}), $t = {
  name: "BaseTag",
  extends: qe,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: xt,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function xe(e) {
  "@babel/helpers - typeof";
  return xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
    return typeof o;
  } : function(o) {
    return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, xe(e);
}
function St(e, o, s) {
  return (o = Et(o)) in e ? Object.defineProperty(e, o, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[o] = s, e;
}
function Et(e) {
  var o = Ct(e, "string");
  return xe(o) == "symbol" ? o : o + "";
}
function Ct(e, o) {
  if (xe(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var x = s.call(e, o);
    if (xe(x) != "object") return x;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (o === "string" ? String : Number)(e);
}
var Me = {
  name: "Tag",
  extends: $t,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Ge(St({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, jt = ["data-p"];
function Dt(e, o, s, x, g, r) {
  return d(), f("span", ce({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (d(), q(Ze(e.$slots.icon), ce({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (d(), f("span", ce({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : h("", !0), e.value != null || e.$slots.default ? Oe(e.$slots, "default", {
    key: 2
  }, function() {
    return [k("span", ce({
      class: e.cx("label")
    }, e.ptm("label")), z(e.value), 17)];
  }) : h("", !0)], 16, jt);
}
Me.render = Dt;
const Lt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Mt = {
  key: 0,
  "aria-hidden": "true"
}, Pt = { class: "kx-header-stat" }, Ot = { class: "kx-header-stat-label" }, Rt = /* @__PURE__ */ $e({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (o, s) => e.items.length ? (d(), f("span", Lt, [
      (d(!0), f(ee, null, Ce(e.items, (x, g) => (d(), f(ee, { key: g }, [
        g ? (d(), f("span", Mt, " · ")) : h("", !0),
        k("span", Pt, [
          x.icon ? (d(), q(a(R), {
            key: 0,
            icon: x.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : h("", !0),
          k("span", Ot, z(x.value.toLocaleString()) + " " + z(x.label), 1)
        ])
      ], 64))), 128))
    ])) : h("", !0);
  }
}), At = 2e3;
function Te(e) {
  const o = e.margin ?? 8, s = e.gap ?? 4, x = Math.max(0, e.viewportWidth), g = Math.max(0, e.viewportHeight), r = Math.max(0, x - o * 2), D = Math.min(Math.max(0, e.requestedWidth), r), I = e.align === "right" ? e.anchor.right - D : e.anchor.left, O = Math.max(o, Math.min(I, x - o - D)), C = Math.max(0, g - e.anchor.bottom - s - o), _ = Math.max(0, e.anchor.top - s - o), m = C < e.requestedMaxHeight && _ > C ? "above" : "below", c = m === "above" ? _ : C, b = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), c)), M = Math.min(Math.max(0, e.panelHeight ?? b), b), $ = m === "above" ? e.anchor.top - s - M : e.anchor.bottom + s, P = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(O - P.left),
    width: Math.round(D),
    maxHeight: b,
    side: m,
    top: Math.round($ - P.top)
  };
}
const zt = /* @__PURE__ */ $e({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: At }
  },
  emits: ["update:open"],
  setup(e, { emit: o }) {
    const s = e, x = o, g = L(null), r = L({ position: "fixed", visibility: "hidden" });
    function D() {
      const $ = s.anchor, P = g.value;
      if (!$ || !P) return;
      const A = $.getBoundingClientRect(), H = s.width === "anchor" ? Math.max(s.minWidth, A.width) : Math.max(s.minWidth, s.width), B = {
        anchor: A,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: H,
        requestedMaxHeight: s.maxHeight,
        align: s.align,
        gap: s.gap
      }, U = Te(B);
      Object.assign(P.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${U.width}px`,
        maxHeight: `${U.maxHeight}px`,
        visibility: "hidden"
      });
      const W = P.getBoundingClientRect(), Y = Te({
        ...B,
        containingBlockOrigin: { left: W.left, top: W.top },
        panelHeight: W.height
      }), J = {
        position: "fixed",
        left: `${Y.left}px`,
        top: `${Y.top}px`,
        width: `${Y.width}px`,
        maxHeight: `${Y.maxHeight}px`,
        "--anchored-panel-available-height": `${Y.maxHeight}px`,
        margin: "0",
        zIndex: String(s.zIndex),
        visibility: "visible"
      };
      r.value = J;
    }
    let I = null, O = !1;
    function C() {
      O || !s.open || (O = !0, requestAnimationFrame(() => {
        O = !1, s.open && D();
      }));
    }
    function _() {
      typeof ResizeObserver > "u" || (I = new ResizeObserver(C), g.value && I.observe(g.value), s.anchor && I.observe(s.anchor));
    }
    function m() {
      I?.disconnect(), I = null, O = !1;
    }
    we(() => s.open, async ($) => {
      m(), $ && (r.value = { position: "fixed", visibility: "hidden" }, await Le(), D(), _());
    }, { immediate: !0 });
    function c($) {
      if (!s.open) return;
      const P = $.composedPath();
      g.value && P.includes(g.value) || s.anchor && P.includes(s.anchor) || x("update:open", !1);
    }
    function b($) {
      !s.open || $.key !== "Escape" || ($.preventDefault(), $.stopImmediatePropagation(), x("update:open", !1));
    }
    function M() {
      s.open && D();
    }
    return document.addEventListener("click", c), document.addEventListener("keydown", b, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), Se(() => {
      m(), document.removeEventListener("click", c), document.removeEventListener("keydown", b, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), ($, P) => e.open ? (d(), f("div", {
      key: 0,
      ref_key: "panel",
      ref: g,
      class: "anchored-panel",
      style: et(r.value)
    }, [
      Oe($.$slots, "default")
    ], 4)) : h("", !0);
  }
}), Ht = /* @__PURE__ */ $e({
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
  setup(e, { emit: o }) {
    const s = e, x = o, g = ue(
      () => s.variant === "danger" ? "danger" : s.variant === "primary" ? void 0 : "secondary"
    );
    return (r, D) => (d(), q(a(Q), {
      type: e.type,
      severity: g.value,
      outlined: e.variant === "ghost",
      loading: e.loading,
      disabled: e.disabled || e.loading,
      size: e.small ? "small" : void 0,
      onClick: D[0] || (D[0] = (I) => x("click"))
    }, {
      default: V(() => [
        e.icon && !e.loading ? (d(), q(a(R), {
          key: 0,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        Oe(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
function Nt() {
  let e = 0;
  return () => {
    const o = ++e;
    return () => o === e;
  };
}
const Re = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, Ie = Object.keys(Re), Pe = [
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
function je(e, o) {
  const s = { ...e, stat_items: o?.stat_items };
  for (const x of Pe) {
    const g = o?.[x];
    g === void 0 ? delete s[x] : s[x] = g;
  }
  return s;
}
const Be = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Tt({ detail: e }) {
  const o = L(!1), s = L(""), x = L(""), g = L(!1), r = L(""), D = L([]), I = L(""), O = L([]), C = L([]), _ = L("");
  let m = !0;
  const c = Nt();
  let b = !1, M = !1, $ = 0, P = !1;
  const A = /* @__PURE__ */ new Set(), H = ue(() => {
    const n = I.value.trim().toLowerCase();
    return n ? D.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : D.value;
  });
  function B(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function U() {
    if (!m) return !1;
    const n = c();
    $++, o.value = !0, s.value = "", x.value = "", r.value = "";
    try {
      const { data: t } = await X.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const v = t?.error || "failed to load knowledge bases";
        if (B(v))
          return n() && m && (r.value = Be), !1;
        throw new Error(v);
      }
      return n() && m && (D.value = t.items || [], g.value = !0), !0;
    } catch (t) {
      const v = pe(t, "could not load knowledge bases");
      return n() && m && (B(v) ? r.value = Be : x.value = v), !1;
    } finally {
      n() && (o.value = !1, m && M && !b && S(), A.size && ie());
    }
  }
  async function W() {
    try {
      const { data: n } = await X.get("/api/v1/knowledge/models");
      O.value = n?.success ? n.models || [] : [];
    } catch {
      O.value = [];
    }
  }
  async function Y() {
    try {
      const { data: n } = await X.get("/api/v1/knowledge/engines");
      C.value = n?.success ? n.engines || [] : [];
    } catch {
      C.value = [];
    }
  }
  function J(n) {
    return C.value.find((t) => t.kb_type === n);
  }
  async function de() {
    _.value = "";
    try {
      const [n, t] = await Promise.all([
        X.get("/api/v1/knowledge/engines"),
        X.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      C.value = n.data.engines || [], O.value = t.data.models || [];
    } catch (n) {
      C.value = [], O.value = [], _.value = pe(n, "Could not load knowledge engines.");
    }
  }
  function ne(n) {
    return !!n && typeof n == "object" && !Array.isArray(n);
  }
  function fe(n) {
    if (ne(n)) return n;
    if (!(typeof n != "string" || !n))
      try {
        const t = JSON.parse(n);
        return ne(t) ? t : void 0;
      } catch {
        return;
      }
  }
  function te(n, t) {
    if (!t) return;
    let v = n;
    for (const y of t.split(".")) {
      if (!ne(v)) return;
      v = v[y];
    }
    return v;
  }
  function ae(n, t) {
    if (!Array.isArray(t)) return [];
    const v = [];
    for (const y of t) {
      const N = te(n, y.path), w = typeof N == "number" ? N : Number(N || 0);
      w < (y.min ?? 0) || v.push({ icon: y.icon, value: w, label: String(w === 1 ? y.singular : y.plural) });
    }
    return v;
  }
  function F(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function K(n, t) {
    return Ie.some((v) => F(n, v)) ? !0 : Array.isArray(t) ? t.some((v) => {
      const y = v.path || "";
      return y !== "" && F(n, y.split(".")[0]);
    }) : !1;
  }
  function ve(n, t, v) {
    const y = String(t.kb_type || v || ""), N = J(y), w = {
      kb_type: y || v,
      badge: N?.badge
    };
    for (const re of Ie) {
      const le = t[re];
      F(t, re) && typeof le == "number" && (w[re] = le);
    }
    return (K(t, N?.stats_spec) || F(t, "kb_type")) && (w.stat_items = ae({ ...n, ...t }, N?.stats_spec)), w;
  }
  function ge(n, t, v = []) {
    const y = {};
    typeof t.title == "string" && (y.name = t.title), typeof t.comment == "string" && (y.description = t.comment), typeof t.icon == "string" && (y.icon = t.icon), typeof t.status == "string" && (y.status = t.status), typeof t.auto_summary == "string" && (y.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (y.auto_description = t.auto_description), typeof t.kb_type == "string" && (y.kb_type = t.kb_type), n.stats_from_store || Object.assign(y, ve(n, t, y.kb_type || n.kb_type));
    const N = { ...n, ...y };
    for (const w of v) {
      const re = w === "title" ? "name" : w;
      n.stats_from_store && Pe.some((le) => le === re) || delete N[re];
    }
    return N;
  }
  const oe = L(null);
  function se(n, t) {
    const v = fe(t.meta) || {}, y = t.deleted || [], N = D.value.find((w) => w.id === n && w.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    N?.stats_from_store && (Pe.some((w) => F(v, w) || y.includes(w)) || K(v, J(N.kb_type || "")?.stats_spec)) && (A.add(n), ie()), D.value = D.value.map((w) => w.id === n ? ge(w, v, y) : w), e.value?.id === n && (e.value = ge(e.value, v, y));
  }
  async function ie() {
    if (!(P || o.value || !m || !A.size)) {
      P = !0;
      try {
        for (await Promise.resolve(); m && !o.value && A.size; ) {
          const n = [...A].slice(0, 100);
          for (const w of n) A.delete(w);
          const t = $, { data: v } = await X.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!m) return;
          if (t !== $) {
            for (const w of n) A.add(w);
            continue;
          }
          if (!v?.success) continue;
          const y = new Map(
            (v.items || []).map((w) => [w.id, w])
          ), N = new Set(n);
          D.value = D.value.map((w) => w.stats_from_store && N.has(w.id) ? je(w, y.get(w.id)) : w), e.value?.stats_from_store && N.has(e.value.id) && (e.value = je(e.value, y.get(e.value.id)));
        }
      } catch {
      } finally {
        P = !1, A.size && ie();
      }
    }
  }
  function p() {
    m = !1, M = !1, A.clear(), E?.(), oe.value?.(), oe.value = null;
  }
  async function S() {
    if (m) {
      if (b || o.value) {
        M = !0;
        return;
      }
      b = !0;
      try {
        do
          M = !1, await U();
        while (m && M);
      } finally {
        b = !1;
      }
    }
  }
  const E = Ve("@message", (n) => {
    const t = lt(n, void 0, Re);
    if (!t) return;
    const v = D.value.some((y) => y.id === t.component_id);
    (v || e.value?.id === t.component_id) && se(t.component_id, t), !v && typeof t.meta.kb_type == "string" && t.meta.kb_type && S();
  });
  return Se(p), {
    loading: o,
    error: s,
    catalogError: x,
    catalogLoaded: g,
    notice: r,
    kbs: D,
    query: I,
    filtered: H,
    models: O,
    engines: C,
    dialogLoadError: _,
    load: U,
    loadModels: W,
    loadEngines: Y,
    engineFor: J,
    loadDialogCatalog: de,
    detailUnsub: oe,
    applyComponentMetaEvent: se,
    clearComponentSubscriptions: p
  };
}
function It({ detail: e, detailUnsub: o, kbs: s, engines: x, engineFor: g, applyComponentMetaEvent: r, route: D, navigate: I, loadEngines: O }) {
  const C = L(!1), _ = L(""), m = L(null);
  let c = null, b = 0, M = 0;
  const $ = ue(() => e.value ? g(e.value.kb_type || "")?.manage_ui_id : void 0), P = ue(() => (e.value ? g(e.value.kb_type || "")?.manage_views : void 0) || []), A = ue(() => P.value.length > 1), H = L(""), B = L("");
  let U = !1, W = 0;
  function Y() {
    const p = e.value?.kb_type;
    return p ? `kx:kb:detail-view:${p}` : null;
  }
  we(P, (p) => {
    if (!p.length) {
      H.value = "";
      return;
    }
    const S = p.map((t) => t.id);
    let E = "";
    try {
      const t = Y();
      E = t && localStorage.getItem(t) || "";
    } catch {
    }
    const n = S.includes(E) ? E : S[0];
    n !== H.value && (H.value = n);
  }, { immediate: !0 });
  function J() {
    const p = { kb_id: e.value?.id, route: B.value };
    return H.value && (p.view = H.value), JSON.stringify(p);
  }
  function de(p) {
    if (p !== H.value) {
      H.value = p;
      try {
        const S = Y();
        S && localStorage.setItem(S, p);
      } catch {
      }
      try {
        c?.setAttribute("config", J());
      } catch {
      }
    }
  }
  function ne(p) {
    p.stopPropagation();
    const S = e.value?.id;
    if (!S || U) return;
    const E = typeof p.detail == "string" ? p.detail : p.detail?.path ?? p.detail?.route ?? "", n = String(E || "").replace(/^\/+/, "");
    B.value = n, F(n ? `${S}/${n}` : S);
  }
  function fe(p) {
    p.stopPropagation();
  }
  function te(p = !0) {
    p && M++, c && (c.removeEventListener("kb-changed", fe), c.removeEventListener("navigate", ne), c.remove(), c = null);
  }
  async function ae() {
    const p = ++M;
    te(!1);
    const S = $.value, E = m.value, n = e.value?.id;
    if (!S || !E || !n) return;
    try {
      await We(S, { timeoutMs: 8e3 });
    } catch {
    }
    if (p !== M || e.value?.id !== n || $.value !== S || m.value !== E) return;
    E.replaceChildren();
    const t = document.createElement(S);
    try {
      t.setAttribute("config", J());
    } catch {
    }
    t.addEventListener("kb-changed", fe), t.addEventListener("navigate", ne), E.appendChild(t), c = t;
  }
  function F(p) {
    U || I(p);
  }
  function K(p, S) {
    return b === p && e.value?.id === S;
  }
  async function ve(p, S = !0) {
    const E = ++b, n = p.id;
    e.value = { ...p }, o.value?.(), o.value = n ? dt(n, (t) => r(n, t), Re) : null, _.value = "", C.value = !0, te(), S && F(n);
    try {
      const { data: t } = await X.get(`/api/v1/knowledge/${n}`);
      if (!K(E, n)) return;
      if (t?.success) {
        const v = { ...e.value, ...t };
        e.value = t.stats_from_store ? je(v, t) : v;
      } else _.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!K(E, n)) return;
      _.value = pe(t, "could not load knowledge base");
    } finally {
      K(E, n) && (C.value = !1);
    }
    K(E, n) && (x.value.length || await O(), K(E, n) && (await Le(), K(E, n) && await ae()));
  }
  async function ge() {
    const p = e.value?.id;
    if (!p) return;
    const S = ++b;
    _.value = "";
    try {
      const { data: E } = await X.get(`/api/v1/knowledge/${p}`);
      if (!K(S, p)) return;
      if (E?.success) {
        const n = { ...e.value, ...E };
        e.value = E.stats_from_store ? je(n, E) : n;
      } else _.value = E?.error || "could not load knowledge base";
    } catch (E) {
      if (!K(S, p)) return;
      _.value = pe(E, "could not load knowledge base");
    }
    if (K(S, p) && (await Le(), !!K(S, p)))
      try {
        c?.setAttribute("config", J());
      } catch {
      }
  }
  function oe() {
    const p = e.value?.id;
    if (!p || !B.value) {
      se();
      return;
    }
    I({ path: p, back: { within: p } });
  }
  function se(p = !0) {
    b++, te(), o.value?.(), o.value = null, e.value = null, B.value = "", p && F("");
  }
  async function ie(p) {
    const S = ++W, E = String(p || "").split("/").filter(Boolean), n = E[0] || "", t = E.slice(1).join("/");
    U = !0;
    try {
      if (S !== W) return;
      if (!n)
        e.value && se(!1);
      else if (e.value?.id !== n) {
        B.value = t;
        const v = s.value.find((y) => y.id === n);
        if (await ve(v || { id: n }, !1), S !== W) return;
      } else if (t !== B.value) {
        B.value = t;
        try {
          c?.setAttribute("config", J());
        } catch {
        }
      }
    } finally {
      S === W && (U = !1);
    }
  }
  return we(D, (p) => {
    ie(p);
  }), Se(() => {
    te(), o.value?.(), o.value = null;
  }), {
    detailLoading: C,
    detailError: _,
    detailHost: m,
    detailManageTag: $,
    detailViews: P,
    detailHasViews: A,
    detailView: H,
    innerRoute: B,
    setDetailView: de,
    openDetail: ve,
    refreshOpenDetail: ge,
    closeDetail: se,
    backDetail: oe,
    applyRoute: ie,
    pushRoute: F,
    unmountDetailWc: te
  };
}
const Bt = { class: "kx" }, Kt = { class: "kx-head" }, qt = { class: "kx-head-icon" }, Vt = { class: "kx-head-actions" }, Wt = {
  key: 0,
  class: "kx-count-muted"
}, Ut = { class: "kx-search kx-search-bar" }, Yt = {
  key: 0,
  class: "kx-err"
}, Jt = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Ft = {
  key: 2,
  class: "kx-notice"
}, Gt = { class: "kx-body" }, Qt = {
  key: 0,
  class: "kx-loading"
}, Xt = {
  key: 2,
  class: "kx-empty"
}, Zt = { class: "kx-empty-ico" }, en = {
  key: 3,
  class: "kx-empty"
}, tn = {
  key: 4,
  class: "kx-grid"
}, nn = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, an = { class: "kx-card-head" }, on = { class: "kx-ficon" }, sn = { class: "kx-card-id" }, rn = ["title", "aria-label", "disabled", "onClick"], ln = {
  key: 0,
  class: "kx-sub"
}, dn = {
  key: 1,
  class: "kx-card-meta"
}, cn = { class: "kx-card-actions" }, un = { class: "kx-card-desc" }, pn = {
  key: 2,
  class: "kx-stats"
}, fn = ["title", "aria-label"], vn = { class: "kx-bar" }, gn = { class: "kx-bar-l" }, yn = ["title"], mn = {
  key: 0,
  class: "kx-sub"
}, hn = { class: "kx-summary-pop-h" }, bn = {
  key: 0,
  class: "kx-summary-pop-sum"
}, kn = {
  key: 1,
  class: "kx-summary-pop-desc"
}, _n = { class: "kx-bar-r" }, wn = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, xn = ["aria-selected", "onClick"], $n = {
  key: 0,
  class: "kx-err"
}, Sn = {
  key: 0,
  class: "kx-loading"
}, En = {
  key: 0,
  class: "kx-detail-meta"
}, Cn = {
  key: 0,
  class: "kx-detail-desc"
}, jn = { class: "kx-stats" }, Dn = {
  key: 0,
  class: "kx-stat"
}, be = 2, ke = 4, Ee = 8, Ln = /* @__PURE__ */ $e({
  __name: "knowledge",
  setup(e) {
    const o = (u) => (u ?? 0).toLocaleString();
    function s(u, l) {
      return ((u.access_level ?? 0) & l) !== 0;
    }
    function x(u) {
      return typeof u.access_level == "number" && !s(u, be | ke | Ee);
    }
    function g(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const r = L(null), D = Tt({ detail: r }), {
      loading: I,
      error: O,
      catalogError: C,
      catalogLoaded: _,
      notice: m,
      kbs: c,
      query: b,
      filtered: M,
      models: $,
      engines: P,
      dialogLoadError: A,
      load: H,
      loadEngines: B,
      engineFor: U,
      loadDialogCatalog: W,
      detailUnsub: Y,
      applyComponentMetaEvent: J
    } = D, de = ct(), ne = ut(), fe = It({
      detail: r,
      detailUnsub: Y,
      kbs: c,
      engines: P,
      engineFor: U,
      applyComponentMetaEvent: J,
      route: ue(() => de.value.route),
      navigate: (u) => ne("navigate", u),
      loadEngines: B
    }), {
      detailLoading: te,
      detailError: ae,
      detailHost: F,
      detailManageTag: K,
      detailViews: ve,
      detailHasViews: ge,
      detailView: oe,
      setDetailView: se,
      openDetail: ie,
      refreshOpenDetail: p,
      closeDetail: S,
      backDetail: E,
      applyRoute: n
    } = fe;
    function t(u) {
      r.value ? ae.value = u : O.value = u;
    }
    const v = L(!1), y = L(null);
    async function N() {
      y.value = null, await W(), v.value = !0;
    }
    async function w(u) {
      if (s(u, be)) {
        O.value = "", ae.value = "", A.value = "", P.value.length || await B();
        try {
          const { data: l } = await X.get(`/api/v1/knowledge/${u.id}`);
          if (!l?.success) throw new Error(l?.error || "could not load knowledge base settings");
          if (!s(l, be)) {
            await H(), r.value?.id === u.id && (r.value = { ...r.value, access_level: l.access_level }), t("You no longer have permission to edit this knowledge base.");
            return;
          }
          y.value = {
            id: u.id,
            name: l.name ?? u.name,
            description: l.description ?? u.description,
            icon: l.icon ?? u.icon,
            kb_type: l.kb_type ?? u.kb_type,
            embedding_model: l.embedding_model,
            config: l.config && typeof l.config == "object" ? l.config : {}
          }, v.value = !0;
        } catch (l) {
          y.value = null, v.value = !1, t(pe(l, "could not load knowledge base settings"));
        }
      }
    }
    async function re() {
      v.value = !1;
      const u = r.value?.id;
      if (await H(), u && y.value && y.value.id === u)
        try {
          const { data: l } = await X.get(`/api/v1/knowledge/${u}`);
          l?.success && r.value && r.value.id === u && (r.value = { ...r.value, ...l });
        } catch {
        }
      y.value = null;
    }
    async function le(u) {
      if (!(!s(u, ke) || !await it.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), O.value = "";
        try {
          const { data: i } = await X.delete(`/api/v1/knowledge/${u.id}`);
          if (!i?.success) throw new Error(i?.error || "delete failed");
          Je(u.id, i), r.value?.id === u.id && S(), await H();
        } catch (i) {
          t(pe(i, "delete failed"));
        }
      }
    }
    const ye = L(!1), De = L(null), me = L(null);
    function Ae(u) {
      s(u, Ee) && (De.value = u, ye.value = !0);
    }
    function ze() {
      ye.value = !1, De.value = null;
    }
    const he = L(!1), He = L(null);
    function Ne(u) {
      u.key === "Escape" && ye.value && ze();
    }
    tt(() => {
      window.addEventListener("keydown", Ne);
    }), Se(() => {
      window.removeEventListener("keydown", Ne);
    });
    async function Ye() {
      const u = De.value;
      if (!me.value || !u) return;
      if (me.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await We("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const l = document.createElement("kickside-share");
      l.setAttribute("config", JSON.stringify({
        resource_id: u.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(u.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(u.id)}`,
        title: u.name || ""
      })), l.style.display = "block", l.addEventListener("close", ze), me.value.appendChild(l);
    }
    we([ye, me], async () => {
      ye.value && me.value && await Ye();
    }), Qe(async () => {
      try {
        await Promise.all([H(), B(), p()]), !r.value && de.value.route && await n(de.value.route);
      } catch (u) {
        O.value = pe(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Je } = kt(c, (u) => u.id, (u) => {
      r.value?.id === u && S();
    }, H);
    return (u, l) => (d(), f("div", Bt, [
      r.value ? (d(), f(ee, { key: 1 }, [
        k("div", vn, [
          k("div", gn, [
            j(Ht, {
              class: "kx-back",
              variant: "ghost",
              small: "",
              icon: "tabler:arrow-left",
              onClick: l[1] || (l[1] = (i) => a(E)())
            }, {
              default: V(() => [...l[15] || (l[15] = [
                Z("Back", -1)
              ])]),
              _: 1
            }),
            k("h1", {
              class: "kx-title",
              title: r.value.name || "(untitled)"
            }, z(r.value.name || "(untitled)"), 9, yn),
            x(r.value) ? (d(), f("span", mn, "Read only")) : h("", !0),
            r.value.badge ? (d(), q(a(Me), {
              key: 1,
              severity: g(r.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: V(() => [
                j(a(R), {
                  icon: r.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Z(z(r.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : h("", !0),
            j(Rt, {
              items: r.value.stat_items || []
            }, null, 8, ["items"]),
            r.value.auto_summary || r.value.auto_description ? (d(), f("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: He,
              class: "kx-summary"
            }, [
              j(a(Q), {
                severity: "secondary",
                outlined: "",
                class: G(["kx-summary-btn", { on: he.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": he.value,
                onClick: l[2] || (l[2] = _e((i) => he.value = !he.value, ["stop"]))
              }, {
                icon: V(({ class: i }) => [
                  j(a(R), {
                    icon: "tabler:sparkles",
                    class: G(i),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              j(zt, {
                open: he.value,
                "onUpdate:open": l[4] || (l[4] = (i) => he.value = i),
                anchor: He.value,
                width: 340
              }, {
                default: V(() => [
                  k("div", {
                    class: "kx-summary-pop",
                    onClick: l[3] || (l[3] = _e(() => {
                    }, ["stop"]))
                  }, [
                    k("div", hn, [
                      j(a(R), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      l[16] || (l[16] = k("span", null, "About this knowledge base", -1))
                    ]),
                    r.value.auto_summary ? (d(), f("p", bn, z(r.value.auto_summary), 1)) : h("", !0),
                    r.value.auto_description ? (d(), f("p", kn, z(r.value.auto_description), 1)) : h("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : h("", !0)
          ]),
          k("div", _n, [
            a(ge) ? (d(), f("div", wn, [
              (d(!0), f(ee, null, Ce(a(ve), (i) => (d(), f("button", {
                key: i.id,
                class: G(["kx-viewseg-btn", { on: a(oe) === i.id }]),
                role: "tab",
                "aria-selected": a(oe) === i.id,
                onClick: (T) => a(se)(i.id)
              }, [
                i.icon ? (d(), q(a(R), {
                  key: 0,
                  icon: i.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : h("", !0),
                Z(" " + z(i.label), 1)
              ], 10, xn))), 128))
            ])) : h("", !0),
            s(r.value, be) ? (d(), q(a(Q), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              title: "Edit",
              "aria-label": "Edit",
              onClick: l[5] || (l[5] = (i) => w(r.value))
            }, {
              icon: V(({ class: i }) => [
                j(a(R), {
                  icon: "tabler:pencil",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            s(r.value, Ee) ? (d(), q(a(Q), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              title: "Share",
              "aria-label": "Share",
              onClick: l[6] || (l[6] = (i) => Ae(r.value))
            }, {
              icon: V(({ class: i }) => [
                j(a(R), {
                  icon: "tabler:share",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            s(r.value, ke) ? (d(), q(a(Q), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              title: "Delete",
              "aria-label": "Delete",
              onClick: l[7] || (l[7] = (i) => le(r.value))
            }, {
              icon: V(({ class: i }) => [
                j(a(R), {
                  icon: "tabler:trash",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0)
          ])
        ]),
        a(ae) ? (d(), f("div", $n, z(a(ae)), 1)) : h("", !0),
        k("div", {
          class: G(["kx-body", { "kx-body-bleed": a(K) }])
        }, [
          a(te) ? (d(), f("div", Sn, [
            j(a(R), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[17] || (l[17] = Z(" Loading… ", -1))
          ])) : (d(), f(ee, { key: 1 }, [
            a(K) ? h("", !0) : (d(), f("div", En, [
              r.value.description ? (d(), f("div", Cn, z(r.value.description), 1)) : h("", !0),
              k("div", jn, [
                r.value.embedding_model ? (d(), f("span", Dn, [
                  j(a(R), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  Z(z(r.value.embedding_model), 1)
                ])) : h("", !0)
              ])
            ])),
            k("div", {
              ref_key: "detailHost",
              ref: F,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (d(), f(ee, { key: 0 }, [
        k("header", Kt, [
          k("div", qt, [
            j(a(R), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          l[9] || (l[9] = k("div", { class: "kx-head-text" }, [
            k("h1", { class: "kx-head-title" }, "Knowledge"),
            k("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          k("div", Vt, [
            a(_) ? (d(), f("span", Wt, z(a(c).length) + " knowledge base" + z(a(c).length !== 1 ? "s" : ""), 1)) : h("", !0),
            k("div", Ut, [
              j(a(R), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              nt(k("input", {
                "onUpdate:modelValue": l[0] || (l[0] = (i) => at(b) ? b.value = i : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search",
                "aria-label": "Search knowledge bases"
              }, null, 512), [
                [ot, a(b)]
              ])
            ]),
            a(c).length ? (d(), q(a(Q), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: N
            }, {
              icon: V(({ class: i }) => [
                j(a(R), {
                  icon: "tabler:plus",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0)
          ])
        ]),
        a(O) ? (d(), f("div", Yt, z(a(O)), 1)) : h("", !0),
        a(C) ? (d(), f("div", Jt, z(a(C)), 1)) : h("", !0),
        a(m) ? (d(), f("div", Ft, [
          j(a(R), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          l[10] || (l[10] = k("span", null, [
            k("strong", null, "No knowledge engine installed."),
            Z(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : h("", !0),
        k("div", Gt, [
          a(I) && !a(c).length ? (d(), f("div", Qt, [
            j(a(R), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[11] || (l[11] = Z(" Loading… ", -1))
          ])) : a(C) ? (d(), q(a(Q), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: a(H)
          }, null, 8, ["onClick"])) : a(_) && !a(m) && !a(c).length ? (d(), f("div", Xt, [
            k("div", Zt, [
              j(a(R), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            l[12] || (l[12] = k("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            l[13] || (l[13] = k("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            j(a(Q), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: N
            }, {
              icon: V(({ class: i }) => [
                j(a(R), {
                  icon: "tabler:plus",
                  class: G(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : h("", !0),
          a(c).length && !a(M).length ? (d(), f("div", en, [...l[14] || (l[14] = [
            k("div", { class: "kx-empty-title" }, "No matches", -1),
            k("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : a(M).length ? (d(), f("div", tn, [
            (d(!0), f(ee, null, Ce(a(M), (i) => (d(), f("div", {
              key: i.id,
              class: "kx-card"
            }, [
              s(i, ke) ? (d(), q(bt, {
                key: 0,
                state: i,
                onRetry: (T) => le(i)
              }, null, 8, ["state", "onRetry"])) : i.deleting_at ? (d(), f("span", nn, "Deletion requested")) : h("", !0),
              k("div", an, [
                k("span", on, [
                  j(a(R), {
                    icon: i.icon || i.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                k("div", sn, [
                  k("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: i.name || "(untitled)",
                    "aria-label": `Open ${i.name || "knowledge base"}`,
                    disabled: !!i.deleting_at,
                    onClick: (T) => a(ie)(i)
                  }, z(i.name || "(untitled)"), 9, rn),
                  x(i) ? (d(), f("span", ln, "Read only")) : h("", !0),
                  i.badge ? (d(), f("div", dn, [
                    j(a(Me), {
                      severity: g(i.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: V(() => [
                        j(a(R), {
                          icon: i.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        Z(z(i.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : h("", !0)
                ]),
                k("div", cn, [
                  s(i, be) ? (d(), q(a(Q), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${i.name}`,
                    onClick: (T) => !i.deleting_at && w(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: T }) => [
                      j(a(R), {
                        icon: "tabler:pencil",
                        class: G(T),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0),
                  s(i, Ee) ? (d(), q(a(Q), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${i.name}`,
                    onClick: (T) => Ae(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: T }) => [
                      j(a(R), {
                        icon: "tabler:share",
                        class: G(T),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0),
                  s(i, ke) ? (d(), q(a(Q), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${i.name}`,
                    onClick: (T) => le(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: T }) => [
                      j(a(R), {
                        icon: "tabler:trash",
                        class: G(T),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0)
                ])
              ]),
              k("div", un, z(i.description || "No description"), 1),
              i.stat_items && i.stat_items.length ? (d(), f("div", pn, [
                (d(!0), f(ee, null, Ce(i.stat_items, (T, Fe) => (d(), f("span", {
                  key: Fe,
                  class: "kx-stat",
                  title: `${o(T.value)} ${T.label}`,
                  "aria-label": `${o(T.value)} ${T.label}`
                }, [
                  T.icon ? (d(), q(a(R), {
                    key: 0,
                    icon: T.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : h("", !0),
                  Z(z(o(T.value)), 1)
                ], 8, fn))), 128))
              ])) : h("", !0)
            ]))), 128))
          ])) : h("", !0)
        ])
      ], 64)),
      j(st, {
        open: v.value,
        api: a(X),
        engines: a(P),
        models: a($),
        target: y.value,
        "load-error": a(A),
        onRetry: a(W),
        onClose: l[8] || (l[8] = (i) => v.value = !1),
        onSaved: re
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ye.value ? (d(), f("div", {
        key: 2,
        ref_key: "shareHost",
        ref: me
      }, null, 512)) : h("", !0)
    ]));
  }
}), Hn = {
  rootComponent: Ln,
  plugins: [Xe]
};
export {
  Hn as mountConfig
};
//# sourceMappingURL=lazy-mount-lVYWP1ml.js.map
