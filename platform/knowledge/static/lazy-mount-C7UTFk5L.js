import { B as qe, s as Ve, f as Qe, u as Xe, P as Ze } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as c, createElementBlock as f, mergeProps as ue, createElementVNode as k, defineComponent as Se, computed as pe, withModifiers as _e, Fragment as ee, createTextVNode as Z, toDisplayString as z, createCommentVNode as h, createVNode as D, unref as a, watch as we, onBeforeUnmount as $e, createBlock as K, resolveDynamicComponent as et, renderSlot as Re, renderList as Ee, ref as M, nextTick as Le, normalizeStyle as tt, withCtx as V, onMounted as nt, withDirectives as at, isRef as ot, vModelText as st, normalizeClass as J } from "vue";
import { s as Y, e as le, _ as it } from "./KbDialog.vue_vue_type_script_setup_true_lang-RJ-sF_if.js";
import { on as We, api as W, loadByTagName as Ue, host as rt } from "@wippy-fe/proxy";
import { c as lt, a as ct, s as dt, u as ut, b as pt } from "./constants-CBuugbZG.js";
import { Icon as O } from "@iconify/vue";
var ft = `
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
`, vt = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, gt = qe.extend({
  name: "progressspinner",
  style: ft,
  classes: vt
}), yt = {
  name: "BaseProgressSpinner",
  extends: Ve,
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
}, Je = {
  name: "ProgressSpinner",
  extends: yt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, mt = ["fill", "stroke-width"];
function ht(e, s, o, _, v, r) {
  return c(), f("div", ue({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(c(), f("svg", ue({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, e.ptm("spin")), [k("circle", ue({
    class: e.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: e.fill,
    "stroke-width": e.strokeWidth,
    strokeMiterlimit: "10"
  }, e.ptm("circle")), null, 16, mt)], 16))], 16);
}
Je.render = ht;
const bt = { key: 0 }, kt = /* @__PURE__ */ Se({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const s = e, o = pe(() => s.state.deletion_job === null || ["dead", "cancelled"].includes(s.state.deletion_job?.status || ""));
    return (_, v) => e.state.deleting_at ? (c(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = _e(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = _e(() => {
      }, ["stop"]))
    }, [
      o.value ? (c(), f(ee, { key: 0 }, [
        k("span", null, [
          v[3] || (v[3] = Z("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (c(), f("span", bt, ": " + z(e.state.deletion_job.last_error), 1)) : h("", !0)
        ]),
        D(a(Y), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = _e((r) => _.$emit("retry"), ["stop"]))
        })
      ], 64)) : (c(), f(ee, { key: 1 }, [
        D(a(Je), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = k("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : h("", !0);
  }
});
function _t(e, s, o, _) {
  const v = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function E(j, w) {
    const g = e.value.find((T) => s(T) === j), d = r.get(j), b = w?.job_id || d?.state.deletion_job_id || g?.deletion_job_id, L = d ? d.state.deletion_job_id : g?.deleting_at ? g.deletion_job_id : void 0;
    if ((d || g?.deleting_at) && b === L || b && d?.superseded.has(b)) return;
    const S = {
      deleting_at: d?.state.deleting_at || g?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: b
    }, P = new Set(d?.superseded);
    for (const T of [d?.state.deletion_job_id, g?.deletion_job_id])
      T && T !== b && P.add(T);
    r.set(j, { state: S, superseded: P }), g && (Object.assign(g, S), g.deletion_job = void 0);
  }
  const N = we(() => e.value, (j, w = []) => {
    const g = j.filter((d) => !v.has(s(d)));
    for (const d of w)
      v.has(s(d)) || g.some((b) => s(b) === s(d)) || (o?.(s(d)), d.deleting_at && _?.(s(d)));
    if (g.length !== j.length) {
      e.value = g;
      return;
    }
    for (const d of j) {
      d.deleting_at && d.deletion_job === void 0 && !w.includes(d) && (d.deletion_job = null);
      const b = r.get(s(d));
      if (b) {
        const S = d.deletion_job_id;
        d.deleting_at && S && S !== b.state.deletion_job_id && !b.superseded.has(S) && (b.state.deletion_job_id && b.superseded.add(b.state.deletion_job_id), b.state.deletion_job_id = S), S !== b.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, b.state);
      }
      const L = w.find((S) => s(S) === s(d));
      d.deletion_job === void 0 && L?.deletion_job_id === d.deletion_job_id && (d.deletion_job = L?.deletion_job);
    }
  }, { immediate: !0 }), R = We("@message", (j) => {
    const w = lt(j);
    if (!w) return;
    const g = e.value.find((d) => s(d) === w.component_id);
    w.event === "component.deleted" ? (g && !v.has(w.component_id) && (o?.(w.component_id), _?.(w.component_id)), v.add(w.component_id), r.delete(w.component_id), e.value = e.value.filter((d) => s(d) !== w.component_id)) : g && E(w.component_id, { job_id: w.deletion_job_id });
  });
  return $e(() => {
    N(), typeof R == "function" && R();
  }), { acceptDeletion: E };
}
var wt = `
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
`, xt = {
  root: function(s) {
    var o = s.props;
    return ["p-tag p-component", {
      "p-tag-info": o.severity === "info",
      "p-tag-success": o.severity === "success",
      "p-tag-warn": o.severity === "warn",
      "p-tag-danger": o.severity === "danger",
      "p-tag-secondary": o.severity === "secondary",
      "p-tag-contrast": o.severity === "contrast",
      "p-tag-rounded": o.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, St = qe.extend({
  name: "tag",
  style: wt,
  classes: xt
}), $t = {
  name: "BaseTag",
  extends: Ve,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: St,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function xe(e) {
  "@babel/helpers - typeof";
  return xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(s) {
    return typeof s;
  } : function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, xe(e);
}
function Ct(e, s, o) {
  return (s = Et(s)) in e ? Object.defineProperty(e, s, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[s] = o, e;
}
function Et(e) {
  var s = jt(e, "string");
  return xe(s) == "symbol" ? s : s + "";
}
function jt(e, s) {
  if (xe(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var _ = o.call(e, s);
    if (xe(_) != "object") return _;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Pe = {
  name: "Tag",
  extends: $t,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Qe(Ct({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Dt = ["data-p"];
function Mt(e, s, o, _, v, r) {
  return c(), f("span", ue({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (c(), K(et(e.$slots.icon), ue({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (c(), f("span", ue({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : h("", !0), e.value != null || e.$slots.default ? Re(e.$slots, "default", {
    key: 2
  }, function() {
    return [k("span", ue({
      class: e.cx("label")
    }, e.ptm("label")), z(e.value), 17)];
  }) : h("", !0)], 16, Dt);
}
Pe.render = Mt;
const Lt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Pt = {
  key: 0,
  "aria-hidden": "true"
}, Ot = { class: "kx-header-stat" }, Rt = { class: "kx-header-stat-label" }, At = /* @__PURE__ */ Se({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (s, o) => e.items.length ? (c(), f("span", Lt, [
      (c(!0), f(ee, null, Ee(e.items, (_, v) => (c(), f(ee, { key: v }, [
        v ? (c(), f("span", Pt, " · ")) : h("", !0),
        k("span", Ot, [
          _.icon ? (c(), K(a(O), {
            key: 0,
            icon: _.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : h("", !0),
          k("span", Rt, z(_.value.toLocaleString()) + " " + z(_.label), 1)
        ])
      ], 64))), 128))
    ])) : h("", !0);
  }
}), Nt = 2e3;
function Ie(e) {
  const s = e.margin ?? 8, o = e.gap ?? 4, _ = Math.max(0, e.viewportWidth), v = Math.max(0, e.viewportHeight), r = Math.max(0, _ - s * 2), E = Math.min(Math.max(0, e.requestedWidth), r), N = e.align === "right" ? e.anchor.right - E : e.anchor.left, R = Math.max(s, Math.min(N, _ - s - E)), j = Math.max(0, v - e.anchor.bottom - o - s), w = Math.max(0, e.anchor.top - o - s), g = j < e.requestedMaxHeight && w > j ? "above" : "below", d = g === "above" ? w : j, b = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), d)), L = Math.min(Math.max(0, e.panelHeight ?? b), b), S = g === "above" ? e.anchor.top - o - L : e.anchor.bottom + o, P = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(R - P.left),
    width: Math.round(E),
    maxHeight: b,
    side: g,
    top: Math.round(S - P.top)
  };
}
const Tt = /* @__PURE__ */ Se({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Nt }
  },
  emits: ["update:open"],
  setup(e, { emit: s }) {
    const o = e, _ = s, v = M(null), r = M({ position: "fixed", visibility: "hidden" });
    function E() {
      const S = o.anchor, P = v.value;
      if (!S || !P) return;
      const T = S.getBoundingClientRect(), H = o.width === "anchor" ? Math.max(o.minWidth, T.width) : Math.max(o.minWidth, o.width), B = {
        anchor: T,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: H,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, G = Ie(B);
      Object.assign(P.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${G.width}px`,
        maxHeight: `${G.maxHeight}px`,
        visibility: "hidden"
      });
      const U = P.getBoundingClientRect(), F = Ie({
        ...B,
        containingBlockOrigin: { left: U.left, top: U.top },
        panelHeight: U.height
      }), Q = {
        position: "fixed",
        left: `${F.left}px`,
        top: `${F.top}px`,
        width: `${F.width}px`,
        maxHeight: `${F.maxHeight}px`,
        "--anchored-panel-available-height": `${F.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      r.value = Q;
    }
    let N = null, R = !1;
    function j() {
      R || !o.open || (R = !0, requestAnimationFrame(() => {
        R = !1, o.open && E();
      }));
    }
    function w() {
      typeof ResizeObserver > "u" || (N = new ResizeObserver(j), v.value && N.observe(v.value), o.anchor && N.observe(o.anchor));
    }
    function g() {
      N?.disconnect(), N = null, R = !1;
    }
    we(() => o.open, async (S) => {
      g(), S && (r.value = { position: "fixed", visibility: "hidden" }, await Le(), E(), w());
    }, { immediate: !0 });
    function d(S) {
      if (!o.open) return;
      const P = S.composedPath();
      v.value && P.includes(v.value) || o.anchor && P.includes(o.anchor) || _("update:open", !1);
    }
    function b(S) {
      !o.open || S.key !== "Escape" || (S.preventDefault(), S.stopImmediatePropagation(), _("update:open", !1));
    }
    function L() {
      o.open && E();
    }
    return document.addEventListener("click", d), document.addEventListener("keydown", b, !0), window.addEventListener("resize", L), window.addEventListener("scroll", L, !0), $e(() => {
      g(), document.removeEventListener("click", d), document.removeEventListener("keydown", b, !0), window.removeEventListener("resize", L), window.removeEventListener("scroll", L, !0);
    }), (S, P) => e.open ? (c(), f("div", {
      key: 0,
      ref_key: "panel",
      ref: v,
      class: "anchored-panel",
      style: tt(r.value)
    }, [
      Re(S.$slots, "default")
    ], 4)) : h("", !0);
  }
}), zt = /* @__PURE__ */ Se({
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
  setup(e, { emit: s }) {
    const o = e, _ = s, v = pe(
      () => o.variant === "danger" ? "danger" : o.variant === "primary" ? void 0 : "secondary"
    );
    return (r, E) => (c(), K(a(Y), {
      type: e.type,
      severity: v.value,
      outlined: e.variant === "ghost",
      loading: e.loading,
      disabled: e.disabled || e.loading,
      size: e.small ? "small" : void 0,
      onClick: E[0] || (E[0] = (N) => _("click"))
    }, {
      default: V(() => [
        e.icon && !e.loading ? (c(), K(a(O), {
          key: 0,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        Re(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
function Ht() {
  let e = 0;
  return () => {
    const s = ++e;
    return () => s === e;
  };
}
const Ae = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, Be = Object.keys(Ae), Oe = [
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
function je(e, s) {
  const o = { ...e, stat_items: s?.stat_items };
  for (const _ of Oe) {
    const v = s?.[_];
    v === void 0 ? delete o[_] : o[_] = v;
  }
  return o;
}
const Ke = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function It({ detail: e }) {
  const s = M(!1), o = M(""), _ = M(""), v = M(!1), r = M(""), E = M([]), N = M(""), R = M([]), j = M([]), w = M("");
  let g = !0;
  const d = Ht();
  let b = !1, L = !1, S = 0, P = !1;
  const T = /* @__PURE__ */ new Set(), H = pe(() => {
    const n = N.value.trim().toLowerCase();
    return n ? E.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : E.value;
  });
  function B(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function G() {
    if (!g) return !1;
    const n = d();
    S++, s.value = !0, o.value = "", _.value = "", r.value = "";
    try {
      const { data: t } = await W.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const m = t?.error || "failed to load knowledge bases";
        if (B(m))
          return n() && g && (r.value = Ke), !1;
        throw new Error(m);
      }
      return n() && g && (E.value = t.items || [], v.value = !0), !0;
    } catch (t) {
      const m = le(t, "could not load knowledge bases");
      return n() && g && (B(m) ? r.value = Ke : _.value = m), !1;
    } finally {
      n() && (s.value = !1, g && L && !b && $(), T.size && re());
    }
  }
  async function U() {
    try {
      const { data: n } = await W.get("/api/v1/knowledge/models");
      R.value = n?.success ? n.models || [] : [];
    } catch {
      R.value = [];
    }
  }
  async function F() {
    try {
      const { data: n } = await W.get("/api/v1/knowledge/engines");
      j.value = n?.success ? n.engines || [] : [];
    } catch {
      j.value = [];
    }
  }
  function Q(n) {
    return j.value.find((t) => t.kb_type === n);
  }
  async function ce() {
    w.value = "";
    try {
      const [n, t] = await Promise.all([
        W.get("/api/v1/knowledge/engines"),
        W.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      j.value = n.data.engines || [], R.value = t.data.models || [];
    } catch (n) {
      j.value = [], R.value = [], w.value = le(n, "Could not load knowledge engines.");
    }
  }
  function te(n) {
    return !!n && typeof n == "object" && !Array.isArray(n);
  }
  function fe(n) {
    if (te(n)) return n;
    if (!(typeof n != "string" || !n))
      try {
        const t = JSON.parse(n);
        return te(t) ? t : void 0;
      } catch {
        return;
      }
  }
  function ne(n, t) {
    if (!t) return;
    let m = n;
    for (const y of t.split(".")) {
      if (!te(m)) return;
      m = m[y];
    }
    return m;
  }
  function oe(n, t) {
    if (!Array.isArray(t)) return [];
    const m = [];
    for (const y of t) {
      const A = ne(n, y.path), x = typeof A == "number" ? A : Number(A || 0);
      x < (y.min ?? 0) || m.push({ icon: y.icon, value: x, label: String(x === 1 ? y.singular : y.plural) });
    }
    return m;
  }
  function X(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function q(n, t) {
    return Be.some((m) => X(n, m)) ? !0 : Array.isArray(t) ? t.some((m) => {
      const y = m.path || "";
      return y !== "" && X(n, y.split(".")[0]);
    }) : !1;
  }
  function ve(n, t, m) {
    const y = String(t.kb_type || m || ""), A = Q(y), x = {
      kb_type: y || m,
      badge: A?.badge
    };
    for (const ae of Be) {
      const ye = t[ae];
      X(t, ae) && typeof ye == "number" && (x[ae] = ye);
    }
    return (q(t, A?.stats_spec) || X(t, "kb_type")) && (x.stat_items = oe({ ...n, ...t }, A?.stats_spec)), x;
  }
  function ge(n, t, m = []) {
    const y = {};
    typeof t.title == "string" && (y.name = t.title), typeof t.comment == "string" && (y.description = t.comment), typeof t.icon == "string" && (y.icon = t.icon), typeof t.status == "string" && (y.status = t.status), typeof t.auto_summary == "string" && (y.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (y.auto_description = t.auto_description), typeof t.kb_type == "string" && (y.kb_type = t.kb_type), n.stats_from_store || Object.assign(y, ve(n, t, y.kb_type || n.kb_type));
    const A = { ...n, ...y };
    for (const x of m) {
      const ae = x === "title" ? "name" : x;
      n.stats_from_store && Oe.some((ye) => ye === ae) || delete A[ae];
    }
    return A;
  }
  const se = M(null);
  function ie(n, t) {
    const m = fe(t.meta) || {}, y = t.deleted || [], A = E.value.find((x) => x.id === n && x.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    A?.stats_from_store && (Oe.some((x) => X(m, x) || y.includes(x)) || q(m, Q(A.kb_type || "")?.stats_spec)) && (T.add(n), re()), E.value = E.value.map((x) => x.id === n ? ge(x, m, y) : x), e.value?.id === n && (e.value = ge(e.value, m, y));
  }
  async function re() {
    if (!(P || s.value || !g || !T.size)) {
      P = !0;
      try {
        for (await Promise.resolve(); g && !s.value && T.size; ) {
          const n = [...T].slice(0, 100);
          for (const x of n) T.delete(x);
          const t = S, { data: m } = await W.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!g) return;
          if (t !== S) {
            for (const x of n) T.add(x);
            continue;
          }
          if (!m?.success) continue;
          const y = new Map(
            (m.items || []).map((x) => [x.id, x])
          ), A = new Set(n);
          E.value = E.value.map((x) => x.stats_from_store && A.has(x.id) ? je(x, y.get(x.id)) : x), e.value?.stats_from_store && A.has(e.value.id) && (e.value = je(e.value, y.get(e.value.id)));
        }
      } catch {
      } finally {
        P = !1, T.size && re();
      }
    }
  }
  function p() {
    g = !1, L = !1, T.clear(), C?.(), se.value?.(), se.value = null;
  }
  async function $() {
    if (g) {
      if (b || s.value) {
        L = !0;
        return;
      }
      b = !0;
      try {
        do
          L = !1, await G();
        while (g && L);
      } finally {
        b = !1;
      }
    }
  }
  const C = We("@message", (n) => {
    const t = ct(n, void 0, Ae);
    if (!t) return;
    const m = E.value.some((y) => y.id === t.component_id);
    (m || e.value?.id === t.component_id) && ie(t.component_id, t), !m && typeof t.meta.kb_type == "string" && t.meta.kb_type && $();
  });
  return $e(p), {
    loading: s,
    error: o,
    catalogError: _,
    catalogLoaded: v,
    notice: r,
    kbs: E,
    query: N,
    filtered: H,
    models: R,
    engines: j,
    dialogLoadError: w,
    load: G,
    loadModels: U,
    loadEngines: F,
    engineFor: Q,
    loadDialogCatalog: ce,
    detailUnsub: se,
    applyComponentMetaEvent: ie,
    clearComponentSubscriptions: p
  };
}
function Bt({ detail: e, detailUnsub: s, kbs: o, engines: _, engineFor: v, applyComponentMetaEvent: r, route: E, navigate: N, loadEngines: R }) {
  const j = M(!1), w = M(""), g = M(null);
  let d = null, b = 0, L = 0;
  const S = pe(() => e.value ? v(e.value.kb_type || "")?.manage_ui_id : void 0), P = pe(() => (e.value ? v(e.value.kb_type || "")?.manage_views : void 0) || []), T = pe(() => P.value.length > 1), H = M(""), B = M("");
  let G = !1, U = 0;
  function F() {
    const p = e.value?.kb_type;
    return p ? `kx:kb:detail-view:${p}` : null;
  }
  we(P, (p) => {
    if (!p.length) {
      H.value = "";
      return;
    }
    const $ = p.map((t) => t.id);
    let C = "";
    try {
      const t = F();
      C = t && localStorage.getItem(t) || "";
    } catch {
    }
    const n = $.includes(C) ? C : $[0];
    n !== H.value && (H.value = n);
  }, { immediate: !0 });
  function Q() {
    const p = { kb_id: e.value?.id, route: B.value };
    return H.value && (p.view = H.value), JSON.stringify(p);
  }
  function ce(p) {
    if (p !== H.value) {
      H.value = p;
      try {
        const $ = F();
        $ && localStorage.setItem($, p);
      } catch {
      }
      try {
        d?.setAttribute("config", Q());
      } catch {
      }
    }
  }
  function te(p) {
    p.stopPropagation();
    const $ = e.value?.id;
    if (!$ || G) return;
    const C = typeof p.detail == "string" ? p.detail : p.detail?.path ?? p.detail?.route ?? "", n = String(C || "").replace(/^\/+/, "");
    B.value = n, X(n ? `${$}/${n}` : $);
  }
  function fe(p) {
    p.stopPropagation();
  }
  function ne(p = !0) {
    p && L++, d && (d.removeEventListener("kb-changed", fe), d.removeEventListener("navigate", te), d.remove(), d = null);
  }
  async function oe() {
    const p = ++L;
    ne(!1);
    const $ = S.value, C = g.value, n = e.value?.id;
    if (!$ || !C || !n) return;
    try {
      await Ue($, { timeoutMs: 8e3 });
    } catch {
    }
    if (p !== L || e.value?.id !== n || S.value !== $ || g.value !== C) return;
    C.replaceChildren();
    const t = document.createElement($);
    try {
      t.setAttribute("config", Q());
    } catch {
    }
    t.addEventListener("kb-changed", fe), t.addEventListener("navigate", te), C.appendChild(t), d = t;
  }
  function X(p) {
    G || N(p);
  }
  function q(p, $) {
    return b === p && e.value?.id === $;
  }
  async function ve(p, $ = !0) {
    const C = ++b, n = p.id;
    e.value = { ...p }, s.value?.(), s.value = n ? dt(n, (t) => r(n, t), Ae) : null, w.value = "", j.value = !0, ne(), $ && X(n);
    try {
      const { data: t } = await W.get(`/api/v1/knowledge/${n}`);
      if (!q(C, n)) return;
      if (t?.success) {
        const m = { ...e.value, ...t };
        e.value = t.stats_from_store ? je(m, t) : m;
      } else w.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!q(C, n)) return;
      w.value = le(t, "could not load knowledge base");
    } finally {
      q(C, n) && (j.value = !1);
    }
    q(C, n) && (_.value.length || await R(), q(C, n) && (await Le(), q(C, n) && await oe()));
  }
  async function ge() {
    const p = e.value?.id;
    if (!p) return;
    const $ = ++b;
    w.value = "";
    try {
      const { data: C } = await W.get(`/api/v1/knowledge/${p}`);
      if (!q($, p)) return;
      if (C?.success) {
        const n = { ...e.value, ...C };
        e.value = C.stats_from_store ? je(n, C) : n;
      } else w.value = C?.error || "could not load knowledge base";
    } catch (C) {
      if (!q($, p)) return;
      w.value = le(C, "could not load knowledge base");
    }
    if (q($, p) && (await Le(), !!q($, p)))
      try {
        d?.setAttribute("config", Q());
      } catch {
      }
  }
  function se() {
    const p = e.value?.id;
    if (!p || !B.value) {
      ie();
      return;
    }
    N({ path: p, back: { within: p } });
  }
  function ie(p = !0) {
    b++, ne(), s.value?.(), s.value = null, e.value = null, B.value = "", p && X("");
  }
  async function re(p) {
    const $ = ++U, C = String(p || "").split("/").filter(Boolean), n = C[0] || "", t = C.slice(1).join("/");
    G = !0;
    try {
      if ($ !== U) return;
      if (!n)
        e.value && ie(!1);
      else if (e.value?.id !== n) {
        B.value = t;
        const m = o.value.find((y) => y.id === n);
        if (await ve(m || { id: n }, !1), $ !== U) return;
      } else if (t !== B.value) {
        B.value = t;
        try {
          d?.setAttribute("config", Q());
        } catch {
        }
      }
    } finally {
      $ === U && (G = !1);
    }
  }
  return we(E, (p) => {
    re(p);
  }), $e(() => {
    ne(), s.value?.(), s.value = null;
  }), {
    detailLoading: j,
    detailError: w,
    detailHost: g,
    detailManageTag: S,
    detailViews: P,
    detailHasViews: T,
    detailView: H,
    innerRoute: B,
    setDetailView: ce,
    openDetail: ve,
    refreshOpenDetail: ge,
    closeDetail: ie,
    backDetail: se,
    applyRoute: re,
    pushRoute: X,
    unmountDetailWc: ne
  };
}
const Kt = "create";
function qt(e, s, o) {
  return [
    e.replace(/\/$/, ""),
    Kt,
    encodeURIComponent(s),
    encodeURIComponent(JSON.stringify(o))
  ].join("/");
}
async function Vt(e) {
  const [s, o] = await Promise.all([
    W.get("/api/v1/automations/types"),
    W.get("/api/v1/nav/list")
  ]), _ = s.data?.types ?? [], v = o.data?.items ?? [], r = _.find((N) => N.installable && N.component?.create?.preset === "data-sync"), E = v.find((N) => N.route_name === "automations");
  if (!(!r || !E?.path))
    return qt(E.path, r.id, {
      sink_port: "kickside.knowledge.sink:kb_upload",
      sink_config: { kb_id: e }
    });
}
const Wt = { class: "kx" }, Ut = { class: "kx-head" }, Jt = { class: "kx-head-icon" }, Yt = { class: "kx-head-actions" }, Gt = {
  key: 0,
  class: "kx-count-muted"
}, Ft = { class: "kx-search kx-search-bar" }, Qt = {
  key: 0,
  class: "kx-err"
}, Xt = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Zt = {
  key: 2,
  class: "kx-notice"
}, en = { class: "kx-body" }, tn = {
  key: 0,
  class: "kx-loading"
}, nn = {
  key: 2,
  class: "kx-empty"
}, an = { class: "kx-empty-ico" }, on = {
  key: 3,
  class: "kx-empty"
}, sn = {
  key: 4,
  class: "kx-grid"
}, rn = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, ln = { class: "kx-card-head" }, cn = { class: "kx-ficon" }, dn = { class: "kx-card-id" }, un = ["title", "aria-label", "disabled", "onClick"], pn = {
  key: 0,
  class: "kx-sub"
}, fn = {
  key: 1,
  class: "kx-card-meta"
}, vn = { class: "kx-card-actions" }, gn = { class: "kx-card-desc" }, yn = {
  key: 2,
  class: "kx-stats"
}, mn = ["title", "aria-label"], hn = { class: "kx-bar" }, bn = { class: "kx-bar-l" }, kn = ["title"], _n = {
  key: 0,
  class: "kx-sub"
}, wn = { class: "kx-summary-pop-h" }, xn = {
  key: 0,
  class: "kx-summary-pop-sum"
}, Sn = {
  key: 1,
  class: "kx-summary-pop-desc"
}, $n = { class: "kx-bar-r" }, Cn = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, En = ["aria-selected", "onClick"], jn = {
  key: 0,
  class: "kx-err"
}, Dn = {
  key: 0,
  class: "kx-loading"
}, Mn = {
  key: 0,
  class: "kx-detail-meta"
}, Ln = {
  key: 0,
  class: "kx-detail-desc"
}, Pn = { class: "kx-stats" }, On = {
  key: 0,
  class: "kx-stat"
}, de = 2, ke = 4, Ce = 8, Rn = /* @__PURE__ */ Se({
  __name: "knowledge",
  setup(e) {
    const s = (u) => (u ?? 0).toLocaleString();
    function o(u, l) {
      return ((u.access_level ?? 0) & l) !== 0;
    }
    function _(u) {
      return typeof u.access_level == "number" && !o(u, de | ke | Ce);
    }
    function v(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const r = M(null), E = It({ detail: r }), {
      loading: N,
      error: R,
      catalogError: j,
      catalogLoaded: w,
      notice: g,
      kbs: d,
      query: b,
      filtered: L,
      models: S,
      engines: P,
      dialogLoadError: T,
      load: H,
      loadEngines: B,
      engineFor: G,
      loadDialogCatalog: U,
      detailUnsub: F,
      applyComponentMetaEvent: Q
    } = E, ce = ut(), te = pt(), fe = Bt({
      detail: r,
      detailUnsub: F,
      kbs: d,
      engines: P,
      engineFor: G,
      applyComponentMetaEvent: Q,
      route: pe(() => ce.value.route),
      navigate: (u) => te("navigate", u),
      loadEngines: B
    }), {
      detailLoading: ne,
      detailError: oe,
      detailHost: X,
      detailManageTag: q,
      detailViews: ve,
      detailHasViews: ge,
      detailView: se,
      setDetailView: ie,
      openDetail: re,
      refreshOpenDetail: p,
      closeDetail: $,
      backDetail: C,
      applyRoute: n
    } = fe;
    function t(u) {
      r.value ? oe.value = u : R.value = u;
    }
    async function m(u) {
      try {
        const l = await Vt(u.id);
        if (r.value?.id !== u.id || !o(r.value, de)) return;
        l ? te("navigate", l) : t("Data Sync is unavailable.");
      } catch (l) {
        r.value?.id === u.id && t(le(l, "Could not open Data Sync."));
      }
    }
    const y = M(!1), A = M(null);
    async function x() {
      A.value = null, await U(), y.value = !0;
    }
    async function ae(u) {
      if (o(u, de)) {
        R.value = "", oe.value = "", T.value = "", P.value.length || await B();
        try {
          const { data: l } = await W.get(`/api/v1/knowledge/${u.id}`);
          if (!l?.success) throw new Error(l?.error || "could not load knowledge base settings");
          if (!o(l, de)) {
            await H(), r.value?.id === u.id && (r.value = { ...r.value, access_level: l.access_level }), t("You no longer have permission to edit this knowledge base.");
            return;
          }
          A.value = {
            id: u.id,
            name: l.name ?? u.name,
            description: l.description ?? u.description,
            icon: l.icon ?? u.icon,
            kb_type: l.kb_type ?? u.kb_type,
            embedding_model: l.embedding_model,
            config: l.config && typeof l.config == "object" ? l.config : {}
          }, y.value = !0;
        } catch (l) {
          A.value = null, y.value = !1, t(le(l, "could not load knowledge base settings"));
        }
      }
    }
    async function ye() {
      y.value = !1;
      const u = r.value?.id;
      if (await H(), u && A.value && A.value.id === u)
        try {
          const { data: l } = await W.get(`/api/v1/knowledge/${u}`);
          l?.success && r.value && r.value.id === u && (r.value = { ...r.value, ...l });
        } catch {
        }
      A.value = null;
    }
    async function De(u) {
      if (!(!o(u, ke) || !await rt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), R.value = "";
        try {
          const { data: i } = await W.delete(`/api/v1/knowledge/${u.id}`);
          if (!i?.success) throw new Error(i?.error || "delete failed");
          Ge(u.id, i), r.value?.id === u.id && $(), await H();
        } catch (i) {
          t(le(i, "delete failed"));
        }
      }
    }
    const me = M(!1), Me = M(null), he = M(null);
    function Ne(u) {
      o(u, Ce) && (Me.value = u, me.value = !0);
    }
    function Te() {
      me.value = !1, Me.value = null;
    }
    const be = M(!1), ze = M(null);
    function He(u) {
      u.key === "Escape" && me.value && Te();
    }
    nt(() => {
      window.addEventListener("keydown", He);
    }), $e(() => {
      window.removeEventListener("keydown", He);
    });
    async function Ye() {
      const u = Me.value;
      if (!he.value || !u) return;
      if (he.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Ue("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const l = document.createElement("kickside-share");
      l.setAttribute("config", JSON.stringify({
        resource_id: u.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(u.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(u.id)}`,
        title: u.name || ""
      })), l.style.display = "block", l.addEventListener("close", Te), he.value.appendChild(l);
    }
    we([me, he], async () => {
      me.value && he.value && await Ye();
    }), Xe(async () => {
      try {
        await Promise.all([H(), B(), p()]), !r.value && ce.value.route && await n(ce.value.route);
      } catch (u) {
        R.value = le(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Ge } = _t(d, (u) => u.id, (u) => {
      r.value?.id === u && $();
    }, H);
    return (u, l) => (c(), f("div", Wt, [
      r.value ? (c(), f(ee, { key: 1 }, [
        k("div", hn, [
          k("div", bn, [
            D(zt, {
              class: "kx-back",
              variant: "ghost",
              small: "",
              icon: "tabler:arrow-left",
              onClick: l[1] || (l[1] = (i) => a(C)())
            }, {
              default: V(() => [...l[16] || (l[16] = [
                Z("Back", -1)
              ])]),
              _: 1
            }),
            k("h1", {
              class: "kx-title",
              title: r.value.name || "(untitled)"
            }, z(r.value.name || "(untitled)"), 9, kn),
            _(r.value) ? (c(), f("span", _n, "Read only")) : h("", !0),
            r.value.badge ? (c(), K(a(Pe), {
              key: 1,
              severity: v(r.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: V(() => [
                D(a(O), {
                  icon: r.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Z(z(r.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : h("", !0),
            D(At, {
              items: r.value.stat_items || []
            }, null, 8, ["items"]),
            r.value.auto_summary || r.value.auto_description ? (c(), f("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: ze,
              class: "kx-summary"
            }, [
              D(a(Y), {
                severity: "secondary",
                outlined: "",
                class: J(["kx-summary-btn", { on: be.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": be.value,
                onClick: l[2] || (l[2] = _e((i) => be.value = !be.value, ["stop"]))
              }, {
                icon: V(({ class: i }) => [
                  D(a(O), {
                    icon: "tabler:sparkles",
                    class: J(i),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              D(Tt, {
                open: be.value,
                "onUpdate:open": l[4] || (l[4] = (i) => be.value = i),
                anchor: ze.value,
                width: 340
              }, {
                default: V(() => [
                  k("div", {
                    class: "kx-summary-pop",
                    onClick: l[3] || (l[3] = _e(() => {
                    }, ["stop"]))
                  }, [
                    k("div", wn, [
                      D(a(O), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      l[17] || (l[17] = k("span", null, "About this knowledge base", -1))
                    ]),
                    r.value.auto_summary ? (c(), f("p", xn, z(r.value.auto_summary), 1)) : h("", !0),
                    r.value.auto_description ? (c(), f("p", Sn, z(r.value.auto_description), 1)) : h("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : h("", !0)
          ]),
          k("div", $n, [
            a(ge) ? (c(), f("div", Cn, [
              (c(!0), f(ee, null, Ee(a(ve), (i) => (c(), f("button", {
                key: i.id,
                class: J(["kx-viewseg-btn", { on: a(se) === i.id }]),
                role: "tab",
                "aria-selected": a(se) === i.id,
                onClick: (I) => a(ie)(i.id)
              }, [
                i.icon ? (c(), K(a(O), {
                  key: 0,
                  icon: i.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : h("", !0),
                Z(" " + z(i.label), 1)
              ], 10, En))), 128))
            ])) : h("", !0),
            o(r.value, de) ? (c(), K(a(Y), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: l[5] || (l[5] = (i) => ae(r.value))
            }, {
              icon: V(({ class: i }) => [
                D(a(O), {
                  icon: "tabler:pencil",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            o(r.value, Ce) ? (c(), K(a(Y), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: l[6] || (l[6] = (i) => Ne(r.value))
            }, {
              icon: V(({ class: i }) => [
                D(a(O), {
                  icon: "tabler:share",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            o(r.value, de) ? (c(), K(a(Y), {
              key: 3,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Sync from an app",
              onClick: l[7] || (l[7] = (i) => m(r.value))
            }, {
              icon: V(({ class: i }) => [
                D(a(O), {
                  icon: "tabler:refresh",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0),
            o(r.value, ke) ? (c(), K(a(Y), {
              key: 4,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: l[8] || (l[8] = (i) => De(r.value))
            }, {
              icon: V(({ class: i }) => [
                D(a(O), {
                  icon: "tabler:trash",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0)
          ])
        ]),
        a(oe) ? (c(), f("div", jn, z(a(oe)), 1)) : h("", !0),
        k("div", {
          class: J(["kx-body", { "kx-body-bleed": a(q) }])
        }, [
          a(ne) ? (c(), f("div", Dn, [
            D(a(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[18] || (l[18] = Z(" Loading… ", -1))
          ])) : (c(), f(ee, { key: 1 }, [
            a(q) ? h("", !0) : (c(), f("div", Mn, [
              r.value.description ? (c(), f("div", Ln, z(r.value.description), 1)) : h("", !0),
              k("div", Pn, [
                r.value.embedding_model ? (c(), f("span", On, [
                  D(a(O), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  Z(z(r.value.embedding_model), 1)
                ])) : h("", !0)
              ])
            ])),
            k("div", {
              ref_key: "detailHost",
              ref: X,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (c(), f(ee, { key: 0 }, [
        k("header", Ut, [
          k("div", Jt, [
            D(a(O), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          l[10] || (l[10] = k("div", { class: "kx-head-text" }, [
            k("h1", { class: "kx-head-title" }, "Knowledge"),
            k("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          k("div", Yt, [
            a(w) ? (c(), f("span", Gt, z(a(d).length) + " knowledge base" + z(a(d).length !== 1 ? "s" : ""), 1)) : h("", !0),
            k("div", Ft, [
              D(a(O), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              at(k("input", {
                "onUpdate:modelValue": l[0] || (l[0] = (i) => ot(b) ? b.value = i : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search",
                "aria-label": "Search knowledge bases"
              }, null, 512), [
                [st, a(b)]
              ])
            ]),
            a(d).length ? (c(), K(a(Y), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: x
            }, {
              icon: V(({ class: i }) => [
                D(a(O), {
                  icon: "tabler:plus",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : h("", !0)
          ])
        ]),
        a(R) ? (c(), f("div", Qt, z(a(R)), 1)) : h("", !0),
        a(j) ? (c(), f("div", Xt, z(a(j)), 1)) : h("", !0),
        a(g) ? (c(), f("div", Zt, [
          D(a(O), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          l[11] || (l[11] = k("span", null, [
            k("strong", null, "No knowledge engine installed."),
            Z(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : h("", !0),
        k("div", en, [
          a(N) && !a(d).length ? (c(), f("div", tn, [
            D(a(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[12] || (l[12] = Z(" Loading… ", -1))
          ])) : a(j) ? (c(), K(a(Y), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: a(H)
          }, null, 8, ["onClick"])) : a(w) && !a(g) && !a(d).length ? (c(), f("div", nn, [
            k("div", an, [
              D(a(O), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            l[13] || (l[13] = k("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            l[14] || (l[14] = k("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            D(a(Y), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: x
            }, {
              icon: V(({ class: i }) => [
                D(a(O), {
                  icon: "tabler:plus",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : h("", !0),
          a(d).length && !a(L).length ? (c(), f("div", on, [...l[15] || (l[15] = [
            k("div", { class: "kx-empty-title" }, "No matches", -1),
            k("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : a(L).length ? (c(), f("div", sn, [
            (c(!0), f(ee, null, Ee(a(L), (i) => (c(), f("div", {
              key: i.id,
              class: "kx-card"
            }, [
              o(i, ke) ? (c(), K(kt, {
                key: 0,
                state: i,
                onRetry: (I) => De(i)
              }, null, 8, ["state", "onRetry"])) : i.deleting_at ? (c(), f("span", rn, "Deletion requested")) : h("", !0),
              k("div", ln, [
                k("span", cn, [
                  D(a(O), {
                    icon: i.icon || i.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                k("div", dn, [
                  k("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: i.name || "(untitled)",
                    "aria-label": `Open ${i.name || "knowledge base"}`,
                    disabled: !!i.deleting_at,
                    onClick: (I) => a(re)(i)
                  }, z(i.name || "(untitled)"), 9, un),
                  _(i) ? (c(), f("span", pn, "Read only")) : h("", !0),
                  i.badge ? (c(), f("div", fn, [
                    D(a(Pe), {
                      severity: v(i.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: V(() => [
                        D(a(O), {
                          icon: i.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        Z(z(i.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : h("", !0)
                ]),
                k("div", vn, [
                  o(i, de) ? (c(), K(a(Y), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${i.name}`,
                    onClick: (I) => !i.deleting_at && ae(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: I }) => [
                      D(a(O), {
                        icon: "tabler:pencil",
                        class: J(I),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0),
                  o(i, Ce) ? (c(), K(a(Y), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${i.name}`,
                    onClick: (I) => Ne(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: I }) => [
                      D(a(O), {
                        icon: "tabler:share",
                        class: J(I),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0),
                  o(i, ke) ? (c(), K(a(Y), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${i.name}`,
                    onClick: (I) => De(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: V(({ class: I }) => [
                      D(a(O), {
                        icon: "tabler:trash",
                        class: J(I),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : h("", !0)
                ])
              ]),
              k("div", gn, z(i.description || "No description"), 1),
              i.stat_items && i.stat_items.length ? (c(), f("div", yn, [
                (c(!0), f(ee, null, Ee(i.stat_items, (I, Fe) => (c(), f("span", {
                  key: Fe,
                  class: "kx-stat",
                  title: `${s(I.value)} ${I.label}`,
                  "aria-label": `${s(I.value)} ${I.label}`
                }, [
                  I.icon ? (c(), K(a(O), {
                    key: 0,
                    icon: I.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : h("", !0),
                  Z(z(s(I.value)), 1)
                ], 8, mn))), 128))
              ])) : h("", !0)
            ]))), 128))
          ])) : h("", !0)
        ])
      ], 64)),
      D(it, {
        open: y.value,
        api: a(W),
        engines: a(P),
        models: a(S),
        target: A.value,
        "load-error": a(T),
        onRetry: a(U),
        onClose: l[9] || (l[9] = (i) => y.value = !1),
        onSaved: ye
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      me.value ? (c(), f("div", {
        key: 2,
        ref_key: "shareHost",
        ref: he
      }, null, 512)) : h("", !0)
    ]));
  }
}), Bn = {
  rootComponent: Rn,
  plugins: [Ze]
};
export {
  Bn as mountConfig
};
//# sourceMappingURL=lazy-mount-C7UTFk5L.js.map
