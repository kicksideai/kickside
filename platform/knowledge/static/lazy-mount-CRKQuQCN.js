import { B as Ke, s as Be, f as Qe, u as Xe, P as Ze } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as c, createElementBlock as f, mergeProps as de, createElementVNode as h, defineComponent as je, computed as be, withModifiers as ke, Fragment as ee, createTextVNode as Z, toDisplayString as H, createCommentVNode as b, createVNode as j, unref as o, watch as we, onBeforeUnmount as Se, createBlock as B, resolveDynamicComponent as et, renderSlot as Ve, renderList as Ce, ref as D, nextTick as Le, normalizeStyle as tt, onMounted as nt, withDirectives as ot, isRef as at, vModelText as st, withCtx as F, normalizeClass as G } from "vue";
import { s as X, e as ue, _ as it } from "./KbDialog.vue_vue_type_script_setup_true_lang-BMXlWlNy.js";
import { on as We, api as Q, loadByTagName as Ue, host as rt } from "@wippy-fe/proxy";
import { c as lt, a as ct, s as dt, u as ut, b as pt } from "./constants-CBuugbZG.js";
import { Icon as R } from "@iconify/vue";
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
function ht(e, a, i, S, m, r) {
  return c(), f("div", de({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(c(), f("svg", de({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, e.ptm("spin")), [h("circle", de({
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
    const a = e, i = be(() => a.state.deletion_job === null || ["dead", "cancelled"].includes(a.state.deletion_job?.status || ""));
    return (S, m) => e.state.deleting_at ? (c(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: m[1] || (m[1] = ke(() => {
      }, ["stop"])),
      onKeydown: m[2] || (m[2] = ke(() => {
      }, ["stop"]))
    }, [
      i.value ? (c(), f(ee, { key: 0 }, [
        h("span", null, [
          m[3] || (m[3] = Z("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (c(), f("span", bt, ": " + H(e.state.deletion_job.last_error), 1)) : b("", !0)
        ]),
        j(o(X), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: m[0] || (m[0] = ke((r) => S.$emit("retry"), ["stop"]))
        })
      ], 64)) : (c(), f(ee, { key: 1 }, [
        j(o(Je), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        m[4] || (m[4] = h("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : b("", !0);
  }
});
function _t(e, a, i, S) {
  const m = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function L(E, _) {
    const y = e.value.find((A) => a(A) === E), d = r.get(E), k = _?.job_id || d?.state.deletion_job_id || y?.deletion_job_id, M = d ? d.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((d || y?.deleting_at) && k === M || k && d?.superseded.has(k)) return;
    const x = {
      deleting_at: d?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: k
    }, P = new Set(d?.superseded);
    for (const A of [d?.state.deletion_job_id, y?.deletion_job_id])
      A && A !== k && P.add(A);
    r.set(E, { state: x, superseded: P }), y && (Object.assign(y, x), y.deletion_job = void 0);
  }
  const q = we(() => e.value, (E, _ = []) => {
    const y = E.filter((d) => !m.has(a(d)));
    for (const d of _)
      m.has(a(d)) || y.some((k) => a(k) === a(d)) || (i?.(a(d)), d.deleting_at && S?.(a(d)));
    if (y.length !== E.length) {
      e.value = y;
      return;
    }
    for (const d of E) {
      d.deleting_at && d.deletion_job === void 0 && !_.includes(d) && (d.deletion_job = null);
      const k = r.get(a(d));
      if (k) {
        const x = d.deletion_job_id;
        d.deleting_at && x && x !== k.state.deletion_job_id && !k.superseded.has(x) && (k.state.deletion_job_id && k.superseded.add(k.state.deletion_job_id), k.state.deletion_job_id = x), x !== k.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, k.state);
      }
      const M = _.find((x) => a(x) === a(d));
      d.deletion_job === void 0 && M?.deletion_job_id === d.deletion_job_id && (d.deletion_job = M?.deletion_job);
    }
  }, { immediate: !0 }), O = We("@message", (E) => {
    const _ = lt(E);
    if (!_) return;
    const y = e.value.find((d) => a(d) === _.component_id);
    _.event === "component.deleted" ? (y && !m.has(_.component_id) && (i?.(_.component_id), S?.(_.component_id)), m.add(_.component_id), r.delete(_.component_id), e.value = e.value.filter((d) => a(d) !== _.component_id)) : y && L(_.component_id, { job_id: _.deletion_job_id });
  });
  return Se(() => {
    q(), typeof O == "function" && O();
  }), { acceptDeletion: L };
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
  root: function(a) {
    var i = a.props;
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
  return xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(a) {
    return typeof a;
  } : function(a) {
    return a && typeof Symbol == "function" && a.constructor === Symbol && a !== Symbol.prototype ? "symbol" : typeof a;
  }, xe(e);
}
function Ct(e, a, i) {
  return (a = Et(a)) in e ? Object.defineProperty(e, a, { value: i, enumerable: !0, configurable: !0, writable: !0 }) : e[a] = i, e;
}
function Et(e) {
  var a = jt(e, "string");
  return xe(a) == "symbol" ? a : a + "";
}
function jt(e, a) {
  if (xe(e) != "object" || !e) return e;
  var i = e[Symbol.toPrimitive];
  if (i !== void 0) {
    var S = i.call(e, a);
    if (xe(S) != "object") return S;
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
      return Qe(Ct({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Dt = ["data-p"];
function Lt(e, a, i, S, m, r) {
  return c(), f("span", de({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (c(), B(et(e.$slots.icon), de({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (c(), f("span", de({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : b("", !0), e.value != null || e.$slots.default ? Ve(e.$slots, "default", {
    key: 2
  }, function() {
    return [h("span", de({
      class: e.cx("label")
    }, e.ptm("label")), H(e.value), 17)];
  }) : b("", !0)], 16, Dt);
}
Me.render = Lt;
const Mt = {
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
    return (a, i) => e.items.length ? (c(), f("span", Mt, [
      (c(!0), f(ee, null, Ce(e.items, (S, m) => (c(), f(ee, { key: m }, [
        m ? (c(), f("span", Pt, " · ")) : b("", !0),
        h("span", Ot, [
          S.icon ? (c(), B(o(R), {
            key: 0,
            icon: S.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : b("", !0),
          h("span", Rt, H(S.value.toLocaleString()) + " " + H(S.label), 1)
        ])
      ], 64))), 128))
    ])) : b("", !0);
  }
}), Ht = 2e3;
function Te(e) {
  const a = e.margin ?? 8, i = e.gap ?? 4, S = Math.max(0, e.viewportWidth), m = Math.max(0, e.viewportHeight), r = Math.max(0, S - a * 2), L = Math.min(Math.max(0, e.requestedWidth), r), q = e.align === "right" ? e.anchor.right - L : e.anchor.left, O = Math.max(a, Math.min(q, S - a - L)), E = Math.max(0, m - e.anchor.bottom - i - a), _ = Math.max(0, e.anchor.top - i - a), y = E < e.requestedMaxHeight && _ > E ? "above" : "below", d = y === "above" ? _ : E, k = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), d)), M = Math.min(Math.max(0, e.panelHeight ?? k), k), x = y === "above" ? e.anchor.top - i - M : e.anchor.bottom + i, P = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(O - P.left),
    width: Math.round(L),
    maxHeight: k,
    side: y,
    top: Math.round(x - P.top)
  };
}
const Nt = /* @__PURE__ */ je({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Ht }
  },
  emits: ["update:open"],
  setup(e, { emit: a }) {
    const i = e, S = a, m = D(null), r = D({ position: "fixed", visibility: "hidden" });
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
      }, W = Te(I);
      Object.assign(P.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${W.width}px`,
        maxHeight: `${W.maxHeight}px`,
        visibility: "hidden"
      });
      const V = P.getBoundingClientRect(), U = Te({
        ...I,
        containingBlockOrigin: { left: V.left, top: V.top },
        panelHeight: V.height
      }), J = {
        position: "fixed",
        left: `${U.left}px`,
        top: `${U.top}px`,
        width: `${U.width}px`,
        maxHeight: `${U.maxHeight}px`,
        "--anchored-panel-available-height": `${U.maxHeight}px`,
        margin: "0",
        zIndex: String(i.zIndex),
        visibility: "visible"
      };
      r.value = J;
    }
    let q = null, O = !1;
    function E() {
      O || !i.open || (O = !0, requestAnimationFrame(() => {
        O = !1, i.open && L();
      }));
    }
    function _() {
      typeof ResizeObserver > "u" || (q = new ResizeObserver(E), m.value && q.observe(m.value), i.anchor && q.observe(i.anchor));
    }
    function y() {
      q?.disconnect(), q = null, O = !1;
    }
    we(() => i.open, async (x) => {
      y(), x && (r.value = { position: "fixed", visibility: "hidden" }, await Le(), L(), _());
    }, { immediate: !0 });
    function d(x) {
      if (!i.open) return;
      const P = x.composedPath();
      m.value && P.includes(m.value) || i.anchor && P.includes(i.anchor) || S("update:open", !1);
    }
    function k(x) {
      !i.open || x.key !== "Escape" || (x.preventDefault(), x.stopImmediatePropagation(), S("update:open", !1));
    }
    function M() {
      i.open && L();
    }
    return document.addEventListener("click", d), document.addEventListener("keydown", k, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), Se(() => {
      y(), document.removeEventListener("click", d), document.removeEventListener("keydown", k, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (x, P) => e.open ? (c(), f("div", {
      key: 0,
      ref_key: "panel",
      ref: m,
      class: "anchored-panel",
      style: tt(r.value)
    }, [
      Ve(x.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function Tt() {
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
function Ee(e, a) {
  const i = { ...e, stat_items: a?.stat_items };
  for (const S of Pe) {
    const m = a?.[S];
    m === void 0 ? delete i[S] : i[S] = m;
  }
  return i;
}
const Ie = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function zt({ detail: e }) {
  const a = D(!1), i = D(""), S = D(""), m = D(!1), r = D(""), L = D([]), q = D(""), O = D([]), E = D([]), _ = D("");
  let y = !0;
  const d = Tt();
  let k = !1, M = !1, x = 0, P = !1;
  const A = /* @__PURE__ */ new Set(), N = be(() => {
    const n = q.value.trim().toLowerCase();
    return n ? L.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : L.value;
  });
  function I(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function W() {
    if (!y) return !1;
    const n = d();
    x++, a.value = !0, i.value = "", S.value = "", r.value = "";
    try {
      const { data: t } = await Q.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const v = t?.error || "failed to load knowledge bases";
        if (I(v))
          return n() && y && (r.value = Ie), !1;
        throw new Error(v);
      }
      return n() && y && (L.value = t.items || [], m.value = !0), !0;
    } catch (t) {
      const v = ue(t, "could not load knowledge bases");
      return n() && y && (I(v) ? r.value = Ie : S.value = v), !1;
    } finally {
      n() && (a.value = !1, y && M && !k && $(), A.size && ie());
    }
  }
  async function V() {
    try {
      const { data: n } = await Q.get("/api/v1/knowledge/models");
      O.value = n?.success ? n.models || [] : [];
    } catch {
      O.value = [];
    }
  }
  async function U() {
    try {
      const { data: n } = await Q.get("/api/v1/knowledge/engines");
      E.value = n?.success ? n.engines || [] : [];
    } catch {
      E.value = [];
    }
  }
  function J(n) {
    return E.value.find((t) => t.kb_type === n);
  }
  async function ce() {
    _.value = "";
    try {
      const [n, t] = await Promise.all([
        Q.get("/api/v1/knowledge/engines"),
        Q.get("/api/v1/knowledge/models")
      ]);
      if (!n.data?.success) throw new Error(n.data?.error || "Could not load knowledge engines.");
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load embedding models.");
      E.value = n.data.engines || [], O.value = t.data.models || [];
    } catch (n) {
      E.value = [], O.value = [], _.value = ue(n, "Could not load knowledge engines.");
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
  function Y(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function K(n, t) {
    return ze.some((v) => Y(n, v)) ? !0 : Array.isArray(t) ? t.some((v) => {
      const g = v.path || "";
      return g !== "" && Y(n, g.split(".")[0]);
    }) : !1;
  }
  function fe(n, t, v) {
    const g = String(t.kb_type || v || ""), T = J(g), w = {
      kb_type: g || v,
      badge: T?.badge
    };
    for (const re of ze) {
      const le = t[re];
      Y(t, re) && typeof le == "number" && (w[re] = le);
    }
    return (K(t, T?.stats_spec) || Y(t, "kb_type")) && (w.stat_items = oe({ ...n, ...t }, T?.stats_spec)), w;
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
    T?.stats_from_store && (Pe.some((w) => Y(v, w) || g.includes(w)) || K(v, J(T.kb_type || "")?.stats_spec)) && (A.add(n), ie()), L.value = L.value.map((w) => w.id === n ? ve(w, v, g) : w), e.value?.id === n && (e.value = ve(e.value, v, g));
  }
  async function ie() {
    if (!(P || a.value || !y || !A.size)) {
      P = !0;
      try {
        for (await Promise.resolve(); y && !a.value && A.size; ) {
          const n = [...A].slice(0, 100);
          for (const w of n) A.delete(w);
          const t = x, { data: v } = await Q.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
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
      if (k || a.value) {
        M = !0;
        return;
      }
      k = !0;
      try {
        do
          M = !1, await W();
        while (y && M);
      } finally {
        k = !1;
      }
    }
  }
  const C = We("@message", (n) => {
    const t = ct(n, void 0, Oe);
    if (!t) return;
    const v = L.value.some((g) => g.id === t.component_id);
    (v || e.value?.id === t.component_id) && se(t.component_id, t), !v && typeof t.meta.kb_type == "string" && t.meta.kb_type && $();
  });
  return Se(p), {
    loading: a,
    error: i,
    catalogError: S,
    catalogLoaded: m,
    notice: r,
    kbs: L,
    query: q,
    filtered: N,
    models: O,
    engines: E,
    dialogLoadError: _,
    load: W,
    loadModels: V,
    loadEngines: U,
    engineFor: J,
    loadDialogCatalog: ce,
    detailUnsub: ae,
    applyComponentMetaEvent: se,
    clearComponentSubscriptions: p
  };
}
function It({ detail: e, detailUnsub: a, kbs: i, engines: S, engineFor: m, applyComponentMetaEvent: r, route: L, navigate: q, loadEngines: O }) {
  const E = D(!1), _ = D(""), y = D(null);
  let d = null, k = 0, M = 0;
  const x = be(() => e.value ? m(e.value.kb_type || "")?.manage_ui_id : void 0), P = be(() => (e.value ? m(e.value.kb_type || "")?.manage_views : void 0) || []), A = be(() => P.value.length > 1), N = D(""), I = D("");
  let W = !1, V = 0;
  function U() {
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
      const t = U();
      C = t && localStorage.getItem(t) || "";
    } catch {
    }
    const n = $.includes(C) ? C : $[0];
    n !== N.value && (N.value = n);
  }, { immediate: !0 });
  function J() {
    const p = { kb_id: e.value?.id, route: I.value };
    return N.value && (p.view = N.value), JSON.stringify(p);
  }
  function ce(p) {
    if (p !== N.value) {
      N.value = p;
      try {
        const $ = U();
        $ && localStorage.setItem($, p);
      } catch {
      }
      try {
        d?.setAttribute("config", J());
      } catch {
      }
    }
  }
  function te(p) {
    p.stopPropagation();
    const $ = e.value?.id;
    if (!$ || W) return;
    const C = typeof p.detail == "string" ? p.detail : p.detail?.path ?? p.detail?.route ?? "", n = String(C || "").replace(/^\/+/, "");
    I.value = n, Y(n ? `${$}/${n}` : $);
  }
  function pe(p) {
    p.stopPropagation();
  }
  function ne(p = !0) {
    p && M++, d && (d.removeEventListener("kb-changed", pe), d.removeEventListener("navigate", te), d.remove(), d = null);
  }
  async function oe() {
    const p = ++M;
    ne(!1);
    const $ = x.value, C = y.value, n = e.value?.id;
    if (!$ || !C || !n) return;
    try {
      await Ue($, { timeoutMs: 8e3 });
    } catch {
    }
    if (p !== M || e.value?.id !== n || x.value !== $ || y.value !== C) return;
    C.replaceChildren();
    const t = document.createElement($);
    try {
      t.setAttribute("config", J());
    } catch {
    }
    t.addEventListener("kb-changed", pe), t.addEventListener("navigate", te), C.appendChild(t), d = t;
  }
  function Y(p) {
    W || q(p);
  }
  function K(p, $) {
    return k === p && e.value?.id === $;
  }
  async function fe(p, $ = !0) {
    const C = ++k, n = p.id;
    e.value = { ...p }, a.value?.(), a.value = n ? dt(n, (t) => r(n, t), Oe) : null, _.value = "", E.value = !0, ne(), $ && Y(n);
    try {
      const { data: t } = await Q.get(`/api/v1/knowledge/${n}`);
      if (!K(C, n)) return;
      if (t?.success) {
        const v = { ...e.value, ...t };
        e.value = t.stats_from_store ? Ee(v, t) : v;
      } else _.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!K(C, n)) return;
      _.value = ue(t, "could not load knowledge base");
    } finally {
      K(C, n) && (E.value = !1);
    }
    K(C, n) && (S.value.length || await O(), K(C, n) && (await Le(), K(C, n) && await oe()));
  }
  async function ve() {
    const p = e.value?.id;
    if (!p) return;
    const $ = ++k;
    _.value = "";
    try {
      const { data: C } = await Q.get(`/api/v1/knowledge/${p}`);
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
        d?.setAttribute("config", J());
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
    k++, ne(), a.value?.(), a.value = null, e.value = null, I.value = "", p && Y("");
  }
  async function ie(p) {
    const $ = ++V, C = String(p || "").split("/").filter(Boolean), n = C[0] || "", t = C.slice(1).join("/");
    W = !0;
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
          d?.setAttribute("config", J());
        } catch {
        }
      }
    } finally {
      $ === V && (W = !1);
    }
  }
  return we(L, (p) => {
    ie(p);
  }), Se(() => {
    ne(), a.value?.(), a.value = null;
  }), {
    detailLoading: E,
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
    pushRoute: Y,
    unmountDetailWc: ne
  };
}
function qe(e) {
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
  class: "kx-sync-link"
}, En = ["href"], jn = {
  key: 1,
  class: "kx-detail-meta"
}, Dn = {
  key: 0,
  class: "kx-detail-desc"
}, Ln = { class: "kx-stats" }, Mn = {
  key: 0,
  class: "kx-stat"
}, he = 2, _e = 4, $e = 8, Pn = /* @__PURE__ */ je({
  __name: "knowledge",
  setup(e) {
    const a = (u) => (u ?? 0).toLocaleString();
    function i(u, l) {
      return ((u.access_level ?? 0) & l) !== 0;
    }
    function S(u) {
      return typeof u.access_level == "number" && !i(u, he | _e | $e);
    }
    function m(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const r = D(null), L = zt({ detail: r }), {
      loading: q,
      error: O,
      catalogError: E,
      catalogLoaded: _,
      notice: y,
      kbs: d,
      query: k,
      filtered: M,
      models: x,
      engines: P,
      dialogLoadError: A,
      load: N,
      loadEngines: I,
      engineFor: W,
      loadDialogCatalog: V,
      detailUnsub: U,
      applyComponentMetaEvent: J
    } = L, ce = ut(), te = pt(), pe = It({
      detail: r,
      detailUnsub: U,
      kbs: d,
      engines: P,
      engineFor: W,
      applyComponentMetaEvent: J,
      route: be(() => ce.value.route),
      navigate: (u) => te("navigate", u),
      loadEngines: I
    }), {
      detailLoading: ne,
      detailError: oe,
      detailHost: Y,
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
      r.value ? oe.value = u : O.value = u;
    }
    const v = D(!1), g = D(null);
    async function T() {
      g.value = null, await V(), v.value = !0;
    }
    async function w(u) {
      if (i(u, he)) {
        O.value = "", oe.value = "", A.value = "", P.value.length || await I();
        try {
          const { data: l } = await Q.get(`/api/v1/knowledge/${u.id}`);
          if (!l?.success) throw new Error(l?.error || "could not load knowledge base settings");
          if (!i(l, he)) {
            await N(), r.value?.id === u.id && (r.value = { ...r.value, access_level: l.access_level }), t("You no longer have permission to edit this knowledge base.");
            return;
          }
          g.value = {
            id: u.id,
            name: l.name ?? u.name,
            description: l.description ?? u.description,
            icon: l.icon ?? u.icon,
            kb_type: l.kb_type ?? u.kb_type,
            embedding_model: l.embedding_model,
            config: l.config && typeof l.config == "object" ? l.config : {}
          }, v.value = !0;
        } catch (l) {
          g.value = null, v.value = !1, t(ue(l, "could not load knowledge base settings"));
        }
      }
    }
    async function re() {
      v.value = !1;
      const u = r.value?.id;
      if (await N(), u && g.value && g.value.id === u)
        try {
          const { data: l } = await Q.get(`/api/v1/knowledge/${u}`);
          l?.success && r.value && r.value.id === u && (r.value = { ...r.value, ...l });
        } catch {
        }
      g.value = null;
    }
    async function le(u) {
      if (!(!i(u, _e) || !await rt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), O.value = "";
        try {
          const { data: s } = await Q.delete(`/api/v1/knowledge/${u.id}`);
          if (!s?.success) throw new Error(s?.error || "delete failed");
          Fe(u.id, s), r.value?.id === u.id && $(), await N();
        } catch (s) {
          t(ue(s, "delete failed"));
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
    nt(() => {
      window.addEventListener("keydown", Ne);
    }), Se(() => {
      window.removeEventListener("keydown", Ne);
    });
    async function Ye() {
      const u = De.value;
      if (!ye.value || !u) return;
      if (ye.value.innerHTML = "", !customElements.get("kickside-share"))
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
      })), l.style.display = "block", l.addEventListener("close", Ae), ye.value.appendChild(l);
    }
    we([ge, ye], async () => {
      ge.value && ye.value && await Ye();
    }), Xe(async () => {
      try {
        await Promise.all([N(), I(), p()]), !r.value && ce.value.route && await n(ce.value.route);
      } catch (u) {
        O.value = ue(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Fe } = _t(d, (u) => u.id, (u) => {
      r.value?.id === u && $();
    }, N);
    return (u, l) => (c(), f("div", qt, [
      r.value ? (c(), f(ee, { key: 1 }, [
        h("div", vn, [
          h("div", gn, [
            h("button", {
              class: "kx-back",
              onClick: l[1] || (l[1] = (s) => o(C)())
            }, [
              j(o(R), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              l[16] || (l[16] = Z(" Back", -1))
            ]),
            h("h1", {
              class: "kx-title",
              title: r.value.name || "(untitled)"
            }, H(r.value.name || "(untitled)"), 9, yn),
            S(r.value) ? (c(), f("span", mn, "Read only")) : b("", !0),
            r.value.badge ? (c(), B(o(Me), {
              key: 1,
              severity: m(r.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: F(() => [
                j(o(R), {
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
              ref: He,
              class: "kx-summary"
            }, [
              j(o(X), {
                severity: "secondary",
                outlined: "",
                class: G(["kx-summary-btn", { on: me.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": me.value,
                onClick: l[2] || (l[2] = ke((s) => me.value = !me.value, ["stop"]))
              }, {
                icon: F(({ class: s }) => [
                  j(o(R), {
                    icon: "tabler:sparkles",
                    class: G(s),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              j(Nt, {
                open: me.value,
                "onUpdate:open": l[4] || (l[4] = (s) => me.value = s),
                anchor: He.value,
                width: 340
              }, {
                default: F(() => [
                  h("div", {
                    class: "kx-summary-pop",
                    onClick: l[3] || (l[3] = ke(() => {
                    }, ["stop"]))
                  }, [
                    h("div", hn, [
                      j(o(R), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      l[17] || (l[17] = h("span", null, "About this knowledge base", -1))
                    ]),
                    r.value.auto_summary ? (c(), f("p", bn, H(r.value.auto_summary), 1)) : b("", !0),
                    r.value.auto_description ? (c(), f("p", kn, H(r.value.auto_description), 1)) : b("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : b("", !0)
          ]),
          h("div", _n, [
            o(ve) ? (c(), f("div", wn, [
              (c(!0), f(ee, null, Ce(o(fe), (s) => (c(), f("button", {
                key: s.id,
                class: G(["kx-viewseg-btn", { on: o(ae) === s.id }]),
                role: "tab",
                "aria-selected": o(ae) === s.id,
                onClick: (z) => o(se)(s.id)
              }, [
                s.icon ? (c(), B(o(R), {
                  key: 0,
                  icon: s.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : b("", !0),
                Z(" " + H(s.label), 1)
              ], 10, xn))), 128))
            ])) : b("", !0),
            i(r.value, he) ? (c(), B(o(X), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: l[5] || (l[5] = (s) => w(r.value))
            }, {
              icon: F(({ class: s }) => [
                j(o(R), {
                  icon: "tabler:pencil",
                  class: G(s),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            i(r.value, $e) ? (c(), B(o(X), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: l[6] || (l[6] = (s) => Re(r.value))
            }, {
              icon: F(({ class: s }) => [
                j(o(R), {
                  icon: "tabler:share",
                  class: G(s),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            i(r.value, _e) ? (c(), B(o(X), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: l[7] || (l[7] = (s) => le(r.value))
            }, {
              icon: F(({ class: s }) => [
                j(o(R), {
                  icon: "tabler:trash",
                  class: G(s),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        o(oe) ? (c(), f("div", Sn, H(o(oe)), 1)) : b("", !0),
        h("div", {
          class: G(["kx-body", { "kx-body-bleed": o(K) }])
        }, [
          o(ne) ? (c(), f("div", $n, [
            j(o(R), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[18] || (l[18] = Z(" Loading… ", -1))
          ])) : (c(), f(ee, { key: 1 }, [
            i(r.value, he) ? (c(), f("div", Cn, [
              h("a", {
                href: o(qe)(r.value.id),
                onClick: l[8] || (l[8] = ke((s) => o(te)("navigate", o(qe)(r.value.id)), ["prevent"]))
              }, "Sync files from a connected app", 8, En)
            ])) : b("", !0),
            o(K) ? b("", !0) : (c(), f("div", jn, [
              r.value.description ? (c(), f("div", Dn, H(r.value.description), 1)) : b("", !0),
              h("div", Ln, [
                r.value.embedding_model ? (c(), f("span", Mn, [
                  j(o(R), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  Z(H(r.value.embedding_model), 1)
                ])) : b("", !0)
              ])
            ])),
            h("div", {
              ref_key: "detailHost",
              ref: Y,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (c(), f(ee, { key: 0 }, [
        h("header", Kt, [
          h("div", Bt, [
            j(o(R), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          l[10] || (l[10] = h("div", { class: "kx-head-text" }, [
            h("h1", { class: "kx-head-title" }, "Knowledge"),
            h("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          h("div", Vt, [
            o(_) ? (c(), f("span", Wt, H(o(d).length) + " knowledge base" + H(o(d).length !== 1 ? "s" : ""), 1)) : b("", !0),
            h("div", Ut, [
              j(o(R), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              ot(h("input", {
                "onUpdate:modelValue": l[0] || (l[0] = (s) => at(k) ? k.value = s : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [st, o(k)]
              ])
            ]),
            o(d).length ? (c(), B(o(X), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: T
            }, {
              icon: F(({ class: s }) => [
                j(o(R), {
                  icon: "tabler:plus",
                  class: G(s),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        o(O) ? (c(), f("div", Jt, H(o(O)), 1)) : b("", !0),
        o(E) ? (c(), f("div", Yt, H(o(E)), 1)) : b("", !0),
        o(y) ? (c(), f("div", Ft, [
          j(o(R), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          l[11] || (l[11] = h("span", null, [
            h("strong", null, "No knowledge engine installed."),
            Z(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : b("", !0),
        h("div", Gt, [
          o(q) && !o(d).length ? (c(), f("div", Qt, [
            j(o(R), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            l[12] || (l[12] = Z(" Loading… ", -1))
          ])) : o(E) ? (c(), B(o(X), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: o(N)
          }, null, 8, ["onClick"])) : o(_) && !o(y) && !o(d).length ? (c(), f("div", Xt, [
            h("div", Zt, [
              j(o(R), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            l[13] || (l[13] = h("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            l[14] || (l[14] = h("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            j(o(X), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: T
            }, {
              icon: F(({ class: s }) => [
                j(o(R), {
                  icon: "tabler:plus",
                  class: G(s),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : b("", !0),
          o(d).length && !o(M).length ? (c(), f("div", en, [...l[15] || (l[15] = [
            h("div", { class: "kx-empty-title" }, "No matches", -1),
            h("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : o(M).length ? (c(), f("div", tn, [
            (c(!0), f(ee, null, Ce(o(M), (s) => (c(), f("div", {
              key: s.id,
              class: "kx-card"
            }, [
              i(s, _e) ? (c(), B(kt, {
                key: 0,
                state: s,
                onRetry: (z) => le(s)
              }, null, 8, ["state", "onRetry"])) : s.deleting_at ? (c(), f("span", nn, "Deletion requested")) : b("", !0),
              h("div", on, [
                h("span", an, [
                  j(o(R), {
                    icon: s.icon || s.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                h("div", sn, [
                  h("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: s.name || "(untitled)",
                    "aria-label": `Open ${s.name || "knowledge base"}`,
                    disabled: !!s.deleting_at,
                    onClick: (z) => o(ie)(s)
                  }, H(s.name || "(untitled)"), 9, rn),
                  S(s) ? (c(), f("span", ln, "Read only")) : b("", !0),
                  s.badge ? (c(), f("div", cn, [
                    j(o(Me), {
                      severity: m(s.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: F(() => [
                        j(o(R), {
                          icon: s.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        Z(H(s.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : b("", !0)
                ]),
                h("div", dn, [
                  i(s, he) ? (c(), B(o(X), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${s.name}`,
                    onClick: (z) => !s.deleting_at && w(s),
                    disabled: !!s.deleting_at
                  }, {
                    icon: F(({ class: z }) => [
                      j(o(R), {
                        icon: "tabler:pencil",
                        class: G(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  i(s, $e) ? (c(), B(o(X), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${s.name}`,
                    onClick: (z) => Re(s),
                    disabled: !!s.deleting_at
                  }, {
                    icon: F(({ class: z }) => [
                      j(o(R), {
                        icon: "tabler:share",
                        class: G(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  i(s, _e) ? (c(), B(o(X), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${s.name}`,
                    onClick: (z) => le(s),
                    disabled: !!s.deleting_at
                  }, {
                    icon: F(({ class: z }) => [
                      j(o(R), {
                        icon: "tabler:trash",
                        class: G(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0)
                ])
              ]),
              h("div", un, H(s.description || "No description"), 1),
              s.stat_items && s.stat_items.length ? (c(), f("div", pn, [
                (c(!0), f(ee, null, Ce(s.stat_items, (z, Ge) => (c(), f("span", {
                  key: Ge,
                  class: "kx-stat",
                  title: `${a(z.value)} ${z.label}`,
                  "aria-label": `${a(z.value)} ${z.label}`
                }, [
                  z.icon ? (c(), B(o(R), {
                    key: 0,
                    icon: z.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : b("", !0),
                  Z(H(a(z.value)), 1)
                ], 8, fn))), 128))
              ])) : b("", !0)
            ]))), 128))
          ])) : b("", !0)
        ])
      ], 64)),
      j(it, {
        open: v.value,
        api: o(Q),
        engines: o(P),
        models: o(x),
        target: g.value,
        "load-error": o(A),
        onRetry: o(V),
        onClose: l[9] || (l[9] = (s) => v.value = !1),
        onSaved: re
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ge.value ? (c(), f("div", {
        key: 2,
        ref_key: "shareHost",
        ref: ye
      }, null, 512)) : b("", !0)
    ]));
  }
}), zn = {
  rootComponent: Pn,
  plugins: [Ze]
};
export {
  zn as mountConfig
};
//# sourceMappingURL=lazy-mount-CRKQuQCN.js.map
