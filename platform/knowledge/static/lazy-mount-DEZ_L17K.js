import { B as Ke, s as Be, f as Qe, u as Xe, P as Ze } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as c, createElementBlock as f, mergeProps as ue, createElementVNode as h, defineComponent as je, computed as be, withModifiers as _e, Fragment as ee, createTextVNode as Z, toDisplayString as H, createCommentVNode as b, createVNode as j, unref as a, watch as we, onBeforeUnmount as Se, createBlock as B, resolveDynamicComponent as et, renderSlot as Ve, renderList as Ce, ref as M, nextTick as Le, normalizeStyle as tt, onMounted as nt, withDirectives as at, isRef as ot, vModelText as st, withCtx as U, normalizeClass as J } from "vue";
import { s as X, e as le, _ as it } from "./KbDialog.vue_vue_type_script_setup_true_lang-RJ-sF_if.js";
import { on as We, api as V, loadByTagName as Ue, host as rt } from "@wippy-fe/proxy";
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
}, gt = Ke.extend({
  name: "progressspinner",
  style: ft,
  classes: vt
}), yt = {
  name: "BaseProgressSpinner",
  extends: Be,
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
function ht(e, o, s, x, v, r) {
  return c(), f("div", ue({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(c(), f("svg", ue({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, e.ptm("spin")), [h("circle", ue({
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
const bt = { key: 0 }, kt = /* @__PURE__ */ je({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const o = e, s = be(() => o.state.deletion_job === null || ["dead", "cancelled"].includes(o.state.deletion_job?.status || ""));
    return (x, v) => e.state.deleting_at ? (c(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = _e(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = _e(() => {
      }, ["stop"]))
    }, [
      s.value ? (c(), f(ee, { key: 0 }, [
        h("span", null, [
          v[3] || (v[3] = Z("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (c(), f("span", bt, ": " + H(e.state.deletion_job.last_error), 1)) : b("", !0)
        ]),
        j(a(X), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = _e((r) => x.$emit("retry"), ["stop"]))
        })
      ], 64)) : (c(), f(ee, { key: 1 }, [
        j(a(Je), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = h("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : b("", !0);
  }
});
function _t(e, o, s, x) {
  const v = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function D(E, _) {
    const g = e.value.find((N) => o(N) === E), d = r.get(E), k = _?.job_id || d?.state.deletion_job_id || g?.deletion_job_id, L = d ? d.state.deletion_job_id : g?.deleting_at ? g.deletion_job_id : void 0;
    if ((d || g?.deleting_at) && k === L || k && d?.superseded.has(k)) return;
    const S = {
      deleting_at: d?.state.deleting_at || g?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: k
    }, P = new Set(d?.superseded);
    for (const N of [d?.state.deletion_job_id, g?.deletion_job_id])
      N && N !== k && P.add(N);
    r.set(E, { state: S, superseded: P }), g && (Object.assign(g, S), g.deletion_job = void 0);
  }
  const T = we(() => e.value, (E, _ = []) => {
    const g = E.filter((d) => !v.has(o(d)));
    for (const d of _)
      v.has(o(d)) || g.some((k) => o(k) === o(d)) || (s?.(o(d)), d.deleting_at && x?.(o(d)));
    if (g.length !== E.length) {
      e.value = g;
      return;
    }
    for (const d of E) {
      d.deleting_at && d.deletion_job === void 0 && !_.includes(d) && (d.deletion_job = null);
      const k = r.get(o(d));
      if (k) {
        const S = d.deletion_job_id;
        d.deleting_at && S && S !== k.state.deletion_job_id && !k.superseded.has(S) && (k.state.deletion_job_id && k.superseded.add(k.state.deletion_job_id), k.state.deletion_job_id = S), S !== k.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, k.state);
      }
      const L = _.find((S) => o(S) === o(d));
      d.deletion_job === void 0 && L?.deletion_job_id === d.deletion_job_id && (d.deletion_job = L?.deletion_job);
    }
  }, { immediate: !0 }), R = We("@message", (E) => {
    const _ = lt(E);
    if (!_) return;
    const g = e.value.find((d) => o(d) === _.component_id);
    _.event === "component.deleted" ? (g && !v.has(_.component_id) && (s?.(_.component_id), x?.(_.component_id)), v.add(_.component_id), r.delete(_.component_id), e.value = e.value.filter((d) => o(d) !== _.component_id)) : g && D(_.component_id, { job_id: _.deletion_job_id });
  });
  return Se(() => {
    T(), typeof R == "function" && R();
  }), { acceptDeletion: D };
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
}, St = Ke.extend({
  name: "tag",
  style: wt,
  classes: xt
}), $t = {
  name: "BaseTag",
  extends: Be,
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
  return xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
    return typeof o;
  } : function(o) {
    return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, xe(e);
}
function Ct(e, o, s) {
  return (o = Et(o)) in e ? Object.defineProperty(e, o, { value: s, enumerable: !0, configurable: !0, writable: !0 }) : e[o] = s, e;
}
function Et(e) {
  var o = jt(e, "string");
  return xe(o) == "symbol" ? o : o + "";
}
function jt(e, o) {
  if (xe(e) != "object" || !e) return e;
  var s = e[Symbol.toPrimitive];
  if (s !== void 0) {
    var x = s.call(e, o);
    if (xe(x) != "object") return x;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (o === "string" ? String : Number)(e);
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
function Mt(e, o, s, x, v, r) {
  return c(), f("span", ue({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (c(), B(et(e.$slots.icon), ue({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (c(), f("span", ue({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : b("", !0), e.value != null || e.$slots.default ? Ve(e.$slots, "default", {
    key: 2
  }, function() {
    return [h("span", ue({
      class: e.cx("label")
    }, e.ptm("label")), H(e.value), 17)];
  }) : b("", !0)], 16, Dt);
}
Pe.render = Mt;
const Lt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Pt = {
  key: 0,
  "aria-hidden": "true"
}, Ot = { class: "kx-header-stat" }, Rt = { class: "kx-header-stat-label" }, At = /* @__PURE__ */ je({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (o, s) => e.items.length ? (c(), f("span", Lt, [
      (c(!0), f(ee, null, Ce(e.items, (x, v) => (c(), f(ee, { key: v }, [
        v ? (c(), f("span", Pt, " · ")) : b("", !0),
        h("span", Ot, [
          x.icon ? (c(), B(a(O), {
            key: 0,
            icon: x.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : b("", !0),
          h("span", Rt, H(x.value.toLocaleString()) + " " + H(x.label), 1)
        ])
      ], 64))), 128))
    ])) : b("", !0);
  }
}), Nt = 2e3;
function Ie(e) {
  const o = e.margin ?? 8, s = e.gap ?? 4, x = Math.max(0, e.viewportWidth), v = Math.max(0, e.viewportHeight), r = Math.max(0, x - o * 2), D = Math.min(Math.max(0, e.requestedWidth), r), T = e.align === "right" ? e.anchor.right - D : e.anchor.left, R = Math.max(o, Math.min(T, x - o - D)), E = Math.max(0, v - e.anchor.bottom - s - o), _ = Math.max(0, e.anchor.top - s - o), g = E < e.requestedMaxHeight && _ > E ? "above" : "below", d = g === "above" ? _ : E, k = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), d)), L = Math.min(Math.max(0, e.panelHeight ?? k), k), S = g === "above" ? e.anchor.top - s - L : e.anchor.bottom + s, P = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(R - P.left),
    width: Math.round(D),
    maxHeight: k,
    side: g,
    top: Math.round(S - P.top)
  };
}
const Tt = /* @__PURE__ */ je({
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
  setup(e, { emit: o }) {
    const s = e, x = o, v = M(null), r = M({ position: "fixed", visibility: "hidden" });
    function D() {
      const S = s.anchor, P = v.value;
      if (!S || !P) return;
      const N = S.getBoundingClientRect(), I = s.width === "anchor" ? Math.max(s.minWidth, N.width) : Math.max(s.minWidth, s.width), q = {
        anchor: N,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: I,
        requestedMaxHeight: s.maxHeight,
        align: s.align,
        gap: s.gap
      }, Y = Ie(q);
      Object.assign(P.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${Y.width}px`,
        maxHeight: `${Y.maxHeight}px`,
        visibility: "hidden"
      });
      const W = P.getBoundingClientRect(), G = Ie({
        ...q,
        containingBlockOrigin: { left: W.left, top: W.top },
        panelHeight: W.height
      }), F = {
        position: "fixed",
        left: `${G.left}px`,
        top: `${G.top}px`,
        width: `${G.width}px`,
        maxHeight: `${G.maxHeight}px`,
        "--anchored-panel-available-height": `${G.maxHeight}px`,
        margin: "0",
        zIndex: String(s.zIndex),
        visibility: "visible"
      };
      r.value = F;
    }
    let T = null, R = !1;
    function E() {
      R || !s.open || (R = !0, requestAnimationFrame(() => {
        R = !1, s.open && D();
      }));
    }
    function _() {
      typeof ResizeObserver > "u" || (T = new ResizeObserver(E), v.value && T.observe(v.value), s.anchor && T.observe(s.anchor));
    }
    function g() {
      T?.disconnect(), T = null, R = !1;
    }
    we(() => s.open, async (S) => {
      g(), S && (r.value = { position: "fixed", visibility: "hidden" }, await Le(), D(), _());
    }, { immediate: !0 });
    function d(S) {
      if (!s.open) return;
      const P = S.composedPath();
      v.value && P.includes(v.value) || s.anchor && P.includes(s.anchor) || x("update:open", !1);
    }
    function k(S) {
      !s.open || S.key !== "Escape" || (S.preventDefault(), S.stopImmediatePropagation(), x("update:open", !1));
    }
    function L() {
      s.open && D();
    }
    return document.addEventListener("click", d), document.addEventListener("keydown", k, !0), window.addEventListener("resize", L), window.addEventListener("scroll", L, !0), Se(() => {
      g(), document.removeEventListener("click", d), document.removeEventListener("keydown", k, !0), window.removeEventListener("resize", L), window.removeEventListener("scroll", L, !0);
    }), (S, P) => e.open ? (c(), f("div", {
      key: 0,
      ref_key: "panel",
      ref: v,
      class: "anchored-panel",
      style: tt(r.value)
    }, [
      Ve(S.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function Ht() {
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
}, ze = Object.keys(Re), Oe = [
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
function Ee(e, o) {
  const s = { ...e, stat_items: o?.stat_items };
  for (const x of Oe) {
    const v = o?.[x];
    v === void 0 ? delete s[x] : s[x] = v;
  }
  return s;
}
const qe = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function It({ detail: e }) {
  const o = M(!1), s = M(""), x = M(""), v = M(!1), r = M(""), D = M([]), T = M(""), R = M([]), E = M([]), _ = M("");
  let g = !0;
  const d = Ht();
  let k = !1, L = !1, S = 0, P = !1;
  const N = /* @__PURE__ */ new Set(), I = be(() => {
    const n = T.value.trim().toLowerCase();
    return n ? D.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : D.value;
  });
  function q(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function Y() {
    if (!g) return !1;
    const n = d();
    S++, o.value = !0, s.value = "", x.value = "", r.value = "";
    try {
      const { data: t } = await V.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const m = t?.error || "failed to load knowledge bases";
        if (q(m))
          return n() && g && (r.value = qe), !1;
        throw new Error(m);
      }
      return n() && g && (D.value = t.items || [], v.value = !0), !0;
    } catch (t) {
      const m = le(t, "could not load knowledge bases");
      return n() && g && (q(m) ? r.value = qe : x.value = m), !1;
    } finally {
      n() && (o.value = !1, g && L && !k && $(), N.size && re());
    }
  }
  async function W() {
    try {
      const { data: n } = await V.get("/api/v1/knowledge/models");
      R.value = n?.success ? n.models || [] : [];
    } catch {
      R.value = [];
    }
  }
  async function G() {
    try {
      const { data: n } = await V.get("/api/v1/knowledge/engines");
      E.value = n?.success ? n.engines || [] : [];
    } catch {
      E.value = [];
    }
  }
  function F(n) {
    return E.value.find((t) => t.kb_type === n);
  }
  async function ce() {
    _.value = "";
    try {
      const [n, t] = await Promise.all([
        V.get("/api/v1/knowledge/engines"),
        V.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      E.value = n.data.engines || [], R.value = t.data.models || [];
    } catch (n) {
      E.value = [], R.value = [], _.value = le(n, "Could not load knowledge engines.");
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
      const A = ne(n, y.path), w = typeof A == "number" ? A : Number(A || 0);
      w < (y.min ?? 0) || m.push({ icon: y.icon, value: w, label: String(w === 1 ? y.singular : y.plural) });
    }
    return m;
  }
  function Q(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function K(n, t) {
    return ze.some((m) => Q(n, m)) ? !0 : Array.isArray(t) ? t.some((m) => {
      const y = m.path || "";
      return y !== "" && Q(n, y.split(".")[0]);
    }) : !1;
  }
  function fe(n, t, m) {
    const y = String(t.kb_type || m || ""), A = F(y), w = {
      kb_type: y || m,
      badge: A?.badge
    };
    for (const ae of ze) {
      const ge = t[ae];
      Q(t, ae) && typeof ge == "number" && (w[ae] = ge);
    }
    return (K(t, A?.stats_spec) || Q(t, "kb_type")) && (w.stat_items = oe({ ...n, ...t }, A?.stats_spec)), w;
  }
  function ve(n, t, m = []) {
    const y = {};
    typeof t.title == "string" && (y.name = t.title), typeof t.comment == "string" && (y.description = t.comment), typeof t.icon == "string" && (y.icon = t.icon), typeof t.status == "string" && (y.status = t.status), typeof t.auto_summary == "string" && (y.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (y.auto_description = t.auto_description), typeof t.kb_type == "string" && (y.kb_type = t.kb_type), n.stats_from_store || Object.assign(y, fe(n, t, y.kb_type || n.kb_type));
    const A = { ...n, ...y };
    for (const w of m) {
      const ae = w === "title" ? "name" : w;
      n.stats_from_store && Oe.some((ge) => ge === ae) || delete A[ae];
    }
    return A;
  }
  const se = M(null);
  function ie(n, t) {
    const m = pe(t.meta) || {}, y = t.deleted || [], A = D.value.find((w) => w.id === n && w.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    A?.stats_from_store && (Oe.some((w) => Q(m, w) || y.includes(w)) || K(m, F(A.kb_type || "")?.stats_spec)) && (N.add(n), re()), D.value = D.value.map((w) => w.id === n ? ve(w, m, y) : w), e.value?.id === n && (e.value = ve(e.value, m, y));
  }
  async function re() {
    if (!(P || o.value || !g || !N.size)) {
      P = !0;
      try {
        for (await Promise.resolve(); g && !o.value && N.size; ) {
          const n = [...N].slice(0, 100);
          for (const w of n) N.delete(w);
          const t = S, { data: m } = await V.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!g) return;
          if (t !== S) {
            for (const w of n) N.add(w);
            continue;
          }
          if (!m?.success) continue;
          const y = new Map(
            (m.items || []).map((w) => [w.id, w])
          ), A = new Set(n);
          D.value = D.value.map((w) => w.stats_from_store && A.has(w.id) ? Ee(w, y.get(w.id)) : w), e.value?.stats_from_store && A.has(e.value.id) && (e.value = Ee(e.value, y.get(e.value.id)));
        }
      } catch {
      } finally {
        P = !1, N.size && re();
      }
    }
  }
  function p() {
    g = !1, L = !1, N.clear(), C?.(), se.value?.(), se.value = null;
  }
  async function $() {
    if (g) {
      if (k || o.value) {
        L = !0;
        return;
      }
      k = !0;
      try {
        do
          L = !1, await Y();
        while (g && L);
      } finally {
        k = !1;
      }
    }
  }
  const C = We("@message", (n) => {
    const t = ct(n, void 0, Re);
    if (!t) return;
    const m = D.value.some((y) => y.id === t.component_id);
    (m || e.value?.id === t.component_id) && ie(t.component_id, t), !m && typeof t.meta.kb_type == "string" && t.meta.kb_type && $();
  });
  return Se(p), {
    loading: o,
    error: s,
    catalogError: x,
    catalogLoaded: v,
    notice: r,
    kbs: D,
    query: T,
    filtered: I,
    models: R,
    engines: E,
    dialogLoadError: _,
    load: Y,
    loadModels: W,
    loadEngines: G,
    engineFor: F,
    loadDialogCatalog: ce,
    detailUnsub: se,
    applyComponentMetaEvent: ie,
    clearComponentSubscriptions: p
  };
}
function zt({ detail: e, detailUnsub: o, kbs: s, engines: x, engineFor: v, applyComponentMetaEvent: r, route: D, navigate: T, loadEngines: R }) {
  const E = M(!1), _ = M(""), g = M(null);
  let d = null, k = 0, L = 0;
  const S = be(() => e.value ? v(e.value.kb_type || "")?.manage_ui_id : void 0), P = be(() => (e.value ? v(e.value.kb_type || "")?.manage_views : void 0) || []), N = be(() => P.value.length > 1), I = M(""), q = M("");
  let Y = !1, W = 0;
  function G() {
    const p = e.value?.kb_type;
    return p ? `kx:kb:detail-view:${p}` : null;
  }
  we(P, (p) => {
    if (!p.length) {
      I.value = "";
      return;
    }
    const $ = p.map((t) => t.id);
    let C = "";
    try {
      const t = G();
      C = t && localStorage.getItem(t) || "";
    } catch {
    }
    const n = $.includes(C) ? C : $[0];
    n !== I.value && (I.value = n);
  }, { immediate: !0 });
  function F() {
    const p = { kb_id: e.value?.id, route: q.value };
    return I.value && (p.view = I.value), JSON.stringify(p);
  }
  function ce(p) {
    if (p !== I.value) {
      I.value = p;
      try {
        const $ = G();
        $ && localStorage.setItem($, p);
      } catch {
      }
      try {
        d?.setAttribute("config", F());
      } catch {
      }
    }
  }
  function te(p) {
    p.stopPropagation();
    const $ = e.value?.id;
    if (!$ || Y) return;
    const C = typeof p.detail == "string" ? p.detail : p.detail?.path ?? p.detail?.route ?? "", n = String(C || "").replace(/^\/+/, "");
    q.value = n, Q(n ? `${$}/${n}` : $);
  }
  function pe(p) {
    p.stopPropagation();
  }
  function ne(p = !0) {
    p && L++, d && (d.removeEventListener("kb-changed", pe), d.removeEventListener("navigate", te), d.remove(), d = null);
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
      t.setAttribute("config", F());
    } catch {
    }
    t.addEventListener("kb-changed", pe), t.addEventListener("navigate", te), C.appendChild(t), d = t;
  }
  function Q(p) {
    Y || T(p);
  }
  function K(p, $) {
    return k === p && e.value?.id === $;
  }
  async function fe(p, $ = !0) {
    const C = ++k, n = p.id;
    e.value = { ...p }, o.value?.(), o.value = n ? dt(n, (t) => r(n, t), Re) : null, _.value = "", E.value = !0, ne(), $ && Q(n);
    try {
      const { data: t } = await V.get(`/api/v1/knowledge/${n}`);
      if (!K(C, n)) return;
      if (t?.success) {
        const m = { ...e.value, ...t };
        e.value = t.stats_from_store ? Ee(m, t) : m;
      } else _.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!K(C, n)) return;
      _.value = le(t, "could not load knowledge base");
    } finally {
      K(C, n) && (E.value = !1);
    }
    K(C, n) && (x.value.length || await R(), K(C, n) && (await Le(), K(C, n) && await oe()));
  }
  async function ve() {
    const p = e.value?.id;
    if (!p) return;
    const $ = ++k;
    _.value = "";
    try {
      const { data: C } = await V.get(`/api/v1/knowledge/${p}`);
      if (!K($, p)) return;
      if (C?.success) {
        const n = { ...e.value, ...C };
        e.value = C.stats_from_store ? Ee(n, C) : n;
      } else _.value = C?.error || "could not load knowledge base";
    } catch (C) {
      if (!K($, p)) return;
      _.value = le(C, "could not load knowledge base");
    }
    if (K($, p) && (await Le(), !!K($, p)))
      try {
        d?.setAttribute("config", F());
      } catch {
      }
  }
  function se() {
    const p = e.value?.id;
    if (!p || !q.value) {
      ie();
      return;
    }
    T({ path: p, back: { within: p } });
  }
  function ie(p = !0) {
    k++, ne(), o.value?.(), o.value = null, e.value = null, q.value = "", p && Q("");
  }
  async function re(p) {
    const $ = ++W, C = String(p || "").split("/").filter(Boolean), n = C[0] || "", t = C.slice(1).join("/");
    Y = !0;
    try {
      if ($ !== W) return;
      if (!n)
        e.value && ie(!1);
      else if (e.value?.id !== n) {
        q.value = t;
        const m = s.value.find((y) => y.id === n);
        if (await fe(m || { id: n }, !1), $ !== W) return;
      } else if (t !== q.value) {
        q.value = t;
        try {
          d?.setAttribute("config", F());
        } catch {
        }
      }
    } finally {
      $ === W && (Y = !1);
    }
  }
  return we(D, (p) => {
    re(p);
  }), Se(() => {
    ne(), o.value?.(), o.value = null;
  }), {
    detailLoading: E,
    detailError: _,
    detailHost: g,
    detailManageTag: S,
    detailViews: P,
    detailHasViews: N,
    detailView: I,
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
const qt = "create";
function Kt(e, o, s) {
  return [
    e.replace(/\/$/, ""),
    qt,
    encodeURIComponent(o),
    encodeURIComponent(JSON.stringify(s))
  ].join("/");
}
async function Bt(e) {
  const [o, s] = await Promise.all([
    V.get("/api/v1/automations/types"),
    V.get("/api/v1/nav/list")
  ]), x = o.data?.types ?? [], v = s.data?.items ?? [], r = x.find((T) => T.installable && T.component?.create?.preset === "data-sync"), D = v.find((T) => T.route_name === "automations");
  if (!(!r || !D?.path))
    return Kt(D.path, r.id, {
      sink_port: "kickside.knowledge.sink:kb_upload",
      sink_config: { kb_id: e }
    });
}
const Vt = { class: "kx" }, Wt = { class: "kx-head" }, Ut = { class: "kx-head-icon" }, Jt = { class: "kx-head-actions" }, Yt = {
  key: 0,
  class: "kx-count-muted"
}, Gt = { class: "kx-search kx-search-bar" }, Ft = {
  key: 0,
  class: "kx-err"
}, Qt = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Xt = {
  key: 2,
  class: "kx-notice"
}, Zt = { class: "kx-body" }, en = {
  key: 0,
  class: "kx-loading"
}, tn = {
  key: 2,
  class: "kx-empty"
}, nn = { class: "kx-empty-ico" }, an = {
  key: 3,
  class: "kx-empty"
}, on = {
  key: 4,
  class: "kx-grid"
}, sn = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, rn = { class: "kx-card-head" }, ln = { class: "kx-ficon" }, cn = { class: "kx-card-id" }, dn = ["title", "aria-label", "disabled", "onClick"], un = {
  key: 0,
  class: "kx-sub"
}, pn = {
  key: 1,
  class: "kx-card-meta"
}, fn = { class: "kx-card-actions" }, vn = { class: "kx-card-desc" }, gn = {
  key: 2,
  class: "kx-stats"
}, yn = ["title", "aria-label"], mn = { class: "kx-bar" }, hn = { class: "kx-bar-l" }, bn = ["title"], kn = {
  key: 0,
  class: "kx-sub"
}, _n = { class: "kx-summary-pop-h" }, wn = {
  key: 0,
  class: "kx-summary-pop-sum"
}, xn = {
  key: 1,
  class: "kx-summary-pop-desc"
}, Sn = { class: "kx-bar-r" }, $n = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, Cn = ["aria-selected", "onClick"], En = {
  key: 0,
  class: "kx-err"
}, jn = {
  key: 0,
  class: "kx-loading"
}, Dn = {
  key: 0,
  class: "kx-detail-meta"
}, Mn = {
  key: 0,
  class: "kx-detail-desc"
}, Ln = { class: "kx-stats" }, Pn = {
  key: 0,
  class: "kx-stat"
}, de = 2, ke = 4, $e = 8, On = /* @__PURE__ */ je({
  __name: "knowledge",
  setup(e) {
    const o = (u) => (u ?? 0).toLocaleString();
    function s(u, l) {
      return ((u.access_level ?? 0) & l) !== 0;
    }
    function x(u) {
      return typeof u.access_level == "number" && !s(u, de | ke | $e);
    }
    function v(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const r = M(null), D = It({ detail: r }), {
      loading: T,
      error: R,
      catalogError: E,
      catalogLoaded: _,
      notice: g,
      kbs: d,
      query: k,
      filtered: L,
      models: S,
      engines: P,
      dialogLoadError: N,
      load: I,
      loadEngines: q,
      engineFor: Y,
      loadDialogCatalog: W,
      detailUnsub: G,
      applyComponentMetaEvent: F
    } = D, ce = ut(), te = pt(), pe = zt({
      detail: r,
      detailUnsub: G,
      kbs: d,
      engines: P,
      engineFor: Y,
      applyComponentMetaEvent: F,
      route: be(() => ce.value.route),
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
      refreshOpenDetail: p,
      closeDetail: $,
      backDetail: C,
      applyRoute: n
    } = pe;
    function t(u) {
      r.value ? oe.value = u : R.value = u;
    }
    async function m(u) {
      try {
        const l = await Bt(u.id);
        if (r.value?.id !== u.id || !s(r.value, de)) return;
        l ? te("navigate", l) : t("Data Sync is unavailable.");
      } catch (l) {
        r.value?.id === u.id && t(le(l, "Could not open Data Sync."));
      }
    }
    const y = M(!1), A = M(null);
    async function w() {
      A.value = null, await W(), y.value = !0;
    }
    async function ae(u) {
      if (s(u, de)) {
        R.value = "", oe.value = "", N.value = "", P.value.length || await q();
        try {
          const { data: l } = await V.get(`/api/v1/knowledge/${u.id}`);
          if (!l?.success) throw new Error(l?.error || "could not load knowledge base settings");
          if (!s(l, de)) {
            await I(), r.value?.id === u.id && (r.value = { ...r.value, access_level: l.access_level }), t("You no longer have permission to edit this knowledge base.");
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
    async function ge() {
      y.value = !1;
      const u = r.value?.id;
      if (await I(), u && A.value && A.value.id === u)
        try {
          const { data: l } = await V.get(`/api/v1/knowledge/${u}`);
          l?.success && r.value && r.value.id === u && (r.value = { ...r.value, ...l });
        } catch {
        }
      A.value = null;
    }
    async function De(u) {
      if (!(!s(u, ke) || !await rt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), R.value = "";
        try {
          const { data: i } = await V.delete(`/api/v1/knowledge/${u.id}`);
          if (!i?.success) throw new Error(i?.error || "delete failed");
          Ge(u.id, i), r.value?.id === u.id && $(), await I();
        } catch (i) {
          t(le(i, "delete failed"));
        }
      }
    }
    const ye = M(!1), Me = M(null), me = M(null);
    function Ae(u) {
      s(u, $e) && (Me.value = u, ye.value = !0);
    }
    function Ne() {
      ye.value = !1, Me.value = null;
    }
    const he = M(!1), Te = M(null);
    function He(u) {
      u.key === "Escape" && ye.value && Ne();
    }
    nt(() => {
      window.addEventListener("keydown", He);
    }), Se(() => {
      window.removeEventListener("keydown", He);
    });
    async function Ye() {
      const u = Me.value;
      if (!me.value || !u) return;
      if (me.value.innerHTML = "", !customElements.get("kickside-share"))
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
      })), l.style.display = "block", l.addEventListener("close", Ne), me.value.appendChild(l);
    }
    we([ye, me], async () => {
      ye.value && me.value && await Ye();
    }), Xe(async () => {
      try {
        await Promise.all([I(), q(), p()]), !r.value && ce.value.route && await n(ce.value.route);
      } catch (u) {
        R.value = le(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Ge } = _t(d, (u) => u.id, (u) => {
      r.value?.id === u && $();
    }, I);
    return (u, l) => (c(), f("div", Vt, [
      r.value ? (c(), f(ee, { key: 1 }, [
        h("div", mn, [
          h("div", hn, [
            h("button", {
              class: "kx-back",
              onClick: l[1] || (l[1] = (i) => a(C)())
            }, [
              j(a(O), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              l[16] || (l[16] = Z(" Back", -1))
            ]),
            h("h1", {
              class: "kx-title",
              title: r.value.name || "(untitled)"
            }, H(r.value.name || "(untitled)"), 9, bn),
            x(r.value) ? (c(), f("span", kn, "Read only")) : b("", !0),
            r.value.badge ? (c(), B(a(Pe), {
              key: 1,
              severity: v(r.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: U(() => [
                j(a(O), {
                  icon: r.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Z(H(r.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : b("", !0),
            j(At, {
              items: r.value.stat_items || []
            }, null, 8, ["items"]),
            r.value.auto_summary || r.value.auto_description ? (c(), f("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: Te,
              class: "kx-summary"
            }, [
              j(a(X), {
                severity: "secondary",
                outlined: "",
                class: J(["kx-summary-btn", { on: he.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": he.value,
                onClick: l[2] || (l[2] = _e((i) => he.value = !he.value, ["stop"]))
              }, {
                icon: U(({ class: i }) => [
                  j(a(O), {
                    icon: "tabler:sparkles",
                    class: J(i),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              j(Tt, {
                open: he.value,
                "onUpdate:open": l[4] || (l[4] = (i) => he.value = i),
                anchor: Te.value,
                width: 340
              }, {
                default: U(() => [
                  h("div", {
                    class: "kx-summary-pop",
                    onClick: l[3] || (l[3] = _e(() => {
                    }, ["stop"]))
                  }, [
                    h("div", _n, [
                      j(a(O), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      l[17] || (l[17] = h("span", null, "About this knowledge base", -1))
                    ]),
                    r.value.auto_summary ? (c(), f("p", wn, H(r.value.auto_summary), 1)) : b("", !0),
                    r.value.auto_description ? (c(), f("p", xn, H(r.value.auto_description), 1)) : b("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : b("", !0)
          ]),
          h("div", Sn, [
            a(ve) ? (c(), f("div", $n, [
              (c(!0), f(ee, null, Ce(a(fe), (i) => (c(), f("button", {
                key: i.id,
                class: J(["kx-viewseg-btn", { on: a(se) === i.id }]),
                role: "tab",
                "aria-selected": a(se) === i.id,
                onClick: (z) => a(ie)(i.id)
              }, [
                i.icon ? (c(), B(a(O), {
                  key: 0,
                  icon: i.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : b("", !0),
                Z(" " + H(i.label), 1)
              ], 10, Cn))), 128))
            ])) : b("", !0),
            s(r.value, de) ? (c(), B(a(X), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: l[5] || (l[5] = (i) => ae(r.value))
            }, {
              icon: U(({ class: i }) => [
                j(a(O), {
                  icon: "tabler:pencil",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            s(r.value, $e) ? (c(), B(a(X), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: l[6] || (l[6] = (i) => Ae(r.value))
            }, {
              icon: U(({ class: i }) => [
                j(a(O), {
                  icon: "tabler:share",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            s(r.value, de) ? (c(), B(a(X), {
              key: 3,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Sync from an app",
              onClick: l[7] || (l[7] = (i) => m(r.value))
            }, {
              icon: U(({ class: i }) => [
                j(a(O), {
                  icon: "tabler:refresh",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            s(r.value, ke) ? (c(), B(a(X), {
              key: 4,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: l[8] || (l[8] = (i) => De(r.value))
            }, {
              icon: U(({ class: i }) => [
                j(a(O), {
                  icon: "tabler:trash",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        a(oe) ? (c(), f("div", En, H(a(oe)), 1)) : b("", !0),
        h("div", {
          class: J(["kx-body", { "kx-body-bleed": a(K) }])
        }, [
          a(ne) ? (c(), f("div", jn, [
            j(a(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[18] || (l[18] = Z(" Loading… ", -1))
          ])) : (c(), f(ee, { key: 1 }, [
            a(K) ? b("", !0) : (c(), f("div", Dn, [
              r.value.description ? (c(), f("div", Mn, H(r.value.description), 1)) : b("", !0),
              h("div", Ln, [
                r.value.embedding_model ? (c(), f("span", Pn, [
                  j(a(O), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  Z(H(r.value.embedding_model), 1)
                ])) : b("", !0)
              ])
            ])),
            h("div", {
              ref_key: "detailHost",
              ref: Q,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (c(), f(ee, { key: 0 }, [
        h("header", Wt, [
          h("div", Ut, [
            j(a(O), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          l[10] || (l[10] = h("div", { class: "kx-head-text" }, [
            h("h1", { class: "kx-head-title" }, "Knowledge"),
            h("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          h("div", Jt, [
            a(_) ? (c(), f("span", Yt, H(a(d).length) + " knowledge base" + H(a(d).length !== 1 ? "s" : ""), 1)) : b("", !0),
            h("div", Gt, [
              j(a(O), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              at(h("input", {
                "onUpdate:modelValue": l[0] || (l[0] = (i) => ot(k) ? k.value = i : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search",
                "aria-label": "Search knowledge bases"
              }, null, 512), [
                [st, a(k)]
              ])
            ]),
            a(d).length ? (c(), B(a(X), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: w
            }, {
              icon: U(({ class: i }) => [
                j(a(O), {
                  icon: "tabler:plus",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        a(R) ? (c(), f("div", Ft, H(a(R)), 1)) : b("", !0),
        a(E) ? (c(), f("div", Qt, H(a(E)), 1)) : b("", !0),
        a(g) ? (c(), f("div", Xt, [
          j(a(O), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          l[11] || (l[11] = h("span", null, [
            h("strong", null, "No knowledge engine installed."),
            Z(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : b("", !0),
        h("div", Zt, [
          a(T) && !a(d).length ? (c(), f("div", en, [
            j(a(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[12] || (l[12] = Z(" Loading… ", -1))
          ])) : a(E) ? (c(), B(a(X), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: a(I)
          }, null, 8, ["onClick"])) : a(_) && !a(g) && !a(d).length ? (c(), f("div", tn, [
            h("div", nn, [
              j(a(O), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            l[13] || (l[13] = h("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            l[14] || (l[14] = h("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            j(a(X), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: w
            }, {
              icon: U(({ class: i }) => [
                j(a(O), {
                  icon: "tabler:plus",
                  class: J(i),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : b("", !0),
          a(d).length && !a(L).length ? (c(), f("div", an, [...l[15] || (l[15] = [
            h("div", { class: "kx-empty-title" }, "No matches", -1),
            h("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : a(L).length ? (c(), f("div", on, [
            (c(!0), f(ee, null, Ce(a(L), (i) => (c(), f("div", {
              key: i.id,
              class: "kx-card"
            }, [
              s(i, ke) ? (c(), B(kt, {
                key: 0,
                state: i,
                onRetry: (z) => De(i)
              }, null, 8, ["state", "onRetry"])) : i.deleting_at ? (c(), f("span", sn, "Deletion requested")) : b("", !0),
              h("div", rn, [
                h("span", ln, [
                  j(a(O), {
                    icon: i.icon || i.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                h("div", cn, [
                  h("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: i.name || "(untitled)",
                    "aria-label": `Open ${i.name || "knowledge base"}`,
                    disabled: !!i.deleting_at,
                    onClick: (z) => a(re)(i)
                  }, H(i.name || "(untitled)"), 9, dn),
                  x(i) ? (c(), f("span", un, "Read only")) : b("", !0),
                  i.badge ? (c(), f("div", pn, [
                    j(a(Pe), {
                      severity: v(i.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: U(() => [
                        j(a(O), {
                          icon: i.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        Z(H(i.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : b("", !0)
                ]),
                h("div", fn, [
                  s(i, de) ? (c(), B(a(X), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${i.name}`,
                    onClick: (z) => !i.deleting_at && ae(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: U(({ class: z }) => [
                      j(a(O), {
                        icon: "tabler:pencil",
                        class: J(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  s(i, $e) ? (c(), B(a(X), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${i.name}`,
                    onClick: (z) => Ae(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: U(({ class: z }) => [
                      j(a(O), {
                        icon: "tabler:share",
                        class: J(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  s(i, ke) ? (c(), B(a(X), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${i.name}`,
                    onClick: (z) => De(i),
                    disabled: !!i.deleting_at
                  }, {
                    icon: U(({ class: z }) => [
                      j(a(O), {
                        icon: "tabler:trash",
                        class: J(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0)
                ])
              ]),
              h("div", vn, H(i.description || "No description"), 1),
              i.stat_items && i.stat_items.length ? (c(), f("div", gn, [
                (c(!0), f(ee, null, Ce(i.stat_items, (z, Fe) => (c(), f("span", {
                  key: Fe,
                  class: "kx-stat",
                  title: `${o(z.value)} ${z.label}`,
                  "aria-label": `${o(z.value)} ${z.label}`
                }, [
                  z.icon ? (c(), B(a(O), {
                    key: 0,
                    icon: z.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : b("", !0),
                  Z(H(o(z.value)), 1)
                ], 8, yn))), 128))
              ])) : b("", !0)
            ]))), 128))
          ])) : b("", !0)
        ])
      ], 64)),
      j(it, {
        open: y.value,
        api: a(V),
        engines: a(P),
        models: a(S),
        target: A.value,
        "load-error": a(N),
        onRetry: a(W),
        onClose: l[9] || (l[9] = (i) => y.value = !1),
        onSaved: ge
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ye.value ? (c(), f("div", {
        key: 2,
        ref_key: "shareHost",
        ref: me
      }, null, 512)) : b("", !0)
    ]));
  }
}), zn = {
  rootComponent: On,
  plugins: [Ze]
};
export {
  zn as mountConfig
};
//# sourceMappingURL=lazy-mount-DEZ_L17K.js.map
