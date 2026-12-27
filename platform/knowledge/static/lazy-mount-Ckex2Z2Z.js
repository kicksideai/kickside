import { B as Ke, s as qe, f as Ge, u as Qe, P as Xe } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as c, createElementBlock as g, mergeProps as ce, createElementVNode as k, defineComponent as xe, computed as ue, withModifiers as ke, Fragment as Z, createTextVNode as X, toDisplayString as z, createCommentVNode as h, createVNode as E, unref as o, watch as _e, onBeforeUnmount as $e, createBlock as B, resolveDynamicComponent as Ze, renderSlot as Pe, renderList as Ce, ref as L, nextTick as Le, normalizeStyle as et, withCtx as V, onMounted as tt, withDirectives as nt, isRef as ot, vModelText as at, normalizeClass as J } from "vue";
import { s as F, e as se, _ as st } from "./KbDialog.vue_vue_type_script_setup_true_lang-wavRW1Jh.js";
import { on as Ve, api as G, loadByTagName as We, host as it } from "@wippy-fe/proxy";
import { c as rt, a as lt, s as dt, u as ct, b as ut } from "./constants-CBuugbZG.js";
import { Icon as P } from "@iconify/vue";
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
}, gt = Ke.extend({
  name: "progressspinner",
  style: pt,
  classes: ft
}), vt = {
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
  style: gt,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ue = {
  name: "ProgressSpinner",
  extends: vt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, yt = ["fill", "stroke-width"];
function mt(e, a, s, x, y, l) {
  return c(), g("div", ce({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(c(), g("svg", ce({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: l.svgStyle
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
const ht = { key: 0 }, bt = /* @__PURE__ */ xe({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const a = e, s = ue(() => a.state.deletion_job === null || ["dead", "cancelled"].includes(a.state.deletion_job?.status || ""));
    return (x, y) => e.state.deleting_at ? (c(), g("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: y[1] || (y[1] = ke(() => {
      }, ["stop"])),
      onKeydown: y[2] || (y[2] = ke(() => {
      }, ["stop"]))
    }, [
      s.value ? (c(), g(Z, { key: 0 }, [
        k("span", null, [
          y[3] || (y[3] = X("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (c(), g("span", ht, ": " + z(e.state.deletion_job.last_error), 1)) : h("", !0)
        ]),
        E(o(F), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: y[0] || (y[0] = ke((l) => x.$emit("retry"), ["stop"]))
        })
      ], 64)) : (c(), g(Z, { key: 1 }, [
        E(o(Ue), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        y[4] || (y[4] = k("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : h("", !0);
  }
});
function kt(e, a, s, x) {
  const y = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  function j(C, _) {
    const m = e.value.find((O) => a(O) === C), u = l.get(C), b = _?.job_id || u?.state.deletion_job_id || m?.deletion_job_id, M = u ? u.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((u || m?.deleting_at) && b === M || b && u?.superseded.has(b)) return;
    const $ = {
      deleting_at: u?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: b
    }, R = new Set(u?.superseded);
    for (const O of [u?.state.deletion_job_id, m?.deletion_job_id])
      O && O !== b && R.add(O);
    l.set(C, { state: $, superseded: R }), m && (Object.assign(m, $), m.deletion_job = void 0);
  }
  const T = _e(() => e.value, (C, _ = []) => {
    const m = C.filter((u) => !y.has(a(u)));
    for (const u of _)
      y.has(a(u)) || m.some((b) => a(b) === a(u)) || (s?.(a(u)), u.deleting_at && x?.(a(u)));
    if (m.length !== C.length) {
      e.value = m;
      return;
    }
    for (const u of C) {
      u.deleting_at && u.deletion_job === void 0 && !_.includes(u) && (u.deletion_job = null);
      const b = l.get(a(u));
      if (b) {
        const $ = u.deletion_job_id;
        u.deleting_at && $ && $ !== b.state.deletion_job_id && !b.superseded.has($) && (b.state.deletion_job_id && b.superseded.add(b.state.deletion_job_id), b.state.deletion_job_id = $), $ !== b.state.deletion_job_id && (u.deletion_job = void 0), Object.assign(u, b.state);
      }
      const M = _.find(($) => a($) === a(u));
      u.deletion_job === void 0 && M?.deletion_job_id === u.deletion_job_id && (u.deletion_job = M?.deletion_job);
    }
  }, { immediate: !0 }), I = Ve("@message", (C) => {
    const _ = rt(C);
    if (!_) return;
    const m = e.value.find((u) => a(u) === _.component_id);
    _.event === "component.deleted" ? (m && !y.has(_.component_id) && (s?.(_.component_id), x?.(_.component_id)), y.add(_.component_id), l.delete(_.component_id), e.value = e.value.filter((u) => a(u) !== _.component_id)) : m && j(_.component_id, { job_id: _.deletion_job_id });
  });
  return $e(() => {
    T(), typeof I == "function" && I();
  }), { acceptDeletion: j };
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
function we(e) {
  "@babel/helpers - typeof";
  return we = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(a) {
    return typeof a;
  } : function(a) {
    return a && typeof Symbol == "function" && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a;
  }, we(e);
}
function St(e, a, s) {
  return (a = Ct(a)) in e ? Object.defineProperty(e, a, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = s, e;
}
function Ct(e) {
  var a = Et(e, "string");
  return we(a) == "symbol" ? a : a + "";
}
function Et(e, a) {
  if (we(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var x = s.call(e, a);
    if (we(x) != "object") return x;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (a === "string" ? String : Number)(e);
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
function Dt(e, a, s, x, y, l) {
  return c(), g("span", ce({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (c(), B(Ze(e.$slots.icon), ce({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (c(), g("span", ce({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : h("", !0), e.value != null || e.$slots.default ? Pe(e.$slots, "default", {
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
}, Rt = { class: "kx-header-stat" }, Pt = { class: "kx-header-stat-label" }, Ot = /* @__PURE__ */ xe({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (a, s) => e.items.length ? (c(), g("span", Lt, [
      (c(!0), g(Z, null, Ce(e.items, (x, y) => (c(), g(Z, { key: y }, [
        y ? (c(), g("span", Mt, " · ")) : h("", !0),
        k("span", Rt, [
          x.icon ? (c(), B(o(P), {
            key: 0,
            icon: x.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : h("", !0),
          k("span", Pt, z(x.value.toLocaleString()) + " " + z(x.label), 1)
        ])
      ], 64))), 128))
    ])) : h("", !0);
  }
}), It = 2e3;
function Ne(e) {
  const a = e.margin ?? 8, s = e.gap ?? 4, x = Math.max(0, e.viewportWidth), y = Math.max(0, e.viewportHeight), l = Math.max(0, x - a * 2), j = Math.min(Math.max(0, e.requestedWidth), l), T = e.align === "right" ? e.anchor.right - j : e.anchor.left, I = Math.max(a, Math.min(T, x - a - j)), C = Math.max(0, y - e.anchor.bottom - s - a), _ = Math.max(0, e.anchor.top - s - a), m = C < e.requestedMaxHeight && _ > C ? "above" : "below", u = m === "above" ? _ : C, b = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), u)), M = Math.min(Math.max(0, e.panelHeight ?? b), b), $ = m === "above" ? e.anchor.top - s - M : e.anchor.bottom + s, R = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(I - R.left),
    width: Math.round(j),
    maxHeight: b,
    side: m,
    top: Math.round($ - R.top)
  };
}
const At = /* @__PURE__ */ xe({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: It }
  },
  emits: ["update:open"],
  setup(e, { emit: a }) {
    const s = e, x = a, y = L(null), l = L({ position: "fixed", visibility: "hidden" });
    function j() {
      const $ = s.anchor, R = y.value;
      if (!$ || !R) return;
      const O = $.getBoundingClientRect(), H = s.width === "anchor" ? Math.max(s.minWidth, O.width) : Math.max(s.minWidth, s.width), A = {
        anchor: O,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: H,
        requestedMaxHeight: s.maxHeight,
        align: s.align,
        gap: s.gap
      }, U = Ne(A);
      Object.assign(R.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${U.width}px`,
        maxHeight: `${U.maxHeight}px`,
        visibility: "hidden"
      });
      const W = R.getBoundingClientRect(), q = Ne({
        ...A,
        containingBlockOrigin: { left: W.left, top: W.top },
        panelHeight: W.height
      }), Q = {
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
      l.value = Q;
    }
    let T = null, I = !1;
    function C() {
      I || !s.open || (I = !0, requestAnimationFrame(() => {
        I = !1, s.open && j();
      }));
    }
    function _() {
      typeof ResizeObserver > "u" || (T = new ResizeObserver(C), y.value && T.observe(y.value), s.anchor && T.observe(s.anchor));
    }
    function m() {
      T?.disconnect(), T = null, I = !1;
    }
    _e(() => s.open, async ($) => {
      m(), $ && (l.value = { position: "fixed", visibility: "hidden" }, await Le(), j(), _());
    }, { immediate: !0 });
    function u($) {
      if (!s.open) return;
      const R = $.composedPath();
      y.value && R.includes(y.value) || s.anchor && R.includes(s.anchor) || x("update:open", !1);
    }
    function b($) {
      !s.open || $.key !== "Escape" || ($.preventDefault(), $.stopImmediatePropagation(), x("update:open", !1));
    }
    function M() {
      s.open && j();
    }
    return document.addEventListener("click", u), document.addEventListener("keydown", b, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), $e(() => {
      m(), document.removeEventListener("click", u), document.removeEventListener("keydown", b, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), ($, R) => e.open ? (c(), g("div", {
      key: 0,
      ref_key: "panel",
      ref: y,
      class: "anchored-panel",
      style: et(l.value)
    }, [
      Pe($.$slots, "default")
    ], 4)) : h("", !0);
  }
}), zt = /* @__PURE__ */ xe({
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
    const s = e, x = a, y = ue(
      () => s.variant === "danger" ? "danger" : s.variant === "primary" ? void 0 : "secondary"
    );
    return (l, j) => (c(), B(o(F), {
      type: e.type,
      severity: y.value,
      outlined: e.variant === "ghost",
      loading: e.loading,
      disabled: e.disabled || e.loading,
      size: e.small ? "small" : void 0,
      onClick: j[0] || (j[0] = (T) => x("click"))
    }, {
      default: V(() => [
        e.icon && !e.loading ? (c(), B(o(P), {
          key: 0,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        Pe(l.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
function Ht() {
  let e = 0;
  return () => {
    const a = ++e;
    return () => a === e;
  };
}
const Oe = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, Te = Object.keys(Oe), Re = [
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
function Ee(e, a) {
  const s = { ...e, stat_items: a?.stat_items };
  for (const x of Re) {
    const y = a?.[x];
    y === void 0 ? delete s[x] : s[x] = y;
  }
  return s;
}
const Be = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Nt({ detail: e }) {
  const a = L(!1), s = L(""), x = L(""), y = L(!1), l = L(""), j = L([]), T = L(""), I = L([]), C = L([]), _ = L("");
  let m = !0;
  const u = Ht();
  let b = !1, M = !1, $ = 0, R = !1;
  const O = /* @__PURE__ */ new Set(), H = ue(() => {
    const n = T.value.trim().toLowerCase();
    return n ? j.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : j.value;
  });
  function A(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function U() {
    if (!m) return !1;
    const n = u();
    $++, a.value = !0, s.value = "", x.value = "", l.value = "";
    try {
      const { data: t } = await G.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const r = t?.error || "failed to load knowledge bases";
        if (A(r))
          return n() && m && (l.value = Be), !1;
        throw new Error(r);
      }
      return n() && m && (j.value = t.items || [], y.value = !0), !0;
    } catch (t) {
      const r = se(t, "could not load knowledge bases");
      return n() && m && (A(r) ? l.value = Be : x.value = r), !1;
    } finally {
      n() && (a.value = !1, m && M && !b && f(), O.size && oe());
    }
  }
  async function W() {
    try {
      const { data: n } = await G.get("/api/v1/knowledge/engines");
      if (!n?.success) {
        const t = n?.error || "could not load knowledge engines";
        if (A(t)) {
          C.value = [];
          return;
        }
        throw new Error(t);
      }
      C.value = n.engines || [];
    } catch (n) {
      C.value = [];
      const t = n?.response?.status, r = se(n, "could not load knowledge engines");
      t !== 404 && !A(r) && (s.value = r);
    }
  }
  function q(n) {
    return C.value.find((t) => t.kb_type === n);
  }
  async function Q() {
    _.value = "";
    try {
      const [n, t] = await Promise.all([
        G.get("/api/v1/knowledge/engines"),
        G.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      C.value = n.data.engines || [], I.value = t.data.models || [];
    } catch (n) {
      C.value = [], I.value = [], _.value = se(n, "Could not load knowledge engines.");
    }
  }
  function ee(n) {
    return !!n && typeof n == "object" && !Array.isArray(n);
  }
  function pe(n) {
    if (ee(n)) return n;
    if (!(typeof n != "string" || !n))
      try {
        const t = JSON.parse(n);
        return ee(t) ? t : void 0;
      } catch {
        return;
      }
  }
  function fe(n, t) {
    if (!t) return;
    let r = n;
    for (const v of t.split(".")) {
      if (!ee(r)) return;
      r = r[v];
    }
    return r;
  }
  function te(n, t) {
    if (!Array.isArray(t)) return [];
    const r = [];
    for (const v of t) {
      const D = fe(n, v.path), w = typeof D == "number" ? D : Number(D || 0);
      w < (v.min ?? 0) || r.push({ icon: v.icon, value: w, label: String(w === 1 ? v.singular : v.plural) });
    }
    return r;
  }
  function Y(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function ne(n, t) {
    return Te.some((r) => Y(n, r)) ? !0 : Array.isArray(t) ? t.some((r) => {
      const v = r.path || "";
      return v !== "" && Y(n, v.split(".")[0]);
    }) : !1;
  }
  function K(n, t, r) {
    const v = String(t.kb_type || r || ""), D = q(v), w = {
      kb_type: v || r,
      badge: D?.badge
    };
    for (const ae of Te) {
      const ge = t[ae];
      Y(t, ae) && typeof ge == "number" && (w[ae] = ge);
    }
    return (ne(t, D?.stats_spec) || Y(t, "kb_type")) && (w.stat_items = te({ ...n, ...t }, D?.stats_spec)), w;
  }
  function ie(n, t, r = []) {
    const v = {};
    typeof t.title == "string" && (v.name = t.title), typeof t.comment == "string" && (v.description = t.comment), typeof t.icon == "string" && (v.icon = t.icon), typeof t.status == "string" && (v.status = t.status), typeof t.auto_summary == "string" && (v.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (v.auto_description = t.auto_description), typeof t.kb_type == "string" && (v.kb_type = t.kb_type), n.stats_from_store || Object.assign(v, K(n, t, v.kb_type || n.kb_type));
    const D = { ...n, ...v };
    for (const w of r) {
      const ae = w === "title" ? "name" : w;
      n.stats_from_store && Re.some((ge) => ge === ae) || delete D[ae];
    }
    return D;
  }
  const re = L(null);
  function le(n, t) {
    const r = pe(t.meta) || {}, v = t.deleted || [], D = j.value.find((w) => w.id === n && w.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    D?.stats_from_store && (Re.some((w) => Y(r, w) || v.includes(w)) || ne(r, q(D.kb_type || "")?.stats_spec)) && (O.add(n), oe()), j.value = j.value.map((w) => w.id === n ? ie(w, r, v) : w), e.value?.id === n && (e.value = ie(e.value, r, v));
  }
  async function oe() {
    if (!(R || a.value || !m || !O.size)) {
      R = !0;
      try {
        for (await Promise.resolve(); m && !a.value && O.size; ) {
          const n = [...O].slice(0, 100);
          for (const w of n) O.delete(w);
          const t = $, { data: r } = await G.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!m) return;
          if (t !== $) {
            for (const w of n) O.add(w);
            continue;
          }
          if (!r?.success) continue;
          const v = new Map(
            (r.items || []).map((w) => [w.id, w])
          ), D = new Set(n);
          j.value = j.value.map((w) => w.stats_from_store && D.has(w.id) ? Ee(w, v.get(w.id)) : w), e.value?.stats_from_store && D.has(e.value.id) && (e.value = Ee(e.value, v.get(e.value.id)));
        }
      } catch {
      } finally {
        R = !1, O.size && oe();
      }
    }
  }
  function de() {
    m = !1, M = !1, O.clear(), S?.(), re.value?.(), re.value = null;
  }
  async function f() {
    if (m) {
      if (b || a.value) {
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
  const S = Ve("@message", (n) => {
    const t = lt(n, void 0, Oe);
    if (!t) return;
    const r = j.value.some((v) => v.id === t.component_id);
    (r || e.value?.id === t.component_id) && le(t.component_id, t), !r && typeof t.meta.kb_type == "string" && t.meta.kb_type && f();
  });
  return $e(de), {
    loading: a,
    error: s,
    catalogError: x,
    catalogLoaded: y,
    notice: l,
    kbs: j,
    query: T,
    filtered: H,
    models: I,
    engines: C,
    dialogLoadError: _,
    load: U,
    loadEngines: W,
    engineFor: q,
    loadDialogCatalog: Q,
    detailUnsub: re,
    applyComponentMetaEvent: le,
    clearComponentSubscriptions: de
  };
}
function Tt({ detail: e, detailUnsub: a, kbs: s, engines: x, engineFor: y, applyComponentMetaEvent: l, route: j, navigate: T, loadEngines: I }) {
  const C = L(!1), _ = L(""), m = L(null);
  let u = null, b = 0, M = 0;
  const $ = ue(() => e.value ? y(e.value.kb_type || "")?.manage_ui_id : void 0), R = ue(() => (e.value ? y(e.value.kb_type || "")?.manage_views : void 0) || []), O = ue(() => R.value.length > 1), H = L(""), A = L("");
  let U = !1, W = 0;
  function q() {
    const f = e.value?.kb_type;
    return f ? `kx:kb:detail-view:${f}` : null;
  }
  _e(R, (f) => {
    if (!f.length) {
      H.value = "";
      return;
    }
    const S = f.map((r) => r.id);
    let n = "";
    try {
      const r = q();
      n = r && localStorage.getItem(r) || "";
    } catch {
    }
    const t = S.includes(n) ? n : S[0];
    t !== H.value && (H.value = t);
  }, { immediate: !0 });
  function Q() {
    const f = { kb_id: e.value?.id, route: A.value };
    return H.value && (f.view = H.value), JSON.stringify(f);
  }
  function ee(f) {
    if (f !== H.value) {
      H.value = f;
      try {
        const S = q();
        S && localStorage.setItem(S, f);
      } catch {
      }
      try {
        u?.setAttribute("config", Q());
      } catch {
      }
    }
  }
  function pe(f) {
    f.stopPropagation();
    const S = e.value?.id;
    if (!S || U) return;
    const n = typeof f.detail == "string" ? f.detail : f.detail?.path ?? f.detail?.route ?? "", t = String(n || "").replace(/^\/+/, "");
    A.value = t, ne(t ? `${S}/${t}` : S);
  }
  function fe(f) {
    f.stopPropagation();
  }
  function te(f = !0) {
    f && M++, u && (u.removeEventListener("kb-changed", fe), u.removeEventListener("navigate", pe), u.remove(), u = null);
  }
  async function Y() {
    const f = ++M;
    te(!1);
    const S = $.value, n = m.value, t = e.value?.id;
    if (!S || !n || !t) return;
    try {
      await We(S, { timeoutMs: 8e3 });
    } catch {
    }
    if (f !== M || e.value?.id !== t || $.value !== S || m.value !== n) return;
    n.replaceChildren();
    const r = document.createElement(S);
    try {
      r.setAttribute("config", Q());
    } catch {
    }
    r.addEventListener("kb-changed", fe), r.addEventListener("navigate", pe), n.appendChild(r), u = r;
  }
  function ne(f) {
    U || T(f);
  }
  function K(f, S) {
    return b === f && e.value?.id === S;
  }
  async function ie(f, S = !0) {
    const n = ++b, t = f.id;
    e.value = { ...f }, a.value?.(), a.value = t ? dt(t, (r) => l(t, r), Oe) : null, _.value = "", C.value = !0, te(), S && ne(t);
    try {
      const { data: r } = await G.get(`/api/v1/knowledge/${encodeURIComponent(t)}`);
      if (!K(n, t)) return;
      if (r?.success) {
        const v = { ...e.value, ...r };
        e.value = r.stats_from_store ? Ee(v, r) : v;
      } else _.value = r?.error || "could not load knowledge base";
    } catch (r) {
      if (!K(n, t)) return;
      _.value = se(r, "could not load knowledge base");
    } finally {
      K(n, t) && (C.value = !1);
    }
    K(n, t) && (x.value.length || await I(), K(n, t) && (await Le(), K(n, t) && await Y()));
  }
  async function re() {
    const f = e.value?.id;
    if (!f) return;
    const S = ++b;
    _.value = "";
    try {
      const { data: n } = await G.get(`/api/v1/knowledge/${encodeURIComponent(f)}`);
      if (!K(S, f)) return;
      if (n?.success) {
        const t = { ...e.value, ...n };
        e.value = n.stats_from_store ? Ee(t, n) : t;
      } else _.value = n?.error || "could not load knowledge base";
    } catch (n) {
      if (!K(S, f)) return;
      _.value = se(n, "could not load knowledge base");
    }
    if (K(S, f) && (await Le(), !!K(S, f)))
      try {
        u?.setAttribute("config", Q());
      } catch {
      }
  }
  function le() {
    const f = e.value?.id;
    if (!f || !A.value) {
      oe();
      return;
    }
    T({ path: f, back: { within: f } });
  }
  function oe(f = !0) {
    b++, te(), a.value?.(), a.value = null, e.value = null, A.value = "", f && ne("");
  }
  async function de(f) {
    const S = ++W, n = String(f || "").split("/").filter(Boolean), t = n[0] || "", r = n.slice(1).join("/");
    U = !0;
    try {
      if (S !== W) return;
      if (!t)
        e.value && oe(!1);
      else if (e.value?.id !== t) {
        A.value = r;
        const v = s.value.find((D) => D.id === t);
        if (await ie(v || { id: t }, !1), S !== W) return;
      } else if (r !== A.value) {
        A.value = r;
        try {
          u?.setAttribute("config", Q());
        } catch {
        }
      }
    } finally {
      S === W && (U = !1);
    }
  }
  return _e(j, (f) => {
    de(f);
  }), $e(() => {
    te(), a.value?.(), a.value = null;
  }), {
    detailLoading: C,
    detailError: _,
    detailHost: m,
    detailManageTag: $,
    detailViews: R,
    detailHasViews: O,
    detailView: H,
    innerRoute: A,
    setDetailView: ee,
    openDetail: ie,
    refreshOpenDetail: re,
    closeDetail: oe,
    backDetail: le,
    applyRoute: de,
    pushRoute: ne,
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
}, on = { class: "kx-card-head" }, an = { class: "kx-ficon" }, sn = { class: "kx-card-id" }, rn = ["title", "aria-label", "disabled", "onClick"], ln = {
  key: 0,
  class: "kx-sub"
}, dn = {
  key: 1,
  class: "kx-card-meta"
}, cn = { class: "kx-card-actions" }, un = { class: "kx-card-desc" }, pn = {
  key: 2,
  class: "kx-stats"
}, fn = ["title", "aria-label"], gn = { class: "kx-bar" }, vn = { class: "kx-bar-l" }, yn = ["title"], mn = {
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
}, Cn = {
  key: 0,
  class: "kx-detail-meta"
}, En = {
  key: 0,
  class: "kx-detail-desc"
}, jn = { class: "kx-stats" }, Dn = {
  key: 0,
  class: "kx-stat"
}, he = 2, be = 4, Se = 8, Ln = /* @__PURE__ */ xe({
  __name: "knowledge",
  setup(e) {
    const a = (p) => (p ?? 0).toLocaleString();
    function s(p, d) {
      return ((p.access_level ?? 0) & d) !== 0;
    }
    function x(p) {
      return typeof p.access_level == "number" && !s(p, he | be | Se);
    }
    function y(p) {
      if (p === "neutral") return "secondary";
      if (p === "warning") return "warn";
      if (p === "info" || p === "success" || p === "danger") return p;
    }
    const l = L(null), j = Nt({ detail: l }), {
      loading: T,
      error: I,
      catalogError: C,
      catalogLoaded: _,
      notice: m,
      kbs: u,
      query: b,
      filtered: M,
      models: $,
      engines: R,
      dialogLoadError: O,
      load: H,
      loadEngines: A,
      engineFor: U,
      loadDialogCatalog: W,
      detailUnsub: q,
      applyComponentMetaEvent: Q
    } = j, ee = ct(), pe = ut(), fe = Tt({
      detail: l,
      detailUnsub: q,
      kbs: u,
      engines: R,
      engineFor: U,
      applyComponentMetaEvent: Q,
      route: ue(() => ee.value.route),
      navigate: (p) => pe("navigate", p),
      loadEngines: A
    }), {
      detailLoading: te,
      detailError: Y,
      detailHost: ne,
      detailManageTag: K,
      detailViews: ie,
      detailHasViews: re,
      detailView: le,
      setDetailView: oe,
      openDetail: de,
      refreshOpenDetail: f,
      closeDetail: S,
      backDetail: n,
      applyRoute: t
    } = fe;
    function r(p) {
      l.value ? Y.value = p : I.value = p;
    }
    const v = L(!1), D = L(null);
    async function w() {
      D.value = null, await W(), v.value = !0;
    }
    async function ae(p) {
      if (s(p, he)) {
        I.value = "", Y.value = "", O.value = "", R.value.length || await A();
        try {
          const { data: d } = await G.get(`/api/v1/knowledge/${encodeURIComponent(p.id)}`);
          if (!d?.success) throw new Error(d?.error || "could not load knowledge base settings");
          if (!s(d, he)) {
            await H(), l.value?.id === p.id && (l.value = { ...l.value, access_level: d.access_level }), r("You no longer have permission to edit this knowledge base.");
            return;
          }
          D.value = {
            id: p.id,
            name: d.name ?? p.name,
            description: d.description ?? p.description,
            icon: d.icon ?? p.icon,
            kb_type: d.kb_type ?? p.kb_type,
            embedding_model: d.embedding_model,
            config: d.config && typeof d.config == "object" ? d.config : {}
          }, v.value = !0;
        } catch (d) {
          D.value = null, v.value = !1, r(se(d, "could not load knowledge base settings"));
        }
      }
    }
    async function ge() {
      v.value = !1;
      const p = l.value?.id;
      if (await H(), p && D.value && D.value.id === p)
        try {
          const { data: d } = await G.get(`/api/v1/knowledge/${encodeURIComponent(p)}`);
          d?.success && l.value && l.value.id === p && (l.value = { ...l.value, ...d });
        } catch {
        }
      D.value = null;
    }
    async function je(p) {
      if (!(!s(p, be) || !await it.confirm({
        header: "Delete knowledge base",
        message: `Delete “${p.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        r(""), I.value = "";
        try {
          const { data: i } = await G.delete(`/api/v1/knowledge/${encodeURIComponent(p.id)}`);
          if (!i?.success) throw new Error(i?.error || "delete failed");
          Je(p.id, i), l.value?.id === p.id && S(), await H();
        } catch (i) {
          r(se(i, "delete failed"));
        }
      }
    }
    const ve = L(!1), De = L(null), ye = L(null);
    function Ie(p) {
      s(p, Se) && (De.value = p, ve.value = !0);
    }
    function Ae() {
      ve.value = !1, De.value = null;
    }
    const me = L(!1), ze = L(null);
    function He(p) {
      p.key === "Escape" && ve.value && Ae();
    }
    tt(() => {
      window.addEventListener("keydown", He);
    }), $e(() => {
      window.removeEventListener("keydown", He);
    });
    async function Ye() {
      const p = De.value;
      if (!ye.value || !p) return;
      if (ye.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await We("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const d = document.createElement("kickside-share");
      d.setAttribute("config", JSON.stringify({
        resource_id: p.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(p.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(p.id)}`,
        title: p.name || ""
      })), d.style.display = "block", d.addEventListener("close", Ae), ye.value.appendChild(d);
    }
    _e([ve, ye], async () => {
      ve.value && ye.value && await Ye();
    }), Qe(async () => {
      try {
        await Promise.all([H(), A(), f()]), !l.value && ee.value.route && await t(ee.value.route);
      } catch (p) {
        I.value = se(p, "host API unavailable");
      }
    });
    const { acceptDeletion: Je } = kt(u, (p) => p.id, (p) => {
      l.value?.id === p && S();
    }, H);
    return (p, d) => (c(), g("div", Bt, [
      l.value ? (c(), g(Z, { key: 1 }, [
        k("div", gn, [
          k("div", vn, [
            E(zt, {
              class: "kx-back",
              variant: "ghost",
              small: "",
              icon: "tabler:arrow-left",
              onClick: d[1] || (d[1] = (i) => o(n)())
            }, {
              default: V(() => [...d[15] || (d[15] = [
                X("Back", -1)
              ])]),
              _: 1
            }),
            k("h1", {
              class: "kx-title",
              title: l.value.name || "(untitled)"
            }, z(l.value.name || "(untitled)"), 9, yn),
            x(l.value) ? (c(), g("span", mn, "Read only")) : h("", !0),
            l.value.badge ? (c(), B(o(Me), {
              key: 1,
              severity: y(l.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: V(() => [
                E(o(P), {
                  icon: l.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                X(z(l.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : h("", !0),
            E(Ot, {
              items: l.value.stat_items || []
            }, null, 8, ["items"]),
            l.value.auto_summary || l.value.auto_description ? (c(), g("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: ze,
              class: "kx-summary"
            }, [
              E(o(F), {
                severity: "secondary",
                outlined: "",
                class: J(["kx-summary-btn", { on: me.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": me.value,
                onClick: d[2] || (d[2] = ke((i) => me.value = !me.value, ["stop"]))
              }, {
                icon: V(({ class: i }) => [
                  E(o(P), {
                    icon: "tabler:sparkles",
                    class: J(i),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              E(At, {
                open: me.value,
                "onUpdate:open": d[4] || (d[4] = (i) => me.value = i),
                anchor: ze.value,
                width: 340
              }, {
                default: V(() => [
                  k("div", {
                    class: "kx-summary-pop",
                    onClick: d[3] || (d[3] = ke(() => {
                    }, ["stop"]))
                  }, [
                    k("div", hn, [
                      E(o(P), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      d[16] || (d[16] = k("span", null, "About this knowledge base", -1))
                    ]),
                    l.value.auto_summary ? (c(), g("p", bn, z(l.value.auto_summary), 1)) : h("", !0),
                    l.value.auto_description ? (c(), g("p", kn, z(l.value.auto_description), 1)) : h("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : h("", !0)
          ]),
          k("div", _n, [
            o(re) ? (c(), g("div", wn, [
              (c(!0), g(Z, null, Ce(o(ie), (i) => (c(), g("button", {
                key: i.id,
                class: J(["kx-viewseg-btn", { on: o(le) === i.id }]),
                role: "tab",
                "aria-selected": o(le) === i.id,
                onClick: (N) => o(oe)(i.id)
              }, [
                i.icon ? (c(), B(o(P), {
                  key: 0,
                  icon: i.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : h("", !0),
                X(" " + z(i.label), 1)
              ], 10, xn))), 128))
            ])) : h("", !0),
            s(l.value, he) ? (c(), B(o(F), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              title: "Edit",
              "aria-label": "Edit",
              onClick: d[5] || (d[5] = (i) => ae(l.value))
            }, {
              icon: V(({ class: i }) => [
                E(o(P), {
                  icon: "tabler:pencil",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            s(l.value, Se) ? (c(), B(o(F), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              title: "Share",
              "aria-label": "Share",
              onClick: d[6] || (d[6] = (i) => Ie(l.value))
            }, {
              icon: V(({ class: i }) => [
                E(o(P), {
                  icon: "tabler:share",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            s(l.value, be) ? (c(), B(o(F), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              title: "Delete",
              "aria-label": "Delete",
              onClick: d[7] || (d[7] = (i) => je(l.value))
            }, {
              icon: V(({ class: i }) => [
                E(o(P), {
                  icon: "tabler:trash",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0)
          ])
        ]),
        o(Y) ? (c(), g("div", $n, z(o(Y)), 1)) : h("", !0),
        k("div", {
          class: J(["kx-body", { "kx-body-bleed": o(K) }])
        }, [
          o(te) ? (c(), g("div", Sn, [
            E(o(P), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            d[17] || (d[17] = X(" Loading… ", -1))
          ])) : (c(), g(Z, { key: 1 }, [
            o(K) ? h("", !0) : (c(), g("div", Cn, [
              l.value.description ? (c(), g("div", En, z(l.value.description), 1)) : h("", !0),
              k("div", jn, [
                l.value.embedding_model ? (c(), g("span", Dn, [
                  E(o(P), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  X(z(l.value.embedding_model), 1)
                ])) : h("", !0)
              ])
            ])),
            k("div", {
              ref_key: "detailHost",
              ref: ne,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (c(), g(Z, { key: 0 }, [
        k("header", Kt, [
          k("div", qt, [
            E(o(P), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          d[9] || (d[9] = k("div", { class: "kx-head-text" }, [
            k("h1", { class: "kx-head-title" }, "Knowledge"),
            k("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          k("div", Vt, [
            o(_) ? (c(), g("span", Wt, z(o(u).length) + " knowledge base" + z(o(u).length !== 1 ? "s" : ""), 1)) : h("", !0),
            k("div", Ut, [
              E(o(P), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              nt(k("input", {
                "onUpdate:modelValue": d[0] || (d[0] = (i) => ot(b) ? b.value = i : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search",
                "aria-label": "Search knowledge bases"
              }, null, 512), [
                [at, o(b)]
              ])
            ]),
            o(u).length ? (c(), B(o(F), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: w
            }, {
              icon: V(({ class: i }) => [
                E(o(P), {
                  icon: "tabler:plus",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0)
          ])
        ]),
        o(I) ? (c(), g("div", Yt, z(o(I)), 1)) : h("", !0),
        o(C) ? (c(), g("div", Jt, z(o(C)), 1)) : h("", !0),
        o(m) ? (c(), g("div", Ft, [
          E(o(P), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          d[10] || (d[10] = k("span", null, [
            k("strong", null, "No knowledge engine installed."),
            X(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : h("", !0),
        k("div", Gt, [
          o(T) && !o(u).length ? (c(), g("div", Qt, [
            E(o(P), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            d[11] || (d[11] = X(" Loading… ", -1))
          ])) : o(C) ? (c(), B(o(F), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: o(H)
          }, null, 8, ["onClick"])) : o(_) && !o(m) && !o(u).length ? (c(), g("div", Xt, [
            k("div", Zt, [
              E(o(P), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            d[12] || (d[12] = k("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            d[13] || (d[13] = k("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            E(o(F), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: w
            }, {
              icon: V(({ class: i }) => [
                E(o(P), {
                  icon: "tabler:plus",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : h("", !0),
          o(u).length && !o(M).length ? (c(), g("div", en, [...d[14] || (d[14] = [
            k("div", { class: "kx-empty-title" }, "No matches", -1),
            k("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : o(M).length ? (c(), g("div", tn, [
            (c(!0), g(Z, null, Ce(o(M), (i) => (c(), g("div", {
              key: i.id,
              class: "kx-card"
            }, [
              s(i, be) ? (c(), B(bt, {
                key: 0,
                state: i,
                onRetry: (N) => je(i)
              }, null, 8, ["state", "onRetry"])) : i.deleting_at ? (c(), g("span", nn, "Deletion requested")) : h("", !0),
              k("div", on, [
                k("span", an, [
                  E(o(P), {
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
                    onClick: (N) => o(de)(i)
                  }, z(i.name || "(untitled)"), 9, rn),
                  x(i) ? (c(), g("span", ln, "Read only")) : h("", !0),
                  i.badge ? (c(), g("div", dn, [
                    E(o(Me), {
                      severity: y(i.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: V(() => [
                        E(o(P), {
                          icon: i.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        X(z(i.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : h("", !0)
                ]),
                k("div", cn, [
                  s(i, he) ? (c(), B(o(F), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${i.name}`,
                    onClick: (N) => !i.deleting_at && ae(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: N }) => [
                      E(o(P), {
                        icon: "tabler:pencil",
                        class: J(N),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0),
                  s(i, Se) ? (c(), B(o(F), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${i.name}`,
                    onClick: (N) => Ie(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: N }) => [
                      E(o(P), {
                        icon: "tabler:share",
                        class: J(N),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0),
                  s(i, be) ? (c(), B(o(F), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${i.name}`,
                    onClick: (N) => je(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: N }) => [
                      E(o(P), {
                        icon: "tabler:trash",
                        class: J(N),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0)
                ])
              ]),
              k("div", un, z(i.description || "No description"), 1),
              i.stat_items && i.stat_items.length ? (c(), g("div", pn, [
                (c(!0), g(Z, null, Ce(i.stat_items, (N, Fe) => (c(), g("span", {
                  key: Fe,
                  class: "kx-stat",
                  title: `${a(N.value)} ${N.label}`,
                  "aria-label": `${a(N.value)} ${N.label}`
                }, [
                  N.icon ? (c(), B(o(P), {
                    key: 0,
                    icon: N.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : h("", !0),
                  X(z(a(N.value)), 1)
                ], 8, fn))), 128))
              ])) : h("", !0)
            ]))), 128))
          ])) : h("", !0)
        ])
      ], 64)),
      E(st, {
        open: v.value,
        api: o(G),
        engines: o(R),
        models: o($),
        target: D.value,
        "load-error": o(O),
        onRetry: o(W),
        onClose: d[8] || (d[8] = (i) => v.value = !1),
        onSaved: ge
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ve.value ? (c(), g("div", {
        key: 2,
        ref_key: "shareHost",
        ref: ye
      }, null, 512)) : h("", !0)
    ]));
  }
}), zn = {
  rootComponent: Ln,
  plugins: [Xe]
};
export {
  zn as mountConfig
};
//# sourceMappingURL=lazy-mount-Ckex2Z2Z.js.map
