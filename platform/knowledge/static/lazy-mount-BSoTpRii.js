import { B as qe, s as Ke, f as Ge, u as Qe, P as Xe } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as d, createElementBlock as f, mergeProps as de, createElementVNode as h, defineComponent as je, computed as he, withModifiers as _e, Fragment as ee, createTextVNode as Z, toDisplayString as H, createCommentVNode as k, createVNode as E, unref as o, watch as we, onBeforeUnmount as Se, createBlock as B, resolveDynamicComponent as Ze, renderSlot as Be, renderList as Ce, ref as D, nextTick as Le, normalizeStyle as et, onMounted as tt, withDirectives as nt, isRef as ot, vModelText as at, withCtx as W, normalizeClass as U } from "vue";
import { s as Q, e as ue, _ as st } from "./KbDialog.vue_vue_type_script_setup_true_lang-BMXlWlNy.js";
import { on as Ve, api as X, loadByTagName as We, host as it } from "@wippy-fe/proxy";
import { c as rt, a as lt, s as ct, u as dt, b as ut } from "./constants-CBuugbZG.js";
import { Icon as O } from "@iconify/vue";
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
}, vt = qe.extend({
  name: "progressspinner",
  style: pt,
  classes: ft
}), gt = {
  name: "BaseProgressSpinner",
  extends: Ke,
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
function mt(e, s, i, S, m, l) {
  return d(), f("div", de({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(d(), f("svg", de({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: l.svgStyle
  }, e.ptm("spin")), [h("circle", de({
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
const ht = { key: 0 }, bt = /* @__PURE__ */ je({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const s = e, i = he(() => s.state.deletion_job === null || ["dead", "cancelled"].includes(s.state.deletion_job?.status || ""));
    return (S, m) => e.state.deleting_at ? (d(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: m[1] || (m[1] = _e(() => {
      }, ["stop"])),
      onKeydown: m[2] || (m[2] = _e(() => {
      }, ["stop"]))
    }, [
      i.value ? (d(), f(ee, { key: 0 }, [
        h("span", null, [
          m[3] || (m[3] = Z("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (d(), f("span", ht, ": " + H(e.state.deletion_job.last_error), 1)) : k("", !0)
        ]),
        E(o(Q), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: m[0] || (m[0] = _e((l) => S.$emit("retry"), ["stop"]))
        })
      ], 64)) : (d(), f(ee, { key: 1 }, [
        E(o(Ue), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        m[4] || (m[4] = h("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : k("", !0);
  }
});
function kt(e, s, i, S) {
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  function L(j, _) {
    const y = e.value.find((A) => s(A) === j), c = l.get(j), b = _?.job_id || c?.state.deletion_job_id || y?.deletion_job_id, M = c ? c.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((c || y?.deleting_at) && b === M || b && c?.superseded.has(b)) return;
    const x = {
      deleting_at: c?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: b
    }, P = new Set(c?.superseded);
    for (const A of [c?.state.deletion_job_id, y?.deletion_job_id])
      A && A !== b && P.add(A);
    l.set(j, { state: x, superseded: P }), y && (Object.assign(y, x), y.deletion_job = void 0);
  }
  const q = we(() => e.value, (j, _ = []) => {
    const y = j.filter((c) => !m.has(s(c)));
    for (const c of _)
      m.has(s(c)) || y.some((b) => s(b) === s(c)) || (i?.(s(c)), c.deleting_at && S?.(s(c)));
    if (y.length !== j.length) {
      e.value = y;
      return;
    }
    for (const c of j) {
      c.deleting_at && c.deletion_job === void 0 && !_.includes(c) && (c.deletion_job = null);
      const b = l.get(s(c));
      if (b) {
        const x = c.deletion_job_id;
        c.deleting_at && x && x !== b.state.deletion_job_id && !b.superseded.has(x) && (b.state.deletion_job_id && b.superseded.add(b.state.deletion_job_id), b.state.deletion_job_id = x), x !== b.state.deletion_job_id && (c.deletion_job = void 0), Object.assign(c, b.state);
      }
      const M = _.find((x) => s(x) === s(c));
      c.deletion_job === void 0 && M?.deletion_job_id === c.deletion_job_id && (c.deletion_job = M?.deletion_job);
    }
  }, { immediate: !0 }), R = Ve("@message", (j) => {
    const _ = rt(j);
    if (!_) return;
    const y = e.value.find((c) => s(c) === _.component_id);
    _.event === "component.deleted" ? (y && !m.has(_.component_id) && (i?.(_.component_id), S?.(_.component_id)), m.add(_.component_id), l.delete(_.component_id), e.value = e.value.filter((c) => s(c) !== _.component_id)) : y && L(_.component_id, { job_id: _.deletion_job_id });
  });
  return Se(() => {
    q(), typeof R == "function" && R();
  }), { acceptDeletion: L };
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
  root: function(s) {
    var i = s.props;
    return ["p-tag p-component", {
      "p-tag-info": i.severity === "info",
      "p-tag-success": i.severity === "success",
      "p-tag-warn": i.severity === "warn",
      "p-tag-danger": i.severity === "danger",
      "p-tag-secondary": i.severity === "secondary",
      "p-tag-contrast": i.severity === "contrast",
      "p-tag-rounded": i.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, xt = qe.extend({
  name: "tag",
  style: _t,
  classes: wt
}), St = {
  name: "BaseTag",
  extends: Ke,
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
  return xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(s) {
    return typeof s;
  } : function(s) {
    return s && typeof Symbol == "function" && s.constructor === Symbol && s !== Symbol.prototype ? "symbol" : typeof s;
  }, xe(e);
}
function $t(e, s, i) {
  return (s = Ct(s)) in e ? Object.defineProperty(e, s, { value: i, enumerable: !0, configurable: !0, writable: !0 }) : e[s] = i, e;
}
function Ct(e) {
  var s = Et(e, "string");
  return xe(s) == "symbol" ? s : s + "";
}
function Et(e, s) {
  if (xe(e) != "object" || !e) return e;
  var i = e[Symbol.toPrimitive];
  if (i !== void 0) {
    var S = i.call(e, s);
    if (xe(S) != "object") return S;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Me = {
  name: "Tag",
  extends: St,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Ge($t({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, jt = ["data-p"];
function Dt(e, s, i, S, m, l) {
  return d(), f("span", de({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (d(), B(Ze(e.$slots.icon), de({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (d(), f("span", de({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : k("", !0), e.value != null || e.$slots.default ? Be(e.$slots, "default", {
    key: 2
  }, function() {
    return [h("span", de({
      class: e.cx("label")
    }, e.ptm("label")), H(e.value), 17)];
  }) : k("", !0)], 16, jt);
}
Me.render = Dt;
const Lt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Mt = {
  key: 0,
  "aria-hidden": "true"
}, Pt = { class: "kx-header-stat" }, Ot = { class: "kx-header-stat-label" }, Rt = /* @__PURE__ */ je({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (s, i) => e.items.length ? (d(), f("span", Lt, [
      (d(!0), f(ee, null, Ce(e.items, (S, m) => (d(), f(ee, { key: m }, [
        m ? (d(), f("span", Mt, " · ")) : k("", !0),
        h("span", Pt, [
          S.icon ? (d(), B(o(O), {
            key: 0,
            icon: S.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : k("", !0),
          h("span", Ot, H(S.value.toLocaleString()) + " " + H(S.label), 1)
        ])
      ], 64))), 128))
    ])) : k("", !0);
  }
}), At = 2e3;
function Te(e) {
  const s = e.margin ?? 8, i = e.gap ?? 4, S = Math.max(0, e.viewportWidth), m = Math.max(0, e.viewportHeight), l = Math.max(0, S - s * 2), L = Math.min(Math.max(0, e.requestedWidth), l), q = e.align === "right" ? e.anchor.right - L : e.anchor.left, R = Math.max(s, Math.min(q, S - s - L)), j = Math.max(0, m - e.anchor.bottom - i - s), _ = Math.max(0, e.anchor.top - i - s), y = j < e.requestedMaxHeight && _ > j ? "above" : "below", c = y === "above" ? _ : j, b = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), c)), M = Math.min(Math.max(0, e.panelHeight ?? b), b), x = y === "above" ? e.anchor.top - i - M : e.anchor.bottom + i, P = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(R - P.left),
    width: Math.round(L),
    maxHeight: b,
    side: y,
    top: Math.round(x - P.top)
  };
}
const Ht = /* @__PURE__ */ je({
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
  setup(e, { emit: s }) {
    const i = e, S = s, m = D(null), l = D({ position: "fixed", visibility: "hidden" });
    function L() {
      const x = i.anchor, P = m.value;
      if (!x || !P) return;
      const A = x.getBoundingClientRect(), N = i.width === "anchor" ? Math.max(i.minWidth, A.width) : Math.max(i.minWidth, i.width), I = {
        anchor: A,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: N,
        requestedMaxHeight: i.maxHeight,
        align: i.align,
        gap: i.gap
      }, J = Te(I);
      Object.assign(P.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${J.width}px`,
        maxHeight: `${J.maxHeight}px`,
        visibility: "hidden"
      });
      const V = P.getBoundingClientRect(), Y = Te({
        ...I,
        containingBlockOrigin: { left: V.left, top: V.top },
        panelHeight: V.height
      }), F = {
        position: "fixed",
        left: `${Y.left}px`,
        top: `${Y.top}px`,
        width: `${Y.width}px`,
        maxHeight: `${Y.maxHeight}px`,
        "--anchored-panel-available-height": `${Y.maxHeight}px`,
        margin: "0",
        zIndex: String(i.zIndex),
        visibility: "visible"
      };
      l.value = F;
    }
    let q = null, R = !1;
    function j() {
      R || !i.open || (R = !0, requestAnimationFrame(() => {
        R = !1, i.open && L();
      }));
    }
    function _() {
      typeof ResizeObserver > "u" || (q = new ResizeObserver(j), m.value && q.observe(m.value), i.anchor && q.observe(i.anchor));
    }
    function y() {
      q?.disconnect(), q = null, R = !1;
    }
    we(() => i.open, async (x) => {
      y(), x && (l.value = { position: "fixed", visibility: "hidden" }, await Le(), L(), _());
    }, { immediate: !0 });
    function c(x) {
      if (!i.open) return;
      const P = x.composedPath();
      m.value && P.includes(m.value) || i.anchor && P.includes(i.anchor) || S("update:open", !1);
    }
    function b(x) {
      !i.open || x.key !== "Escape" || (x.preventDefault(), x.stopImmediatePropagation(), S("update:open", !1));
    }
    function M() {
      i.open && L();
    }
    return document.addEventListener("click", c), document.addEventListener("keydown", b, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), Se(() => {
      y(), document.removeEventListener("click", c), document.removeEventListener("keydown", b, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (x, P) => e.open ? (d(), f("div", {
      key: 0,
      ref_key: "panel",
      ref: m,
      class: "anchored-panel",
      style: et(l.value)
    }, [
      Be(x.$slots, "default")
    ], 4)) : k("", !0);
  }
});
function Nt() {
  let e = 0;
  return () => {
    const s = ++e;
    return () => s === e;
  };
}
const Oe = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, ze = Object.keys(Oe), Pe = [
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
function Ee(e, s) {
  const i = { ...e, stat_items: s?.stat_items };
  for (const S of Pe) {
    const m = s?.[S];
    m === void 0 ? delete i[S] : i[S] = m;
  }
  return i;
}
const Ie = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Tt({ detail: e }) {
  const s = D(!1), i = D(""), S = D(""), m = D(!1), l = D(""), L = D([]), q = D(""), R = D([]), j = D([]), _ = D("");
  let y = !0;
  const c = Nt();
  let b = !1, M = !1, x = 0, P = !1;
  const A = /* @__PURE__ */ new Set(), N = he(() => {
    const n = q.value.trim().toLowerCase();
    return n ? L.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : L.value;
  });
  function I(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function J() {
    if (!y) return !1;
    const n = c();
    x++, s.value = !0, i.value = "", S.value = "", l.value = "";
    try {
      const { data: t } = await X.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const v = t?.error || "failed to load knowledge bases";
        if (I(v))
          return n() && y && (l.value = Ie), !1;
        throw new Error(v);
      }
      return n() && y && (L.value = t.items || [], m.value = !0), !0;
    } catch (t) {
      const v = ue(t, "could not load knowledge bases");
      return n() && y && (I(v) ? l.value = Ie : S.value = v), !1;
    } finally {
      n() && (s.value = !1, y && M && !b && $(), A.size && ie());
    }
  }
  async function V() {
    try {
      const { data: n } = await X.get("/api/v1/knowledge/models");
      R.value = n?.success ? n.models || [] : [];
    } catch {
      R.value = [];
    }
  }
  async function Y() {
    try {
      const { data: n } = await X.get("/api/v1/knowledge/engines");
      j.value = n?.success ? n.engines || [] : [];
    } catch {
      j.value = [];
    }
  }
  function F(n) {
    return j.value.find((t) => t.kb_type === n);
  }
  async function ce() {
    _.value = "";
    try {
      const [n, t] = await Promise.all([
        X.get("/api/v1/knowledge/engines"),
        X.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      j.value = n.data.engines || [], R.value = t.data.models || [];
    } catch (n) {
      j.value = [], R.value = [], _.value = ue(n, "Could not load knowledge engines.");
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
    let v = n;
    for (const g of t.split(".")) {
      if (!te(v)) return;
      v = v[g];
    }
    return v;
  }
  function oe(n, t) {
    if (!Array.isArray(t)) return [];
    const v = [];
    for (const g of t) {
      const T = ne(n, g.path), w = typeof T == "number" ? T : Number(T || 0);
      w < (g.min ?? 0) || v.push({ icon: g.icon, value: w, label: String(w === 1 ? g.singular : g.plural) });
    }
    return v;
  }
  function G(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function K(n, t) {
    return ze.some((v) => G(n, v)) ? !0 : Array.isArray(t) ? t.some((v) => {
      const g = v.path || "";
      return g !== "" && G(n, g.split(".")[0]);
    }) : !1;
  }
  function fe(n, t, v) {
    const g = String(t.kb_type || v || ""), T = F(g), w = {
      kb_type: g || v,
      badge: T?.badge
    };
    for (const re of ze) {
      const le = t[re];
      G(t, re) && typeof le == "number" && (w[re] = le);
    }
    return (K(t, T?.stats_spec) || G(t, "kb_type")) && (w.stat_items = oe({ ...n, ...t }, T?.stats_spec)), w;
  }
  function ve(n, t, v = []) {
    const g = {};
    typeof t.title == "string" && (g.name = t.title), typeof t.comment == "string" && (g.description = t.comment), typeof t.icon == "string" && (g.icon = t.icon), typeof t.status == "string" && (g.status = t.status), typeof t.auto_summary == "string" && (g.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (g.auto_description = t.auto_description), typeof t.kb_type == "string" && (g.kb_type = t.kb_type), n.stats_from_store || Object.assign(g, fe(n, t, g.kb_type || n.kb_type));
    const T = { ...n, ...g };
    for (const w of v) {
      const re = w === "title" ? "name" : w;
      n.stats_from_store && Pe.some((le) => le === re) || delete T[re];
    }
    return T;
  }
  const ae = D(null);
  function se(n, t) {
    const v = pe(t.meta) || {}, g = t.deleted || [], T = L.value.find((w) => w.id === n && w.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    T?.stats_from_store && (Pe.some((w) => G(v, w) || g.includes(w)) || K(v, F(T.kb_type || "")?.stats_spec)) && (A.add(n), ie()), L.value = L.value.map((w) => w.id === n ? ve(w, v, g) : w), e.value?.id === n && (e.value = ve(e.value, v, g));
  }
  async function ie() {
    if (!(P || s.value || !y || !A.size)) {
      P = !0;
      try {
        for (await Promise.resolve(); y && !s.value && A.size; ) {
          const n = [...A].slice(0, 100);
          for (const w of n) A.delete(w);
          const t = x, { data: v } = await X.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!y) return;
          if (t !== x) {
            for (const w of n) A.add(w);
            continue;
          }
          if (!v?.success) continue;
          const g = new Map(
            (v.items || []).map((w) => [w.id, w])
          ), T = new Set(n);
          L.value = L.value.map((w) => w.stats_from_store && T.has(w.id) ? Ee(w, g.get(w.id)) : w), e.value?.stats_from_store && T.has(e.value.id) && (e.value = Ee(e.value, g.get(e.value.id)));
        }
      } catch {
      } finally {
        P = !1, A.size && ie();
      }
    }
  }
  function p() {
    y = !1, M = !1, A.clear(), C?.(), ae.value?.(), ae.value = null;
  }
  async function $() {
    if (y) {
      if (b || s.value) {
        M = !0;
        return;
      }
      b = !0;
      try {
        do
          M = !1, await J();
        while (y && M);
      } finally {
        b = !1;
      }
    }
  }
  const C = Ve("@message", (n) => {
    const t = lt(n, void 0, Oe);
    if (!t) return;
    const v = L.value.some((g) => g.id === t.component_id);
    (v || e.value?.id === t.component_id) && se(t.component_id, t), !v && typeof t.meta.kb_type == "string" && t.meta.kb_type && $();
  });
  return Se(p), {
    loading: s,
    error: i,
    catalogError: S,
    catalogLoaded: m,
    notice: l,
    kbs: L,
    query: q,
    filtered: N,
    models: R,
    engines: j,
    dialogLoadError: _,
    load: J,
    loadModels: V,
    loadEngines: Y,
    engineFor: F,
    loadDialogCatalog: ce,
    detailUnsub: ae,
    applyComponentMetaEvent: se,
    clearComponentSubscriptions: p
  };
}
function zt({ detail: e, detailUnsub: s, kbs: i, engines: S, engineFor: m, applyComponentMetaEvent: l, route: L, navigate: q, loadEngines: R }) {
  const j = D(!1), _ = D(""), y = D(null);
  let c = null, b = 0, M = 0;
  const x = he(() => e.value ? m(e.value.kb_type || "")?.manage_ui_id : void 0), P = he(() => (e.value ? m(e.value.kb_type || "")?.manage_views : void 0) || []), A = he(() => P.value.length > 1), N = D(""), I = D("");
  let J = !1, V = 0;
  function Y() {
    const p = e.value?.kb_type;
    return p ? `kx:kb:detail-view:${p}` : null;
  }
  we(P, (p) => {
    if (!p.length) {
      N.value = "";
      return;
    }
    const $ = p.map((t) => t.id);
    let C = "";
    try {
      const t = Y();
      C = t && localStorage.getItem(t) || "";
    } catch {
    }
    const n = $.includes(C) ? C : $[0];
    n !== N.value && (N.value = n);
  }, { immediate: !0 });
  function F() {
    const p = { kb_id: e.value?.id, route: I.value };
    return N.value && (p.view = N.value), JSON.stringify(p);
  }
  function ce(p) {
    if (p !== N.value) {
      N.value = p;
      try {
        const $ = Y();
        $ && localStorage.setItem($, p);
      } catch {
      }
      try {
        c?.setAttribute("config", F());
      } catch {
      }
    }
  }
  function te(p) {
    p.stopPropagation();
    const $ = e.value?.id;
    if (!$ || J) return;
    const C = typeof p.detail == "string" ? p.detail : p.detail?.path ?? p.detail?.route ?? "", n = String(C || "").replace(/^\/+/, "");
    I.value = n, G(n ? `${$}/${n}` : $);
  }
  function pe(p) {
    p.stopPropagation();
  }
  function ne(p = !0) {
    p && M++, c && (c.removeEventListener("kb-changed", pe), c.removeEventListener("navigate", te), c.remove(), c = null);
  }
  async function oe() {
    const p = ++M;
    ne(!1);
    const $ = x.value, C = y.value, n = e.value?.id;
    if (!$ || !C || !n) return;
    try {
      await We($, { timeoutMs: 8e3 });
    } catch {
    }
    if (p !== M || e.value?.id !== n || x.value !== $ || y.value !== C) return;
    C.replaceChildren();
    const t = document.createElement($);
    try {
      t.setAttribute("config", F());
    } catch {
    }
    t.addEventListener("kb-changed", pe), t.addEventListener("navigate", te), C.appendChild(t), c = t;
  }
  function G(p) {
    J || q(p);
  }
  function K(p, $) {
    return b === p && e.value?.id === $;
  }
  async function fe(p, $ = !0) {
    const C = ++b, n = p.id;
    e.value = { ...p }, s.value?.(), s.value = n ? ct(n, (t) => l(n, t), Oe) : null, _.value = "", j.value = !0, ne(), $ && G(n);
    try {
      const { data: t } = await X.get(`/api/v1/knowledge/${n}`);
      if (!K(C, n)) return;
      if (t?.success) {
        const v = { ...e.value, ...t };
        e.value = t.stats_from_store ? Ee(v, t) : v;
      } else _.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!K(C, n)) return;
      _.value = ue(t, "could not load knowledge base");
    } finally {
      K(C, n) && (j.value = !1);
    }
    K(C, n) && (S.value.length || await R(), K(C, n) && (await Le(), K(C, n) && await oe()));
  }
  async function ve() {
    const p = e.value?.id;
    if (!p) return;
    const $ = ++b;
    _.value = "";
    try {
      const { data: C } = await X.get(`/api/v1/knowledge/${p}`);
      if (!K($, p)) return;
      if (C?.success) {
        const n = { ...e.value, ...C };
        e.value = C.stats_from_store ? Ee(n, C) : n;
      } else _.value = C?.error || "could not load knowledge base";
    } catch (C) {
      if (!K($, p)) return;
      _.value = ue(C, "could not load knowledge base");
    }
    if (K($, p) && (await Le(), !!K($, p)))
      try {
        c?.setAttribute("config", F());
      } catch {
      }
  }
  function ae() {
    const p = e.value?.id;
    if (!p || !I.value) {
      se();
      return;
    }
    q({ path: p, back: { within: p } });
  }
  function se(p = !0) {
    b++, ne(), s.value?.(), s.value = null, e.value = null, I.value = "", p && G("");
  }
  async function ie(p) {
    const $ = ++V, C = String(p || "").split("/").filter(Boolean), n = C[0] || "", t = C.slice(1).join("/");
    J = !0;
    try {
      if ($ !== V) return;
      if (!n)
        e.value && se(!1);
      else if (e.value?.id !== n) {
        I.value = t;
        const v = i.value.find((g) => g.id === n);
        if (await fe(v || { id: n }, !1), $ !== V) return;
      } else if (t !== I.value) {
        I.value = t;
        try {
          c?.setAttribute("config", F());
        } catch {
        }
      }
    } finally {
      $ === V && (J = !1);
    }
  }
  return we(L, (p) => {
    ie(p);
  }), Se(() => {
    ne(), s.value?.(), s.value = null;
  }), {
    detailLoading: j,
    detailError: _,
    detailHost: y,
    detailManageTag: x,
    detailViews: P,
    detailHasViews: A,
    detailView: N,
    innerRoute: I,
    setDetailView: ce,
    openDetail: fe,
    refreshOpenDetail: ve,
    closeDetail: se,
    backDetail: ae,
    applyRoute: ie,
    pushRoute: G,
    unmountDetailWc: ne
  };
}
function It(e) {
  return "/automations/create/kickside.sync%3Async/" + encodeURIComponent(JSON.stringify({ sink_port: "kickside.knowledge.sink:kb_upload", sink_config: { kb_id: e } }));
}
const qt = { class: "kx" }, Kt = { class: "kx-head" }, Bt = { class: "kx-head-icon" }, Vt = { class: "kx-head-actions" }, Wt = {
  key: 0,
  class: "kx-count"
}, Ut = { class: "kx-search" }, Jt = {
  key: 0,
  class: "kx-err"
}, Yt = {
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
}, cn = {
  key: 1,
  class: "kx-card-meta"
}, dn = { class: "kx-card-actions" }, un = { class: "kx-card-desc" }, pn = {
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
}, xn = ["aria-selected", "onClick"], Sn = {
  key: 0,
  class: "kx-err"
}, $n = {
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
}, be = 2, ke = 4, $e = 8, Ln = /* @__PURE__ */ je({
  __name: "knowledge",
  setup(e) {
    const s = (u) => (u ?? 0).toLocaleString();
    function i(u, r) {
      return ((u.access_level ?? 0) & r) !== 0;
    }
    function S(u) {
      return typeof u.access_level == "number" && !i(u, be | ke | $e);
    }
    function m(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const l = D(null), L = Tt({ detail: l }), {
      loading: q,
      error: R,
      catalogError: j,
      catalogLoaded: _,
      notice: y,
      kbs: c,
      query: b,
      filtered: M,
      models: x,
      engines: P,
      dialogLoadError: A,
      load: N,
      loadEngines: I,
      engineFor: J,
      loadDialogCatalog: V,
      detailUnsub: Y,
      applyComponentMetaEvent: F
    } = L, ce = dt(), te = ut(), pe = zt({
      detail: l,
      detailUnsub: Y,
      kbs: c,
      engines: P,
      engineFor: J,
      applyComponentMetaEvent: F,
      route: he(() => ce.value.route),
      navigate: (u) => te("navigate", u),
      loadEngines: I
    }), {
      detailLoading: ne,
      detailError: oe,
      detailHost: G,
      detailManageTag: K,
      detailViews: fe,
      detailHasViews: ve,
      detailView: ae,
      setDetailView: se,
      openDetail: ie,
      refreshOpenDetail: p,
      closeDetail: $,
      backDetail: C,
      applyRoute: n
    } = pe;
    function t(u) {
      l.value ? oe.value = u : R.value = u;
    }
    const v = D(!1), g = D(null);
    async function T() {
      g.value = null, await V(), v.value = !0;
    }
    async function w(u) {
      if (i(u, be)) {
        R.value = "", oe.value = "", A.value = "", P.value.length || await I();
        try {
          const { data: r } = await X.get(`/api/v1/knowledge/${u.id}`);
          if (!r?.success) throw new Error(r?.error || "could not load knowledge base settings");
          if (!i(r, be)) {
            await N(), l.value?.id === u.id && (l.value = { ...l.value, access_level: r.access_level }), t("You no longer have permission to edit this knowledge base.");
            return;
          }
          g.value = {
            id: u.id,
            name: r.name ?? u.name,
            description: r.description ?? u.description,
            icon: r.icon ?? u.icon,
            kb_type: r.kb_type ?? u.kb_type,
            embedding_model: r.embedding_model,
            config: r.config && typeof r.config == "object" ? r.config : {}
          }, v.value = !0;
        } catch (r) {
          g.value = null, v.value = !1, t(ue(r, "could not load knowledge base settings"));
        }
      }
    }
    async function re() {
      v.value = !1;
      const u = l.value?.id;
      if (await N(), u && g.value && g.value.id === u)
        try {
          const { data: r } = await X.get(`/api/v1/knowledge/${u}`);
          r?.success && l.value && l.value.id === u && (l.value = { ...l.value, ...r });
        } catch {
        }
      g.value = null;
    }
    async function le(u) {
      if (!(!i(u, ke) || !await it.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), R.value = "";
        try {
          const { data: a } = await X.delete(`/api/v1/knowledge/${u.id}`);
          if (!a?.success) throw new Error(a?.error || "delete failed");
          Ye(u.id, a), l.value?.id === u.id && $(), await N();
        } catch (a) {
          t(ue(a, "delete failed"));
        }
      }
    }
    const ge = D(!1), De = D(null), ye = D(null);
    function Re(u) {
      i(u, $e) && (De.value = u, ge.value = !0);
    }
    function Ae() {
      ge.value = !1, De.value = null;
    }
    const me = D(!1), He = D(null);
    function Ne(u) {
      u.key === "Escape" && ge.value && Ae();
    }
    tt(() => {
      window.addEventListener("keydown", Ne);
    }), Se(() => {
      window.removeEventListener("keydown", Ne);
    });
    async function Je() {
      const u = De.value;
      if (!ye.value || !u) return;
      if (ye.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await We("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const r = document.createElement("kickside-share");
      r.setAttribute("config", JSON.stringify({
        resource_id: u.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(u.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(u.id)}`,
        title: u.name || ""
      })), r.style.display = "block", r.addEventListener("close", Ae), ye.value.appendChild(r);
    }
    we([ge, ye], async () => {
      ge.value && ye.value && await Je();
    }), Qe(async () => {
      try {
        await Promise.all([N(), I(), p()]), !l.value && ce.value.route && await n(ce.value.route);
      } catch (u) {
        R.value = ue(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Ye } = kt(c, (u) => u.id, (u) => {
      l.value?.id === u && $();
    }, N);
    return (u, r) => (d(), f("div", qt, [
      l.value ? (d(), f(ee, { key: 1 }, [
        h("div", vn, [
          h("div", gn, [
            h("button", {
              class: "kx-back",
              onClick: r[1] || (r[1] = (a) => o(C)())
            }, [
              E(o(O), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              r[16] || (r[16] = Z(" Back", -1))
            ]),
            h("h1", {
              class: "kx-title",
              title: l.value.name || "(untitled)"
            }, H(l.value.name || "(untitled)"), 9, yn),
            S(l.value) ? (d(), f("span", mn, "Read only")) : k("", !0),
            l.value.badge ? (d(), B(o(Me), {
              key: 1,
              severity: m(l.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: W(() => [
                E(o(O), {
                  icon: l.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                Z(H(l.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : k("", !0),
            E(Rt, {
              items: l.value.stat_items || []
            }, null, 8, ["items"]),
            l.value.auto_summary || l.value.auto_description ? (d(), f("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: He,
              class: "kx-summary"
            }, [
              E(o(Q), {
                severity: "secondary",
                outlined: "",
                class: U(["kx-summary-btn", { on: me.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": me.value,
                onClick: r[2] || (r[2] = _e((a) => me.value = !me.value, ["stop"]))
              }, {
                icon: W(({ class: a }) => [
                  E(o(O), {
                    icon: "tabler:sparkles",
                    class: U(a),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              E(Ht, {
                open: me.value,
                "onUpdate:open": r[4] || (r[4] = (a) => me.value = a),
                anchor: He.value,
                width: 340
              }, {
                default: W(() => [
                  h("div", {
                    class: "kx-summary-pop",
                    onClick: r[3] || (r[3] = _e(() => {
                    }, ["stop"]))
                  }, [
                    h("div", hn, [
                      E(o(O), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      r[17] || (r[17] = h("span", null, "About this knowledge base", -1))
                    ]),
                    l.value.auto_summary ? (d(), f("p", bn, H(l.value.auto_summary), 1)) : k("", !0),
                    l.value.auto_description ? (d(), f("p", kn, H(l.value.auto_description), 1)) : k("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : k("", !0)
          ]),
          h("div", _n, [
            o(ve) ? (d(), f("div", wn, [
              (d(!0), f(ee, null, Ce(o(fe), (a) => (d(), f("button", {
                key: a.id,
                class: U(["kx-viewseg-btn", { on: o(ae) === a.id }]),
                role: "tab",
                "aria-selected": o(ae) === a.id,
                onClick: (z) => o(se)(a.id)
              }, [
                a.icon ? (d(), B(o(O), {
                  key: 0,
                  icon: a.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : k("", !0),
                Z(" " + H(a.label), 1)
              ], 10, xn))), 128))
            ])) : k("", !0),
            i(l.value, be) ? (d(), B(o(Q), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: r[5] || (r[5] = (a) => w(l.value))
            }, {
              icon: W(({ class: a }) => [
                E(o(O), {
                  icon: "tabler:pencil",
                  class: U(a),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : k("", !0),
            i(l.value, $e) ? (d(), B(o(Q), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: r[6] || (r[6] = (a) => Re(l.value))
            }, {
              icon: W(({ class: a }) => [
                E(o(O), {
                  icon: "tabler:share",
                  class: U(a),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : k("", !0),
            E(o(Q), {
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Sync from an app",
              onClick: r[7] || (r[7] = (a) => o(te)("navigate", o(It)(l.value.id)))
            }, {
              icon: W(({ class: a }) => [
                E(o(O), {
                  icon: "tabler:refresh",
                  class: U(a),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            }),
            i(l.value, ke) ? (d(), B(o(Q), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: r[8] || (r[8] = (a) => le(l.value))
            }, {
              icon: W(({ class: a }) => [
                E(o(O), {
                  icon: "tabler:trash",
                  class: U(a),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : k("", !0)
          ])
        ]),
        o(oe) ? (d(), f("div", Sn, H(o(oe)), 1)) : k("", !0),
        h("div", {
          class: U(["kx-body", { "kx-body-bleed": o(K) }])
        }, [
          o(ne) ? (d(), f("div", $n, [
            E(o(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            r[18] || (r[18] = Z(" Loading… ", -1))
          ])) : (d(), f(ee, { key: 1 }, [
            o(K) ? k("", !0) : (d(), f("div", Cn, [
              l.value.description ? (d(), f("div", En, H(l.value.description), 1)) : k("", !0),
              h("div", jn, [
                l.value.embedding_model ? (d(), f("span", Dn, [
                  E(o(O), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  Z(H(l.value.embedding_model), 1)
                ])) : k("", !0)
              ])
            ])),
            h("div", {
              ref_key: "detailHost",
              ref: G,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (d(), f(ee, { key: 0 }, [
        h("header", Kt, [
          h("div", Bt, [
            E(o(O), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          r[10] || (r[10] = h("div", { class: "kx-head-text" }, [
            h("h1", { class: "kx-head-title" }, "Knowledge"),
            h("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          h("div", Vt, [
            o(_) ? (d(), f("span", Wt, H(o(c).length) + " knowledge base" + H(o(c).length !== 1 ? "s" : ""), 1)) : k("", !0),
            h("div", Ut, [
              E(o(O), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              nt(h("input", {
                "onUpdate:modelValue": r[0] || (r[0] = (a) => ot(b) ? b.value = a : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [at, o(b)]
              ])
            ]),
            o(c).length ? (d(), B(o(Q), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: T
            }, {
              icon: W(({ class: a }) => [
                E(o(O), {
                  icon: "tabler:plus",
                  class: U(a),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : k("", !0)
          ])
        ]),
        o(R) ? (d(), f("div", Jt, H(o(R)), 1)) : k("", !0),
        o(j) ? (d(), f("div", Yt, H(o(j)), 1)) : k("", !0),
        o(y) ? (d(), f("div", Ft, [
          E(o(O), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          r[11] || (r[11] = h("span", null, [
            h("strong", null, "No knowledge engine installed."),
            Z(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : k("", !0),
        h("div", Gt, [
          o(q) && !o(c).length ? (d(), f("div", Qt, [
            E(o(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            r[12] || (r[12] = Z(" Loading… ", -1))
          ])) : o(j) ? (d(), B(o(Q), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: o(N)
          }, null, 8, ["onClick"])) : o(_) && !o(y) && !o(c).length ? (d(), f("div", Xt, [
            h("div", Zt, [
              E(o(O), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            r[13] || (r[13] = h("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            r[14] || (r[14] = h("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            E(o(Q), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: T
            }, {
              icon: W(({ class: a }) => [
                E(o(O), {
                  icon: "tabler:plus",
                  class: U(a),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : k("", !0),
          o(c).length && !o(M).length ? (d(), f("div", en, [...r[15] || (r[15] = [
            h("div", { class: "kx-empty-title" }, "No matches", -1),
            h("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : o(M).length ? (d(), f("div", tn, [
            (d(!0), f(ee, null, Ce(o(M), (a) => (d(), f("div", {
              key: a.id,
              class: "kx-card"
            }, [
              i(a, ke) ? (d(), B(bt, {
                key: 0,
                state: a,
                onRetry: (z) => le(a)
              }, null, 8, ["state", "onRetry"])) : a.deleting_at ? (d(), f("span", nn, "Deletion requested")) : k("", !0),
              h("div", on, [
                h("span", an, [
                  E(o(O), {
                    icon: a.icon || a.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                h("div", sn, [
                  h("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: a.name || "(untitled)",
                    "aria-label": `Open ${a.name || "knowledge base"}`,
                    disabled: !!a.deleting_at,
                    onClick: (z) => o(ie)(a)
                  }, H(a.name || "(untitled)"), 9, rn),
                  S(a) ? (d(), f("span", ln, "Read only")) : k("", !0),
                  a.badge ? (d(), f("div", cn, [
                    E(o(Me), {
                      severity: m(a.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: W(() => [
                        E(o(O), {
                          icon: a.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        Z(H(a.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : k("", !0)
                ]),
                h("div", dn, [
                  i(a, be) ? (d(), B(o(Q), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${a.name}`,
                    onClick: (z) => !a.deleting_at && w(a),
                    disabled: !!a.deleting_at
                  }, {
                    icon: W(({ class: z }) => [
                      E(o(O), {
                        icon: "tabler:pencil",
                        class: U(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : k("", !0),
                  i(a, $e) ? (d(), B(o(Q), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${a.name}`,
                    onClick: (z) => Re(a),
                    disabled: !!a.deleting_at
                  }, {
                    icon: W(({ class: z }) => [
                      E(o(O), {
                        icon: "tabler:share",
                        class: U(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : k("", !0),
                  i(a, ke) ? (d(), B(o(Q), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${a.name}`,
                    onClick: (z) => le(a),
                    disabled: !!a.deleting_at
                  }, {
                    icon: W(({ class: z }) => [
                      E(o(O), {
                        icon: "tabler:trash",
                        class: U(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : k("", !0)
                ])
              ]),
              h("div", un, H(a.description || "No description"), 1),
              a.stat_items && a.stat_items.length ? (d(), f("div", pn, [
                (d(!0), f(ee, null, Ce(a.stat_items, (z, Fe) => (d(), f("span", {
                  key: Fe,
                  class: "kx-stat",
                  title: `${s(z.value)} ${z.label}`,
                  "aria-label": `${s(z.value)} ${z.label}`
                }, [
                  z.icon ? (d(), B(o(O), {
                    key: 0,
                    icon: z.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : k("", !0),
                  Z(H(s(z.value)), 1)
                ], 8, fn))), 128))
              ])) : k("", !0)
            ]))), 128))
          ])) : k("", !0)
        ])
      ], 64)),
      E(st, {
        open: v.value,
        api: o(X),
        engines: o(P),
        models: o(x),
        target: g.value,
        "load-error": o(A),
        onRetry: o(V),
        onClose: r[9] || (r[9] = (a) => v.value = !1),
        onSaved: re
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ge.value ? (d(), f("div", {
        key: 2,
        ref_key: "shareHost",
        ref: ye
      }, null, 512)) : k("", !0)
    ]));
  }
}), Nn = {
  rootComponent: Ln,
  plugins: [Xe]
};
export {
  Nn as mountConfig
};
//# sourceMappingURL=lazy-mount-BSoTpRii.js.map
