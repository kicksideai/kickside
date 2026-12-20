import { B as Ve, s as Ue, f as Ze, u as et, P as tt } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as d, createElementBlock as g, mergeProps as ue, createElementVNode as k, defineComponent as $e, computed as he, withModifiers as we, Fragment as ee, createTextVNode as Z, toDisplayString as H, createCommentVNode as b, createVNode as D, unref as a, watch as xe, onBeforeUnmount as ke, createBlock as W, resolveDynamicComponent as nt, renderSlot as Te, ref as j, nextTick as Le, normalizeStyle as at, useId as ot, withCtx as B, renderList as Ee, onMounted as st, withDirectives as it, isRef as rt, vModelText as lt, normalizeClass as Y } from "vue";
import { s as X, e as le, _ as ct } from "./KbDialog.vue_vue_type_script_setup_true_lang-DdA3h4nO.js";
import { on as Ye, api as V, loadByTagName as Fe, host as dt } from "@wippy-fe/proxy";
import { c as ut, a as pt, s as ft, u as vt, b as gt } from "./constants-CBuugbZG.js";
import { Icon as R } from "@iconify/vue";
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
`, mt = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, bt = Ve.extend({
  name: "progressspinner",
  style: yt,
  classes: mt
}), ht = {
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
  style: bt,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Je = {
  name: "ProgressSpinner",
  extends: ht,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, kt = ["fill", "stroke-width"];
function _t(e, s, o, _, v, r) {
  return d(), g("div", ue({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(d(), g("svg", ue({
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
  }, e.ptm("circle")), null, 16, kt)], 16))], 16);
}
Je.render = _t;
const wt = { key: 0 }, xt = /* @__PURE__ */ $e({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const s = e, o = he(() => s.state.deletion_job === null || ["dead", "cancelled"].includes(s.state.deletion_job?.status || ""));
    return (_, v) => e.state.deleting_at ? (d(), g("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = we(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = we(() => {
      }, ["stop"]))
    }, [
      o.value ? (d(), g(ee, { key: 0 }, [
        k("span", null, [
          v[3] || (v[3] = Z("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (d(), g("span", wt, ": " + H(e.state.deletion_job.last_error), 1)) : b("", !0)
        ]),
        D(a(X), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = we((r) => _.$emit("retry"), ["stop"]))
        })
      ], 64)) : (d(), g(ee, { key: 1 }, [
        D(a(Je), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = k("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : b("", !0);
  }
});
function St(e, s, o, _) {
  const v = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function $(C, y) {
    const p = e.value.find((N) => s(N) === C), c = r.get(C), w = y?.job_id || c?.state.deletion_job_id || p?.deletion_job_id, O = c ? c.state.deletion_job_id : p?.deleting_at ? p.deletion_job_id : void 0;
    if ((c || p?.deleting_at) && w === O || w && c?.superseded.has(w)) return;
    const S = {
      deleting_at: c?.state.deleting_at || p?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: w
    }, T = new Set(c?.superseded);
    for (const N of [c?.state.deletion_job_id, p?.deletion_job_id])
      N && N !== w && T.add(N);
    r.set(C, { state: S, superseded: T }), p && (Object.assign(p, S), p.deletion_job = void 0);
  }
  const P = xe(() => e.value, (C, y = []) => {
    const p = C.filter((c) => !v.has(s(c)));
    for (const c of y)
      v.has(s(c)) || p.some((w) => s(w) === s(c)) || (o?.(s(c)), c.deleting_at && _?.(s(c)));
    if (p.length !== C.length) {
      e.value = p;
      return;
    }
    for (const c of C) {
      c.deleting_at && c.deletion_job === void 0 && !y.includes(c) && (c.deletion_job = null);
      const w = r.get(s(c));
      if (w) {
        const S = c.deletion_job_id;
        c.deleting_at && S && S !== w.state.deletion_job_id && !w.superseded.has(S) && (w.state.deletion_job_id && w.superseded.add(w.state.deletion_job_id), w.state.deletion_job_id = S), S !== w.state.deletion_job_id && (c.deletion_job = void 0), Object.assign(c, w.state);
      }
      const O = y.find((S) => s(S) === s(c));
      c.deletion_job === void 0 && O?.deletion_job_id === c.deletion_job_id && (c.deletion_job = O?.deletion_job);
    }
  }, { immediate: !0 }), L = Ye("@message", (C) => {
    const y = ut(C);
    if (!y) return;
    const p = e.value.find((c) => s(c) === y.component_id);
    y.event === "component.deleted" ? (p && !v.has(y.component_id) && (o?.(y.component_id), _?.(y.component_id)), v.add(y.component_id), r.delete(y.component_id), e.value = e.value.filter((c) => s(c) !== y.component_id)) : p && $(y.component_id, { job_id: y.deletion_job_id });
  });
  return ke(() => {
    P(), typeof L == "function" && L();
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
}, Et = Ve.extend({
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
  style: Et,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function Se(e) {
  "@babel/helpers - typeof";
  return Se = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(s) {
    return typeof s;
  } : function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, Se(e);
}
function Mt(e, s, o) {
  return (s = jt(s)) in e ? Object.defineProperty(e, s, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[s] = o, e;
}
function jt(e) {
  var s = Lt(e, "string");
  return Se(s) == "symbol" ? s : s + "";
}
function Lt(e, s) {
  if (Se(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var _ = o.call(e, s);
    if (Se(_) != "object") return _;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Pe = {
  name: "Tag",
  extends: Dt,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Ze(Mt({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Pt = ["data-p"];
function Ot(e, s, o, _, v, r) {
  return d(), g("span", ue({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (d(), W(nt(e.$slots.icon), ue({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (d(), g("span", ue({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : b("", !0), e.value != null || e.$slots.default ? Te(e.$slots, "default", {
    key: 2
  }, function() {
    return [k("span", ue({
      class: e.cx("label")
    }, e.ptm("label")), H(e.value), 17)];
  }) : b("", !0)], 16, Pt);
}
Pe.render = Ot;
const Tt = 2e3;
function qe(e) {
  const s = e.margin ?? 8, o = e.gap ?? 4, _ = Math.max(0, e.viewportWidth), v = Math.max(0, e.viewportHeight), r = Math.max(0, _ - s * 2), $ = Math.min(Math.max(0, e.requestedWidth), r), P = e.align === "right" ? e.anchor.right - $ : e.anchor.left, L = Math.max(s, Math.min(P, _ - s - $)), C = Math.max(0, v - e.anchor.bottom - o - s), y = Math.max(0, e.anchor.top - o - s), p = C < e.requestedMaxHeight && y > C ? "above" : "below", c = p === "above" ? y : C, w = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), c)), O = Math.min(Math.max(0, e.panelHeight ?? w), w), S = p === "above" ? e.anchor.top - o - O : e.anchor.bottom + o, T = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(L - T.left),
    width: Math.round($),
    maxHeight: w,
    side: p,
    top: Math.round(S - T.top)
  };
}
const Ge = /* @__PURE__ */ $e({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Tt }
  },
  emits: ["update:open"],
  setup(e, { emit: s }) {
    const o = e, _ = s, v = j(null), r = j({ position: "fixed", visibility: "hidden" });
    function $() {
      const S = o.anchor, T = v.value;
      if (!S || !T) return;
      const N = S.getBoundingClientRect(), z = o.width === "anchor" ? Math.max(o.minWidth, N.width) : Math.max(o.minWidth, o.width), q = {
        anchor: N,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: z,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, F = qe(q);
      Object.assign(T.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${F.width}px`,
        maxHeight: `${F.maxHeight}px`,
        visibility: "hidden"
      });
      const U = T.getBoundingClientRect(), J = qe({
        ...q,
        containingBlockOrigin: { left: U.left, top: U.top },
        panelHeight: U.height
      }), G = {
        position: "fixed",
        left: `${J.left}px`,
        top: `${J.top}px`,
        width: `${J.width}px`,
        maxHeight: `${J.maxHeight}px`,
        "--anchored-panel-available-height": `${J.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      r.value = G;
    }
    let P = null, L = !1;
    function C() {
      L || !o.open || (L = !0, requestAnimationFrame(() => {
        L = !1, o.open && $();
      }));
    }
    function y() {
      typeof ResizeObserver > "u" || (P = new ResizeObserver(C), v.value && P.observe(v.value), o.anchor && P.observe(o.anchor));
    }
    function p() {
      P?.disconnect(), P = null, L = !1;
    }
    xe(() => o.open, async (S) => {
      p(), S && (r.value = { position: "fixed", visibility: "hidden" }, await Le(), $(), y());
    }, { immediate: !0 });
    function c(S) {
      if (!o.open) return;
      const T = S.composedPath();
      v.value && T.includes(v.value) || o.anchor && T.includes(o.anchor) || _("update:open", !1);
    }
    function w(S) {
      !o.open || S.key !== "Escape" || (S.preventDefault(), S.stopImmediatePropagation(), _("update:open", !1));
    }
    function O() {
      o.open && $();
    }
    return document.addEventListener("click", c), document.addEventListener("keydown", w, !0), window.addEventListener("resize", O), window.addEventListener("scroll", O, !0), ke(() => {
      p(), document.removeEventListener("click", c), document.removeEventListener("keydown", w, !0), window.removeEventListener("resize", O), window.removeEventListener("scroll", O, !0);
    }), (S, T) => e.open ? (d(), g("div", {
      key: 0,
      ref_key: "panel",
      ref: v,
      class: "anchored-panel",
      style: at(r.value)
    }, [
      Te(S.$slots, "default")
    ], 4)) : b("", !0);
  }
}), Rt = ["id"], At = { key: 0 }, Nt = { key: 1 }, Ht = 300, It = 120, Ke = /* @__PURE__ */ $e({
  __name: "KbTip",
  props: {
    name: {},
    description: {}
  },
  setup(e) {
    const s = e, o = ot(), _ = j(null), v = j(!1), r = j(!1);
    let $;
    function P() {
      clearTimeout($);
      const y = _.value, p = y?.querySelector("[data-kb-name]") ?? y;
      r.value = !!p && p.scrollWidth > p.clientWidth, v.value = !!s.description?.trim() || r.value;
    }
    function L(y, p) {
      clearTimeout($), $ = setTimeout(y, p);
    }
    function C() {
      clearTimeout($), v.value = !1;
    }
    return ke(() => clearTimeout($)), (y, p) => (d(), g("span", {
      ref_key: "trigger",
      ref: _,
      class: "kx-tip-trigger",
      onMouseenter: p[1] || (p[1] = (c) => L(P, Ht)),
      onMouseleave: p[2] || (p[2] = (c) => L(C, It)),
      onFocusin: P,
      onFocusout: C,
      onClick: C
    }, [
      Te(y.$slots, "default", {
        describedby: v.value ? a(o) : void 0
      }),
      D(Ge, {
        open: v.value,
        "onUpdate:open": p[0] || (p[0] = (c) => v.value = c),
        anchor: _.value,
        width: 320
      }, {
        default: B(() => [
          k("div", {
            id: a(o),
            role: "tooltip",
            class: "kx-tip"
          }, [
            r.value ? (d(), g("strong", At, H(e.name), 1)) : b("", !0),
            e.description?.trim() ? (d(), g("span", Nt, H(e.description), 1)) : b("", !0)
          ], 8, Rt)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 544));
  }
}), zt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, qt = {
  key: 0,
  "aria-hidden": "true"
}, Kt = { class: "kx-header-stat" }, Bt = { class: "kx-header-stat-label" }, Wt = /* @__PURE__ */ $e({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (s, o) => e.items.length ? (d(), g("span", zt, [
      (d(!0), g(ee, null, Ee(e.items, (_, v) => (d(), g(ee, { key: v }, [
        v ? (d(), g("span", qt, " · ")) : b("", !0),
        k("span", Kt, [
          _.icon ? (d(), W(a(R), {
            key: 0,
            icon: _.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : b("", !0),
          k("span", Bt, H(_.value.toLocaleString()) + " " + H(_.label), 1)
        ])
      ], 64))), 128))
    ])) : b("", !0);
  }
});
function Vt() {
  let e = 0;
  return () => {
    const s = ++e;
    return () => s === e;
  };
}
const Re = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, Be = Object.keys(Re), Oe = [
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
function De(e, s) {
  const o = { ...e, stat_items: s?.stat_items };
  for (const _ of Oe) {
    const v = s?.[_];
    v === void 0 ? delete o[_] : o[_] = v;
  }
  return o;
}
const We = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Ut({ detail: e }) {
  const s = j(!1), o = j(""), _ = j(""), v = j(!1), r = j(""), $ = j([]), P = j(""), L = j([]), C = j([]), y = j("");
  let p = !0;
  const c = Vt();
  let w = !1, O = !1, S = 0, T = !1;
  const N = /* @__PURE__ */ new Set(), z = he(() => {
    const n = P.value.trim().toLowerCase();
    return n ? $.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : $.value;
  });
  function q(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function F() {
    if (!p) return !1;
    const n = c();
    S++, s.value = !0, o.value = "", _.value = "", r.value = "";
    try {
      const { data: t } = await V.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const h = t?.error || "failed to load knowledge bases";
        if (q(h))
          return n() && p && (r.value = We), !1;
        throw new Error(h);
      }
      return n() && p && ($.value = t.items || [], v.value = !0), !0;
    } catch (t) {
      const h = le(t, "could not load knowledge bases");
      return n() && p && (q(h) ? r.value = We : _.value = h), !1;
    } finally {
      n() && (s.value = !1, p && O && !w && E(), N.size && re());
    }
  }
  async function U() {
    try {
      const { data: n } = await V.get("/api/v1/knowledge/models");
      L.value = n?.success ? n.models || [] : [];
    } catch {
      L.value = [];
    }
  }
  async function J() {
    try {
      const { data: n } = await V.get("/api/v1/knowledge/engines");
      C.value = n?.success ? n.engines || [] : [];
    } catch {
      C.value = [];
    }
  }
  function G(n) {
    return C.value.find((t) => t.kb_type === n);
  }
  async function ce() {
    y.value = "";
    try {
      const [n, t] = await Promise.all([
        V.get("/api/v1/knowledge/engines"),
        V.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      C.value = n.data.engines || [], L.value = t.data.models || [];
    } catch (n) {
      C.value = [], L.value = [], y.value = le(n, "Could not load knowledge engines.");
    }
  }
  function te(n) {
    return !!n && typeof n == "object" && !Array.isArray(n);
  }
  function pe(n) {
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
    let h = n;
    for (const m of t.split(".")) {
      if (!te(h)) return;
      h = h[m];
    }
    return h;
  }
  function oe(n, t) {
    if (!Array.isArray(t)) return [];
    const h = [];
    for (const m of t) {
      const A = ne(n, m.path), x = typeof A == "number" ? A : Number(A || 0);
      x < (m.min ?? 0) || h.push({ icon: m.icon, value: x, label: String(x === 1 ? m.singular : m.plural) });
    }
    return h;
  }
  function Q(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function K(n, t) {
    return Be.some((h) => Q(n, h)) ? !0 : Array.isArray(t) ? t.some((h) => {
      const m = h.path || "";
      return m !== "" && Q(n, m.split(".")[0]);
    }) : !1;
  }
  function fe(n, t, h) {
    const m = String(t.kb_type || h || ""), A = G(m), x = {
      kb_type: m || h,
      badge: A?.badge
    };
    for (const ae of Be) {
      const ge = t[ae];
      Q(t, ae) && typeof ge == "number" && (x[ae] = ge);
    }
    return (K(t, A?.stats_spec) || Q(t, "kb_type")) && (x.stat_items = oe({ ...n, ...t }, A?.stats_spec)), x;
  }
  function ve(n, t, h = []) {
    const m = {};
    typeof t.title == "string" && (m.name = t.title), typeof t.comment == "string" && (m.description = t.comment), typeof t.icon == "string" && (m.icon = t.icon), typeof t.status == "string" && (m.status = t.status), typeof t.auto_summary == "string" && (m.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (m.auto_description = t.auto_description), typeof t.kb_type == "string" && (m.kb_type = t.kb_type), n.stats_from_store || Object.assign(m, fe(n, t, m.kb_type || n.kb_type));
    const A = { ...n, ...m };
    for (const x of h) {
      const ae = x === "title" ? "name" : x;
      n.stats_from_store && Oe.some((ge) => ge === ae) || delete A[ae];
    }
    return A;
  }
  const se = j(null);
  function ie(n, t) {
    const h = pe(t.meta) || {}, m = t.deleted || [], A = $.value.find((x) => x.id === n && x.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    A?.stats_from_store && (Oe.some((x) => Q(h, x) || m.includes(x)) || K(h, G(A.kb_type || "")?.stats_spec)) && (N.add(n), re()), $.value = $.value.map((x) => x.id === n ? ve(x, h, m) : x), e.value?.id === n && (e.value = ve(e.value, h, m));
  }
  async function re() {
    if (!(T || s.value || !p || !N.size)) {
      T = !0;
      try {
        for (await Promise.resolve(); p && !s.value && N.size; ) {
          const n = [...N].slice(0, 100);
          for (const x of n) N.delete(x);
          const t = S, { data: h } = await V.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!p) return;
          if (t !== S) {
            for (const x of n) N.add(x);
            continue;
          }
          if (!h?.success) continue;
          const m = new Map(
            (h.items || []).map((x) => [x.id, x])
          ), A = new Set(n);
          $.value = $.value.map((x) => x.stats_from_store && A.has(x.id) ? De(x, m.get(x.id)) : x), e.value?.stats_from_store && A.has(e.value.id) && (e.value = De(e.value, m.get(e.value.id)));
        }
      } catch {
      } finally {
        T = !1, N.size && re();
      }
    }
  }
  function f() {
    p = !1, O = !1, N.clear(), M?.(), se.value?.(), se.value = null;
  }
  async function E() {
    if (p) {
      if (w || s.value) {
        O = !0;
        return;
      }
      w = !0;
      try {
        do
          O = !1, await F();
        while (p && O);
      } finally {
        w = !1;
      }
    }
  }
  const M = Ye("@message", (n) => {
    const t = pt(n, void 0, Re);
    if (!t) return;
    const h = $.value.some((m) => m.id === t.component_id);
    (h || e.value?.id === t.component_id) && ie(t.component_id, t), !h && typeof t.meta.kb_type == "string" && t.meta.kb_type && E();
  });
  return ke(f), {
    loading: s,
    error: o,
    catalogError: _,
    catalogLoaded: v,
    notice: r,
    kbs: $,
    query: P,
    filtered: z,
    models: L,
    engines: C,
    dialogLoadError: y,
    load: F,
    loadModels: U,
    loadEngines: J,
    engineFor: G,
    loadDialogCatalog: ce,
    detailUnsub: se,
    applyComponentMetaEvent: ie,
    clearComponentSubscriptions: f
  };
}
function Yt({ detail: e, detailUnsub: s, kbs: o, engines: _, engineFor: v, applyComponentMetaEvent: r, route: $, navigate: P, loadEngines: L }) {
  const C = j(!1), y = j(""), p = j(null);
  let c = null, w = 0, O = 0;
  const S = he(() => e.value ? v(e.value.kb_type || "")?.manage_ui_id : void 0), T = he(() => (e.value ? v(e.value.kb_type || "")?.manage_views : void 0) || []), N = he(() => T.value.length > 1), z = j(""), q = j("");
  let F = !1, U = 0;
  function J() {
    const f = e.value?.kb_type;
    return f ? `kx:kb:detail-view:${f}` : null;
  }
  xe(T, (f) => {
    if (!f.length) {
      z.value = "";
      return;
    }
    const E = f.map((t) => t.id);
    let M = "";
    try {
      const t = J();
      M = t && localStorage.getItem(t) || "";
    } catch {
    }
    const n = E.includes(M) ? M : E[0];
    n !== z.value && (z.value = n);
  }, { immediate: !0 });
  function G() {
    const f = { kb_id: e.value?.id, route: q.value };
    return z.value && (f.view = z.value), JSON.stringify(f);
  }
  function ce(f) {
    if (f !== z.value) {
      z.value = f;
      try {
        const E = J();
        E && localStorage.setItem(E, f);
      } catch {
      }
      try {
        c?.setAttribute("config", G());
      } catch {
      }
    }
  }
  function te(f) {
    f.stopPropagation();
    const E = e.value?.id;
    if (!E || F) return;
    const M = typeof f.detail == "string" ? f.detail : f.detail?.path ?? f.detail?.route ?? "", n = String(M || "").replace(/^\/+/, "");
    q.value = n, Q(n ? `${E}/${n}` : E);
  }
  function pe(f) {
    f.stopPropagation();
  }
  function ne(f = !0) {
    f && O++, c && (c.removeEventListener("kb-changed", pe), c.removeEventListener("navigate", te), c.remove(), c = null);
  }
  async function oe() {
    const f = ++O;
    ne(!1);
    const E = S.value, M = p.value, n = e.value?.id;
    if (!E || !M || !n) return;
    try {
      await Fe(E, { timeoutMs: 8e3 });
    } catch {
    }
    if (f !== O || e.value?.id !== n || S.value !== E || p.value !== M) return;
    M.replaceChildren();
    const t = document.createElement(E);
    try {
      t.setAttribute("config", G());
    } catch {
    }
    t.addEventListener("kb-changed", pe), t.addEventListener("navigate", te), M.appendChild(t), c = t;
  }
  function Q(f) {
    F || P(f);
  }
  function K(f, E) {
    return w === f && e.value?.id === E;
  }
  async function fe(f, E = !0) {
    const M = ++w, n = f.id;
    e.value = { ...f }, s.value?.(), s.value = n ? ft(n, (t) => r(n, t), Re) : null, y.value = "", C.value = !0, ne(), E && Q(n);
    try {
      const { data: t } = await V.get(`/api/v1/knowledge/${n}`);
      if (!K(M, n)) return;
      if (t?.success) {
        const h = { ...e.value, ...t };
        e.value = t.stats_from_store ? De(h, t) : h;
      } else y.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!K(M, n)) return;
      y.value = le(t, "could not load knowledge base");
    } finally {
      K(M, n) && (C.value = !1);
    }
    K(M, n) && (_.value.length || await L(), K(M, n) && (await Le(), K(M, n) && await oe()));
  }
  async function ve() {
    const f = e.value?.id;
    if (!f) return;
    const E = ++w;
    y.value = "";
    try {
      const { data: M } = await V.get(`/api/v1/knowledge/${f}`);
      if (!K(E, f)) return;
      if (M?.success) {
        const n = { ...e.value, ...M };
        e.value = M.stats_from_store ? De(n, M) : n;
      } else y.value = M?.error || "could not load knowledge base";
    } catch (M) {
      if (!K(E, f)) return;
      y.value = le(M, "could not load knowledge base");
    }
    if (K(E, f) && (await Le(), !!K(E, f)))
      try {
        c?.setAttribute("config", G());
      } catch {
      }
  }
  function se() {
    const f = e.value?.id;
    if (!f || !q.value) {
      ie();
      return;
    }
    P({ path: f, back: { within: f } });
  }
  function ie(f = !0) {
    w++, ne(), s.value?.(), s.value = null, e.value = null, q.value = "", f && Q("");
  }
  async function re(f) {
    const E = ++U, M = String(f || "").split("/").filter(Boolean), n = M[0] || "", t = M.slice(1).join("/");
    F = !0;
    try {
      if (E !== U) return;
      if (!n)
        e.value && ie(!1);
      else if (e.value?.id !== n) {
        q.value = t;
        const h = o.value.find((m) => m.id === n);
        if (await fe(h || { id: n }, !1), E !== U) return;
      } else if (t !== q.value) {
        q.value = t;
        try {
          c?.setAttribute("config", G());
        } catch {
        }
      }
    } finally {
      E === U && (F = !1);
    }
  }
  return xe($, (f) => {
    re(f);
  }), ke(() => {
    ne(), s.value?.(), s.value = null;
  }), {
    detailLoading: C,
    detailError: y,
    detailHost: p,
    detailManageTag: S,
    detailViews: T,
    detailHasViews: N,
    detailView: z,
    innerRoute: q,
    setDetailView: ce,
    openDetail: fe,
    refreshOpenDetail: ve,
    closeDetail: ie,
    backDetail: se,
    applyRoute: re,
    pushRoute: Q,
    unmountDetailWc: ne
  };
}
const Ft = "create";
function Jt(e, s, o) {
  return [
    e.replace(/\/$/, ""),
    Ft,
    encodeURIComponent(s),
    encodeURIComponent(JSON.stringify(o))
  ].join("/");
}
async function Gt(e) {
  const [s, o] = await Promise.all([
    V.get("/api/v1/automations/types"),
    V.get("/api/v1/nav/list")
  ]), _ = s.data?.types ?? [], v = o.data?.items ?? [], r = _.find((P) => P.installable && P.component?.create?.preset === "data-sync"), $ = v.find((P) => P.route_name === "automations");
  if (!(!r || !$?.path))
    return Jt($.path, r.id, {
      sink_port: "kickside.knowledge.sink:kb_upload",
      sink_config: { kb_id: e }
    });
}
const Qt = { class: "kx" }, Xt = { class: "kx-head" }, Zt = { class: "kx-head-icon" }, en = { class: "kx-head-actions" }, tn = {
  key: 0,
  class: "kx-count"
}, nn = { class: "kx-search" }, an = {
  key: 0,
  class: "kx-err"
}, on = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, sn = {
  key: 2,
  class: "kx-notice"
}, rn = { class: "kx-body" }, ln = {
  key: 0,
  class: "kx-loading"
}, cn = {
  key: 2,
  class: "kx-empty"
}, dn = { class: "kx-empty-ico" }, un = {
  key: 3,
  class: "kx-empty"
}, pn = {
  key: 4,
  class: "kx-grid"
}, fn = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, vn = { class: "kx-card-head" }, gn = { class: "kx-ficon" }, yn = { class: "kx-card-id" }, mn = ["aria-label", "aria-describedby", "disabled", "onClick"], bn = {
  key: 0,
  class: "kx-sub"
}, hn = {
  key: 1,
  class: "kx-card-meta"
}, kn = { class: "kx-card-actions" }, _n = { class: "kx-card-desc" }, wn = {
  key: 2,
  class: "kx-stats"
}, xn = ["title", "aria-label"], Sn = { class: "kx-bar" }, $n = { class: "kx-bar-l" }, Cn = ["aria-describedby"], En = {
  key: 0,
  class: "kx-sub"
}, Dn = { class: "kx-summary-pop-h" }, Mn = {
  key: 0,
  class: "kx-summary-pop-sum"
}, jn = {
  key: 1,
  class: "kx-summary-pop-desc"
}, Ln = { class: "kx-bar-r" }, Pn = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, On = ["aria-selected", "onClick"], Tn = {
  key: 0,
  class: "kx-err"
}, Rn = {
  key: 0,
  class: "kx-loading"
}, An = {
  key: 0,
  class: "kx-detail-meta"
}, Nn = {
  key: 0,
  class: "kx-detail-desc"
}, Hn = { class: "kx-stats" }, In = {
  key: 0,
  class: "kx-stat"
}, de = 2, _e = 4, Ce = 8, zn = /* @__PURE__ */ $e({
  __name: "knowledge",
  setup(e) {
    const s = (u) => (u ?? 0).toLocaleString();
    function o(u, l) {
      return ((u.access_level ?? 0) & l) !== 0;
    }
    function _(u) {
      return typeof u.access_level == "number" && !o(u, de | _e | Ce);
    }
    function v(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const r = j(null), $ = Ut({ detail: r }), {
      loading: P,
      error: L,
      catalogError: C,
      catalogLoaded: y,
      notice: p,
      kbs: c,
      query: w,
      filtered: O,
      models: S,
      engines: T,
      dialogLoadError: N,
      load: z,
      loadEngines: q,
      engineFor: F,
      loadDialogCatalog: U,
      detailUnsub: J,
      applyComponentMetaEvent: G
    } = $, ce = vt(), te = gt(), pe = Yt({
      detail: r,
      detailUnsub: J,
      kbs: c,
      engines: T,
      engineFor: F,
      applyComponentMetaEvent: G,
      route: he(() => ce.value.route),
      navigate: (u) => te("navigate", u),
      loadEngines: q
    }), {
      detailLoading: ne,
      detailError: oe,
      detailHost: Q,
      detailManageTag: K,
      detailViews: fe,
      detailHasViews: ve,
      detailView: se,
      setDetailView: ie,
      openDetail: re,
      refreshOpenDetail: f,
      closeDetail: E,
      backDetail: M,
      applyRoute: n
    } = pe;
    function t(u) {
      r.value ? oe.value = u : L.value = u;
    }
    async function h(u) {
      try {
        const l = await Gt(u.id);
        if (r.value?.id !== u.id || !o(r.value, de)) return;
        l ? te("navigate", l) : t("Data Sync is unavailable.");
      } catch (l) {
        r.value?.id === u.id && t(le(l, "Could not open Data Sync."));
      }
    }
    const m = j(!1), A = j(null);
    async function x() {
      A.value = null, await U(), m.value = !0;
    }
    async function ae(u) {
      if (o(u, de)) {
        L.value = "", oe.value = "", N.value = "", T.value.length || await q();
        try {
          const { data: l } = await V.get(`/api/v1/knowledge/${u.id}`);
          if (!l?.success) throw new Error(l?.error || "could not load knowledge base settings");
          if (!o(l, de)) {
            await z(), r.value?.id === u.id && (r.value = { ...r.value, access_level: l.access_level }), t("You no longer have permission to edit this knowledge base.");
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
          }, m.value = !0;
        } catch (l) {
          A.value = null, m.value = !1, t(le(l, "could not load knowledge base settings"));
        }
      }
    }
    async function ge() {
      m.value = !1;
      const u = r.value?.id;
      if (await z(), u && A.value && A.value.id === u)
        try {
          const { data: l } = await V.get(`/api/v1/knowledge/${u}`);
          l?.success && r.value && r.value.id === u && (r.value = { ...r.value, ...l });
        } catch {
        }
      A.value = null;
    }
    async function Me(u) {
      if (!(!o(u, _e) || !await dt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), L.value = "";
        try {
          const { data: i } = await V.delete(`/api/v1/knowledge/${u.id}`);
          if (!i?.success) throw new Error(i?.error || "delete failed");
          Xe(u.id, i), r.value?.id === u.id && E(), await z();
        } catch (i) {
          t(le(i, "delete failed"));
        }
      }
    }
    const ye = j(!1), je = j(null), me = j(null);
    function Ae(u) {
      o(u, Ce) && (je.value = u, ye.value = !0);
    }
    function Ne() {
      ye.value = !1, je.value = null;
    }
    const be = j(!1), He = j(null);
    function Ie(u) {
      u.key === "Escape" && ye.value && Ne();
    }
    st(() => {
      window.addEventListener("keydown", Ie);
    }), ke(() => {
      window.removeEventListener("keydown", Ie);
    });
    async function Qe() {
      const u = je.value;
      if (!me.value || !u) return;
      if (me.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Fe("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const l = document.createElement("kickside-share");
      l.setAttribute("config", JSON.stringify({
        resource_id: u.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(u.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(u.id)}`,
        title: u.name || ""
      })), l.style.display = "block", l.addEventListener("close", Ne), me.value.appendChild(l);
    }
    xe([ye, me], async () => {
      ye.value && me.value && await Qe();
    }), et(async () => {
      try {
        await Promise.all([z(), q(), f()]), !r.value && ce.value.route && await n(ce.value.route);
      } catch (u) {
        L.value = le(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Xe } = St(c, (u) => u.id, (u) => {
      r.value?.id === u && E();
    }, z);
    return (u, l) => (d(), g("div", Qt, [
      r.value ? (d(), g(ee, { key: 1 }, [
        k("div", Sn, [
          k("div", $n, [
            k("button", {
              class: "kx-back",
              onClick: l[1] || (l[1] = (i) => a(M)())
            }, [
              D(a(R), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              l[16] || (l[16] = Z(" Back", -1))
            ]),
            D(Ke, {
              name: r.value.name || "(untitled)",
              description: r.value.description
            }, {
              default: B(({ describedby: i }) => [
                k("h1", {
                  "data-kb-name": "",
                  class: "kx-title",
                  tabindex: "0",
                  "aria-describedby": i
                }, H(r.value.name || "(untitled)"), 9, Cn)
              ]),
              _: 1
            }, 8, ["name", "description"]),
            _(r.value) ? (d(), g("span", En, "Read only")) : b("", !0),
            r.value.badge ? (d(), W(a(Pe), {
              key: 1,
              severity: v(r.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: B(() => [
                D(a(R), {
                  icon: r.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Z(H(r.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : b("", !0),
            D(Wt, {
              items: r.value.stat_items || []
            }, null, 8, ["items"]),
            r.value.auto_summary || r.value.auto_description ? (d(), g("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: He,
              class: "kx-summary"
            }, [
              D(a(X), {
                severity: "secondary",
                outlined: "",
                class: Y(["kx-summary-btn", { on: be.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": be.value,
                onClick: l[2] || (l[2] = we((i) => be.value = !be.value, ["stop"]))
              }, {
                icon: B(({ class: i }) => [
                  D(a(R), {
                    icon: "tabler:sparkles",
                    class: Y(i),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              D(Ge, {
                open: be.value,
                "onUpdate:open": l[4] || (l[4] = (i) => be.value = i),
                anchor: He.value,
                width: 340
              }, {
                default: B(() => [
                  k("div", {
                    class: "kx-summary-pop",
                    onClick: l[3] || (l[3] = we(() => {
                    }, ["stop"]))
                  }, [
                    k("div", Dn, [
                      D(a(R), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      l[17] || (l[17] = k("span", null, "About this knowledge base", -1))
                    ]),
                    r.value.auto_summary ? (d(), g("p", Mn, H(r.value.auto_summary), 1)) : b("", !0),
                    r.value.auto_description ? (d(), g("p", jn, H(r.value.auto_description), 1)) : b("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : b("", !0)
          ]),
          k("div", Ln, [
            a(ve) ? (d(), g("div", Pn, [
              (d(!0), g(ee, null, Ee(a(fe), (i) => (d(), g("button", {
                key: i.id,
                class: Y(["kx-viewseg-btn", { on: a(se) === i.id }]),
                role: "tab",
                "aria-selected": a(se) === i.id,
                onClick: (I) => a(ie)(i.id)
              }, [
                i.icon ? (d(), W(a(R), {
                  key: 0,
                  icon: i.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : b("", !0),
                Z(" " + H(i.label), 1)
              ], 10, On))), 128))
            ])) : b("", !0),
            o(r.value, de) ? (d(), W(a(X), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: l[5] || (l[5] = (i) => ae(r.value))
            }, {
              icon: B(({ class: i }) => [
                D(a(R), {
                  icon: "tabler:pencil",
                  class: Y(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            o(r.value, Ce) ? (d(), W(a(X), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: l[6] || (l[6] = (i) => Ae(r.value))
            }, {
              icon: B(({ class: i }) => [
                D(a(R), {
                  icon: "tabler:share",
                  class: Y(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            o(r.value, de) ? (d(), W(a(X), {
              key: 3,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Sync from an app",
              onClick: l[7] || (l[7] = (i) => h(r.value))
            }, {
              icon: B(({ class: i }) => [
                D(a(R), {
                  icon: "tabler:refresh",
                  class: Y(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            o(r.value, _e) ? (d(), W(a(X), {
              key: 4,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: l[8] || (l[8] = (i) => Me(r.value))
            }, {
              icon: B(({ class: i }) => [
                D(a(R), {
                  icon: "tabler:trash",
                  class: Y(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        a(oe) ? (d(), g("div", Tn, H(a(oe)), 1)) : b("", !0),
        k("div", {
          class: Y(["kx-body", { "kx-body-bleed": a(K) }])
        }, [
          a(ne) ? (d(), g("div", Rn, [
            D(a(R), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[18] || (l[18] = Z(" Loading… ", -1))
          ])) : (d(), g(ee, { key: 1 }, [
            a(K) ? b("", !0) : (d(), g("div", An, [
              r.value.description ? (d(), g("div", Nn, H(r.value.description), 1)) : b("", !0),
              k("div", Hn, [
                r.value.embedding_model ? (d(), g("span", In, [
                  D(a(R), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  Z(H(r.value.embedding_model), 1)
                ])) : b("", !0)
              ])
            ])),
            k("div", {
              ref_key: "detailHost",
              ref: Q,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (d(), g(ee, { key: 0 }, [
        k("header", Xt, [
          k("div", Zt, [
            D(a(R), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          l[10] || (l[10] = k("div", { class: "kx-head-text" }, [
            k("h1", { class: "kx-head-title" }, "Knowledge"),
            k("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          k("div", en, [
            a(y) ? (d(), g("span", tn, H(a(c).length) + " knowledge base" + H(a(c).length !== 1 ? "s" : ""), 1)) : b("", !0),
            k("div", nn, [
              D(a(R), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              it(k("input", {
                "onUpdate:modelValue": l[0] || (l[0] = (i) => rt(w) ? w.value = i : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [lt, a(w)]
              ])
            ]),
            a(c).length ? (d(), W(a(X), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: x
            }, {
              icon: B(({ class: i }) => [
                D(a(R), {
                  icon: "tabler:plus",
                  class: Y(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        a(L) ? (d(), g("div", an, H(a(L)), 1)) : b("", !0),
        a(C) ? (d(), g("div", on, H(a(C)), 1)) : b("", !0),
        a(p) ? (d(), g("div", sn, [
          D(a(R), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          l[11] || (l[11] = k("span", null, [
            k("strong", null, "No knowledge engine installed."),
            Z(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : b("", !0),
        k("div", rn, [
          a(P) && !a(c).length ? (d(), g("div", ln, [
            D(a(R), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[12] || (l[12] = Z(" Loading… ", -1))
          ])) : a(C) ? (d(), W(a(X), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: a(z)
          }, null, 8, ["onClick"])) : a(y) && !a(p) && !a(c).length ? (d(), g("div", cn, [
            k("div", dn, [
              D(a(R), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            l[13] || (l[13] = k("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            l[14] || (l[14] = k("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            D(a(X), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: x
            }, {
              icon: B(({ class: i }) => [
                D(a(R), {
                  icon: "tabler:plus",
                  class: Y(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : b("", !0),
          a(c).length && !a(O).length ? (d(), g("div", un, [...l[15] || (l[15] = [
            k("div", { class: "kx-empty-title" }, "No matches", -1),
            k("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : a(O).length ? (d(), g("div", pn, [
            (d(!0), g(ee, null, Ee(a(O), (i) => (d(), g("div", {
              key: i.id,
              class: "kx-card"
            }, [
              o(i, _e) ? (d(), W(xt, {
                key: 0,
                state: i,
                onRetry: (I) => Me(i)
              }, null, 8, ["state", "onRetry"])) : i.deleting_at ? (d(), g("span", fn, "Deletion requested")) : b("", !0),
              k("div", vn, [
                k("span", gn, [
                  D(a(R), {
                    icon: i.icon || i.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                k("div", yn, [
                  D(Ke, {
                    name: i.name || "(untitled)",
                    description: i.description
                  }, {
                    default: B(({ describedby: I }) => [
                      k("button", {
                        type: "button",
                        "data-kb-name": "",
                        class: "kx-card-name kx-card-open",
                        "aria-label": `Open ${i.name || "knowledge base"}`,
                        "aria-describedby": I,
                        disabled: !!i.deleting_at,
                        onClick: (ze) => a(re)(i)
                      }, H(i.name || "(untitled)"), 9, mn)
                    ]),
                    _: 2
                  }, 1032, ["name", "description"]),
                  _(i) ? (d(), g("span", bn, "Read only")) : b("", !0),
                  i.badge ? (d(), g("div", hn, [
                    D(a(Pe), {
                      severity: v(i.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: B(() => [
                        D(a(R), {
                          icon: i.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        Z(H(i.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : b("", !0)
                ]),
                k("div", kn, [
                  o(i, de) ? (d(), W(a(X), {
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
                    icon: B(({ class: I }) => [
                      D(a(R), {
                        icon: "tabler:pencil",
                        class: Y(I),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  o(i, Ce) ? (d(), W(a(X), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${i.name}`,
                    onClick: (I) => Ae(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: B(({ class: I }) => [
                      D(a(R), {
                        icon: "tabler:share",
                        class: Y(I),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  o(i, _e) ? (d(), W(a(X), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${i.name}`,
                    onClick: (I) => Me(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: B(({ class: I }) => [
                      D(a(R), {
                        icon: "tabler:trash",
                        class: Y(I),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0)
                ])
              ]),
              k("div", _n, H(i.description || "No description"), 1),
              i.stat_items && i.stat_items.length ? (d(), g("div", wn, [
                (d(!0), g(ee, null, Ee(i.stat_items, (I, ze) => (d(), g("span", {
                  key: ze,
                  class: "kx-stat",
                  title: `${s(I.value)} ${I.label}`,
                  "aria-label": `${s(I.value)} ${I.label}`
                }, [
                  I.icon ? (d(), W(a(R), {
                    key: 0,
                    icon: I.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : b("", !0),
                  Z(H(s(I.value)), 1)
                ], 8, xn))), 128))
              ])) : b("", !0)
            ]))), 128))
          ])) : b("", !0)
        ])
      ], 64)),
      D(ct, {
        open: m.value,
        api: a(V),
        engines: a(T),
        models: a(S),
        target: A.value,
        "load-error": a(N),
        onRetry: a(U),
        onClose: l[9] || (l[9] = (i) => m.value = !1),
        onSaved: ge
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ye.value ? (d(), g("div", {
        key: 2,
        ref_key: "shareHost",
        ref: me
      }, null, 512)) : b("", !0)
    ]));
  }
}), Yn = {
  rootComponent: zn,
  plugins: [tt]
};
export {
  Yn as mountConfig
};
//# sourceMappingURL=lazy-mount-D9BdnlvX.js.map
