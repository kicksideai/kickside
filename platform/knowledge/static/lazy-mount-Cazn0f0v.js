import { B as Ve, s as We, f as Ze, u as et, P as tt } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as c, createElementBlock as f, mergeProps as ue, createElementVNode as k, defineComponent as Me, computed as he, withModifiers as we, Fragment as ee, createTextVNode as V, toDisplayString as H, createCommentVNode as b, createVNode as j, unref as a, watch as xe, onBeforeUnmount as $e, createBlock as B, resolveDynamicComponent as nt, renderSlot as Ue, renderList as je, ref as M, nextTick as Oe, normalizeStyle as at, onMounted as ot, withDirectives as ke, isRef as st, vModelText as it, withCtx as J, normalizeClass as Y } from "vue";
import { v as Ce } from "./cutTitle-D7TT1NGn.js";
import { s as Z, e as le, _ as rt } from "./KbDialog.vue_vue_type_script_setup_true_lang-DIvFGhPS.js";
import { on as Je, api as W, loadByTagName as Ye, host as lt } from "@wippy-fe/proxy";
import { c as ct, a as dt, s as ut, u as pt, b as ft } from "./constants-CBuugbZG.js";
import { Icon as O } from "@iconify/vue";
var vt = `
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
`, gt = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, yt = Ve.extend({
  name: "progressspinner",
  style: vt,
  classes: gt
}), mt = {
  name: "BaseProgressSpinner",
  extends: We,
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
  style: yt,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ge = {
  name: "ProgressSpinner",
  extends: mt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, bt = ["fill", "stroke-width"];
function ht(e, s, i, x, v, l) {
  return c(), f("div", ue({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(c(), f("svg", ue({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: l.svgStyle
  }, e.ptm("spin")), [k("circle", ue({
    class: e.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: e.fill,
    "stroke-width": e.strokeWidth,
    strokeMiterlimit: "10"
  }, e.ptm("circle")), null, 16, bt)], 16))], 16);
}
Ge.render = ht;
const kt = { key: 0 }, _t = /* @__PURE__ */ Me({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const s = e, i = he(() => s.state.deletion_job === null || ["dead", "cancelled"].includes(s.state.deletion_job?.status || ""));
    return (x, v) => e.state.deleting_at ? (c(), f("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: v[1] || (v[1] = we(() => {
      }, ["stop"])),
      onKeydown: v[2] || (v[2] = we(() => {
      }, ["stop"]))
    }, [
      i.value ? (c(), f(ee, { key: 0 }, [
        k("span", null, [
          v[3] || (v[3] = V("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (c(), f("span", kt, ": " + H(e.state.deletion_job.last_error), 1)) : b("", !0)
        ]),
        j(a(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: v[0] || (v[0] = we((l) => x.$emit("retry"), ["stop"]))
        })
      ], 64)) : (c(), f(ee, { key: 1 }, [
        j(a(Ge), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        v[4] || (v[4] = k("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : b("", !0);
  }
});
function wt(e, s, i, x) {
  const v = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  function D(E, _) {
    const g = e.value.find((T) => s(T) === E), d = l.get(E), h = _?.job_id || d?.state.deletion_job_id || g?.deletion_job_id, L = d ? d.state.deletion_job_id : g?.deleting_at ? g.deletion_job_id : void 0;
    if ((d || g?.deleting_at) && h === L || h && d?.superseded.has(h)) return;
    const S = {
      deleting_at: d?.state.deleting_at || g?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: h
    }, P = new Set(d?.superseded);
    for (const T of [d?.state.deletion_job_id, g?.deletion_job_id])
      T && T !== h && P.add(T);
    l.set(E, { state: S, superseded: P }), g && (Object.assign(g, S), g.deletion_job = void 0);
  }
  const N = xe(() => e.value, (E, _ = []) => {
    const g = E.filter((d) => !v.has(s(d)));
    for (const d of _)
      v.has(s(d)) || g.some((h) => s(h) === s(d)) || (i?.(s(d)), d.deleting_at && x?.(s(d)));
    if (g.length !== E.length) {
      e.value = g;
      return;
    }
    for (const d of E) {
      d.deleting_at && d.deletion_job === void 0 && !_.includes(d) && (d.deletion_job = null);
      const h = l.get(s(d));
      if (h) {
        const S = d.deletion_job_id;
        d.deleting_at && S && S !== h.state.deletion_job_id && !h.superseded.has(S) && (h.state.deletion_job_id && h.superseded.add(h.state.deletion_job_id), h.state.deletion_job_id = S), S !== h.state.deletion_job_id && (d.deletion_job = void 0), Object.assign(d, h.state);
      }
      const L = _.find((S) => s(S) === s(d));
      d.deletion_job === void 0 && L?.deletion_job_id === d.deletion_job_id && (d.deletion_job = L?.deletion_job);
    }
  }, { immediate: !0 }), R = Je("@message", (E) => {
    const _ = ct(E);
    if (!_) return;
    const g = e.value.find((d) => s(d) === _.component_id);
    _.event === "component.deleted" ? (g && !v.has(_.component_id) && (i?.(_.component_id), x?.(_.component_id)), v.add(_.component_id), l.delete(_.component_id), e.value = e.value.filter((d) => s(d) !== _.component_id)) : g && D(_.component_id, { job_id: _.deletion_job_id });
  });
  return $e(() => {
    N(), typeof R == "function" && R();
  }), { acceptDeletion: D };
}
var xt = `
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
`, St = {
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
}, $t = Ve.extend({
  name: "tag",
  style: xt,
  classes: St
}), Ct = {
  name: "BaseTag",
  extends: We,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: $t,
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
function Et(e, s, i) {
  return (s = jt(s)) in e ? Object.defineProperty(e, s, { value: i, enumerable: !0, configurable: !0, writable: !0 }) : e[s] = i, e;
}
function jt(e) {
  var s = Dt(e, "string");
  return Se(s) == "symbol" ? s : s + "";
}
function Dt(e, s) {
  if (Se(e) != "object" || !e) return e;
  var i = e[Symbol.toPrimitive];
  if (i !== void 0) {
    var x = i.call(e, s);
    if (Se(x) != "object") return x;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (s === "string" ? String : Number)(e);
}
var Re = {
  name: "Tag",
  extends: Ct,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Ze(Et({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Mt = ["data-p"];
function Lt(e, s, i, x, v, l) {
  return c(), f("span", ue({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (c(), B(nt(e.$slots.icon), ue({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (c(), f("span", ue({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : b("", !0), e.value != null || e.$slots.default ? Ue(e.$slots, "default", {
    key: 2
  }, function() {
    return [k("span", ue({
      class: e.cx("label")
    }, e.ptm("label")), H(e.value), 17)];
  }) : b("", !0)], 16, Mt);
}
Re.render = Lt;
const Pt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Ot = {
  key: 0,
  "aria-hidden": "true"
}, Rt = { class: "kx-header-stat" }, At = { class: "kx-header-stat-label" }, Tt = /* @__PURE__ */ Me({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (s, i) => e.items.length ? (c(), f("span", Pt, [
      (c(!0), f(ee, null, je(e.items, (x, v) => (c(), f(ee, { key: v }, [
        v ? (c(), f("span", Ot, " · ")) : b("", !0),
        k("span", Rt, [
          x.icon ? (c(), B(a(O), {
            key: 0,
            icon: x.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : b("", !0),
          k("span", At, H(x.value.toLocaleString()) + " " + H(x.label), 1)
        ])
      ], 64))), 128))
    ])) : b("", !0);
  }
}), Nt = 2e3;
function qe(e) {
  const s = e.margin ?? 8, i = e.gap ?? 4, x = Math.max(0, e.viewportWidth), v = Math.max(0, e.viewportHeight), l = Math.max(0, x - s * 2), D = Math.min(Math.max(0, e.requestedWidth), l), N = e.align === "right" ? e.anchor.right - D : e.anchor.left, R = Math.max(s, Math.min(N, x - s - D)), E = Math.max(0, v - e.anchor.bottom - i - s), _ = Math.max(0, e.anchor.top - i - s), g = E < e.requestedMaxHeight && _ > E ? "above" : "below", d = g === "above" ? _ : E, h = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), d)), L = Math.min(Math.max(0, e.panelHeight ?? h), h), S = g === "above" ? e.anchor.top - i - L : e.anchor.bottom + i, P = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(R - P.left),
    width: Math.round(D),
    maxHeight: h,
    side: g,
    top: Math.round(S - P.top)
  };
}
const Ht = /* @__PURE__ */ Me({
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
    const i = e, x = s, v = M(null), l = M({ position: "fixed", visibility: "hidden" });
    function D() {
      const S = i.anchor, P = v.value;
      if (!S || !P) return;
      const T = S.getBoundingClientRect(), I = i.width === "anchor" ? Math.max(i.minWidth, T.width) : Math.max(i.minWidth, i.width), q = {
        anchor: T,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: I,
        requestedMaxHeight: i.maxHeight,
        align: i.align,
        gap: i.gap
      }, G = qe(q);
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
      const U = P.getBoundingClientRect(), F = qe({
        ...q,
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
        zIndex: String(i.zIndex),
        visibility: "visible"
      };
      l.value = Q;
    }
    let N = null, R = !1;
    function E() {
      R || !i.open || (R = !0, requestAnimationFrame(() => {
        R = !1, i.open && D();
      }));
    }
    function _() {
      typeof ResizeObserver > "u" || (N = new ResizeObserver(E), v.value && N.observe(v.value), i.anchor && N.observe(i.anchor));
    }
    function g() {
      N?.disconnect(), N = null, R = !1;
    }
    xe(() => i.open, async (S) => {
      g(), S && (l.value = { position: "fixed", visibility: "hidden" }, await Oe(), D(), _());
    }, { immediate: !0 });
    function d(S) {
      if (!i.open) return;
      const P = S.composedPath();
      v.value && P.includes(v.value) || i.anchor && P.includes(i.anchor) || x("update:open", !1);
    }
    function h(S) {
      !i.open || S.key !== "Escape" || (S.preventDefault(), S.stopImmediatePropagation(), x("update:open", !1));
    }
    function L() {
      i.open && D();
    }
    return document.addEventListener("click", d), document.addEventListener("keydown", h, !0), window.addEventListener("resize", L), window.addEventListener("scroll", L, !0), $e(() => {
      g(), document.removeEventListener("click", d), document.removeEventListener("keydown", h, !0), window.removeEventListener("resize", L), window.removeEventListener("scroll", L, !0);
    }), (S, P) => e.open ? (c(), f("div", {
      key: 0,
      ref_key: "panel",
      ref: v,
      class: "anchored-panel",
      style: at(l.value)
    }, [
      Ue(S.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function It() {
  let e = 0;
  return () => {
    const s = ++e;
    return () => s === e;
  };
}
const Te = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, Ke = Object.keys(Te), Ae = [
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
  const i = { ...e, stat_items: s?.stat_items };
  for (const x of Ae) {
    const v = s?.[x];
    v === void 0 ? delete i[x] : i[x] = v;
  }
  return i;
}
const Be = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function zt({ detail: e }) {
  const s = M(!1), i = M(""), x = M(""), v = M(!1), l = M(""), D = M([]), N = M(""), R = M([]), E = M([]), _ = M("");
  let g = !0;
  const d = It();
  let h = !1, L = !1, S = 0, P = !1;
  const T = /* @__PURE__ */ new Set(), I = he(() => {
    const n = N.value.trim().toLowerCase();
    return n ? D.value.filter(
      (t) => (t.name || "").toLowerCase().includes(n) || (t.description || "").toLowerCase().includes(n)
    ) : D.value;
  });
  function q(n) {
    const t = n.toLowerCase();
    return t.includes("no implementation") || t.includes("no engine") || t.includes("contract unavailable") || t.includes("not found") && t.includes("binding");
  }
  async function G() {
    if (!g) return !1;
    const n = d();
    S++, s.value = !0, i.value = "", x.value = "", l.value = "";
    try {
      const { data: t } = await W.get("/api/v1/knowledge/list");
      if (!t?.success) {
        const m = t?.error || "failed to load knowledge bases";
        if (q(m))
          return n() && g && (l.value = Be), !1;
        throw new Error(m);
      }
      return n() && g && (D.value = t.items || [], v.value = !0), !0;
    } catch (t) {
      const m = le(t, "could not load knowledge bases");
      return n() && g && (q(m) ? l.value = Be : x.value = m), !1;
    } finally {
      n() && (s.value = !1, g && L && !h && $(), T.size && re());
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
      E.value = n?.success ? n.engines || [] : [];
    } catch {
      E.value = [];
    }
  }
  function Q(n) {
    return E.value.find((t) => t.kb_type === n);
  }
  async function ce() {
    _.value = "";
    try {
      const [n, t] = await Promise.all([
        W.get("/api/v1/knowledge/engines"),
        W.get("/api/v1/knowledge/models")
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
  function X(n, t) {
    return Object.prototype.hasOwnProperty.call(n, t);
  }
  function K(n, t) {
    return Ke.some((m) => X(n, m)) ? !0 : Array.isArray(t) ? t.some((m) => {
      const y = m.path || "";
      return y !== "" && X(n, y.split(".")[0]);
    }) : !1;
  }
  function fe(n, t, m) {
    const y = String(t.kb_type || m || ""), A = Q(y), w = {
      kb_type: y || m,
      badge: A?.badge
    };
    for (const ae of Ke) {
      const ge = t[ae];
      X(t, ae) && typeof ge == "number" && (w[ae] = ge);
    }
    return (K(t, A?.stats_spec) || X(t, "kb_type")) && (w.stat_items = oe({ ...n, ...t }, A?.stats_spec)), w;
  }
  function ve(n, t, m = []) {
    const y = {};
    typeof t.title == "string" && (y.name = t.title), typeof t.comment == "string" && (y.description = t.comment), typeof t.icon == "string" && (y.icon = t.icon), typeof t.status == "string" && (y.status = t.status), typeof t.auto_summary == "string" && (y.auto_summary = t.auto_summary), typeof t.auto_description == "string" && (y.auto_description = t.auto_description), typeof t.kb_type == "string" && (y.kb_type = t.kb_type), n.stats_from_store || Object.assign(y, fe(n, t, y.kb_type || n.kb_type));
    const A = { ...n, ...y };
    for (const w of m) {
      const ae = w === "title" ? "name" : w;
      n.stats_from_store && Ae.some((ge) => ge === ae) || delete A[ae];
    }
    return A;
  }
  const se = M(null);
  function ie(n, t) {
    const m = pe(t.meta) || {}, y = t.deleted || [], A = D.value.find((w) => w.id === n && w.stats_from_store) || (e.value?.id === n ? e.value : void 0);
    A?.stats_from_store && (Ae.some((w) => X(m, w) || y.includes(w)) || K(m, Q(A.kb_type || "")?.stats_spec)) && (T.add(n), re()), D.value = D.value.map((w) => w.id === n ? ve(w, m, y) : w), e.value?.id === n && (e.value = ve(e.value, m, y));
  }
  async function re() {
    if (!(P || s.value || !g || !T.size)) {
      P = !0;
      try {
        for (await Promise.resolve(); g && !s.value && T.size; ) {
          const n = [...T].slice(0, 100);
          for (const w of n) T.delete(w);
          const t = S, { data: m } = await W.get(`/api/v1/knowledge/list?ids=${n.map(encodeURIComponent).join(",")}`);
          if (!g) return;
          if (t !== S) {
            for (const w of n) T.add(w);
            continue;
          }
          if (!m?.success) continue;
          const y = new Map(
            (m.items || []).map((w) => [w.id, w])
          ), A = new Set(n);
          D.value = D.value.map((w) => w.stats_from_store && A.has(w.id) ? De(w, y.get(w.id)) : w), e.value?.stats_from_store && A.has(e.value.id) && (e.value = De(e.value, y.get(e.value.id)));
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
      if (h || s.value) {
        L = !0;
        return;
      }
      h = !0;
      try {
        do
          L = !1, await G();
        while (g && L);
      } finally {
        h = !1;
      }
    }
  }
  const C = Je("@message", (n) => {
    const t = dt(n, void 0, Te);
    if (!t) return;
    const m = D.value.some((y) => y.id === t.component_id);
    (m || e.value?.id === t.component_id) && ie(t.component_id, t), !m && typeof t.meta.kb_type == "string" && t.meta.kb_type && $();
  });
  return $e(p), {
    loading: s,
    error: i,
    catalogError: x,
    catalogLoaded: v,
    notice: l,
    kbs: D,
    query: N,
    filtered: I,
    models: R,
    engines: E,
    dialogLoadError: _,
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
function qt({ detail: e, detailUnsub: s, kbs: i, engines: x, engineFor: v, applyComponentMetaEvent: l, route: D, navigate: N, loadEngines: R }) {
  const E = M(!1), _ = M(""), g = M(null);
  let d = null, h = 0, L = 0;
  const S = he(() => e.value ? v(e.value.kb_type || "")?.manage_ui_id : void 0), P = he(() => (e.value ? v(e.value.kb_type || "")?.manage_views : void 0) || []), T = he(() => P.value.length > 1), I = M(""), q = M("");
  let G = !1, U = 0;
  function F() {
    const p = e.value?.kb_type;
    return p ? `kx:kb:detail-view:${p}` : null;
  }
  xe(P, (p) => {
    if (!p.length) {
      I.value = "";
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
    n !== I.value && (I.value = n);
  }, { immediate: !0 });
  function Q() {
    const p = { kb_id: e.value?.id, route: q.value };
    return I.value && (p.view = I.value), JSON.stringify(p);
  }
  function ce(p) {
    if (p !== I.value) {
      I.value = p;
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
    q.value = n, X(n ? `${$}/${n}` : $);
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
      await Ye($, { timeoutMs: 8e3 });
    } catch {
    }
    if (p !== L || e.value?.id !== n || S.value !== $ || g.value !== C) return;
    C.replaceChildren();
    const t = document.createElement($);
    try {
      t.setAttribute("config", Q());
    } catch {
    }
    t.addEventListener("kb-changed", pe), t.addEventListener("navigate", te), C.appendChild(t), d = t;
  }
  function X(p) {
    G || N(p);
  }
  function K(p, $) {
    return h === p && e.value?.id === $;
  }
  async function fe(p, $ = !0) {
    const C = ++h, n = p.id;
    e.value = { ...p }, s.value?.(), s.value = n ? ut(n, (t) => l(n, t), Te) : null, _.value = "", E.value = !0, ne(), $ && X(n);
    try {
      const { data: t } = await W.get(`/api/v1/knowledge/${n}`);
      if (!K(C, n)) return;
      if (t?.success) {
        const m = { ...e.value, ...t };
        e.value = t.stats_from_store ? De(m, t) : m;
      } else _.value = t?.error || "could not load knowledge base";
    } catch (t) {
      if (!K(C, n)) return;
      _.value = le(t, "could not load knowledge base");
    } finally {
      K(C, n) && (E.value = !1);
    }
    K(C, n) && (x.value.length || await R(), K(C, n) && (await Oe(), K(C, n) && await oe()));
  }
  async function ve() {
    const p = e.value?.id;
    if (!p) return;
    const $ = ++h;
    _.value = "";
    try {
      const { data: C } = await W.get(`/api/v1/knowledge/${p}`);
      if (!K($, p)) return;
      if (C?.success) {
        const n = { ...e.value, ...C };
        e.value = C.stats_from_store ? De(n, C) : n;
      } else _.value = C?.error || "could not load knowledge base";
    } catch (C) {
      if (!K($, p)) return;
      _.value = le(C, "could not load knowledge base");
    }
    if (K($, p) && (await Oe(), !!K($, p)))
      try {
        d?.setAttribute("config", Q());
      } catch {
      }
  }
  function se() {
    const p = e.value?.id;
    if (!p || !q.value) {
      ie();
      return;
    }
    N({ path: p, back: { within: p } });
  }
  function ie(p = !0) {
    h++, ne(), s.value?.(), s.value = null, e.value = null, q.value = "", p && X("");
  }
  async function re(p) {
    const $ = ++U, C = String(p || "").split("/").filter(Boolean), n = C[0] || "", t = C.slice(1).join("/");
    G = !0;
    try {
      if ($ !== U) return;
      if (!n)
        e.value && ie(!1);
      else if (e.value?.id !== n) {
        q.value = t;
        const m = i.value.find((y) => y.id === n);
        if (await fe(m || { id: n }, !1), $ !== U) return;
      } else if (t !== q.value) {
        q.value = t;
        try {
          d?.setAttribute("config", Q());
        } catch {
        }
      }
    } finally {
      $ === U && (G = !1);
    }
  }
  return xe(D, (p) => {
    re(p);
  }), $e(() => {
    ne(), s.value?.(), s.value = null;
  }), {
    detailLoading: E,
    detailError: _,
    detailHost: g,
    detailManageTag: S,
    detailViews: P,
    detailHasViews: T,
    detailView: I,
    innerRoute: q,
    setDetailView: ce,
    openDetail: fe,
    refreshOpenDetail: ve,
    closeDetail: ie,
    backDetail: se,
    applyRoute: re,
    pushRoute: X,
    unmountDetailWc: ne
  };
}
const Kt = "create";
function Bt(e, s, i) {
  return [
    e.replace(/\/$/, ""),
    Kt,
    encodeURIComponent(s),
    encodeURIComponent(JSON.stringify(i))
  ].join("/");
}
async function Vt(e) {
  const [s, i] = await Promise.all([
    W.get("/api/v1/automations/types"),
    W.get("/api/v1/nav/list")
  ]), x = s.data?.types ?? [], v = i.data?.items ?? [], l = x.find((N) => N.installable && N.component?.create?.preset === "data-sync"), D = v.find((N) => N.route_name === "automations");
  if (!(!l || !D?.path))
    return Bt(D.path, l.id, {
      sink_port: "kickside.knowledge.sink:kb_upload",
      sink_config: { kb_id: e }
    });
}
const Wt = { class: "kx" }, Ut = { class: "kx-head" }, Jt = { class: "kx-head-icon" }, Yt = { class: "kx-head-actions" }, Gt = {
  key: 0,
  class: "kx-count"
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
  class: "kx-sub kx-cut",
  role: "status"
}, ln = { class: "kx-card-head" }, cn = { class: "kx-ficon" }, dn = { class: "kx-card-id" }, un = ["title", "aria-label", "disabled", "onClick"], pn = {
  key: 0,
  class: "kx-sub kx-cut"
}, fn = {
  key: 1,
  class: "kx-card-meta"
}, vn = { class: "kx-card-actions" }, gn = { class: "kx-card-desc" }, yn = {
  key: 2,
  class: "kx-stats"
}, mn = ["title", "aria-label"], bn = { class: "kx-bar" }, hn = { class: "kx-bar-l" }, kn = ["title"], _n = {
  key: 0,
  class: "kx-sub kx-cut"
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
}, de = 2, _e = 4, Ee = 8, Rn = /* @__PURE__ */ Me({
  __name: "knowledge",
  setup(e) {
    const s = (u) => (u ?? 0).toLocaleString();
    function i(u, o) {
      return ((u.access_level ?? 0) & o) !== 0;
    }
    function x(u) {
      return typeof u.access_level == "number" && !i(u, de | _e | Ee);
    }
    function v(u) {
      if (u === "neutral") return "secondary";
      if (u === "warning") return "warn";
      if (u === "info" || u === "success" || u === "danger") return u;
    }
    const l = M(null), D = zt({ detail: l }), {
      loading: N,
      error: R,
      catalogError: E,
      catalogLoaded: _,
      notice: g,
      kbs: d,
      query: h,
      filtered: L,
      models: S,
      engines: P,
      dialogLoadError: T,
      load: I,
      loadEngines: q,
      engineFor: G,
      loadDialogCatalog: U,
      detailUnsub: F,
      applyComponentMetaEvent: Q
    } = D, ce = pt(), te = ft(), pe = qt({
      detail: l,
      detailUnsub: F,
      kbs: d,
      engines: P,
      engineFor: G,
      applyComponentMetaEvent: Q,
      route: he(() => ce.value.route),
      navigate: (u) => te("navigate", u),
      loadEngines: q
    }), {
      detailLoading: ne,
      detailError: oe,
      detailHost: X,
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
      l.value ? oe.value = u : R.value = u;
    }
    async function m(u) {
      try {
        const o = await Vt(u.id);
        if (l.value?.id !== u.id || !i(l.value, de)) return;
        o ? te("navigate", o) : t("Data Sync is unavailable.");
      } catch (o) {
        l.value?.id === u.id && t(le(o, "Could not open Data Sync."));
      }
    }
    const y = M(!1), A = M(null);
    async function w() {
      A.value = null, await U(), y.value = !0;
    }
    async function ae(u) {
      if (i(u, de)) {
        R.value = "", oe.value = "", T.value = "", P.value.length || await q();
        try {
          const { data: o } = await W.get(`/api/v1/knowledge/${u.id}`);
          if (!o?.success) throw new Error(o?.error || "could not load knowledge base settings");
          if (!i(o, de)) {
            await I(), l.value?.id === u.id && (l.value = { ...l.value, access_level: o.access_level }), t("You no longer have permission to edit this knowledge base.");
            return;
          }
          A.value = {
            id: u.id,
            name: o.name ?? u.name,
            description: o.description ?? u.description,
            icon: o.icon ?? u.icon,
            kb_type: o.kb_type ?? u.kb_type,
            embedding_model: o.embedding_model,
            config: o.config && typeof o.config == "object" ? o.config : {}
          }, y.value = !0;
        } catch (o) {
          A.value = null, y.value = !1, t(le(o, "could not load knowledge base settings"));
        }
      }
    }
    async function ge() {
      y.value = !1;
      const u = l.value?.id;
      if (await I(), u && A.value && A.value.id === u)
        try {
          const { data: o } = await W.get(`/api/v1/knowledge/${u}`);
          o?.success && l.value && l.value.id === u && (l.value = { ...l.value, ...o });
        } catch {
        }
      A.value = null;
    }
    async function Le(u) {
      if (!(!i(u, _e) || !await lt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${u.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        t(""), R.value = "";
        try {
          const { data: r } = await W.delete(`/api/v1/knowledge/${u.id}`);
          if (!r?.success) throw new Error(r?.error || "delete failed");
          Qe(u.id, r), l.value?.id === u.id && $(), await I();
        } catch (r) {
          t(le(r, "delete failed"));
        }
      }
    }
    const ye = M(!1), Pe = M(null), me = M(null);
    function Ne(u) {
      i(u, Ee) && (Pe.value = u, ye.value = !0);
    }
    function He() {
      ye.value = !1, Pe.value = null;
    }
    const be = M(!1), Ie = M(null);
    function ze(u) {
      u.key === "Escape" && ye.value && He();
    }
    ot(() => {
      window.addEventListener("keydown", ze);
    }), $e(() => {
      window.removeEventListener("keydown", ze);
    });
    async function Fe() {
      const u = Pe.value;
      if (!me.value || !u) return;
      if (me.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Ye("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const o = document.createElement("kickside-share");
      o.setAttribute("config", JSON.stringify({
        resource_id: u.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(u.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(u.id)}`,
        title: u.name || ""
      })), o.style.display = "block", o.addEventListener("close", He), me.value.appendChild(o);
    }
    xe([ye, me], async () => {
      ye.value && me.value && await Fe();
    }), et(async () => {
      try {
        await Promise.all([I(), q(), p()]), !l.value && ce.value.route && await n(ce.value.route);
      } catch (u) {
        R.value = le(u, "host API unavailable");
      }
    });
    const { acceptDeletion: Qe } = wt(d, (u) => u.id, (u) => {
      l.value?.id === u && $();
    }, I);
    return (u, o) => (c(), f("div", Wt, [
      l.value ? (c(), f(ee, { key: 1 }, [
        k("div", bn, [
          k("div", hn, [
            k("button", {
              class: "kx-back",
              onClick: o[1] || (o[1] = (r) => a(C)())
            }, [
              j(a(O), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              o[18] || (o[18] = V(" Back", -1))
            ]),
            ke((c(), f("h1", {
              class: "kx-title kx-cut",
              title: l.value.name || "(untitled)"
            }, [
              V(H(l.value.name || "(untitled)"), 1)
            ], 8, kn)), [
              [a(Ce)]
            ]),
            x(l.value) ? ke((c(), f("span", _n, [...o[19] || (o[19] = [
              V("Read only", -1)
            ])])), [
              [a(Ce)]
            ]) : b("", !0),
            l.value.badge ? (c(), B(a(Re), {
              key: 1,
              severity: v(l.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: J(() => [
                j(a(O), {
                  icon: l.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                V(H(l.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : b("", !0),
            j(Tt, {
              items: l.value.stat_items || []
            }, null, 8, ["items"]),
            l.value.auto_summary || l.value.auto_description ? (c(), f("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: Ie,
              class: "kx-summary"
            }, [
              j(a(Z), {
                severity: "secondary",
                outlined: "",
                class: Y(["kx-summary-btn", { on: be.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": be.value,
                onClick: o[2] || (o[2] = we((r) => be.value = !be.value, ["stop"]))
              }, {
                icon: J(({ class: r }) => [
                  j(a(O), {
                    icon: "tabler:sparkles",
                    class: Y(r),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              j(Ht, {
                open: be.value,
                "onUpdate:open": o[4] || (o[4] = (r) => be.value = r),
                anchor: Ie.value,
                width: 340
              }, {
                default: J(() => [
                  k("div", {
                    class: "kx-summary-pop",
                    onClick: o[3] || (o[3] = we(() => {
                    }, ["stop"]))
                  }, [
                    k("div", wn, [
                      j(a(O), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      o[20] || (o[20] = k("span", null, "About this knowledge base", -1))
                    ]),
                    l.value.auto_summary ? (c(), f("p", xn, H(l.value.auto_summary), 1)) : b("", !0),
                    l.value.auto_description ? (c(), f("p", Sn, H(l.value.auto_description), 1)) : b("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : b("", !0)
          ]),
          k("div", $n, [
            a(ve) ? (c(), f("div", Cn, [
              (c(!0), f(ee, null, je(a(fe), (r) => (c(), f("button", {
                key: r.id,
                class: Y(["kx-viewseg-btn", { on: a(se) === r.id }]),
                role: "tab",
                "aria-selected": a(se) === r.id,
                onClick: (z) => a(ie)(r.id)
              }, [
                r.icon ? (c(), B(a(O), {
                  key: 0,
                  icon: r.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : b("", !0),
                V(" " + H(r.label), 1)
              ], 10, En))), 128))
            ])) : b("", !0),
            i(l.value, de) ? (c(), B(a(Z), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: o[5] || (o[5] = (r) => ae(l.value))
            }, {
              icon: J(({ class: r }) => [
                j(a(O), {
                  icon: "tabler:pencil",
                  class: Y(r),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            i(l.value, Ee) ? (c(), B(a(Z), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: o[6] || (o[6] = (r) => Ne(l.value))
            }, {
              icon: J(({ class: r }) => [
                j(a(O), {
                  icon: "tabler:share",
                  class: Y(r),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            i(l.value, de) ? (c(), B(a(Z), {
              key: 3,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Sync from an app",
              onClick: o[7] || (o[7] = (r) => m(l.value))
            }, {
              icon: J(({ class: r }) => [
                j(a(O), {
                  icon: "tabler:refresh",
                  class: Y(r),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0),
            i(l.value, _e) ? (c(), B(a(Z), {
              key: 4,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: o[8] || (o[8] = (r) => Le(l.value))
            }, {
              icon: J(({ class: r }) => [
                j(a(O), {
                  icon: "tabler:trash",
                  class: Y(r),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        a(oe) ? (c(), f("div", jn, H(a(oe)), 1)) : b("", !0),
        k("div", {
          class: Y(["kx-body", { "kx-body-bleed": a(K) }])
        }, [
          a(ne) ? (c(), f("div", Dn, [
            j(a(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            o[21] || (o[21] = V(" Loading… ", -1))
          ])) : (c(), f(ee, { key: 1 }, [
            a(K) ? b("", !0) : (c(), f("div", Mn, [
              l.value.description ? (c(), f("div", Ln, H(l.value.description), 1)) : b("", !0),
              k("div", Pn, [
                l.value.embedding_model ? (c(), f("span", On, [
                  j(a(O), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  V(H(l.value.embedding_model), 1)
                ])) : b("", !0)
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
            j(a(O), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          o[10] || (o[10] = k("div", { class: "kx-head-text" }, [
            k("h1", { class: "kx-head-title" }, "Knowledge"),
            k("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          k("div", Yt, [
            a(_) ? (c(), f("span", Gt, H(a(d).length) + " knowledge base" + H(a(d).length !== 1 ? "s" : ""), 1)) : b("", !0),
            k("div", Ft, [
              j(a(O), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              ke(k("input", {
                "onUpdate:modelValue": o[0] || (o[0] = (r) => st(h) ? h.value = r : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [it, a(h)]
              ])
            ]),
            a(d).length ? (c(), B(a(Z), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: w
            }, {
              icon: J(({ class: r }) => [
                j(a(O), {
                  icon: "tabler:plus",
                  class: Y(r),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : b("", !0)
          ])
        ]),
        a(R) ? (c(), f("div", Qt, H(a(R)), 1)) : b("", !0),
        a(E) ? (c(), f("div", Xt, H(a(E)), 1)) : b("", !0),
        a(g) ? (c(), f("div", Zt, [
          j(a(O), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          o[11] || (o[11] = k("span", null, [
            k("strong", null, "No knowledge engine installed."),
            V(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : b("", !0),
        k("div", en, [
          a(N) && !a(d).length ? (c(), f("div", tn, [
            j(a(O), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            o[12] || (o[12] = V(" Loading… ", -1))
          ])) : a(E) ? (c(), B(a(Z), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: a(I)
          }, null, 8, ["onClick"])) : a(_) && !a(g) && !a(d).length ? (c(), f("div", nn, [
            k("div", an, [
              j(a(O), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            o[13] || (o[13] = k("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            o[14] || (o[14] = k("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            j(a(Z), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: w
            }, {
              icon: J(({ class: r }) => [
                j(a(O), {
                  icon: "tabler:plus",
                  class: Y(r),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : b("", !0),
          a(d).length && !a(L).length ? (c(), f("div", on, [...o[15] || (o[15] = [
            k("div", { class: "kx-empty-title" }, "No matches", -1),
            k("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : a(L).length ? (c(), f("div", sn, [
            (c(!0), f(ee, null, je(a(L), (r) => (c(), f("div", {
              key: r.id,
              class: "kx-card"
            }, [
              i(r, _e) ? (c(), B(_t, {
                key: 0,
                state: r,
                onRetry: (z) => Le(r)
              }, null, 8, ["state", "onRetry"])) : r.deleting_at ? ke((c(), f("span", rn, [...o[16] || (o[16] = [
                V("Deletion requested", -1)
              ])])), [
                [a(Ce)]
              ]) : b("", !0),
              k("div", ln, [
                k("span", cn, [
                  j(a(O), {
                    icon: r.icon || r.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                k("div", dn, [
                  k("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: r.name || "(untitled)",
                    "aria-label": `Open ${r.name || "knowledge base"}`,
                    disabled: !!r.deleting_at,
                    onClick: (z) => a(re)(r)
                  }, H(r.name || "(untitled)"), 9, un),
                  x(r) ? ke((c(), f("span", pn, [...o[17] || (o[17] = [
                    V("Read only", -1)
                  ])])), [
                    [a(Ce)]
                  ]) : b("", !0),
                  r.badge ? (c(), f("div", fn, [
                    j(a(Re), {
                      severity: v(r.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: J(() => [
                        j(a(O), {
                          icon: r.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        V(H(r.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : b("", !0)
                ]),
                k("div", vn, [
                  i(r, de) ? (c(), B(a(Z), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${r.name}`,
                    onClick: (z) => !r.deleting_at && ae(r),
                    disabled: !!r.deleting_at
                  }, {
                    icon: J(({ class: z }) => [
                      j(a(O), {
                        icon: "tabler:pencil",
                        class: Y(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  i(r, Ee) ? (c(), B(a(Z), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${r.name}`,
                    onClick: (z) => Ne(r),
                    disabled: !!r.deleting_at
                  }, {
                    icon: J(({ class: z }) => [
                      j(a(O), {
                        icon: "tabler:share",
                        class: Y(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0),
                  i(r, _e) ? (c(), B(a(Z), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${r.name}`,
                    onClick: (z) => Le(r),
                    disabled: !!r.deleting_at
                  }, {
                    icon: J(({ class: z }) => [
                      j(a(O), {
                        icon: "tabler:trash",
                        class: Y(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : b("", !0)
                ])
              ]),
              k("div", gn, H(r.description || "No description"), 1),
              r.stat_items && r.stat_items.length ? (c(), f("div", yn, [
                (c(!0), f(ee, null, je(r.stat_items, (z, Xe) => (c(), f("span", {
                  key: Xe,
                  class: "kx-stat",
                  title: `${s(z.value)} ${z.label}`,
                  "aria-label": `${s(z.value)} ${z.label}`
                }, [
                  z.icon ? (c(), B(a(O), {
                    key: 0,
                    icon: z.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : b("", !0),
                  V(H(s(z.value)), 1)
                ], 8, mn))), 128))
              ])) : b("", !0)
            ]))), 128))
          ])) : b("", !0)
        ])
      ], 64)),
      j(rt, {
        open: y.value,
        api: a(W),
        engines: a(P),
        models: a(S),
        target: A.value,
        "load-error": a(T),
        onRetry: a(U),
        onClose: o[9] || (o[9] = (r) => y.value = !1),
        onSaved: ge
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      ye.value ? (c(), f("div", {
        key: 2,
        ref_key: "shareHost",
        ref: me
      }, null, 512)) : b("", !0)
    ]));
  }
}), Kn = {
  rootComponent: Rn,
  plugins: [tt]
};
export {
  Kn as mountConfig
};
//# sourceMappingURL=lazy-mount-Cazn0f0v.js.map
