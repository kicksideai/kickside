import { B as Je, s as Ze, f as rt, u as ut, P as ct } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as t, createElementBlock as r, mergeProps as ke, createElementVNode as $, defineComponent as me, computed as ie, withModifiers as Ce, Fragment as ce, createTextVNode as ue, toDisplayString as N, createCommentVNode as p, createVNode as q, unref as l, watch as ge, onBeforeUnmount as ye, createBlock as Y, resolveDynamicComponent as dt, renderSlot as Qe, renderList as he, ref as b, onMounted as Ne, nextTick as Le, withDirectives as De, withKeys as vt, vModelText as Xe, vModelCheckbox as Ve, normalizeStyle as ft, isRef as pt, withCtx as fe, normalizeClass as pe } from "vue";
import { s as F, e as Z, _ as gt } from "./KbDialog.vue_vue_type_script_setup_true_lang-BMXlWlNy.js";
import { on as et, loadByTagName as Te, api as Q, host as tt } from "@wippy-fe/proxy";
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
function Ct(e, i, n, C, f, c) {
  return t(), r("div", ke({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(t(), r("svg", ke({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: c.svgStyle
  }, e.ptm("spin")), [$("circle", ke({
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
    const i = e, n = ie(() => i.state.deletion_job === null || ["dead", "cancelled"].includes(i.state.deletion_job?.status || ""));
    return (C, f) => e.state.deleting_at ? (t(), r("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: f[1] || (f[1] = Ce(() => {
      }, ["stop"])),
      onKeydown: f[2] || (f[2] = Ce(() => {
      }, ["stop"]))
    }, [
      n.value ? (t(), r(ce, { key: 0 }, [
        $("span", null, [
          f[3] || (f[3] = ue("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (t(), r("span", Et, ": " + N(e.state.deletion_job.last_error), 1)) : p("", !0)
        ]),
        q(l(F), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: f[0] || (f[0] = Ce((c) => C.$emit("retry"), ["stop"]))
        })
      ], 64)) : (t(), r(ce, { key: 1 }, [
        q(l(at), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        f[4] || (f[4] = $("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : p("", !0);
  }
});
function ot(e, i, n, C) {
  const f = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map();
  function S(D, m) {
    const d = e.value.find((P) => i(P) === D), s = c.get(D), k = m?.job_id || s?.state.deletion_job_id || d?.deletion_job_id, A = s ? s.state.deletion_job_id : d?.deleting_at ? d.deletion_job_id : void 0;
    if ((s || d?.deleting_at) && k === A || k && s?.superseded.has(k)) return;
    const w = {
      deleting_at: s?.state.deleting_at || d?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: k
    }, j = new Set(s?.superseded);
    for (const P of [s?.state.deletion_job_id, d?.deletion_job_id])
      P && P !== k && j.add(P);
    c.set(D, { state: w, superseded: j }), d && (Object.assign(d, w), d.deletion_job = void 0);
  }
  const z = ge(() => e.value, (D, m = []) => {
    const d = D.filter((s) => !f.has(i(s)));
    for (const s of m)
      f.has(i(s)) || d.some((k) => i(k) === i(s)) || (n?.(i(s)), s.deleting_at && C?.(i(s)));
    if (d.length !== D.length) {
      e.value = d;
      return;
    }
    for (const s of D) {
      s.deleting_at && s.deletion_job === void 0 && !m.includes(s) && (s.deletion_job = null);
      const k = c.get(i(s));
      if (k) {
        const w = s.deletion_job_id;
        s.deleting_at && w && w !== k.state.deletion_job_id && !k.superseded.has(w) && (k.state.deletion_job_id && k.superseded.add(k.state.deletion_job_id), k.state.deletion_job_id = w), w !== k.state.deletion_job_id && (s.deletion_job = void 0), Object.assign(s, k.state);
      }
      const A = m.find((w) => i(w) === i(s));
      s.deletion_job === void 0 && A?.deletion_job_id === s.deletion_job_id && (s.deletion_job = A?.deletion_job);
    }
  }, { immediate: !0 }), T = et("@message", (D) => {
    const m = yt(D);
    if (!m) return;
    const d = e.value.find((s) => i(s) === m.component_id);
    m.event === "component.deleted" ? (d && !f.has(m.component_id) && (n?.(m.component_id), C?.(m.component_id)), f.add(m.component_id), c.delete(m.component_id), e.value = e.value.filter((s) => i(s) !== m.component_id)) : d && S(m.component_id, { job_id: m.deletion_job_id });
  });
  return ye(() => {
    z(), typeof T == "function" && T();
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
  root: function(i) {
    var n = i.props;
    return ["p-tag p-component", {
      "p-tag-info": n.severity === "info",
      "p-tag-success": n.severity === "success",
      "p-tag-warn": n.severity === "warn",
      "p-tag-danger": n.severity === "danger",
      "p-tag-secondary": n.severity === "secondary",
      "p-tag-contrast": n.severity === "contrast",
      "p-tag-rounded": n.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, It = Je.extend({
  name: "tag",
  style: Dt,
  classes: Lt
}), Mt = {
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
  return Ee = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(i) {
    return typeof i;
  } : function(i) {
    return i && typeof Symbol == "function" && i.constructor === Symbol && i !== Symbol.prototype ? "symbol" : typeof i;
  }, Ee(e);
}
function At(e, i, n) {
  return (i = jt(i)) in e ? Object.defineProperty(e, i, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[i] = n, e;
}
function jt(e) {
  var i = Pt(e, "string");
  return Ee(i) == "symbol" ? i : i + "";
}
function Pt(e, i) {
  if (Ee(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var C = n.call(e, i);
    if (Ee(C) != "object") return C;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (i === "string" ? String : Number)(e);
}
var Ae = {
  name: "Tag",
  extends: Mt,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return rt(At({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Rt = ["data-p"];
function zt(e, i, n, C, f, c) {
  return t(), r("span", ke({
    class: e.cx("root"),
    "data-p": c.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (t(), Y(dt(e.$slots.icon), ke({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (t(), r("span", ke({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : p("", !0), e.value != null || e.$slots.default ? Qe(e.$slots, "default", {
    key: 2
  }, function() {
    return [$("span", ke({
      class: e.cx("label")
    }, e.ptm("label")), N(e.value), 17)];
  }) : p("", !0)], 16, Rt);
}
Ae.render = zt;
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
    return (i, n) => e.items.length ? (t(), r("span", Ot, [
      (t(!0), r(ce, null, he(e.items, (C, f) => (t(), r(ce, { key: f }, [
        f ? (t(), r("span", Nt, " · ")) : p("", !0),
        $("span", Tt, [
          C.icon ? (t(), Y(l(J), {
            key: 0,
            icon: C.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : p("", !0),
          $("span", Ht, N(C.value.toLocaleString()) + " " + N(C.label), 1)
        ])
      ], 64))), 128))
    ])) : p("", !0);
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
  setup(e, { emit: i }) {
    const n = e, C = i, f = b(null), c = b(!1);
    let S = null, z = 0;
    const T = /* @__PURE__ */ new Set();
    function D(g) {
      g.composedPath()[0] === S && (g.stopPropagation(), C("change", g.detail));
    }
    function m(g) {
      return g.composedPath()[0] !== S ? !1 : (g.stopPropagation(), !0);
    }
    function d(g) {
      m(g) && C("select", g.detail);
    }
    function s(g) {
      m(g) && C("created", g.detail);
    }
    function k(g) {
      m(g) && C("close", g.detail);
    }
    function A(g) {
      m(g) && C("error", g.detail);
    }
    function w(g) {
      if (typeof g == "string") return g;
      try {
        return JSON.stringify(g ?? {});
      } catch {
        return null;
      }
    }
    function j() {
      if (!S) return;
      const g = w(n.config);
      if (g !== null && S.setAttribute("config", g), n.schema !== void 0 && n.schema !== null) {
        const H = w(n.schema);
        H !== null && S.setAttribute("schema", H);
      }
      if (n.meta !== void 0 && n.meta !== null) {
        const H = w(n.meta);
        H !== null && S.setAttribute("meta", H);
      }
      n.provider && S.setAttribute("provider", n.provider), n.label && S.setAttribute("label", n.label);
      const U = n.attrs || {};
      for (const H of [...T])
        (!(H in U) || U[H] == null) && (S.removeAttribute(H), T.delete(H));
      for (const [H, W] of Object.entries(U)) {
        if (W == null) continue;
        const X = typeof W == "object" ? w(W) : String(W);
        X !== null && (S.setAttribute(H, X), T.add(H));
      }
    }
    function P(g = S) {
      g && (g.removeEventListener("config-changed", D), g.removeEventListener("change", D), g.removeEventListener("select", d), g.removeEventListener("created", s), g.removeEventListener("close", k), g.removeEventListener("error", A), g === S && (S = null), T.clear());
    }
    async function V(g) {
      if (!customElements.get(g))
        try {
          await Te(g, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function O() {
      const g = ++z, U = f.value, H = n.tag;
      if (c.value = !1, !!U && (P(), U.innerHTML = "", !!H))
        try {
          if (await V(H), g !== z || f.value !== U || n.tag !== H) return;
          const W = document.createElement(H);
          W.classList.add("kx-wcmount-surface"), S = W, j(), W.addEventListener("config-changed", D), W.addEventListener("change", D), W.addEventListener("select", d), W.addEventListener("created", s), W.addEventListener("close", k), W.addEventListener("error", A), W.style.display = "block", U.appendChild(W), c.value = !customElements.get(H);
        } catch {
          g === z && (c.value = !0);
        }
    }
    async function G() {
      c.value = !1, await Le(), await O();
    }
    return Ne(O), ge(() => n.tag, O), ge(() => [n.config, n.schema, n.meta, n.provider, n.label, n.attrs], j, { deep: !0 }), ye(() => {
      z += 1, P();
    }), (g, U) => (t(), r("div", Ut, [
      c.value ? (t(), r("div", Kt, [
        U[0] || (U[0] = $("span", null, "This setup panel couldn’t load.", -1)),
        $("button", {
          type: "button",
          onClick: G
        }, "Try again")
      ])) : (t(), r("div", {
        key: 1,
        ref_key: "host",
        ref: f
      }, null, 512))
    ]));
  }
});
function je() {
  let e = 0;
  return () => {
    const i = ++e;
    return () => i === e;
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
    const i = e, n = ie(() => `/api/v1/automations/${encodeURIComponent(i.sync.id)}`), C = b(i.sync.drive_status), f = ie(() => C.value?.drives?.find((u) => u.source_kind === "collection")), c = ie(() => f.value?.last_round_at), S = ie(() => C.value?.delivery_failures?.count || 0), z = ie(() => C.value?.delivery_failures?.last_error), T = ie(() => !i.sync.deleting_at && ((i.sync.access_level || 0) & 2) !== 0), D = ie(() => T.value && !!f.value?.drive_key && f.value.enabled !== !1), m = ie(() => ((i.sync.access_level || 0) & 8) !== 0), d = b(i.sync.include_subfolders === !0), s = b(!1), k = b(!1), A = b(""), w = b(""), j = b(!1), P = b(!1), V = b(!1), O = je();
    let G = "", g = !1;
    async function U() {
      if (!(s.value || !T.value)) {
        s.value = !0, w.value = "";
        try {
          const { data: u } = await Q.get(`${n.value}/config`), v = u.config, M = v?._portable_input;
          if (!u.success || !M || !M.trigger || !M.trigger.config || typeof v?.enabled != "boolean" || !Number.isInteger(v?._context_revision))
            throw new Error("Could not read the current sync settings");
          const I = M.trigger.config.include_subfolders === !0;
          if (I && !await tt.confirm({
            header: "Stop syncing sub-folders",
            message: "Files from sub-folders will be removed from this knowledge base when the sync reconciles. Continue?",
            acceptLabel: "Stop syncing",
            rejectLabel: "Cancel",
            acceptClass: "p-button-danger"
          }))
            return;
          const de = {
            ...M,
            enabled: v.enabled,
            trigger: { ...M.trigger, config: { ...M.trigger.config, include_subfolders: !I } },
            ...I ? { confirm_remove_subfolders: !0 } : {}
          }, oe = await Q.put(n.value, { input: de, expected_revision: v._context_revision });
          if (!oe.data.success) throw new Error(Z({ response: { data: oe.data } }, "Could not change sub-folder sync"));
          d.value = !I;
        } catch (u) {
          g || (w.value = Z(u, "Could not change sub-folder sync"));
        } finally {
          s.value = !1;
        }
      }
    }
    async function H() {
      const u = O();
      k.value = !0, A.value = "";
      try {
        const { data: v } = await Q.get(`${n.value}/status`);
        if (!v.success) throw new Error(Z({ response: { data: v } }, "Could not refresh sync status"));
        u() && (C.value = v);
      } catch (v) {
        u() && (A.value = Z(v, "Could not refresh sync status"));
      } finally {
        u() && (k.value = !1);
      }
    }
    async function W() {
      const u = f.value;
      if (!(!u || !D.value || V.value)) {
        G ||= crypto.randomUUID(), V.value = !0, P.value = !1, w.value = "";
        try {
          const { data: v } = await Q.post(`${n.value}/control`, {
            control: "run_now",
            drive_key: u.drive_key,
            request_id: G
          });
          if (g) return;
          if (!v.success) throw new Error(Z({ response: { data: v } }, "Could not start the sync"));
          if (v.state !== "succeeded" && v.state !== "pending") throw new Error("Sync request was not accepted");
          j.value = v.state === "pending", P.value = !j.value, P.value && (G = ""), await H();
        } catch (v) {
          g || (w.value = Z(v, "Could not start the sync"));
        } finally {
          g || (V.value = !1);
        }
      }
    }
    const X = b(!1), ae = b([]), le = b(""), re = b(!1), ee = b(""), te = je(), R = ie(() => ae.value.filter((u) => u.state === "dead" || u.state === "failed" || u.state === "uncertain"));
    function x(u) {
      return /^google:drive:([\w-]+)$/.exec(u)?.[1];
    }
    function L(u) {
      return `https://drive.google.com/open?id=${encodeURIComponent(u)}`;
    }
    function ne(u) {
      return typeof u == "string" ? u : u?.message || "No reason recorded";
    }
    function ve(u) {
      return u === "resolved" ? "Delivered" : u === "dead" || u === "failed" || u === "uncertain" ? "Failed" : "Pending";
    }
    function _(u) {
      return { pending: "Pending", indexed: "Indexed", failed: "Failed", superseded: "Superseded" }[u];
    }
    function B(u) {
      return new Date(u).toLocaleString();
    }
    async function K(u = !1) {
      const v = te(), M = u ? le.value : "";
      u || (ae.value = [], le.value = ""), re.value = !0, ee.value = "";
      try {
        const { data: I } = await Q.get(`${n.value}/history`, {
          params: { kind: "deliveries", page_size: 25, ...M ? { page_token: M } : {} }
        });
        if (!I.success) throw new Error(Z({ response: { data: I } }, "Could not read file activity"));
        if (M && I.next_page_token === M) throw new Error("Delivery history repeated its page");
        if (!v()) return;
        const de = new Map(ae.value.map((oe) => [oe.item_key, oe]));
        for (const oe of Array.isArray(I.entries) ? I.entries : [])
          x(oe.item_key) && !de.has(oe.item_key) && de.set(oe.item_key, oe);
        ae.value = [...de.values()], le.value = I.next_page_token || "";
      } catch (I) {
        v() && (ee.value = Z(I, "Could not read file activity"));
      } finally {
        v() && (re.value = !1);
      }
    }
    function o() {
      X.value = !X.value, X.value && K();
    }
    ge(() => i.sync.drive_status, (u) => {
      C.value = u;
    }), ge(() => c.value, (u, v) => {
      u !== v && (P.value = !1, X.value && K());
    });
    const a = nt(i.sync.id, () => {
      H();
    });
    return ye(() => {
      g = !0, O(), te(), a?.();
    }), (u, v) => (t(), r("section", {
      class: "kx-drive-sync",
      "aria-label": e.sync.title || "Linked Drive folder"
    }, [
      $("h4", Wt, N(e.sync.title || "Linked Drive folder"), 1),
      $("p", Ft, [
        v[2] || (v[2] = ue("Last sync ", -1)),
        c.value ? (t(), r("time", {
          key: 0,
          datetime: c.value
        }, N(B(c.value)), 9, Gt)) : (t(), r("span", Yt, "Never"))
      ]),
      e.sync.supports_subfolders !== !1 ? (t(), r("p", Jt, N(d.value ? "Sub-folders are included." : "Only files directly in this folder are synced."), 1)) : p("", !0),
      $("div", Zt, [
        T.value && e.recursiveAvailable !== !1 && e.sync.supports_subfolders !== !1 ? (t(), Y(l(F), {
          key: 0,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          loading: s.value,
          label: d.value ? "Stop syncing sub-folders" : "Include sub-folders",
          onClick: U
        }, null, 8, ["loading", "label"])) : p("", !0),
        D.value ? (t(), Y(l(F), {
          key: 1,
          type: "button",
          size: "small",
          label: j.value ? "Check sync request" : "Sync now",
          loading: V.value,
          onClick: W
        }, null, 8, ["label", "loading"])) : p("", !0),
        q(l(F), {
          type: "button",
          size: "small",
          severity: "secondary",
          text: "",
          label: "Refresh status",
          disabled: k.value,
          onClick: H
        }, null, 8, ["disabled"])
      ]),
      j.value ? (t(), r("p", Qt, "Sync request pending.")) : P.value ? (t(), r("p", Xt, "Sync requested.")) : p("", !0),
      w.value || A.value ? (t(), r("p", en, N(w.value || A.value), 1)) : p("", !0),
      f.value?.last_error?.message ? (t(), r("p", tn, N(f.value.last_error.message), 1)) : p("", !0),
      S.value ? (t(), r("p", nn, N(S.value) + " failed file " + N(S.value === 1 ? "delivery" : "deliveries"), 1)) : p("", !0),
      z.value?.message && !R.value.some((M) => X.value && M.item_key === z.value?.item_key) ? (t(), r("p", an, [
        z.value.item_key && x(z.value.item_key) ? (t(), r("a", {
          key: 0,
          href: L(x(z.value.item_key)),
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Drive file " + N(x(z.value.item_key)), 9, on)) : p("", !0),
        ue(" " + N(z.value.message), 1)
      ])) : p("", !0),
      m.value ? (t(), Y(l(F), {
        key: 7,
        type: "button",
        size: "small",
        severity: "secondary",
        text: "",
        label: X.value ? "Hide file activity" : "Show file activity",
        "aria-expanded": X.value,
        onClick: o
      }, null, 8, ["label", "aria-expanded"])) : p("", !0),
      m.value && X.value ? (t(), r(ce, { key: 8 }, [
        re.value ? (t(), r("p", sn, "Loading file activity…")) : p("", !0),
        ee.value ? (t(), r("p", ln, N(ee.value), 1)) : p("", !0),
        ae.value.length ? (t(), r("ul", rn, [
          (t(!0), r(ce, null, he(ae.value, (M) => (t(), r("li", {
            key: M.item_key
          }, [
            $("a", {
              href: L(x(M.item_key)),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Drive file " + N(x(M.item_key)), 9, un),
            $("p", null, "Delivery: " + N(ve(M.state)), 1),
            M.indexing ? (t(), r("p", cn, "Indexing: " + N(_(M.indexing.status)), 1)) : p("", !0),
            M.indexing?.reason ? (t(), r("p", dn, N(M.indexing.reason), 1)) : M.state !== "resolved" ? (t(), r("p", vn, N(ne(M.error)), 1)) : p("", !0)
          ]))), 128))
        ])) : !re.value && !ee.value ? (t(), r("p", fn, "No files on this delivery history page.")) : p("", !0),
        ee.value ? (t(), Y(l(F), {
          key: 4,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          label: "Retry file activity",
          onClick: v[0] || (v[0] = (M) => K())
        })) : le.value ? (t(), Y(l(F), {
          key: 5,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          label: "More delivery history",
          disabled: re.value,
          onClick: v[1] || (v[1] = (M) => K(!0))
        }, null, 8, ["disabled"])) : p("", !0)
      ], 64)) : p("", !0)
    ], 8, Vt));
  }
}), Pe = "kickside.google.source:drive_folder", Re = "kickside.knowledge.sink:kb_upload", ze = "kickside.sync:sync", gn = {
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
    const i = e, n = b([]), C = b(!1), f = b(""), c = b(!1);
    let S = 0, z = 0;
    async function T(m, d) {
      try {
        const { data: s } = await Q.get(
          `/api/v1/automations/${encodeURIComponent(m.id)}/config`
        );
        if (!s.success) throw new Error(Z({ response: { data: s } }, "Could not read sync settings"));
        return s.config?.source?.port !== Pe || s.config.sink?.port !== Re || s.config.sink.config?.kb_id !== d ? !1 : (m.include_subfolders = s.config.source.config?.include_subfolders === !0, m.supports_subfolders = !!s.config.source.config?.folder_id && !s.config.source.config?.file_id, !0);
      } catch (s) {
        const k = s?.response?.status;
        if (k === 403 || k === 404) return !1;
        throw s;
      }
    }
    async function D(m = !1) {
      if (m && C.value) return;
      const d = ++z, s = i.kbId, k = m ? S : 0;
      m || (n.value = [], c.value = !1), C.value = !0, f.value = "";
      try {
        const { data: A } = await Q.get("/api/v1/automations", {
          params: { parent_id: s, limit: We, offset: k }
        });
        if (d !== z) return;
        if (!A.success) throw new Error(Z({ response: { data: A } }, "Could not list Drive syncs"));
        const w = Array.isArray(A.automations) ? A.automations : [], j = w.filter((O) => O.type === ze && !O.deleting_at && !O.availability), P = await Promise.all(j.map((O) => T(O, s)));
        if (d !== z) return;
        const V = new Map(n.value.map((O) => [O.id, O]));
        for (const [O, G] of j.entries())
          P[O] && V.set(G.id, G);
        n.value = [...V.values()], S = k + w.length, c.value = w.length === We;
      } catch (A) {
        d === z && (f.value = Z(A, "Could not list Drive syncs"));
      } finally {
        d === z && (C.value = !1);
      }
    }
    return ot(n, (m) => m.id, void 0, () => {
      D();
    }), ge(() => [i.kbId, i.linkedSource], () => {
      D();
    }, { immediate: !0 }), ye(() => {
      z += 1;
    }), (m, d) => n.value.length || C.value || f.value || c.value ? (t(), r("div", gn, [
      (t(!0), r(ce, null, he(n.value, (s) => (t(), Y(pn, {
        key: s.id,
        sync: s,
        "recursive-available": e.recursiveAvailable
      }, null, 8, ["sync", "recursive-available"]))), 128)),
      C.value ? (t(), r("p", yn, "Loading linked Google Drive sources…")) : p("", !0),
      f.value ? (t(), r("p", mn, N(f.value), 1)) : p("", !0),
      c.value || f.value ? (t(), r("div", bn, [
        f.value ? (t(), Y(l(F), {
          key: 0,
          type: "button",
          label: "Try again",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: d[0] || (d[0] = (s) => D())
        })) : (t(), Y(l(F), {
          key: 1,
          type: "button",
          label: "More linked Google Drive sources",
          severity: "secondary",
          size: "small",
          outlined: "",
          disabled: C.value,
          onClick: d[1] || (d[1] = (s) => D(!0))
        }, null, 8, ["disabled"]))
      ])) : p("", !0)
    ])) : p("", !0);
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
}, Mn = { class: "kx-drive-actions" }, An = {
  key: 0,
  role: "status"
}, jn = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, Pn = {
  key: 2,
  class: "kx-2p-r-note"
}, Rn = {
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
    const i = e, n = ie(() => `/api/v1/knowledge/${encodeURIComponent(i.kbId)}/drive-folders`), C = b(""), f = b(""), c = b([]), S = ie(() => c.value.at(-1)), z = b(), T = b([]), D = b(), m = b(!1), d = b(!1), s = b(""), k = b(""), A = b(""), w = b(""), j = b(!1), P = b(), V = b(!1), O = b(!1), G = b(!1);
    let g = 0, U;
    Ne(async () => {
      try {
        const { data: R } = await Q.get(n.value);
        R.available && R.actor_id && (C.value = R.actor_id, V.value = R.link_available === !0, G.value = R.recursive_available === !0);
      } catch {
      }
    }), ye(() => {
      g += 1;
    });
    function H() {
      g += 1, z.value = void 0, T.value = [], D.value = void 0, m.value = !1, s.value = "", k.value = "", U = void 0;
    }
    function W(R) {
      const x = R?.connection_id, L = typeof x == "string" ? x : "";
      d.value || L === f.value || (f.value = L, c.value = [], H(), w.value = "", P.value = void 0);
    }
    async function X(R = !1) {
      const x = S.value;
      if (!x || !f.value || m.value) return;
      const L = ++g;
      m.value = !0, s.value = "";
      try {
        const { data: ne } = await Q.post(n.value, {
          connection_id: f.value,
          action: x.action,
          drive_id: x.drive_id,
          parent_id: x.parent_id,
          cursor: R ? D.value : void 0
        });
        if (L !== g) return;
        if (!ne.success) throw new Error(ne.error || "Could not load Drive folders");
        z.value = ne.parent;
        const ve = new Map((R ? T.value : []).map((_) => [_.id, _]));
        for (const _ of Array.isArray(ne.items) ? ne.items : []) ve.set(_.id, _);
        T.value = [...ve.values()], D.value = ne.next_cursor;
      } catch (ne) {
        L === g && (s.value = Z(ne, "Could not load Drive folders"));
      } finally {
        L === g && (m.value = !1);
      }
    }
    function ae(R) {
      d.value || (H(), R ? c.value.push(R) : c.value.pop(), X());
    }
    function le(R) {
      S.value?.action === "list_shared_drives" ? ae({ action: "list_folders", label: R.name, drive_id: R.id }) : ae({ action: "list_folders", label: R.name, drive_id: S.value?.drive_id, parent_id: R.id });
    }
    async function re() {
      const R = z.value;
      if (d.value || m.value || !R || !f.value) return;
      U ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() };
      const x = g;
      d.value = !0, k.value = "";
      try {
        const { data: L } = await Q.post("/api/v1/automations/selected", {
          ...U,
          principal: { kind: "user", id: C.value },
          type: ze,
          parent_id: i.kbId,
          input: {
            title: `Google Drive · ${R.name}`,
            enabled: !0,
            reconcile: !0,
            trigger: {
              v: 2,
              source: Pe,
              backfill: "all",
              schedule: { type: "interval", expression: "15m" },
              config: { connection_id: f.value, folder_id: R.id, propagate_removals: !0, include_subfolders: O.value }
            },
            sink_port: Re,
            sink_config: { kb_id: i.kbId },
            transform: { kind: "none" }
          }
        });
        if (x !== g) return;
        if (!L.success || L.id !== U.component_id)
          throw new Error(Z({ response: { data: L } }, "Could not confirm the Drive folder link"));
        A.value = R.name, U = void 0;
      } catch (L) {
        x === g && (k.value = Z(L, "Could not link the Drive folder"));
      } finally {
        x === g && (d.value = !1);
      }
    }
    async function ee() {
      const R = w.value.trim();
      if (!(j.value || d.value || !f.value || !R)) {
        j.value = !0, k.value = "", P.value = void 0, U = void 0;
        try {
          const { data: x } = await Q.post(
            `/api/v1/knowledge/${encodeURIComponent(i.kbId)}/drive-items`,
            { connection_id: f.value, value: R }
          ), L = x.item;
          if (!x.success || !L || L.kind !== "folder" && L.kind !== "file" || !L.id || !L.name || !L.source_url)
            throw new Error(x.error || "Could not find that Drive item");
          P.value = L;
        } catch (x) {
          k.value = Z(x, "Could not find that Drive item. Check the link and this connection’s access.");
        } finally {
          j.value = !1;
        }
      }
    }
    async function te() {
      const R = P.value;
      if (!(d.value || j.value || !R || !f.value)) {
        U ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() }, d.value = !0, k.value = "";
        try {
          const x = R.kind === "file" ? { connection_id: f.value, file_id: R.id, source_url: R.source_url } : { connection_id: f.value, folder_id: R.id, propagate_removals: !0, include_subfolders: O.value }, { data: L } = await Q.post("/api/v1/automations/selected", {
            ...U,
            principal: { kind: "user", id: C.value },
            type: ze,
            parent_id: i.kbId,
            input: {
              title: `Google Drive · ${R.name}`,
              enabled: !0,
              reconcile: !0,
              trigger: {
                v: 2,
                source: Pe,
                backfill: "all",
                schedule: { type: "interval", expression: "15m" },
                config: x
              },
              sink_port: Re,
              sink_config: { kb_id: i.kbId },
              transform: { kind: "none" }
            }
          });
          if (!L.success || L.id !== U.component_id)
            throw new Error(Z({ response: { data: L } }, "Could not confirm the Drive link"));
          A.value = R.name, P.value = void 0, w.value = "", U = void 0;
        } catch (x) {
          k.value = Z(x, `Could not link the Drive ${R.kind}`);
        } finally {
          d.value = !1;
        }
      }
    }
    return (R, x) => C.value ? (t(), r("section", hn, [
      x[10] || (x[10] = $("h3", { class: "kx-field-lbl" }, "Google Drive source", -1)),
      q(kn, {
        "kb-id": e.kbId,
        "linked-source": A.value,
        "recursive-available": G.value
      }, null, 8, ["kb-id", "linked-source", "recursive-available"]),
      A.value ? (t(), r("p", _n, N(A.value) + " is linked. File changes sync every 15 minutes. A separate reconciliation checks for missing files. Manage the sync in Automations. ", 1)) : p("", !0),
      $("div", {
        inert: d.value || j.value
      }, [
        q(Bt, {
          tag: "wc-connection-picker",
          provider: "google",
          label: "Google Drive connection",
          config: { connection_id: f.value },
          attrs: { "reply-only": "false" },
          onChange: W
        }, null, 8, ["config"])
      ], 8, wn),
      f.value && V.value ? (t(), r("div", xn, [
        x[8] || (x[8] = $("label", {
          class: "kx-field-lbl",
          for: "drive-link"
        }, "Paste a Google Drive folder or file link", -1)),
        $("div", $n, [
          De($("input", {
            id: "drive-link",
            "onUpdate:modelValue": x[0] || (x[0] = (L) => w.value = L),
            type: "url",
            inputmode: "url",
            placeholder: "Google Drive link or ID",
            disabled: d.value || j.value,
            onKeyup: vt(ee, ["enter"])
          }, null, 40, Cn), [
            [Xe, w.value]
          ]),
          q(l(F), {
            type: "button",
            label: "Check link",
            size: "small",
            outlined: "",
            loading: j.value,
            disabled: !w.value.trim() || d.value,
            onClick: ee
          }, null, 8, ["loading", "disabled"])
        ]),
        P.value ? (t(), r("p", En, [
          ue(N(P.value.kind === "file" ? "File" : "Folder") + " found: ", 1),
          $("strong", null, N(P.value.name), 1),
          P.value.kind === "folder" && G.value ? (t(), r("label", Sn, [
            De($("input", {
              "onUpdate:modelValue": x[1] || (x[1] = (L) => O.value = L),
              type: "checkbox",
              disabled: d.value
            }, null, 8, Dn), [
              [Ve, O.value]
            ]),
            x[7] || (x[7] = ue(" Include sub-folders", -1))
          ])) : p("", !0),
          q(l(F), {
            type: "button",
            label: `Link this ${P.value.kind}`,
            size: "small",
            loading: d.value,
            disabled: j.value,
            onClick: te
          }, null, 8, ["label", "loading", "disabled"])
        ])) : p("", !0)
      ])) : p("", !0),
      k.value ? (t(), r("p", Ln, N(k.value), 1)) : p("", !0),
      $("template", null, [
        f.value && !S.value ? (t(), r("div", In, [
          q(l(F), {
            type: "button",
            label: "My Drive",
            size: "small",
            outlined: "",
            onClick: x[2] || (x[2] = (L) => ae({ action: "list_folders", label: "My Drive" }))
          }),
          q(l(F), {
            type: "button",
            label: "Shared drives",
            size: "small",
            outlined: "",
            onClick: x[3] || (x[3] = (L) => ae({ action: "list_shared_drives", label: "Shared drives" }))
          })
        ])) : p("", !0),
        S.value ? (t(), r(ce, { key: 1 }, [
          $("div", Mn, [
            q(l(F), {
              type: "button",
              label: "Back",
              severity: "secondary",
              size: "small",
              text: "",
              disabled: d.value,
              onClick: x[4] || (x[4] = (L) => ae())
            }, null, 8, ["disabled"]),
            $("span", null, N(S.value.label), 1)
          ]),
          m.value ? (t(), r("p", An, "Loading Drive folders…")) : p("", !0),
          s.value ? (t(), r("p", jn, N(s.value), 1)) : !m.value && !T.value.length && !D.value ? (t(), r("p", Pn, N(S.value.action === "list_shared_drives" ? "No shared drives found." : "No subfolders found."), 1)) : p("", !0),
          T.value.length ? (t(), r("ul", Rn, [
            (t(!0), r(ce, null, he(T.value, (L) => (t(), r("li", {
              key: L.id
            }, [
              q(l(F), {
                type: "button",
                label: L.name,
                size: "small",
                text: "",
                disabled: d.value,
                onClick: (ne) => le(L)
              }, null, 8, ["label", "disabled", "onClick"])
            ]))), 128))
          ])) : p("", !0),
          $("div", zn, [
            s.value || D.value ? (t(), Y(l(F), {
              key: 0,
              type: "button",
              label: s.value ? "Try again" : "Load more",
              size: "small",
              outlined: "",
              disabled: m.value || d.value,
              onClick: x[5] || (x[5] = (L) => X(!!D.value))
            }, null, 8, ["label", "disabled"])) : p("", !0),
            z.value && G.value ? (t(), r("label", On, [
              De($("input", {
                "onUpdate:modelValue": x[6] || (x[6] = (L) => O.value = L),
                type: "checkbox",
                disabled: d.value
              }, null, 8, Nn), [
                [Ve, O.value]
              ]),
              x[9] || (x[9] = ue(" Include sub-folders", -1))
            ])) : p("", !0),
            z.value ? (t(), Y(l(F), {
              key: 2,
              type: "button",
              label: k.value ? "Retry linking folder" : "Link this folder",
              size: "small",
              loading: d.value,
              disabled: m.value,
              onClick: re
            }, null, 8, ["label", "loading", "disabled"])) : p("", !0)
          ]),
          z.value ? (t(), r("p", Tn, N(O.value ? "Files in this folder and its sub-folders" : "Only files directly in this folder") + " sync every 15 minutes. A separate reconciliation also checks for missing files.", 1)) : p("", !0)
        ], 64)) : p("", !0)
      ])
    ])) : p("", !0);
  }
}), qn = 2e3;
function Fe(e) {
  const i = e.margin ?? 8, n = e.gap ?? 4, C = Math.max(0, e.viewportWidth), f = Math.max(0, e.viewportHeight), c = Math.max(0, C - i * 2), S = Math.min(Math.max(0, e.requestedWidth), c), z = e.align === "right" ? e.anchor.right - S : e.anchor.left, T = Math.max(i, Math.min(z, C - i - S)), D = Math.max(0, f - e.anchor.bottom - n - i), m = Math.max(0, e.anchor.top - n - i), d = D < e.requestedMaxHeight && m > D ? "above" : "below", s = d === "above" ? m : D, k = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), s)), A = Math.min(Math.max(0, e.panelHeight ?? k), k), w = d === "above" ? e.anchor.top - n - A : e.anchor.bottom + n, j = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(T - j.left),
    width: Math.round(S),
    maxHeight: k,
    side: d,
    top: Math.round(w - j.top)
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
  setup(e, { emit: i }) {
    const n = e, C = i, f = b(null), c = b({ position: "fixed", visibility: "hidden" });
    function S() {
      const w = n.anchor, j = f.value;
      if (!w || !j) return;
      const P = w.getBoundingClientRect(), V = n.width === "anchor" ? Math.max(n.minWidth, P.width) : Math.max(n.minWidth, n.width), O = {
        anchor: P,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: V,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, G = Fe(O);
      Object.assign(j.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${G.width}px`,
        maxHeight: `${G.maxHeight}px`,
        visibility: "hidden"
      });
      const g = j.getBoundingClientRect(), U = Fe({
        ...O,
        containingBlockOrigin: { left: g.left, top: g.top },
        panelHeight: g.height
      }), H = {
        position: "fixed",
        left: `${U.left}px`,
        top: `${U.top}px`,
        width: `${U.width}px`,
        maxHeight: `${U.maxHeight}px`,
        "--anchored-panel-available-height": `${U.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      c.value = H;
    }
    let z = null, T = !1;
    function D() {
      T || !n.open || (T = !0, requestAnimationFrame(() => {
        T = !1, n.open && S();
      }));
    }
    function m() {
      typeof ResizeObserver > "u" || (z = new ResizeObserver(D), f.value && z.observe(f.value), n.anchor && z.observe(n.anchor));
    }
    function d() {
      z?.disconnect(), z = null, T = !1;
    }
    ge(() => n.open, async (w) => {
      d(), w && (c.value = { position: "fixed", visibility: "hidden" }, await Le(), S(), m());
    }, { immediate: !0 });
    function s(w) {
      if (!n.open) return;
      const j = w.composedPath();
      f.value && j.includes(f.value) || n.anchor && j.includes(n.anchor) || C("update:open", !1);
    }
    function k(w) {
      !n.open || w.key !== "Escape" || (w.preventDefault(), w.stopImmediatePropagation(), C("update:open", !1));
    }
    function A() {
      n.open && S();
    }
    return document.addEventListener("click", s), document.addEventListener("keydown", k, !0), window.addEventListener("resize", A), window.addEventListener("scroll", A, !0), ye(() => {
      d(), document.removeEventListener("click", s), document.removeEventListener("keydown", k, !0), window.removeEventListener("resize", A), window.removeEventListener("scroll", A, !0);
    }), (w, j) => e.open ? (t(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: f,
      class: "anchored-panel",
      style: ft(c.value)
    }, [
      Qe(w.$slots, "default")
    ], 4)) : p("", !0);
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
function Ie(e, i) {
  const n = { ...e, stat_items: i?.stat_items };
  for (const C of Oe) {
    const f = i?.[C];
    f === void 0 ? delete n[C] : n[C] = f;
  }
  return n;
}
const Ye = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function Kn({ detail: e }) {
  const i = b(!1), n = b(""), C = b(""), f = b(!1), c = b(""), S = b([]), z = b(""), T = b([]), D = b([]), m = b("");
  let d = !0;
  const s = je();
  let k = !1, A = !1, w = 0, j = !1;
  const P = /* @__PURE__ */ new Set(), V = ie(() => {
    const o = z.value.trim().toLowerCase();
    return o ? S.value.filter(
      (a) => (a.name || "").toLowerCase().includes(o) || (a.description || "").toLowerCase().includes(o)
    ) : S.value;
  });
  function O(o) {
    const a = o.toLowerCase();
    return a.includes("no implementation") || a.includes("no engine") || a.includes("contract unavailable") || a.includes("not found") && a.includes("binding");
  }
  async function G() {
    if (!d) return !1;
    const o = s();
    w++, i.value = !0, n.value = "", C.value = "", c.value = "";
    try {
      const { data: a } = await Q.get("/api/v1/knowledge/list");
      if (!a?.success) {
        const u = a?.error || "failed to load knowledge bases";
        if (O(u))
          return o() && d && (c.value = Ye), !1;
        throw new Error(u);
      }
      return o() && d && (S.value = a.items || [], f.value = !0), !0;
    } catch (a) {
      const u = Z(a, "could not load knowledge bases");
      return o() && d && (O(u) ? c.value = Ye : C.value = u), !1;
    } finally {
      o() && (i.value = !1, d && A && !k && B(), P.size && ve());
    }
  }
  async function g() {
    try {
      const { data: o } = await Q.get("/api/v1/knowledge/models");
      T.value = o?.success ? o.models || [] : [];
    } catch {
      T.value = [];
    }
  }
  async function U() {
    try {
      const { data: o } = await Q.get("/api/v1/knowledge/engines");
      D.value = o?.success ? o.engines || [] : [];
    } catch {
      D.value = [];
    }
  }
  function H(o) {
    return D.value.find((a) => a.kb_type === o);
  }
  async function W() {
    m.value = "";
    try {
      const [o, a] = await Promise.all([
        Q.get("/api/v1/knowledge/engines"),
        Q.get("/api/v1/knowledge/models")
      ]);
      if (!o.data?.success) throw new Error(o.data?.error || "Could not load knowledge engines.");
      if (!a.data?.success) throw new Error(a.data?.error || "Could not load embedding models.");
      D.value = o.data.engines || [], T.value = a.data.models || [];
    } catch (o) {
      D.value = [], T.value = [], m.value = Z(o, "Could not load knowledge engines.");
    }
  }
  function X(o) {
    return !!o && typeof o == "object" && !Array.isArray(o);
  }
  function ae(o) {
    if (X(o)) return o;
    if (!(typeof o != "string" || !o))
      try {
        const a = JSON.parse(o);
        return X(a) ? a : void 0;
      } catch {
        return;
      }
  }
  function le(o, a) {
    if (!a) return;
    let u = o;
    for (const v of a.split(".")) {
      if (!X(u)) return;
      u = u[v];
    }
    return u;
  }
  function re(o, a) {
    if (!Array.isArray(a)) return [];
    const u = [];
    for (const v of a) {
      const M = le(o, v.path), I = typeof M == "number" ? M : Number(M || 0);
      I < (v.min ?? 0) || u.push({ icon: v.icon, value: I, label: String(I === 1 ? v.singular : v.plural) });
    }
    return u;
  }
  function ee(o, a) {
    return Object.prototype.hasOwnProperty.call(o, a);
  }
  function te(o, a) {
    return Ge.some((u) => ee(o, u)) ? !0 : Array.isArray(a) ? a.some((u) => {
      const v = u.path || "";
      return v !== "" && ee(o, v.split(".")[0]);
    }) : !1;
  }
  function R(o, a, u) {
    const v = String(a.kb_type || u || ""), M = H(v), I = {
      kb_type: v || u,
      badge: M?.badge
    };
    for (const de of Ge) {
      const oe = a[de];
      ee(a, de) && typeof oe == "number" && (I[de] = oe);
    }
    return (te(a, M?.stats_spec) || ee(a, "kb_type")) && (I.stat_items = re({ ...o, ...a }, M?.stats_spec)), I;
  }
  function x(o, a, u = []) {
    const v = {};
    typeof a.title == "string" && (v.name = a.title), typeof a.comment == "string" && (v.description = a.comment), typeof a.icon == "string" && (v.icon = a.icon), typeof a.status == "string" && (v.status = a.status), typeof a.auto_summary == "string" && (v.auto_summary = a.auto_summary), typeof a.auto_description == "string" && (v.auto_description = a.auto_description), typeof a.kb_type == "string" && (v.kb_type = a.kb_type), o.stats_from_store || Object.assign(v, R(o, a, v.kb_type || o.kb_type));
    const M = { ...o, ...v };
    for (const I of u) {
      const de = I === "title" ? "name" : I;
      o.stats_from_store && Oe.some((oe) => oe === de) || delete M[de];
    }
    return M;
  }
  const L = b(null);
  function ne(o, a) {
    const u = ae(a.meta) || {}, v = a.deleted || [], M = S.value.find((I) => I.id === o && I.stats_from_store) || (e.value?.id === o ? e.value : void 0);
    M?.stats_from_store && (Oe.some((I) => ee(u, I) || v.includes(I)) || te(u, H(M.kb_type || "")?.stats_spec)) && (P.add(o), ve()), S.value = S.value.map((I) => I.id === o ? x(I, u, v) : I), e.value?.id === o && (e.value = x(e.value, u, v));
  }
  async function ve() {
    if (!(j || i.value || !d || !P.size)) {
      j = !0;
      try {
        for (await Promise.resolve(); d && !i.value && P.size; ) {
          const o = [...P].slice(0, 100);
          for (const I of o) P.delete(I);
          const a = w, { data: u } = await Q.get(`/api/v1/knowledge/list?ids=${o.map(encodeURIComponent).join(",")}`);
          if (!d) return;
          if (a !== w) {
            for (const I of o) P.add(I);
            continue;
          }
          if (!u?.success) continue;
          const v = new Map(
            (u.items || []).map((I) => [I.id, I])
          ), M = new Set(o);
          S.value = S.value.map((I) => I.stats_from_store && M.has(I.id) ? Ie(I, v.get(I.id)) : I), e.value?.stats_from_store && M.has(e.value.id) && (e.value = Ie(e.value, v.get(e.value.id)));
        }
      } catch {
      } finally {
        j = !1, P.size && ve();
      }
    }
  }
  function _() {
    d = !1, A = !1, P.clear(), K?.(), L.value?.(), L.value = null;
  }
  async function B() {
    if (d) {
      if (k || i.value) {
        A = !0;
        return;
      }
      k = !0;
      try {
        do
          A = !1, await G();
        while (d && A);
      } finally {
        k = !1;
      }
    }
  }
  const K = et("@message", (o) => {
    const a = mt(o, void 0, He);
    if (!a) return;
    const u = S.value.some((v) => v.id === a.component_id);
    (u || e.value?.id === a.component_id) && ne(a.component_id, a), !u && typeof a.meta.kb_type == "string" && a.meta.kb_type && B();
  });
  return ye(_), {
    loading: i,
    error: n,
    catalogError: C,
    catalogLoaded: f,
    notice: c,
    kbs: S,
    query: z,
    filtered: V,
    models: T,
    engines: D,
    dialogLoadError: m,
    load: G,
    loadModels: g,
    loadEngines: U,
    engineFor: H,
    loadDialogCatalog: W,
    detailUnsub: L,
    applyComponentMetaEvent: ne,
    clearComponentSubscriptions: _
  };
}
function Bn({ detail: e, detailUnsub: i, kbs: n, engines: C, engineFor: f, applyComponentMetaEvent: c, route: S, navigate: z, loadEngines: T }) {
  const D = b(!1), m = b(""), d = b(null);
  let s = null, k = 0, A = 0;
  const w = ie(() => e.value ? f(e.value.kb_type || "")?.manage_ui_id : void 0), j = ie(() => (e.value ? f(e.value.kb_type || "")?.manage_views : void 0) || []), P = ie(() => j.value.length > 1), V = b(""), O = b("");
  let G = !1, g = 0;
  function U() {
    const _ = e.value?.kb_type;
    return _ ? `kx:kb:detail-view:${_}` : null;
  }
  ge(j, (_) => {
    if (!_.length) {
      V.value = "";
      return;
    }
    const B = _.map((a) => a.id);
    let K = "";
    try {
      const a = U();
      K = a && localStorage.getItem(a) || "";
    } catch {
    }
    const o = B.includes(K) ? K : B[0];
    o !== V.value && (V.value = o);
  }, { immediate: !0 });
  function H() {
    const _ = { kb_id: e.value?.id, route: O.value };
    return V.value && (_.view = V.value), JSON.stringify(_);
  }
  function W(_) {
    if (_ !== V.value) {
      V.value = _;
      try {
        const B = U();
        B && localStorage.setItem(B, _);
      } catch {
      }
      try {
        s?.setAttribute("config", H());
      } catch {
      }
    }
  }
  function X(_) {
    _.stopPropagation();
    const B = e.value?.id;
    if (!B || G) return;
    const K = typeof _.detail == "string" ? _.detail : _.detail?.path ?? _.detail?.route ?? "", o = String(K || "").replace(/^\/+/, "");
    O.value = o, ee(o ? `${B}/${o}` : B);
  }
  function ae(_) {
    _.stopPropagation();
  }
  function le(_ = !0) {
    _ && A++, s && (s.removeEventListener("kb-changed", ae), s.removeEventListener("navigate", X), s.remove(), s = null);
  }
  async function re() {
    const _ = ++A;
    le(!1);
    const B = w.value, K = d.value, o = e.value?.id;
    if (!B || !K || !o) return;
    try {
      await Te(B, { timeoutMs: 8e3 });
    } catch {
    }
    if (_ !== A || e.value?.id !== o || w.value !== B || d.value !== K) return;
    K.replaceChildren();
    const a = document.createElement(B);
    try {
      a.setAttribute("config", H());
    } catch {
    }
    a.addEventListener("kb-changed", ae), a.addEventListener("navigate", X), K.appendChild(a), s = a;
  }
  function ee(_) {
    G || z(_);
  }
  function te(_, B) {
    return k === _ && e.value?.id === B;
  }
  async function R(_, B = !0) {
    const K = ++k, o = _.id;
    e.value = { ..._ }, i.value?.(), i.value = o ? nt(o, (a) => c(o, a), He) : null, m.value = "", D.value = !0, le(), B && ee(o);
    try {
      const { data: a } = await Q.get(`/api/v1/knowledge/${o}`);
      if (!te(K, o)) return;
      if (a?.success) {
        const u = { ...e.value, ...a };
        e.value = a.stats_from_store ? Ie(u, a) : u;
      } else m.value = a?.error || "could not load knowledge base";
    } catch (a) {
      if (!te(K, o)) return;
      m.value = Z(a, "could not load knowledge base");
    } finally {
      te(K, o) && (D.value = !1);
    }
    te(K, o) && (C.value.length || await T(), te(K, o) && (await Le(), te(K, o) && await re()));
  }
  async function x() {
    const _ = e.value?.id;
    if (!_) return;
    const B = ++k;
    m.value = "";
    try {
      const { data: K } = await Q.get(`/api/v1/knowledge/${_}`);
      if (!te(B, _)) return;
      if (K?.success) {
        const o = { ...e.value, ...K };
        e.value = K.stats_from_store ? Ie(o, K) : o;
      } else m.value = K?.error || "could not load knowledge base";
    } catch (K) {
      if (!te(B, _)) return;
      m.value = Z(K, "could not load knowledge base");
    }
    if (te(B, _) && (await Le(), !!te(B, _)))
      try {
        s?.setAttribute("config", H());
      } catch {
      }
  }
  function L() {
    const _ = e.value?.id;
    if (!_ || !O.value) {
      ne();
      return;
    }
    z({ path: _, back: { within: _ } });
  }
  function ne(_ = !0) {
    k++, le(), i.value?.(), i.value = null, e.value = null, O.value = "", _ && ee("");
  }
  async function ve(_) {
    const B = ++g, K = String(_ || "").split("/").filter(Boolean), o = K[0] || "", a = K.slice(1).join("/");
    G = !0;
    try {
      if (B !== g) return;
      if (!o)
        e.value && ne(!1);
      else if (e.value?.id !== o) {
        O.value = a;
        const u = n.value.find((v) => v.id === o);
        if (await R(u || { id: o }, !1), B !== g) return;
      } else if (a !== O.value) {
        O.value = a;
        try {
          s?.setAttribute("config", H());
        } catch {
        }
      }
    } finally {
      B === g && (G = !1);
    }
  }
  return ge(S, (_) => {
    ve(_);
  }), ye(() => {
    le(), i.value?.(), i.value = null;
  }), {
    detailLoading: D,
    detailError: m,
    detailHost: d,
    detailManageTag: w,
    detailViews: j,
    detailHasViews: P,
    detailView: V,
    innerRoute: O,
    setDetailView: W,
    openDetail: R,
    refreshOpenDetail: x,
    closeDetail: ne,
    backDetail: L,
    applyRoute: ve,
    pushRoute: ee,
    unmountDetailWc: le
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
}, Ma = { class: "kx-stats" }, Aa = {
  key: 0,
  class: "kx-stat"
}, xe = 2, $e = 4, Se = 8, ja = /* @__PURE__ */ me({
  __name: "knowledge",
  setup(e) {
    const i = (E) => (E ?? 0).toLocaleString();
    function n(E, h) {
      return ((E.access_level ?? 0) & h) !== 0;
    }
    function C(E) {
      return typeof E.access_level == "number" && !n(E, xe | $e | Se);
    }
    function f(E) {
      if (E === "neutral") return "secondary";
      if (E === "warning") return "warn";
      if (E === "info" || E === "success" || E === "danger") return E;
    }
    const c = b(null), S = Kn({ detail: c }), {
      loading: z,
      error: T,
      catalogError: D,
      catalogLoaded: m,
      notice: d,
      kbs: s,
      query: k,
      filtered: A,
      models: w,
      engines: j,
      dialogLoadError: P,
      load: V,
      loadEngines: O,
      engineFor: G,
      loadDialogCatalog: g,
      detailUnsub: U,
      applyComponentMetaEvent: H
    } = S, W = bt(), X = kt(), ae = Bn({
      detail: c,
      detailUnsub: U,
      kbs: s,
      engines: j,
      engineFor: G,
      applyComponentMetaEvent: H,
      route: ie(() => W.value.route),
      navigate: (E) => X("navigate", E),
      loadEngines: O
    }), {
      detailLoading: le,
      detailError: re,
      detailHost: ee,
      detailManageTag: te,
      detailViews: R,
      detailHasViews: x,
      detailView: L,
      setDetailView: ne,
      openDetail: ve,
      refreshOpenDetail: _,
      closeDetail: B,
      backDetail: K,
      applyRoute: o
    } = ae;
    function a(E) {
      c.value ? re.value = E : T.value = E;
    }
    const u = b(!1), v = b(null);
    async function M() {
      v.value = null, await g(), u.value = !0;
    }
    async function I(E) {
      if (n(E, xe)) {
        T.value = "", re.value = "", P.value = "", j.value.length || await O();
        try {
          const { data: h } = await Q.get(`/api/v1/knowledge/${E.id}`);
          if (!h?.success) throw new Error(h?.error || "could not load knowledge base settings");
          if (!n(h, xe)) {
            await V(), c.value?.id === E.id && (c.value = { ...c.value, access_level: h.access_level }), a("You no longer have permission to edit this knowledge base.");
            return;
          }
          v.value = {
            id: E.id,
            name: h.name ?? E.name,
            description: h.description ?? E.description,
            icon: h.icon ?? E.icon,
            kb_type: h.kb_type ?? E.kb_type,
            embedding_model: h.embedding_model,
            config: h.config && typeof h.config == "object" ? h.config : {}
          }, u.value = !0;
        } catch (h) {
          v.value = null, u.value = !1, a(Z(h, "could not load knowledge base settings"));
        }
      }
    }
    async function de() {
      u.value = !1;
      const E = c.value?.id;
      if (await V(), E && v.value && v.value.id === E)
        try {
          const { data: h } = await Q.get(`/api/v1/knowledge/${E}`);
          h?.success && c.value && c.value.id === E && (c.value = { ...c.value, ...h });
        } catch {
        }
      v.value = null;
    }
    async function oe(E) {
      if (!(!n(E, $e) || !await tt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${E.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        a(""), T.value = "";
        try {
          const { data: y } = await Q.delete(`/api/v1/knowledge/${E.id}`);
          if (!y?.success) throw new Error(y?.error || "delete failed");
          it(E.id, y), c.value?.id === E.id && B(), await V();
        } catch (y) {
          a(Z(y, "delete failed"));
        }
      }
    }
    const be = b(!1), Me = b(null), _e = b(null);
    function qe(E) {
      n(E, Se) && (Me.value = E, be.value = !0);
    }
    function Ue() {
      be.value = !1, Me.value = null;
    }
    const we = b(!1), Ke = b(null);
    function Be(E) {
      E.key === "Escape" && be.value && Ue();
    }
    Ne(() => {
      window.addEventListener("keydown", Be);
    }), ye(() => {
      window.removeEventListener("keydown", Be);
    });
    async function st() {
      const E = Me.value;
      if (!_e.value || !E) return;
      if (_e.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Te("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const h = document.createElement("kickside-share");
      h.setAttribute("config", JSON.stringify({
        resource_id: E.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(E.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(E.id)}`,
        title: E.name || ""
      })), h.style.display = "block", h.addEventListener("close", Ue), _e.value.appendChild(h);
    }
    ge([be, _e], async () => {
      be.value && _e.value && await st();
    }), ut(async () => {
      try {
        await Promise.all([V(), O(), _()]), !c.value && W.value.route && await o(W.value.route);
      } catch (E) {
        T.value = Z(E, "host API unavailable");
      }
    });
    const { acceptDeletion: it } = ot(s, (E) => E.id, (E) => {
      c.value?.id === E && B();
    }, V);
    return (E, h) => (t(), r("div", Vn, [
      c.value ? (t(), r(ce, { key: 1 }, [
        $("div", ma, [
          $("div", ba, [
            $("button", {
              class: "kx-back",
              onClick: h[1] || (h[1] = (y) => l(K)())
            }, [
              q(l(J), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              h[15] || (h[15] = ue(" Back", -1))
            ]),
            $("h1", {
              class: "kx-title",
              title: c.value.name || "(untitled)"
            }, N(c.value.name || "(untitled)"), 9, ka),
            C(c.value) ? (t(), r("span", ha, "Read only")) : p("", !0),
            c.value.badge ? (t(), Y(l(Ae), {
              key: 1,
              severity: f(c.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: fe(() => [
                q(l(J), {
                  icon: c.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                ue(N(c.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : p("", !0),
            q(qt, {
              items: c.value.stat_items || []
            }, null, 8, ["items"]),
            c.value.auto_summary || c.value.auto_description ? (t(), r("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: Ke,
              class: "kx-summary"
            }, [
              q(l(F), {
                severity: "secondary",
                outlined: "",
                class: pe(["kx-summary-btn", { on: we.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": we.value,
                onClick: h[2] || (h[2] = Ce((y) => we.value = !we.value, ["stop"]))
              }, {
                icon: fe(({ class: y }) => [
                  q(l(J), {
                    icon: "tabler:sparkles",
                    class: pe(y),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              q(Un, {
                open: we.value,
                "onUpdate:open": h[4] || (h[4] = (y) => we.value = y),
                anchor: Ke.value,
                width: 340
              }, {
                default: fe(() => [
                  $("div", {
                    class: "kx-summary-pop",
                    onClick: h[3] || (h[3] = Ce(() => {
                    }, ["stop"]))
                  }, [
                    $("div", _a, [
                      q(l(J), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      h[16] || (h[16] = $("span", null, "About this knowledge base", -1))
                    ]),
                    c.value.auto_summary ? (t(), r("p", wa, N(c.value.auto_summary), 1)) : p("", !0),
                    c.value.auto_description ? (t(), r("p", xa, N(c.value.auto_description), 1)) : p("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : p("", !0)
          ]),
          $("div", $a, [
            l(x) ? (t(), r("div", Ca, [
              (t(!0), r(ce, null, he(l(R), (y) => (t(), r("button", {
                key: y.id,
                class: pe(["kx-viewseg-btn", { on: l(L) === y.id }]),
                role: "tab",
                "aria-selected": l(L) === y.id,
                onClick: (se) => l(ne)(y.id)
              }, [
                y.icon ? (t(), Y(l(J), {
                  key: 0,
                  icon: y.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : p("", !0),
                ue(" " + N(y.label), 1)
              ], 10, Ea))), 128))
            ])) : p("", !0),
            n(c.value, xe) ? (t(), Y(l(F), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: h[5] || (h[5] = (y) => I(c.value))
            }, {
              icon: fe(({ class: y }) => [
                q(l(J), {
                  icon: "tabler:pencil",
                  class: pe(y),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : p("", !0),
            n(c.value, Se) ? (t(), Y(l(F), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: h[6] || (h[6] = (y) => qe(c.value))
            }, {
              icon: fe(({ class: y }) => [
                q(l(J), {
                  icon: "tabler:share",
                  class: pe(y),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : p("", !0),
            n(c.value, $e) ? (t(), Y(l(F), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: h[7] || (h[7] = (y) => oe(c.value))
            }, {
              icon: fe(({ class: y }) => [
                q(l(J), {
                  icon: "tabler:trash",
                  class: pe(y),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : p("", !0)
          ])
        ]),
        l(re) ? (t(), r("div", Sa, N(l(re)), 1)) : p("", !0),
        $("div", {
          class: pe(["kx-body", { "kx-body-bleed": l(te) }])
        }, [
          l(le) ? (t(), r("div", Da, [
            q(l(J), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            h[17] || (h[17] = ue(" Loading… ", -1))
          ])) : (t(), r(ce, { key: 1 }, [
            n(c.value, xe) ? (t(), Y(Hn, {
              key: c.value.id,
              "kb-id": c.value.id
            }, null, 8, ["kb-id"])) : p("", !0),
            l(te) ? p("", !0) : (t(), r("div", La, [
              c.value.description ? (t(), r("div", Ia, N(c.value.description), 1)) : p("", !0),
              $("div", Ma, [
                c.value.embedding_model ? (t(), r("span", Aa, [
                  q(l(J), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  ue(N(c.value.embedding_model), 1)
                ])) : p("", !0)
              ])
            ])),
            $("div", {
              ref_key: "detailHost",
              ref: ee,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (t(), r(ce, { key: 0 }, [
        $("header", Wn, [
          $("div", Fn, [
            q(l(J), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          h[9] || (h[9] = $("div", { class: "kx-head-text" }, [
            $("h1", { class: "kx-head-title" }, "Knowledge"),
            $("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          $("div", Gn, [
            l(m) ? (t(), r("span", Yn, N(l(s).length) + " knowledge base" + N(l(s).length !== 1 ? "s" : ""), 1)) : p("", !0),
            $("div", Jn, [
              q(l(J), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              De($("input", {
                "onUpdate:modelValue": h[0] || (h[0] = (y) => pt(k) ? k.value = y : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [Xe, l(k)]
              ])
            ]),
            l(s).length ? (t(), Y(l(F), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: M
            }, {
              icon: fe(({ class: y }) => [
                q(l(J), {
                  icon: "tabler:plus",
                  class: pe(y),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : p("", !0)
          ])
        ]),
        l(T) ? (t(), r("div", Zn, N(l(T)), 1)) : p("", !0),
        l(D) ? (t(), r("div", Qn, N(l(D)), 1)) : p("", !0),
        l(d) ? (t(), r("div", Xn, [
          q(l(J), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          h[10] || (h[10] = $("span", null, [
            $("strong", null, "No knowledge engine installed."),
            ue(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : p("", !0),
        $("div", ea, [
          l(z) && !l(s).length ? (t(), r("div", ta, [
            q(l(J), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            h[11] || (h[11] = ue(" Loading… ", -1))
          ])) : l(D) ? (t(), Y(l(F), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: l(V)
          }, null, 8, ["onClick"])) : l(m) && !l(d) && !l(s).length ? (t(), r("div", na, [
            $("div", aa, [
              q(l(J), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            h[12] || (h[12] = $("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            h[13] || (h[13] = $("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            q(l(F), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: M
            }, {
              icon: fe(({ class: y }) => [
                q(l(J), {
                  icon: "tabler:plus",
                  class: pe(y),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : p("", !0),
          l(s).length && !l(A).length ? (t(), r("div", oa, [...h[14] || (h[14] = [
            $("div", { class: "kx-empty-title" }, "No matches", -1),
            $("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : l(A).length ? (t(), r("div", sa, [
            (t(!0), r(ce, null, he(l(A), (y) => (t(), r("div", {
              key: y.id,
              class: "kx-card"
            }, [
              n(y, $e) ? (t(), Y(St, {
                key: 0,
                state: y,
                onRetry: (se) => oe(y)
              }, null, 8, ["state", "onRetry"])) : y.deleting_at ? (t(), r("span", ia, "Deletion requested")) : p("", !0),
              $("div", la, [
                $("span", ra, [
                  q(l(J), {
                    icon: y.icon || y.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                $("div", ua, [
                  $("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: y.name || "(untitled)",
                    "aria-label": `Open ${y.name || "knowledge base"}`,
                    disabled: !!y.deleting_at,
                    onClick: (se) => l(ve)(y)
                  }, N(y.name || "(untitled)"), 9, ca),
                  C(y) ? (t(), r("span", da, "Read only")) : p("", !0),
                  y.badge ? (t(), r("div", va, [
                    q(l(Ae), {
                      severity: f(y.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: fe(() => [
                        q(l(J), {
                          icon: y.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        ue(N(y.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : p("", !0)
                ]),
                $("div", fa, [
                  n(y, xe) ? (t(), Y(l(F), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${y.name}`,
                    onClick: (se) => !y.deleting_at && I(y),
                    disabled: !!y.deleting_at
                  }, {
                    icon: fe(({ class: se }) => [
                      q(l(J), {
                        icon: "tabler:pencil",
                        class: pe(se),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : p("", !0),
                  n(y, Se) ? (t(), Y(l(F), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${y.name}`,
                    onClick: (se) => qe(y),
                    disabled: !!y.deleting_at
                  }, {
                    icon: fe(({ class: se }) => [
                      q(l(J), {
                        icon: "tabler:share",
                        class: pe(se),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : p("", !0),
                  n(y, $e) ? (t(), Y(l(F), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${y.name}`,
                    onClick: (se) => oe(y),
                    disabled: !!y.deleting_at
                  }, {
                    icon: fe(({ class: se }) => [
                      q(l(J), {
                        icon: "tabler:trash",
                        class: pe(se),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : p("", !0)
                ])
              ]),
              $("div", pa, N(y.description || "No description"), 1),
              y.stat_items && y.stat_items.length ? (t(), r("div", ga, [
                (t(!0), r(ce, null, he(y.stat_items, (se, lt) => (t(), r("span", {
                  key: lt,
                  class: "kx-stat",
                  title: `${i(se.value)} ${se.label}`,
                  "aria-label": `${i(se.value)} ${se.label}`
                }, [
                  se.icon ? (t(), Y(l(J), {
                    key: 0,
                    icon: se.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : p("", !0),
                  ue(N(i(se.value)), 1)
                ], 8, ya))), 128))
              ])) : p("", !0)
            ]))), 128))
          ])) : p("", !0)
        ])
      ], 64)),
      q(gt, {
        open: u.value,
        api: l(Q),
        engines: l(j),
        models: l(w),
        target: v.value,
        "load-error": l(P),
        onRetry: l(g),
        onClose: h[8] || (h[8] = (y) => u.value = !1),
        onSaved: de
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      be.value ? (t(), r("div", {
        key: 2,
        ref_key: "shareHost",
        ref: _e
      }, null, 512)) : p("", !0)
    ]));
  }
}), Ha = {
  rootComponent: ja,
  plugins: [ct]
};
export {
  Ha as mountConfig
};
//# sourceMappingURL=lazy-mount-DMqwRXkW.js.map
