import { B as Je, s as Ze, f as rt, u as ut, P as ct } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as t, createElementBlock as c, mergeProps as ke, createElementVNode as x, defineComponent as me, computed as se, withModifiers as Ce, Fragment as ue, createTextVNode as re, toDisplayString as P, createCommentVNode as f, createVNode as K, unref as u, watch as ge, onBeforeUnmount as ye, createBlock as G, resolveDynamicComponent as dt, renderSlot as Qe, renderList as he, ref as k, onMounted as Ne, nextTick as Ie, withDirectives as De, withKeys as vt, vModelText as Xe, vModelCheckbox as Ve, normalizeStyle as ft, isRef as pt, withCtx as ve, normalizeClass as fe } from "vue";
import { s as F, e as Z, _ as gt } from "./KbDialog.vue_vue_type_script_setup_true_lang-BMXlWlNy.js";
import { on as et, loadByTagName as Te, api as Y, host as tt } from "@wippy-fe/proxy";
import { c as yt, s as nt, a as mt, u as bt, b as kt } from "./constants-CBuugbZG.js";
import { Icon as J } from "@iconify/vue";
var ht = `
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
`, _t = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, wt = Je.extend({
  name: "progressspinner",
  style: ht,
  classes: _t
}), xt = {
  name: "BaseProgressSpinner",
  extends: Ze,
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
  style: wt,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, at = {
  name: "ProgressSpinner",
  extends: xt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, $t = ["fill", "stroke-width"];
function Ct(e, r, a, E, m, l) {
  return t(), c("div", ke({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(t(), c("svg", ke({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: l.svgStyle
  }, e.ptm("spin")), [x("circle", ke({
    class: e.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: e.fill,
    "stroke-width": e.strokeWidth,
    strokeMiterlimit: "10"
  }, e.ptm("circle")), null, 16, $t)], 16))], 16);
}
at.render = Ct;
const Et = { key: 0 }, St = /* @__PURE__ */ me({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const r = e, a = se(() => r.state.deletion_job === null || ["dead", "cancelled"].includes(r.state.deletion_job?.status || ""));
    return (E, m) => e.state.deleting_at ? (t(), c("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: m[1] || (m[1] = Ce(() => {
      }, ["stop"])),
      onKeydown: m[2] || (m[2] = Ce(() => {
      }, ["stop"]))
    }, [
      a.value ? (t(), c(ue, { key: 0 }, [
        x("span", null, [
          m[3] || (m[3] = re("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (t(), c("span", Et, ": " + P(e.state.deletion_job.last_error), 1)) : f("", !0)
        ]),
        K(u(F), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: m[0] || (m[0] = Ce((l) => E.$emit("retry"), ["stop"]))
        })
      ], 64)) : (t(), c(ue, { key: 1 }, [
        K(u(at), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        m[4] || (m[4] = x("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : f("", !0);
  }
});
function ot(e, r, a, E) {
  const m = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map();
  function S(I, b) {
    const p = e.value.find((O) => r(O) === I), n = l.get(I), _ = b?.job_id || n?.state.deletion_job_id || p?.deletion_job_id, D = n ? n.state.deletion_job_id : p?.deleting_at ? p.deletion_job_id : void 0;
    if ((n || p?.deleting_at) && _ === D || _ && n?.superseded.has(_)) return;
    const $ = {
      deleting_at: n?.state.deleting_at || p?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: _
    }, z = new Set(n?.superseded);
    for (const O of [n?.state.deletion_job_id, p?.deletion_job_id])
      O && O !== _ && z.add(O);
    l.set(I, { state: $, superseded: z }), p && (Object.assign(p, $), p.deletion_job = void 0);
  }
  const j = ge(() => e.value, (I, b = []) => {
    const p = I.filter((n) => !m.has(r(n)));
    for (const n of b)
      m.has(r(n)) || p.some((_) => r(_) === r(n)) || (a?.(r(n)), n.deleting_at && E?.(r(n)));
    if (p.length !== I.length) {
      e.value = p;
      return;
    }
    for (const n of I) {
      n.deleting_at && n.deletion_job === void 0 && !b.includes(n) && (n.deletion_job = null);
      const _ = l.get(r(n));
      if (_) {
        const $ = n.deletion_job_id;
        n.deleting_at && $ && $ !== _.state.deletion_job_id && !_.superseded.has($) && (_.state.deletion_job_id && _.superseded.add(_.state.deletion_job_id), _.state.deletion_job_id = $), $ !== _.state.deletion_job_id && (n.deletion_job = void 0), Object.assign(n, _.state);
      }
      const D = b.find(($) => r($) === r(n));
      n.deletion_job === void 0 && D?.deletion_job_id === n.deletion_job_id && (n.deletion_job = D?.deletion_job);
    }
  }, { immediate: !0 }), N = et("@message", (I) => {
    const b = yt(I);
    if (!b) return;
    const p = e.value.find((n) => r(n) === b.component_id);
    b.event === "component.deleted" ? (p && !m.has(b.component_id) && (a?.(b.component_id), E?.(b.component_id)), m.add(b.component_id), l.delete(b.component_id), e.value = e.value.filter((n) => r(n) !== b.component_id)) : p && S(b.component_id, { job_id: b.deletion_job_id });
  });
  return ye(() => {
    j(), typeof N == "function" && N();
  }), { acceptDeletion: S };
}
var Dt = `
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
`, Lt = {
  root: function(r) {
    var a = r.props;
    return ["p-tag p-component", {
      "p-tag-info": a.severity === "info",
      "p-tag-success": a.severity === "success",
      "p-tag-warn": a.severity === "warn",
      "p-tag-danger": a.severity === "danger",
      "p-tag-secondary": a.severity === "secondary",
      "p-tag-contrast": a.severity === "contrast",
      "p-tag-rounded": a.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, It = Je.extend({
  name: "tag",
  style: Dt,
  classes: Lt
}), At = {
  name: "BaseTag",
  extends: Ze,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: It,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function Ee(e) {
  "@babel/helpers - typeof";
  return Ee = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(r) {
    return typeof r;
  } : function(r) {
    return r && typeof Symbol == "function" && r.constructor === Symbol && r !== Symbol.prototype ? "symbol" : typeof r;
  }, Ee(e);
}
function Mt(e, r, a) {
  return (r = jt(r)) in e ? Object.defineProperty(e, r, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = a, e;
}
function jt(e) {
  var r = Rt(e, "string");
  return Ee(r) == "symbol" ? r : r + "";
}
function Rt(e, r) {
  if (Ee(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var E = a.call(e, r);
    if (Ee(E) != "object") return E;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(e);
}
var je = {
  name: "Tag",
  extends: At,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return rt(Mt({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Pt = ["data-p"];
function zt(e, r, a, E, m, l) {
  return t(), c("span", ke({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (t(), G(dt(e.$slots.icon), ke({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (t(), c("span", ke({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : f("", !0), e.value != null || e.$slots.default ? Qe(e.$slots, "default", {
    key: 2
  }, function() {
    return [x("span", ke({
      class: e.cx("label")
    }, e.ptm("label")), P(e.value), 17)];
  }) : f("", !0)], 16, Pt);
}
je.render = zt;
const Ot = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Nt = {
  key: 0,
  "aria-hidden": "true"
}, Tt = { class: "kx-header-stat" }, Ht = { class: "kx-header-stat-label" }, qt = /* @__PURE__ */ me({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (r, a) => e.items.length ? (t(), c("span", Ot, [
      (t(!0), c(ue, null, he(e.items, (E, m) => (t(), c(ue, { key: m }, [
        m ? (t(), c("span", Nt, " · ")) : f("", !0),
        x("span", Tt, [
          E.icon ? (t(), G(u(J), {
            key: 0,
            icon: E.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : f("", !0),
          x("span", Ht, P(E.value.toLocaleString()) + " " + P(E.label), 1)
        ])
      ], 64))), 128))
    ])) : f("", !0);
  }
}), Ut = { class: "kx-wcmount" }, Kt = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Bt = /* @__PURE__ */ me({
  __name: "WcMount",
  props: {
    tag: {},
    config: {},
    schema: {},
    meta: {},
    provider: {},
    label: {},
    attrs: {}
  },
  emits: ["change", "select", "created", "close", "error"],
  setup(e, { emit: r }) {
    const a = e, E = r, m = k(null), l = k(!1);
    let S = null, j = 0;
    const N = /* @__PURE__ */ new Set();
    function I(y) {
      y.composedPath()[0] === S && (y.stopPropagation(), E("change", y.detail));
    }
    function b(y) {
      return y.composedPath()[0] !== S ? !1 : (y.stopPropagation(), !0);
    }
    function p(y) {
      b(y) && E("select", y.detail);
    }
    function n(y) {
      b(y) && E("created", y.detail);
    }
    function _(y) {
      b(y) && E("close", y.detail);
    }
    function D(y) {
      b(y) && E("error", y.detail);
    }
    function $(y) {
      if (typeof y == "string") return y;
      try {
        return JSON.stringify(y ?? {});
      } catch {
        return null;
      }
    }
    function z() {
      if (!S) return;
      const y = $(a.config);
      if (y !== null && S.setAttribute("config", y), a.schema !== void 0 && a.schema !== null) {
        const H = $(a.schema);
        H !== null && S.setAttribute("schema", H);
      }
      if (a.meta !== void 0 && a.meta !== null) {
        const H = $(a.meta);
        H !== null && S.setAttribute("meta", H);
      }
      a.provider && S.setAttribute("provider", a.provider), a.label && S.setAttribute("label", a.label);
      const B = a.attrs || {};
      for (const H of [...N])
        (!(H in B) || B[H] == null) && (S.removeAttribute(H), N.delete(H));
      for (const [H, V] of Object.entries(B)) {
        if (V == null) continue;
        const Q = typeof V == "object" ? $(V) : String(V);
        Q !== null && (S.setAttribute(H, Q), N.add(H));
      }
    }
    function O(y = S) {
      y && (y.removeEventListener("config-changed", I), y.removeEventListener("change", I), y.removeEventListener("select", p), y.removeEventListener("created", n), y.removeEventListener("close", _), y.removeEventListener("error", D), y === S && (S = null), N.clear());
    }
    async function T(y) {
      if (!customElements.get(y))
        try {
          await Te(y, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function U() {
      const y = ++j, B = m.value, H = a.tag;
      if (l.value = !1, !!B && (O(), B.innerHTML = "", !!H))
        try {
          if (await T(H), y !== j || m.value !== B || a.tag !== H) return;
          const V = document.createElement(H);
          V.classList.add("kx-wcmount-surface"), S = V, z(), V.addEventListener("config-changed", I), V.addEventListener("change", I), V.addEventListener("select", p), V.addEventListener("created", n), V.addEventListener("close", _), V.addEventListener("error", D), V.style.display = "block", B.appendChild(V), l.value = !customElements.get(H);
        } catch {
          y === j && (l.value = !0);
        }
    }
    async function W() {
      l.value = !1, await Ie(), await U();
    }
    return Ne(U), ge(() => a.tag, U), ge(() => [a.config, a.schema, a.meta, a.provider, a.label, a.attrs], z, { deep: !0 }), ye(() => {
      j += 1, O();
    }), (y, B) => (t(), c("div", Ut, [
      l.value ? (t(), c("div", Kt, [
        B[0] || (B[0] = x("span", null, "This setup panel couldn’t load.", -1)),
        x("button", {
          type: "button",
          onClick: W
        }, "Try again")
      ])) : (t(), c("div", {
        key: 1,
        ref_key: "host",
        ref: m
      }, null, 512))
    ]));
  }
});
function Re() {
  let e = 0;
  return () => {
    const r = ++e;
    return () => r === e;
  };
}
const Vt = ["aria-label"], Wt = { class: "kx-field-lbl" }, Ft = { class: "kx-2p-r-note" }, Gt = ["datetime"], Yt = { key: 1 }, Jt = {
  key: 0,
  class: "kx-2p-r-note"
}, Zt = { class: "kx-drive-actions" }, Qt = {
  key: 1,
  role: "status"
}, Xt = {
  key: 2,
  role: "status"
}, en = {
  key: 3,
  role: "alert",
  class: "kx-err inline"
}, tn = {
  key: 4,
  class: "kx-err inline"
}, nn = {
  key: 5,
  class: "kx-2p-r-note"
}, an = {
  key: 6,
  class: "kx-2p-r-note"
}, on = ["href"], sn = {
  key: 0,
  role: "status"
}, ln = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, rn = {
  key: 2,
  class: "kx-drive-failures"
}, un = ["href"], cn = { key: 0 }, dn = {
  key: 1,
  class: "kx-err inline"
}, vn = { key: 2 }, fn = {
  key: 3,
  class: "kx-2p-r-note"
}, pn = /* @__PURE__ */ me({
  __name: "DriveSyncActivity",
  props: {
    sync: {},
    recursiveAvailable: { type: Boolean }
  },
  setup(e) {
    const r = e, a = se(() => `/api/v1/automations/${encodeURIComponent(r.sync.id)}`), E = k(r.sync.drive_status), m = se(() => E.value?.drives?.find((d) => d.source_kind === "collection")), l = se(() => m.value?.last_round_at), S = se(() => E.value?.delivery_failures?.count || 0), j = se(() => E.value?.delivery_failures?.last_error), N = se(() => !r.sync.deleting_at && ((r.sync.access_level || 0) & 2) !== 0), I = se(() => N.value && !!m.value?.drive_key && m.value.enabled !== !1), b = se(() => ((r.sync.access_level || 0) & 8) !== 0), p = k(r.sync.include_subfolders === !0), n = k(!1), _ = k(!1), D = k(""), $ = k(""), z = k(!1), O = k(!1), T = k(!1), U = Re();
    let W = "", y = !1;
    async function B() {
      if (!(n.value || !N.value)) {
        n.value = !0, $.value = "";
        try {
          const { data: d } = await Y.get(`${a.value}/config`), v = d.config, M = v?._portable_input;
          if (!d.success || !M || !M.trigger || !M.trigger.config || typeof v?.enabled != "boolean" || !Number.isInteger(v?._context_revision))
            throw new Error("Could not read the current sync settings");
          const A = M.trigger.config.include_subfolders === !0;
          if (A && !await tt.confirm({
            header: "Stop syncing sub-folders",
            message: "Files from sub-folders will be removed from this knowledge base when the sync reconciles. Continue?",
            acceptLabel: "Stop syncing",
            rejectLabel: "Cancel",
            acceptClass: "p-button-danger"
          }))
            return;
          const ce = {
            ...M,
            enabled: v.enabled,
            trigger: { ...M.trigger, config: { ...M.trigger.config, include_subfolders: !A } },
            ...A ? { confirm_remove_subfolders: !0 } : {}
          }, ne = await Y.put(a.value, { input: ce, expected_revision: v._context_revision });
          if (!ne.data.success) throw new Error(Z({ response: { data: ne.data } }, "Could not change sub-folder sync"));
          p.value = !A;
        } catch (d) {
          y || ($.value = Z(d, "Could not change sub-folder sync"));
        } finally {
          n.value = !1;
        }
      }
    }
    async function H() {
      const d = U();
      _.value = !0, D.value = "";
      try {
        const { data: v } = await Y.get(`${a.value}/status`);
        if (!v.success) throw new Error(Z({ response: { data: v } }, "Could not refresh sync status"));
        d() && (E.value = v);
      } catch (v) {
        d() && (D.value = Z(v, "Could not refresh sync status"));
      } finally {
        d() && (_.value = !1);
      }
    }
    async function V() {
      const d = m.value;
      if (!(!d || !I.value || T.value)) {
        W ||= crypto.randomUUID(), T.value = !0, O.value = !1, $.value = "";
        try {
          const { data: v } = await Y.post(`${a.value}/control`, {
            control: "run_now",
            drive_key: d.drive_key,
            request_id: W
          });
          if (y) return;
          if (!v.success) throw new Error(Z({ response: { data: v } }, "Could not start the sync"));
          if (v.state !== "succeeded" && v.state !== "pending") throw new Error("Sync request was not accepted");
          z.value = v.state === "pending", O.value = !z.value, O.value && (W = ""), await H();
        } catch (v) {
          y || ($.value = Z(v, "Could not start the sync"));
        } finally {
          y || (T.value = !1);
        }
      }
    }
    const Q = k(!1), le = k([]), oe = k(""), te = k(!1), ee = k(""), X = Re(), pe = se(() => le.value.filter((d) => d.state === "dead" || d.state === "failed" || d.state === "uncertain"));
    function ie(d) {
      return /^google:drive:([\w-]+)$/.exec(d)?.[1];
    }
    function de(d) {
      return `https://drive.google.com/open?id=${encodeURIComponent(d)}`;
    }
    function L(d) {
      return typeof d == "string" ? d : d?.message || "No reason recorded";
    }
    function w(d) {
      return d === "resolved" ? "Delivered" : d === "dead" || d === "failed" || d === "uncertain" ? "Failed" : "Pending";
    }
    function i(d) {
      return { pending: "Pending", indexed: "Indexed", failed: "Failed", superseded: "Superseded" }[d];
    }
    function R(d) {
      return new Date(d).toLocaleString();
    }
    async function q(d = !1) {
      const v = X(), M = d ? oe.value : "";
      d || (le.value = [], oe.value = ""), te.value = !0, ee.value = "";
      try {
        const { data: A } = await Y.get(`${a.value}/history`, {
          params: { kind: "deliveries", page_size: 25, ...M ? { page_token: M } : {} }
        });
        if (!A.success) throw new Error(Z({ response: { data: A } }, "Could not read file activity"));
        if (M && A.next_page_token === M) throw new Error("Delivery history repeated its page");
        if (!v()) return;
        const ce = new Map(le.value.map((ne) => [ne.item_key, ne]));
        for (const ne of Array.isArray(A.entries) ? A.entries : [])
          ie(ne.item_key) && !ce.has(ne.item_key) && ce.set(ne.item_key, ne);
        le.value = [...ce.values()], oe.value = A.next_page_token || "";
      } catch (A) {
        v() && (ee.value = Z(A, "Could not read file activity"));
      } finally {
        v() && (te.value = !1);
      }
    }
    function o() {
      Q.value = !Q.value, Q.value && q();
    }
    ge(() => r.sync.drive_status, (d) => {
      E.value = d;
    }), ge(() => l.value, (d, v) => {
      d !== v && (O.value = !1, Q.value && q());
    });
    const s = nt(r.sync.id, () => {
      H();
    });
    return ye(() => {
      y = !0, U(), X(), s?.();
    }), (d, v) => (t(), c("section", {
      class: "kx-drive-sync",
      "aria-label": e.sync.title || "Linked Drive folder"
    }, [
      x("h4", Wt, P(e.sync.title || "Linked Drive folder"), 1),
      x("p", Ft, [
        v[2] || (v[2] = re("Last sync ", -1)),
        l.value ? (t(), c("time", {
          key: 0,
          datetime: l.value
        }, P(R(l.value)), 9, Gt)) : (t(), c("span", Yt, "Never"))
      ]),
      e.sync.supports_subfolders !== !1 ? (t(), c("p", Jt, P(p.value ? "Sub-folders are included." : "Only files directly in this folder are synced."), 1)) : f("", !0),
      x("div", Zt, [
        N.value && e.recursiveAvailable !== !1 && e.sync.supports_subfolders !== !1 ? (t(), G(u(F), {
          key: 0,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          loading: n.value,
          label: p.value ? "Stop syncing sub-folders" : "Include sub-folders",
          onClick: B
        }, null, 8, ["loading", "label"])) : f("", !0),
        I.value ? (t(), G(u(F), {
          key: 1,
          type: "button",
          size: "small",
          label: z.value ? "Check sync request" : "Sync now",
          loading: T.value,
          onClick: V
        }, null, 8, ["label", "loading"])) : f("", !0),
        K(u(F), {
          type: "button",
          size: "small",
          severity: "secondary",
          text: "",
          label: "Refresh status",
          disabled: _.value,
          onClick: H
        }, null, 8, ["disabled"])
      ]),
      z.value ? (t(), c("p", Qt, "Sync request pending.")) : O.value ? (t(), c("p", Xt, "Sync requested.")) : f("", !0),
      $.value || D.value ? (t(), c("p", en, P($.value || D.value), 1)) : f("", !0),
      m.value?.last_error?.message ? (t(), c("p", tn, P(m.value.last_error.message), 1)) : f("", !0),
      S.value ? (t(), c("p", nn, P(S.value) + " failed file " + P(S.value === 1 ? "delivery" : "deliveries"), 1)) : f("", !0),
      j.value?.message && !pe.value.some((M) => Q.value && M.item_key === j.value?.item_key) ? (t(), c("p", an, [
        j.value.item_key && ie(j.value.item_key) ? (t(), c("a", {
          key: 0,
          href: de(ie(j.value.item_key)),
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Drive file " + P(ie(j.value.item_key)), 9, on)) : f("", !0),
        re(" " + P(j.value.message), 1)
      ])) : f("", !0),
      b.value ? (t(), G(u(F), {
        key: 7,
        type: "button",
        size: "small",
        severity: "secondary",
        text: "",
        label: Q.value ? "Hide file activity" : "Show file activity",
        "aria-expanded": Q.value,
        onClick: o
      }, null, 8, ["label", "aria-expanded"])) : f("", !0),
      b.value && Q.value ? (t(), c(ue, { key: 8 }, [
        te.value ? (t(), c("p", sn, "Loading file activity…")) : f("", !0),
        ee.value ? (t(), c("p", ln, P(ee.value), 1)) : f("", !0),
        le.value.length ? (t(), c("ul", rn, [
          (t(!0), c(ue, null, he(le.value, (M) => (t(), c("li", {
            key: M.item_key
          }, [
            x("a", {
              href: de(ie(M.item_key)),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Drive file " + P(ie(M.item_key)), 9, un),
            x("p", null, "Delivery: " + P(w(M.state)), 1),
            M.indexing ? (t(), c("p", cn, "Indexing: " + P(i(M.indexing.status)), 1)) : f("", !0),
            M.indexing?.reason ? (t(), c("p", dn, P(M.indexing.reason), 1)) : M.state !== "resolved" ? (t(), c("p", vn, P(L(M.error)), 1)) : f("", !0)
          ]))), 128))
        ])) : !te.value && !ee.value ? (t(), c("p", fn, "No files on this delivery history page.")) : f("", !0),
        ee.value ? (t(), G(u(F), {
          key: 4,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          label: "Retry file activity",
          onClick: v[0] || (v[0] = (M) => q())
        })) : oe.value ? (t(), G(u(F), {
          key: 5,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          label: "More delivery history",
          disabled: te.value,
          onClick: v[1] || (v[1] = (M) => q(!0))
        }, null, 8, ["disabled"])) : f("", !0)
      ], 64)) : f("", !0)
    ], 8, Vt));
  }
}), Le = "kickside.google.source:drive_folder", Pe = "kickside.knowledge.sink:kb_upload", ze = "kickside.sync:sync", gn = {
  key: 0,
  class: "kx-form"
}, yn = {
  key: 0,
  role: "status",
  class: "kx-2p-r-note"
}, mn = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, bn = {
  key: 2,
  class: "kx-drive-actions"
}, We = 20, kn = /* @__PURE__ */ me({
  __name: "DriveFolderSyncs",
  props: {
    kbId: {},
    linkedSource: {},
    recursiveAvailable: { type: Boolean }
  },
  setup(e) {
    const r = e, a = k([]), E = k(!1), m = k(""), l = k(!1);
    let S = 0, j = 0;
    async function N(b, p) {
      try {
        const { data: n } = await Y.get(
          `/api/v1/automations/${encodeURIComponent(b.id)}/config`
        );
        if (!n.success) throw new Error(Z({ response: { data: n } }, "Could not read sync settings"));
        return n.config?.source?.port !== Le || n.config.sink?.port !== Pe || n.config.sink.config?.kb_id !== p ? !1 : (b.include_subfolders = n.config.source.config?.include_subfolders === !0, b.supports_subfolders = !!n.config.source.config?.folder_id && !n.config.source.config?.file_id, !0);
      } catch (n) {
        const _ = n?.response?.status;
        if (_ === 403 || _ === 404) return !1;
        throw n;
      }
    }
    async function I(b = !1) {
      if (b && E.value) return;
      const p = ++j, n = r.kbId, _ = b ? S : 0;
      b || (a.value = [], l.value = !1), E.value = !0, m.value = "";
      try {
        const { data: D } = await Y.get("/api/v1/automations", {
          params: { parent_id: n, limit: We, offset: _ }
        });
        if (p !== j) return;
        if (!D.success) throw new Error(Z({ response: { data: D } }, "Could not list Drive syncs"));
        const $ = Array.isArray(D.automations) ? D.automations : [], z = $.filter((U) => U.type === ze && !U.deleting_at && !U.availability), O = await Promise.all(z.map((U) => N(U, n)));
        if (p !== j) return;
        const T = new Map(a.value.map((U) => [U.id, U]));
        for (const [U, W] of z.entries())
          O[U] && T.set(W.id, W);
        a.value = [...T.values()], S = _ + $.length, l.value = $.length === We;
      } catch (D) {
        p === j && (m.value = Z(D, "Could not list Drive syncs"));
      } finally {
        p === j && (E.value = !1);
      }
    }
    return ot(a, (b) => b.id, void 0, () => {
      I();
    }), ge(() => [r.kbId, r.linkedSource], () => {
      I();
    }, { immediate: !0 }), ye(() => {
      j += 1;
    }), (b, p) => a.value.length || E.value || m.value || l.value ? (t(), c("div", gn, [
      (t(!0), c(ue, null, he(a.value, (n) => (t(), G(pn, {
        key: n.id,
        sync: n,
        "recursive-available": e.recursiveAvailable
      }, null, 8, ["sync", "recursive-available"]))), 128)),
      E.value ? (t(), c("p", yn, "Loading linked Google Drive sources…")) : f("", !0),
      m.value ? (t(), c("p", mn, P(m.value), 1)) : f("", !0),
      l.value || m.value ? (t(), c("div", bn, [
        m.value ? (t(), G(u(F), {
          key: 0,
          type: "button",
          label: "Try again",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: p[0] || (p[0] = (n) => I())
        })) : (t(), G(u(F), {
          key: 1,
          type: "button",
          label: "More linked Google Drive sources",
          severity: "secondary",
          size: "small",
          outlined: "",
          disabled: E.value,
          onClick: p[1] || (p[1] = (n) => I(!0))
        }, null, 8, ["disabled"]))
      ])) : f("", !0)
    ])) : f("", !0);
  }
}), hn = {
  key: 0,
  class: "kx-form kx-drive-source",
  "aria-label": "Google Drive source"
}, _n = {
  key: 0,
  role: "status"
}, wn = ["inert"], xn = {
  key: 1,
  class: "kx-drive-link"
}, $n = { class: "kx-drive-actions" }, Cn = ["disabled"], En = {
  key: 0,
  class: "kx-2p-r-note",
  role: "status"
}, Sn = { key: 0 }, Dn = ["disabled"], Ln = {
  key: 2,
  role: "alert",
  class: "kx-err inline"
}, In = {
  key: 0,
  class: "kx-drive-actions"
}, An = { class: "kx-drive-actions" }, Mn = {
  key: 0,
  role: "status"
}, jn = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, Rn = {
  key: 2,
  class: "kx-2p-r-note"
}, Pn = {
  key: 3,
  class: "kx-drive-folders"
}, zn = { class: "kx-drive-actions" }, On = { key: 1 }, Nn = ["disabled"], Tn = {
  key: 4,
  class: "kx-2p-r-note"
}, Hn = /* @__PURE__ */ me({
  __name: "DriveFolderSource",
  props: {
    kbId: {}
  },
  setup(e) {
    const r = e;
    async function a() {
      const { data: L } = await Y.get("/api/v1/automations/sources");
      return !L.success || !Array.isArray(L.sources) ? !1 : L.sources.find((i) => i?.id === Le && i.surface === "collection")?.config_schema?.include_subfolders !== void 0;
    }
    const E = se(() => `/api/v1/knowledge/${encodeURIComponent(r.kbId)}/drive-folders`), m = k(""), l = k(""), S = k([]), j = se(() => S.value.at(-1)), N = k(), I = k([]), b = k(), p = k(!1), n = k(!1), _ = k(""), D = k(""), $ = k(""), z = k(""), O = k(!1), T = k(), U = k(!1), W = k(!1), y = k(!1);
    let B = 0, H = !0, V;
    Ne(async () => {
      try {
        const { data: L } = await Y.get(E.value);
        if (H && L.available && L.actor_id && (m.value = L.actor_id, U.value = L.link_available === !0, L.recursive_supported)) {
          const w = await a();
          H && (y.value = w);
        }
      } catch {
      }
    }), ye(() => {
      H = !1, B += 1;
    });
    function Q() {
      B += 1, N.value = void 0, I.value = [], b.value = void 0, p.value = !1, _.value = "", D.value = "", V = void 0;
    }
    function le(L) {
      const w = L?.connection_id, i = typeof w == "string" ? w : "";
      n.value || i === l.value || (l.value = i, S.value = [], Q(), z.value = "", T.value = void 0);
    }
    async function oe(L = !1) {
      const w = j.value;
      if (!w || !l.value || p.value) return;
      const i = ++B;
      p.value = !0, _.value = "";
      try {
        const { data: R } = await Y.post(E.value, {
          connection_id: l.value,
          action: w.action,
          drive_id: w.drive_id,
          parent_id: w.parent_id,
          cursor: L ? b.value : void 0
        });
        if (i !== B) return;
        if (!R.success) throw new Error(R.error || "Could not load Drive folders");
        N.value = R.parent;
        const q = new Map((L ? I.value : []).map((o) => [o.id, o]));
        for (const o of Array.isArray(R.items) ? R.items : []) q.set(o.id, o);
        I.value = [...q.values()], b.value = R.next_cursor;
      } catch (R) {
        i === B && (_.value = Z(R, "Could not load Drive folders"));
      } finally {
        i === B && (p.value = !1);
      }
    }
    function te(L) {
      n.value || (Q(), L ? S.value.push(L) : S.value.pop(), oe());
    }
    function ee(L) {
      j.value?.action === "list_shared_drives" ? te({ action: "list_folders", label: L.name, drive_id: L.id }) : te({ action: "list_folders", label: L.name, drive_id: j.value?.drive_id, parent_id: L.id });
    }
    function X() {
      return y.value ? { include_subfolders: W.value } : {};
    }
    async function pe() {
      const L = N.value;
      if (n.value || p.value || !L || !l.value) return;
      V ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() };
      const w = B;
      n.value = !0, D.value = "";
      try {
        const { data: i } = await Y.post("/api/v1/automations/selected", {
          ...V,
          principal: { kind: "user", id: m.value },
          type: ze,
          parent_id: r.kbId,
          input: {
            title: `Google Drive · ${L.name}`,
            enabled: !0,
            reconcile: !0,
            trigger: {
              v: 2,
              source: Le,
              backfill: "all",
              schedule: { type: "interval", expression: "15m" },
              config: { connection_id: l.value, folder_id: L.id, propagate_removals: !0, ...X() }
            },
            sink_port: Pe,
            sink_config: { kb_id: r.kbId },
            transform: { kind: "none" }
          }
        });
        if (w !== B) return;
        if (!i.success || i.id !== V.component_id)
          throw new Error(Z({ response: { data: i } }, "Could not confirm the Drive folder link"));
        $.value = L.name, V = void 0;
      } catch (i) {
        w === B && (D.value = Z(i, "Could not link the Drive folder"));
      } finally {
        w === B && (n.value = !1);
      }
    }
    async function ie() {
      const L = z.value.trim();
      if (!(O.value || n.value || !l.value || !L)) {
        O.value = !0, D.value = "", T.value = void 0, V = void 0;
        try {
          const { data: w } = await Y.post(
            `/api/v1/knowledge/${encodeURIComponent(r.kbId)}/drive-items`,
            { connection_id: l.value, value: L }
          ), i = w.item;
          if (!w.success || !i || i.kind !== "folder" && i.kind !== "file" || !i.id || !i.name || !i.source_url)
            throw new Error(w.error || "Could not find that Drive item");
          T.value = i;
        } catch (w) {
          D.value = Z(w, "Could not find that Drive item. Check the link and this connection’s access.");
        } finally {
          O.value = !1;
        }
      }
    }
    async function de() {
      const L = T.value;
      if (!(n.value || O.value || !L || !l.value)) {
        V ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() }, n.value = !0, D.value = "";
        try {
          const w = L.kind === "file" ? { connection_id: l.value, file_id: L.id, source_url: L.source_url } : { connection_id: l.value, folder_id: L.id, propagate_removals: !0, ...X() }, { data: i } = await Y.post("/api/v1/automations/selected", {
            ...V,
            principal: { kind: "user", id: m.value },
            type: ze,
            parent_id: r.kbId,
            input: {
              title: `Google Drive · ${L.name}`,
              enabled: !0,
              reconcile: !0,
              trigger: {
                v: 2,
                source: Le,
                backfill: "all",
                schedule: { type: "interval", expression: "15m" },
                config: w
              },
              sink_port: Pe,
              sink_config: { kb_id: r.kbId },
              transform: { kind: "none" }
            }
          });
          if (!i.success || i.id !== V.component_id)
            throw new Error(Z({ response: { data: i } }, "Could not confirm the Drive link"));
          $.value = L.name, T.value = void 0, z.value = "", V = void 0;
        } catch (w) {
          D.value = Z(w, `Could not link the Drive ${L.kind}`);
        } finally {
          n.value = !1;
        }
      }
    }
    return (L, w) => m.value ? (t(), c("section", hn, [
      w[10] || (w[10] = x("h3", { class: "kx-field-lbl" }, "Google Drive source", -1)),
      K(kn, {
        "kb-id": e.kbId,
        "linked-source": $.value,
        "recursive-available": y.value
      }, null, 8, ["kb-id", "linked-source", "recursive-available"]),
      $.value ? (t(), c("p", _n, P($.value) + " is linked. File changes sync every 15 minutes. A separate reconciliation checks for missing files. Manage the sync in Automations. ", 1)) : f("", !0),
      x("div", {
        inert: n.value || O.value
      }, [
        K(Bt, {
          tag: "wc-connection-picker",
          provider: "google",
          label: "Google Drive connection",
          config: { connection_id: l.value },
          attrs: { "reply-only": "false" },
          onChange: le
        }, null, 8, ["config"])
      ], 8, wn),
      l.value && U.value ? (t(), c("div", xn, [
        w[8] || (w[8] = x("label", {
          class: "kx-field-lbl",
          for: "drive-link"
        }, "Paste a Google Drive folder or file link", -1)),
        x("div", $n, [
          De(x("input", {
            id: "drive-link",
            "onUpdate:modelValue": w[0] || (w[0] = (i) => z.value = i),
            type: "url",
            inputmode: "url",
            placeholder: "Google Drive link or ID",
            disabled: n.value || O.value,
            onKeyup: vt(ie, ["enter"])
          }, null, 40, Cn), [
            [Xe, z.value]
          ]),
          K(u(F), {
            type: "button",
            label: "Check link",
            size: "small",
            outlined: "",
            loading: O.value,
            disabled: !z.value.trim() || n.value,
            onClick: ie
          }, null, 8, ["loading", "disabled"])
        ]),
        T.value ? (t(), c("p", En, [
          re(P(T.value.kind === "file" ? "File" : "Folder") + " found: ", 1),
          x("strong", null, P(T.value.name), 1),
          T.value.kind === "folder" && y.value ? (t(), c("label", Sn, [
            De(x("input", {
              "onUpdate:modelValue": w[1] || (w[1] = (i) => W.value = i),
              type: "checkbox",
              disabled: n.value
            }, null, 8, Dn), [
              [Ve, W.value]
            ]),
            w[7] || (w[7] = re(" Include sub-folders", -1))
          ])) : f("", !0),
          K(u(F), {
            type: "button",
            label: `Link this ${T.value.kind}`,
            size: "small",
            loading: n.value,
            disabled: O.value,
            onClick: de
          }, null, 8, ["label", "loading", "disabled"])
        ])) : f("", !0)
      ])) : f("", !0),
      D.value ? (t(), c("p", Ln, P(D.value), 1)) : f("", !0),
      x("template", null, [
        l.value && !j.value ? (t(), c("div", In, [
          K(u(F), {
            type: "button",
            label: "My Drive",
            size: "small",
            outlined: "",
            onClick: w[2] || (w[2] = (i) => te({ action: "list_folders", label: "My Drive" }))
          }),
          K(u(F), {
            type: "button",
            label: "Shared drives",
            size: "small",
            outlined: "",
            onClick: w[3] || (w[3] = (i) => te({ action: "list_shared_drives", label: "Shared drives" }))
          })
        ])) : f("", !0),
        j.value ? (t(), c(ue, { key: 1 }, [
          x("div", An, [
            K(u(F), {
              type: "button",
              label: "Back",
              severity: "secondary",
              size: "small",
              text: "",
              disabled: n.value,
              onClick: w[4] || (w[4] = (i) => te())
            }, null, 8, ["disabled"]),
            x("span", null, P(j.value.label), 1)
          ]),
          p.value ? (t(), c("p", Mn, "Loading Drive folders…")) : f("", !0),
          _.value ? (t(), c("p", jn, P(_.value), 1)) : !p.value && !I.value.length && !b.value ? (t(), c("p", Rn, P(j.value.action === "list_shared_drives" ? "No shared drives found." : "No subfolders found."), 1)) : f("", !0),
          I.value.length ? (t(), c("ul", Pn, [
            (t(!0), c(ue, null, he(I.value, (i) => (t(), c("li", {
              key: i.id
            }, [
              K(u(F), {
                type: "button",
                label: i.name,
                size: "small",
                text: "",
                disabled: n.value,
                onClick: (R) => ee(i)
              }, null, 8, ["label", "disabled", "onClick"])
            ]))), 128))
          ])) : f("", !0),
          x("div", zn, [
            _.value || b.value ? (t(), G(u(F), {
              key: 0,
              type: "button",
              label: _.value ? "Try again" : "Load more",
              size: "small",
              outlined: "",
              disabled: p.value || n.value,
              onClick: w[5] || (w[5] = (i) => oe(!!b.value))
            }, null, 8, ["label", "disabled"])) : f("", !0),
            N.value && y.value ? (t(), c("label", On, [
              De(x("input", {
                "onUpdate:modelValue": w[6] || (w[6] = (i) => W.value = i),
                type: "checkbox",
                disabled: n.value
              }, null, 8, Nn), [
                [Ve, W.value]
              ]),
              w[9] || (w[9] = re(" Include sub-folders", -1))
            ])) : f("", !0),
            N.value ? (t(), G(u(F), {
              key: 2,
              type: "button",
              label: D.value ? "Retry linking folder" : "Link this folder",
              size: "small",
              loading: n.value,
              disabled: p.value,
              onClick: pe
            }, null, 8, ["label", "loading", "disabled"])) : f("", !0)
          ]),
          N.value ? (t(), c("p", Tn, P(W.value ? "Files in this folder and its sub-folders" : "Only files directly in this folder") + " sync every 15 minutes. A separate reconciliation also checks for missing files.", 1)) : f("", !0)
        ], 64)) : f("", !0)
      ])
    ])) : f("", !0);
  }
}), qn = 2e3;
function Fe(e) {
  const r = e.margin ?? 8, a = e.gap ?? 4, E = Math.max(0, e.viewportWidth), m = Math.max(0, e.viewportHeight), l = Math.max(0, E - r * 2), S = Math.min(Math.max(0, e.requestedWidth), l), j = e.align === "right" ? e.anchor.right - S : e.anchor.left, N = Math.max(r, Math.min(j, E - r - S)), I = Math.max(0, m - e.anchor.bottom - a - r), b = Math.max(0, e.anchor.top - a - r), p = I < e.requestedMaxHeight && b > I ? "above" : "below", n = p === "above" ? b : I, _ = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), n)), D = Math.min(Math.max(0, e.panelHeight ?? _), _), $ = p === "above" ? e.anchor.top - a - D : e.anchor.bottom + a, z = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(N - z.left),
    width: Math.round(S),
    maxHeight: _,
    side: p,
    top: Math.round($ - z.top)
  };
}
const Un = /* @__PURE__ */ me({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: qn }
  },
  emits: ["update:open"],
  setup(e, { emit: r }) {
    const a = e, E = r, m = k(null), l = k({ position: "fixed", visibility: "hidden" });
    function S() {
      const $ = a.anchor, z = m.value;
      if (!$ || !z) return;
      const O = $.getBoundingClientRect(), T = a.width === "anchor" ? Math.max(a.minWidth, O.width) : Math.max(a.minWidth, a.width), U = {
        anchor: O,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: T,
        requestedMaxHeight: a.maxHeight,
        align: a.align,
        gap: a.gap
      }, W = Fe(U);
      Object.assign(z.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${W.width}px`,
        maxHeight: `${W.maxHeight}px`,
        visibility: "hidden"
      });
      const y = z.getBoundingClientRect(), B = Fe({
        ...U,
        containingBlockOrigin: { left: y.left, top: y.top },
        panelHeight: y.height
      }), H = {
        position: "fixed",
        left: `${B.left}px`,
        top: `${B.top}px`,
        width: `${B.width}px`,
        maxHeight: `${B.maxHeight}px`,
        "--anchored-panel-available-height": `${B.maxHeight}px`,
        margin: "0",
        zIndex: String(a.zIndex),
        visibility: "visible"
      };
      l.value = H;
    }
    let j = null, N = !1;
    function I() {
      N || !a.open || (N = !0, requestAnimationFrame(() => {
        N = !1, a.open && S();
      }));
    }
    function b() {
      typeof ResizeObserver > "u" || (j = new ResizeObserver(I), m.value && j.observe(m.value), a.anchor && j.observe(a.anchor));
    }
    function p() {
      j?.disconnect(), j = null, N = !1;
    }
    ge(() => a.open, async ($) => {
      p(), $ && (l.value = { position: "fixed", visibility: "hidden" }, await Ie(), S(), b());
    }, { immediate: !0 });
    function n($) {
      if (!a.open) return;
      const z = $.composedPath();
      m.value && z.includes(m.value) || a.anchor && z.includes(a.anchor) || E("update:open", !1);
    }
    function _($) {
      !a.open || $.key !== "Escape" || ($.preventDefault(), $.stopImmediatePropagation(), E("update:open", !1));
    }
    function D() {
      a.open && S();
    }
    return document.addEventListener("click", n), document.addEventListener("keydown", _, !0), window.addEventListener("resize", D), window.addEventListener("scroll", D, !0), ye(() => {
      p(), document.removeEventListener("click", n), document.removeEventListener("keydown", _, !0), window.removeEventListener("resize", D), window.removeEventListener("scroll", D, !0);
    }), ($, z) => e.open ? (t(), c("div", {
      key: 0,
      ref_key: "panel",
      ref: m,
      class: "anchored-panel",
      style: ft(l.value)
    }, [
      Qe($.$slots, "default")
    ], 4)) : f("", !0);
  }
}), He = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, Ge = Object.keys(He), Oe = [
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
function Ae(e, r) {
  const a = { ...e, stat_items: r?.stat_items };
  for (const E of Oe) {
    const m = r?.[E];
    m === void 0 ? delete a[E] : a[E] = m;
  }
  return a;
}
const Ye = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Kn({ detail: e }) {
  const r = k(!1), a = k(""), E = k(""), m = k(!1), l = k(""), S = k([]), j = k(""), N = k([]), I = k([]), b = k("");
  let p = !0;
  const n = Re();
  let _ = !1, D = !1, $ = 0, z = !1;
  const O = /* @__PURE__ */ new Set(), T = se(() => {
    const o = j.value.trim().toLowerCase();
    return o ? S.value.filter(
      (s) => (s.name || "").toLowerCase().includes(o) || (s.description || "").toLowerCase().includes(o)
    ) : S.value;
  });
  function U(o) {
    const s = o.toLowerCase();
    return s.includes("no implementation") || s.includes("no engine") || s.includes("contract unavailable") || s.includes("not found") && s.includes("binding");
  }
  async function W() {
    if (!p) return !1;
    const o = n();
    $++, r.value = !0, a.value = "", E.value = "", l.value = "";
    try {
      const { data: s } = await Y.get("/api/v1/knowledge/list");
      if (!s?.success) {
        const d = s?.error || "failed to load knowledge bases";
        if (U(d))
          return o() && p && (l.value = Ye), !1;
        throw new Error(d);
      }
      return o() && p && (S.value = s.items || [], m.value = !0), !0;
    } catch (s) {
      const d = Z(s, "could not load knowledge bases");
      return o() && p && (U(d) ? l.value = Ye : E.value = d), !1;
    } finally {
      o() && (r.value = !1, p && D && !_ && R(), O.size && w());
    }
  }
  async function y() {
    try {
      const { data: o } = await Y.get("/api/v1/knowledge/models");
      N.value = o?.success ? o.models || [] : [];
    } catch {
      N.value = [];
    }
  }
  async function B() {
    try {
      const { data: o } = await Y.get("/api/v1/knowledge/engines");
      I.value = o?.success ? o.engines || [] : [];
    } catch {
      I.value = [];
    }
  }
  function H(o) {
    return I.value.find((s) => s.kb_type === o);
  }
  async function V() {
    b.value = "";
    try {
      const [o, s] = await Promise.all([
        Y.get("/api/v1/knowledge/engines"),
        Y.get("/api/v1/knowledge/models")
      ]);
      if (!o.data?.success) throw new Error(o.data?.error || "Could not load knowledge engines.");
      if (!s.data?.success) throw new Error(s.data?.error || "Could not load embedding models.");
      I.value = o.data.engines || [], N.value = s.data.models || [];
    } catch (o) {
      I.value = [], N.value = [], b.value = Z(o, "Could not load knowledge engines.");
    }
  }
  function Q(o) {
    return !!o && typeof o == "object" && !Array.isArray(o);
  }
  function le(o) {
    if (Q(o)) return o;
    if (!(typeof o != "string" || !o))
      try {
        const s = JSON.parse(o);
        return Q(s) ? s : void 0;
      } catch {
        return;
      }
  }
  function oe(o, s) {
    if (!s) return;
    let d = o;
    for (const v of s.split(".")) {
      if (!Q(d)) return;
      d = d[v];
    }
    return d;
  }
  function te(o, s) {
    if (!Array.isArray(s)) return [];
    const d = [];
    for (const v of s) {
      const M = oe(o, v.path), A = typeof M == "number" ? M : Number(M || 0);
      A < (v.min ?? 0) || d.push({ icon: v.icon, value: A, label: String(A === 1 ? v.singular : v.plural) });
    }
    return d;
  }
  function ee(o, s) {
    return Object.prototype.hasOwnProperty.call(o, s);
  }
  function X(o, s) {
    return Ge.some((d) => ee(o, d)) ? !0 : Array.isArray(s) ? s.some((d) => {
      const v = d.path || "";
      return v !== "" && ee(o, v.split(".")[0]);
    }) : !1;
  }
  function pe(o, s, d) {
    const v = String(s.kb_type || d || ""), M = H(v), A = {
      kb_type: v || d,
      badge: M?.badge
    };
    for (const ce of Ge) {
      const ne = s[ce];
      ee(s, ce) && typeof ne == "number" && (A[ce] = ne);
    }
    return (X(s, M?.stats_spec) || ee(s, "kb_type")) && (A.stat_items = te({ ...o, ...s }, M?.stats_spec)), A;
  }
  function ie(o, s, d = []) {
    const v = {};
    typeof s.title == "string" && (v.name = s.title), typeof s.comment == "string" && (v.description = s.comment), typeof s.icon == "string" && (v.icon = s.icon), typeof s.status == "string" && (v.status = s.status), typeof s.auto_summary == "string" && (v.auto_summary = s.auto_summary), typeof s.auto_description == "string" && (v.auto_description = s.auto_description), typeof s.kb_type == "string" && (v.kb_type = s.kb_type), o.stats_from_store || Object.assign(v, pe(o, s, v.kb_type || o.kb_type));
    const M = { ...o, ...v };
    for (const A of d) {
      const ce = A === "title" ? "name" : A;
      o.stats_from_store && Oe.some((ne) => ne === ce) || delete M[ce];
    }
    return M;
  }
  const de = k(null);
  function L(o, s) {
    const d = le(s.meta) || {}, v = s.deleted || [], M = S.value.find((A) => A.id === o && A.stats_from_store) || (e.value?.id === o ? e.value : void 0);
    M?.stats_from_store && (Oe.some((A) => ee(d, A) || v.includes(A)) || X(d, H(M.kb_type || "")?.stats_spec)) && (O.add(o), w()), S.value = S.value.map((A) => A.id === o ? ie(A, d, v) : A), e.value?.id === o && (e.value = ie(e.value, d, v));
  }
  async function w() {
    if (!(z || r.value || !p || !O.size)) {
      z = !0;
      try {
        for (await Promise.resolve(); p && !r.value && O.size; ) {
          const o = [...O].slice(0, 100);
          for (const A of o) O.delete(A);
          const s = $, { data: d } = await Y.get(`/api/v1/knowledge/list?ids=${o.map(encodeURIComponent).join(",")}`);
          if (!p) return;
          if (s !== $) {
            for (const A of o) O.add(A);
            continue;
          }
          if (!d?.success) continue;
          const v = new Map(
            (d.items || []).map((A) => [A.id, A])
          ), M = new Set(o);
          S.value = S.value.map((A) => A.stats_from_store && M.has(A.id) ? Ae(A, v.get(A.id)) : A), e.value?.stats_from_store && M.has(e.value.id) && (e.value = Ae(e.value, v.get(e.value.id)));
        }
      } catch {
      } finally {
        z = !1, O.size && w();
      }
    }
  }
  function i() {
    p = !1, D = !1, O.clear(), q?.(), de.value?.(), de.value = null;
  }
  async function R() {
    if (p) {
      if (_ || r.value) {
        D = !0;
        return;
      }
      _ = !0;
      try {
        do
          D = !1, await W();
        while (p && D);
      } finally {
        _ = !1;
      }
    }
  }
  const q = et("@message", (o) => {
    const s = mt(o, void 0, He);
    if (!s) return;
    const d = S.value.some((v) => v.id === s.component_id);
    (d || e.value?.id === s.component_id) && L(s.component_id, s), !d && typeof s.meta.kb_type == "string" && s.meta.kb_type && R();
  });
  return ye(i), {
    loading: r,
    error: a,
    catalogError: E,
    catalogLoaded: m,
    notice: l,
    kbs: S,
    query: j,
    filtered: T,
    models: N,
    engines: I,
    dialogLoadError: b,
    load: W,
    loadModels: y,
    loadEngines: B,
    engineFor: H,
    loadDialogCatalog: V,
    detailUnsub: de,
    applyComponentMetaEvent: L,
    clearComponentSubscriptions: i
  };
}
function Bn({ detail: e, detailUnsub: r, kbs: a, engines: E, engineFor: m, applyComponentMetaEvent: l, route: S, navigate: j, loadEngines: N }) {
  const I = k(!1), b = k(""), p = k(null);
  let n = null, _ = 0, D = 0;
  const $ = se(() => e.value ? m(e.value.kb_type || "")?.manage_ui_id : void 0), z = se(() => (e.value ? m(e.value.kb_type || "")?.manage_views : void 0) || []), O = se(() => z.value.length > 1), T = k(""), U = k("");
  let W = !1, y = 0;
  function B() {
    const i = e.value?.kb_type;
    return i ? `kx:kb:detail-view:${i}` : null;
  }
  ge(z, (i) => {
    if (!i.length) {
      T.value = "";
      return;
    }
    const R = i.map((s) => s.id);
    let q = "";
    try {
      const s = B();
      q = s && localStorage.getItem(s) || "";
    } catch {
    }
    const o = R.includes(q) ? q : R[0];
    o !== T.value && (T.value = o);
  }, { immediate: !0 });
  function H() {
    const i = { kb_id: e.value?.id, route: U.value };
    return T.value && (i.view = T.value), JSON.stringify(i);
  }
  function V(i) {
    if (i !== T.value) {
      T.value = i;
      try {
        const R = B();
        R && localStorage.setItem(R, i);
      } catch {
      }
      try {
        n?.setAttribute("config", H());
      } catch {
      }
    }
  }
  function Q(i) {
    i.stopPropagation();
    const R = e.value?.id;
    if (!R || W) return;
    const q = typeof i.detail == "string" ? i.detail : i.detail?.path ?? i.detail?.route ?? "", o = String(q || "").replace(/^\/+/, "");
    U.value = o, ee(o ? `${R}/${o}` : R);
  }
  function le(i) {
    i.stopPropagation();
  }
  function oe(i = !0) {
    i && D++, n && (n.removeEventListener("kb-changed", le), n.removeEventListener("navigate", Q), n.remove(), n = null);
  }
  async function te() {
    const i = ++D;
    oe(!1);
    const R = $.value, q = p.value, o = e.value?.id;
    if (!R || !q || !o) return;
    try {
      await Te(R, { timeoutMs: 8e3 });
    } catch {
    }
    if (i !== D || e.value?.id !== o || $.value !== R || p.value !== q) return;
    q.replaceChildren();
    const s = document.createElement(R);
    try {
      s.setAttribute("config", H());
    } catch {
    }
    s.addEventListener("kb-changed", le), s.addEventListener("navigate", Q), q.appendChild(s), n = s;
  }
  function ee(i) {
    W || j(i);
  }
  function X(i, R) {
    return _ === i && e.value?.id === R;
  }
  async function pe(i, R = !0) {
    const q = ++_, o = i.id;
    e.value = { ...i }, r.value?.(), r.value = o ? nt(o, (s) => l(o, s), He) : null, b.value = "", I.value = !0, oe(), R && ee(o);
    try {
      const { data: s } = await Y.get(`/api/v1/knowledge/${o}`);
      if (!X(q, o)) return;
      if (s?.success) {
        const d = { ...e.value, ...s };
        e.value = s.stats_from_store ? Ae(d, s) : d;
      } else b.value = s?.error || "could not load knowledge base";
    } catch (s) {
      if (!X(q, o)) return;
      b.value = Z(s, "could not load knowledge base");
    } finally {
      X(q, o) && (I.value = !1);
    }
    X(q, o) && (E.value.length || await N(), X(q, o) && (await Ie(), X(q, o) && await te()));
  }
  async function ie() {
    const i = e.value?.id;
    if (!i) return;
    const R = ++_;
    b.value = "";
    try {
      const { data: q } = await Y.get(`/api/v1/knowledge/${i}`);
      if (!X(R, i)) return;
      if (q?.success) {
        const o = { ...e.value, ...q };
        e.value = q.stats_from_store ? Ae(o, q) : o;
      } else b.value = q?.error || "could not load knowledge base";
    } catch (q) {
      if (!X(R, i)) return;
      b.value = Z(q, "could not load knowledge base");
    }
    if (X(R, i) && (await Ie(), !!X(R, i)))
      try {
        n?.setAttribute("config", H());
      } catch {
      }
  }
  function de() {
    const i = e.value?.id;
    if (!i || !U.value) {
      L();
      return;
    }
    j({ path: i, back: { within: i } });
  }
  function L(i = !0) {
    _++, oe(), r.value?.(), r.value = null, e.value = null, U.value = "", i && ee("");
  }
  async function w(i) {
    const R = ++y, q = String(i || "").split("/").filter(Boolean), o = q[0] || "", s = q.slice(1).join("/");
    W = !0;
    try {
      if (R !== y) return;
      if (!o)
        e.value && L(!1);
      else if (e.value?.id !== o) {
        U.value = s;
        const d = a.value.find((v) => v.id === o);
        if (await pe(d || { id: o }, !1), R !== y) return;
      } else if (s !== U.value) {
        U.value = s;
        try {
          n?.setAttribute("config", H());
        } catch {
        }
      }
    } finally {
      R === y && (W = !1);
    }
  }
  return ge(S, (i) => {
    w(i);
  }), ye(() => {
    oe(), r.value?.(), r.value = null;
  }), {
    detailLoading: I,
    detailError: b,
    detailHost: p,
    detailManageTag: $,
    detailViews: z,
    detailHasViews: O,
    detailView: T,
    innerRoute: U,
    setDetailView: V,
    openDetail: pe,
    refreshOpenDetail: ie,
    closeDetail: L,
    backDetail: de,
    applyRoute: w,
    pushRoute: ee,
    unmountDetailWc: oe
  };
}
const Vn = { class: "kx" }, Wn = { class: "kx-head" }, Fn = { class: "kx-head-icon" }, Gn = { class: "kx-head-actions" }, Yn = {
  key: 0,
  class: "kx-count"
}, Jn = { class: "kx-search" }, Zn = {
  key: 0,
  class: "kx-err"
}, Qn = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Xn = {
  key: 2,
  class: "kx-notice"
}, ea = { class: "kx-body" }, ta = {
  key: 0,
  class: "kx-loading"
}, na = {
  key: 2,
  class: "kx-empty"
}, aa = { class: "kx-empty-ico" }, oa = {
  key: 3,
  class: "kx-empty"
}, sa = {
  key: 4,
  class: "kx-grid"
}, ia = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, la = { class: "kx-card-head" }, ra = { class: "kx-ficon" }, ua = { class: "kx-card-id" }, ca = ["title", "aria-label", "disabled", "onClick"], da = {
  key: 0,
  class: "kx-sub"
}, va = {
  key: 1,
  class: "kx-card-meta"
}, fa = { class: "kx-card-actions" }, pa = { class: "kx-card-desc" }, ga = {
  key: 2,
  class: "kx-stats"
}, ya = ["title", "aria-label"], ma = { class: "kx-bar" }, ba = { class: "kx-bar-l" }, ka = ["title"], ha = {
  key: 0,
  class: "kx-sub"
}, _a = { class: "kx-summary-pop-h" }, wa = {
  key: 0,
  class: "kx-summary-pop-sum"
}, xa = {
  key: 1,
  class: "kx-summary-pop-desc"
}, $a = { class: "kx-bar-r" }, Ca = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, Ea = ["aria-selected", "onClick"], Sa = {
  key: 0,
  class: "kx-err"
}, Da = {
  key: 0,
  class: "kx-loading"
}, La = {
  key: 1,
  class: "kx-detail-meta"
}, Ia = {
  key: 0,
  class: "kx-detail-desc"
}, Aa = { class: "kx-stats" }, Ma = {
  key: 0,
  class: "kx-stat"
}, xe = 2, $e = 4, Se = 8, ja = /* @__PURE__ */ me({
  __name: "knowledge",
  setup(e) {
    const r = (C) => (C ?? 0).toLocaleString();
    function a(C, h) {
      return ((C.access_level ?? 0) & h) !== 0;
    }
    function E(C) {
      return typeof C.access_level == "number" && !a(C, xe | $e | Se);
    }
    function m(C) {
      if (C === "neutral") return "secondary";
      if (C === "warning") return "warn";
      if (C === "info" || C === "success" || C === "danger") return C;
    }
    const l = k(null), S = Kn({ detail: l }), {
      loading: j,
      error: N,
      catalogError: I,
      catalogLoaded: b,
      notice: p,
      kbs: n,
      query: _,
      filtered: D,
      models: $,
      engines: z,
      dialogLoadError: O,
      load: T,
      loadEngines: U,
      engineFor: W,
      loadDialogCatalog: y,
      detailUnsub: B,
      applyComponentMetaEvent: H
    } = S, V = bt(), Q = kt(), le = Bn({
      detail: l,
      detailUnsub: B,
      kbs: n,
      engines: z,
      engineFor: W,
      applyComponentMetaEvent: H,
      route: se(() => V.value.route),
      navigate: (C) => Q("navigate", C),
      loadEngines: U
    }), {
      detailLoading: oe,
      detailError: te,
      detailHost: ee,
      detailManageTag: X,
      detailViews: pe,
      detailHasViews: ie,
      detailView: de,
      setDetailView: L,
      openDetail: w,
      refreshOpenDetail: i,
      closeDetail: R,
      backDetail: q,
      applyRoute: o
    } = le;
    function s(C) {
      l.value ? te.value = C : N.value = C;
    }
    const d = k(!1), v = k(null);
    async function M() {
      v.value = null, await y(), d.value = !0;
    }
    async function A(C) {
      if (a(C, xe)) {
        N.value = "", te.value = "", O.value = "", z.value.length || await U();
        try {
          const { data: h } = await Y.get(`/api/v1/knowledge/${C.id}`);
          if (!h?.success) throw new Error(h?.error || "could not load knowledge base settings");
          if (!a(h, xe)) {
            await T(), l.value?.id === C.id && (l.value = { ...l.value, access_level: h.access_level }), s("You no longer have permission to edit this knowledge base.");
            return;
          }
          v.value = {
            id: C.id,
            name: h.name ?? C.name,
            description: h.description ?? C.description,
            icon: h.icon ?? C.icon,
            kb_type: h.kb_type ?? C.kb_type,
            embedding_model: h.embedding_model,
            config: h.config && typeof h.config == "object" ? h.config : {}
          }, d.value = !0;
        } catch (h) {
          v.value = null, d.value = !1, s(Z(h, "could not load knowledge base settings"));
        }
      }
    }
    async function ce() {
      d.value = !1;
      const C = l.value?.id;
      if (await T(), C && v.value && v.value.id === C)
        try {
          const { data: h } = await Y.get(`/api/v1/knowledge/${C}`);
          h?.success && l.value && l.value.id === C && (l.value = { ...l.value, ...h });
        } catch {
        }
      v.value = null;
    }
    async function ne(C) {
      if (!(!a(C, $e) || !await tt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${C.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        s(""), N.value = "";
        try {
          const { data: g } = await Y.delete(`/api/v1/knowledge/${C.id}`);
          if (!g?.success) throw new Error(g?.error || "delete failed");
          it(C.id, g), l.value?.id === C.id && R(), await T();
        } catch (g) {
          s(Z(g, "delete failed"));
        }
      }
    }
    const be = k(!1), Me = k(null), _e = k(null);
    function qe(C) {
      a(C, Se) && (Me.value = C, be.value = !0);
    }
    function Ue() {
      be.value = !1, Me.value = null;
    }
    const we = k(!1), Ke = k(null);
    function Be(C) {
      C.key === "Escape" && be.value && Ue();
    }
    Ne(() => {
      window.addEventListener("keydown", Be);
    }), ye(() => {
      window.removeEventListener("keydown", Be);
    });
    async function st() {
      const C = Me.value;
      if (!_e.value || !C) return;
      if (_e.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Te("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const h = document.createElement("kickside-share");
      h.setAttribute("config", JSON.stringify({
        resource_id: C.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(C.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(C.id)}`,
        title: C.name || ""
      })), h.style.display = "block", h.addEventListener("close", Ue), _e.value.appendChild(h);
    }
    ge([be, _e], async () => {
      be.value && _e.value && await st();
    }), ut(async () => {
      try {
        await Promise.all([T(), U(), i()]), !l.value && V.value.route && await o(V.value.route);
      } catch (C) {
        N.value = Z(C, "host API unavailable");
      }
    });
    const { acceptDeletion: it } = ot(n, (C) => C.id, (C) => {
      l.value?.id === C && R();
    }, T);
    return (C, h) => (t(), c("div", Vn, [
      l.value ? (t(), c(ue, { key: 1 }, [
        x("div", ma, [
          x("div", ba, [
            x("button", {
              class: "kx-back",
              onClick: h[1] || (h[1] = (g) => u(q)())
            }, [
              K(u(J), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              h[15] || (h[15] = re(" Back", -1))
            ]),
            x("h1", {
              class: "kx-title",
              title: l.value.name || "(untitled)"
            }, P(l.value.name || "(untitled)"), 9, ka),
            E(l.value) ? (t(), c("span", ha, "Read only")) : f("", !0),
            l.value.badge ? (t(), G(u(je), {
              key: 1,
              severity: m(l.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: ve(() => [
                K(u(J), {
                  icon: l.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                re(P(l.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : f("", !0),
            K(qt, {
              items: l.value.stat_items || []
            }, null, 8, ["items"]),
            l.value.auto_summary || l.value.auto_description ? (t(), c("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: Ke,
              class: "kx-summary"
            }, [
              K(u(F), {
                severity: "secondary",
                outlined: "",
                class: fe(["kx-summary-btn", { on: we.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": we.value,
                onClick: h[2] || (h[2] = Ce((g) => we.value = !we.value, ["stop"]))
              }, {
                icon: ve(({ class: g }) => [
                  K(u(J), {
                    icon: "tabler:sparkles",
                    class: fe(g),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              K(Un, {
                open: we.value,
                "onUpdate:open": h[4] || (h[4] = (g) => we.value = g),
                anchor: Ke.value,
                width: 340
              }, {
                default: ve(() => [
                  x("div", {
                    class: "kx-summary-pop",
                    onClick: h[3] || (h[3] = Ce(() => {
                    }, ["stop"]))
                  }, [
                    x("div", _a, [
                      K(u(J), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      h[16] || (h[16] = x("span", null, "About this knowledge base", -1))
                    ]),
                    l.value.auto_summary ? (t(), c("p", wa, P(l.value.auto_summary), 1)) : f("", !0),
                    l.value.auto_description ? (t(), c("p", xa, P(l.value.auto_description), 1)) : f("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : f("", !0)
          ]),
          x("div", $a, [
            u(ie) ? (t(), c("div", Ca, [
              (t(!0), c(ue, null, he(u(pe), (g) => (t(), c("button", {
                key: g.id,
                class: fe(["kx-viewseg-btn", { on: u(de) === g.id }]),
                role: "tab",
                "aria-selected": u(de) === g.id,
                onClick: (ae) => u(L)(g.id)
              }, [
                g.icon ? (t(), G(u(J), {
                  key: 0,
                  icon: g.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : f("", !0),
                re(" " + P(g.label), 1)
              ], 10, Ea))), 128))
            ])) : f("", !0),
            a(l.value, xe) ? (t(), G(u(F), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: h[5] || (h[5] = (g) => A(l.value))
            }, {
              icon: ve(({ class: g }) => [
                K(u(J), {
                  icon: "tabler:pencil",
                  class: fe(g),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0),
            a(l.value, Se) ? (t(), G(u(F), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: h[6] || (h[6] = (g) => qe(l.value))
            }, {
              icon: ve(({ class: g }) => [
                K(u(J), {
                  icon: "tabler:share",
                  class: fe(g),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0),
            a(l.value, $e) ? (t(), G(u(F), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: h[7] || (h[7] = (g) => ne(l.value))
            }, {
              icon: ve(({ class: g }) => [
                K(u(J), {
                  icon: "tabler:trash",
                  class: fe(g),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0)
          ])
        ]),
        u(te) ? (t(), c("div", Sa, P(u(te)), 1)) : f("", !0),
        x("div", {
          class: fe(["kx-body", { "kx-body-bleed": u(X) }])
        }, [
          u(oe) ? (t(), c("div", Da, [
            K(u(J), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            h[17] || (h[17] = re(" Loading… ", -1))
          ])) : (t(), c(ue, { key: 1 }, [
            a(l.value, xe) ? (t(), G(Hn, {
              key: l.value.id,
              "kb-id": l.value.id
            }, null, 8, ["kb-id"])) : f("", !0),
            u(X) ? f("", !0) : (t(), c("div", La, [
              l.value.description ? (t(), c("div", Ia, P(l.value.description), 1)) : f("", !0),
              x("div", Aa, [
                l.value.embedding_model ? (t(), c("span", Ma, [
                  K(u(J), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  re(P(l.value.embedding_model), 1)
                ])) : f("", !0)
              ])
            ])),
            x("div", {
              ref_key: "detailHost",
              ref: ee,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (t(), c(ue, { key: 0 }, [
        x("header", Wn, [
          x("div", Fn, [
            K(u(J), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          h[9] || (h[9] = x("div", { class: "kx-head-text" }, [
            x("h1", { class: "kx-head-title" }, "Knowledge"),
            x("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          x("div", Gn, [
            u(b) ? (t(), c("span", Yn, P(u(n).length) + " knowledge base" + P(u(n).length !== 1 ? "s" : ""), 1)) : f("", !0),
            x("div", Jn, [
              K(u(J), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              De(x("input", {
                "onUpdate:modelValue": h[0] || (h[0] = (g) => pt(_) ? _.value = g : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [Xe, u(_)]
              ])
            ]),
            u(n).length ? (t(), G(u(F), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: M
            }, {
              icon: ve(({ class: g }) => [
                K(u(J), {
                  icon: "tabler:plus",
                  class: fe(g),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0)
          ])
        ]),
        u(N) ? (t(), c("div", Zn, P(u(N)), 1)) : f("", !0),
        u(I) ? (t(), c("div", Qn, P(u(I)), 1)) : f("", !0),
        u(p) ? (t(), c("div", Xn, [
          K(u(J), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          h[10] || (h[10] = x("span", null, [
            x("strong", null, "No knowledge engine installed."),
            re(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : f("", !0),
        x("div", ea, [
          u(j) && !u(n).length ? (t(), c("div", ta, [
            K(u(J), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            h[11] || (h[11] = re(" Loading… ", -1))
          ])) : u(I) ? (t(), G(u(F), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: u(T)
          }, null, 8, ["onClick"])) : u(b) && !u(p) && !u(n).length ? (t(), c("div", na, [
            x("div", aa, [
              K(u(J), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            h[12] || (h[12] = x("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            h[13] || (h[13] = x("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            K(u(F), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: M
            }, {
              icon: ve(({ class: g }) => [
                K(u(J), {
                  icon: "tabler:plus",
                  class: fe(g),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : f("", !0),
          u(n).length && !u(D).length ? (t(), c("div", oa, [...h[14] || (h[14] = [
            x("div", { class: "kx-empty-title" }, "No matches", -1),
            x("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : u(D).length ? (t(), c("div", sa, [
            (t(!0), c(ue, null, he(u(D), (g) => (t(), c("div", {
              key: g.id,
              class: "kx-card"
            }, [
              a(g, $e) ? (t(), G(St, {
                key: 0,
                state: g,
                onRetry: (ae) => ne(g)
              }, null, 8, ["state", "onRetry"])) : g.deleting_at ? (t(), c("span", ia, "Deletion requested")) : f("", !0),
              x("div", la, [
                x("span", ra, [
                  K(u(J), {
                    icon: g.icon || g.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                x("div", ua, [
                  x("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: g.name || "(untitled)",
                    "aria-label": `Open ${g.name || "knowledge base"}`,
                    disabled: !!g.deleting_at,
                    onClick: (ae) => u(w)(g)
                  }, P(g.name || "(untitled)"), 9, ca),
                  E(g) ? (t(), c("span", da, "Read only")) : f("", !0),
                  g.badge ? (t(), c("div", va, [
                    K(u(je), {
                      severity: m(g.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: ve(() => [
                        K(u(J), {
                          icon: g.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        re(P(g.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : f("", !0)
                ]),
                x("div", fa, [
                  a(g, xe) ? (t(), G(u(F), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${g.name}`,
                    onClick: (ae) => !g.deleting_at && A(g),
                    disabled: !!g.deleting_at
                  }, {
                    icon: ve(({ class: ae }) => [
                      K(u(J), {
                        icon: "tabler:pencil",
                        class: fe(ae),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : f("", !0),
                  a(g, Se) ? (t(), G(u(F), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${g.name}`,
                    onClick: (ae) => qe(g),
                    disabled: !!g.deleting_at
                  }, {
                    icon: ve(({ class: ae }) => [
                      K(u(J), {
                        icon: "tabler:share",
                        class: fe(ae),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : f("", !0),
                  a(g, $e) ? (t(), G(u(F), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${g.name}`,
                    onClick: (ae) => ne(g),
                    disabled: !!g.deleting_at
                  }, {
                    icon: ve(({ class: ae }) => [
                      K(u(J), {
                        icon: "tabler:trash",
                        class: fe(ae),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : f("", !0)
                ])
              ]),
              x("div", pa, P(g.description || "No description"), 1),
              g.stat_items && g.stat_items.length ? (t(), c("div", ga, [
                (t(!0), c(ue, null, he(g.stat_items, (ae, lt) => (t(), c("span", {
                  key: lt,
                  class: "kx-stat",
                  title: `${r(ae.value)} ${ae.label}`,
                  "aria-label": `${r(ae.value)} ${ae.label}`
                }, [
                  ae.icon ? (t(), G(u(J), {
                    key: 0,
                    icon: ae.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : f("", !0),
                  re(P(r(ae.value)), 1)
                ], 8, ya))), 128))
              ])) : f("", !0)
            ]))), 128))
          ])) : f("", !0)
        ])
      ], 64)),
      K(gt, {
        open: d.value,
        api: u(Y),
        engines: u(z),
        models: u($),
        target: v.value,
        "load-error": u(O),
        onRetry: u(y),
        onClose: h[8] || (h[8] = (g) => d.value = !1),
        onSaved: ce
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      be.value ? (t(), c("div", {
        key: 2,
        ref_key: "shareHost",
        ref: _e
      }, null, 512)) : f("", !0)
    ]));
  }
}), Ha = {
  rootComponent: ja,
  plugins: [ct]
};
export {
  Ha as mountConfig
};
//# sourceMappingURL=lazy-mount-cXtbUhtb.js.map
