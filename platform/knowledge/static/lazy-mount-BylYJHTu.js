import { B as Ge, s as Ye, f as it, u as lt, P as rt } from "./wc-runtime-CPT3aEO7.js";
import { openBlock as n, createElementBlock as r, mergeProps as ke, createElementVNode as $, defineComponent as me, computed as oe, withModifiers as Ce, Fragment as se, createTextVNode as re, toDisplayString as N, createCommentVNode as f, createVNode as q, unref as l, watch as fe, onBeforeUnmount as pe, createBlock as Y, resolveDynamicComponent as ut, renderSlot as Je, renderList as he, ref as b, onMounted as Oe, nextTick as De, withDirectives as Ze, withKeys as ct, vModelText as Qe, normalizeStyle as dt, isRef as vt, withCtx as ue, normalizeClass as ce } from "vue";
import { s as F, e as J, _ as ft } from "./KbDialog.vue_vue_type_script_setup_true_lang-BMXlWlNy.js";
import { on as Xe, loadByTagName as Ne, api as Z, host as pt } from "@wippy-fe/proxy";
import { c as gt, s as et, a as yt, u as mt, b as kt } from "./constants-CBuugbZG.js";
import { Icon as G } from "@iconify/vue";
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
`, bt = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, _t = Ge.extend({
  name: "progressspinner",
  style: ht,
  classes: bt
}), wt = {
  name: "BaseProgressSpinner",
  extends: Ye,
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
  style: _t,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, tt = {
  name: "ProgressSpinner",
  extends: wt,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, xt = ["fill", "stroke-width"];
function $t(e, i, o, _, d, u) {
  return n(), r("div", ke({
    class: e.cx("root"),
    role: "progressbar"
  }, e.ptmi("root")), [(n(), r("svg", ke({
    class: e.cx("spin"),
    viewBox: "25 25 50 50",
    style: u.svgStyle
  }, e.ptm("spin")), [$("circle", ke({
    class: e.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: e.fill,
    "stroke-width": e.strokeWidth,
    strokeMiterlimit: "10"
  }, e.ptm("circle")), null, 16, xt)], 16))], 16);
}
tt.render = $t;
const Ct = { key: 0 }, Et = /* @__PURE__ */ me({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(e) {
    const i = e, o = oe(() => i.state.deletion_job === null || ["dead", "cancelled"].includes(i.state.deletion_job?.status || ""));
    return (_, d) => e.state.deleting_at ? (n(), r("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: d[1] || (d[1] = Ce(() => {
      }, ["stop"])),
      onKeydown: d[2] || (d[2] = Ce(() => {
      }, ["stop"]))
    }, [
      o.value ? (n(), r(se, { key: 0 }, [
        $("span", null, [
          d[3] || (d[3] = re("Deletion failed", -1)),
          e.state.deletion_job?.last_error ? (n(), r("span", Ct, ": " + N(e.state.deletion_job.last_error), 1)) : f("", !0)
        ]),
        q(l(F), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: d[0] || (d[0] = Ce((u) => _.$emit("retry"), ["stop"]))
        })
      ], 64)) : (n(), r(se, { key: 1 }, [
        q(l(tt), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        d[4] || (d[4] = $("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : f("", !0);
  }
});
function nt(e, i, o, _) {
  const d = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map();
  function C(I, y) {
    const c = e.value.find((O) => i(O) === I), s = u.get(I), m = y?.job_id || s?.state.deletion_job_id || c?.deletion_job_id, j = s ? s.state.deletion_job_id : c?.deleting_at ? c.deletion_job_id : void 0;
    if ((s || c?.deleting_at) && m === j || m && s?.superseded.has(m)) return;
    const w = {
      deleting_at: s?.state.deleting_at || c?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: m
    }, R = new Set(s?.superseded);
    for (const O of [s?.state.deletion_job_id, c?.deletion_job_id])
      O && O !== m && R.add(O);
    u.set(I, { state: w, superseded: R }), c && (Object.assign(c, w), c.deletion_job = void 0);
  }
  const P = fe(() => e.value, (I, y = []) => {
    const c = I.filter((s) => !d.has(i(s)));
    for (const s of y)
      d.has(i(s)) || c.some((m) => i(m) === i(s)) || (o?.(i(s)), s.deleting_at && _?.(i(s)));
    if (c.length !== I.length) {
      e.value = c;
      return;
    }
    for (const s of I) {
      s.deleting_at && s.deletion_job === void 0 && !y.includes(s) && (s.deletion_job = null);
      const m = u.get(i(s));
      if (m) {
        const w = s.deletion_job_id;
        s.deleting_at && w && w !== m.state.deletion_job_id && !m.superseded.has(w) && (m.state.deletion_job_id && m.superseded.add(m.state.deletion_job_id), m.state.deletion_job_id = w), w !== m.state.deletion_job_id && (s.deletion_job = void 0), Object.assign(s, m.state);
      }
      const j = y.find((w) => i(w) === i(s));
      s.deletion_job === void 0 && j?.deletion_job_id === s.deletion_job_id && (s.deletion_job = j?.deletion_job);
    }
  }, { immediate: !0 }), T = Xe("@message", (I) => {
    const y = gt(I);
    if (!y) return;
    const c = e.value.find((s) => i(s) === y.component_id);
    y.event === "component.deleted" ? (c && !d.has(y.component_id) && (o?.(y.component_id), _?.(y.component_id)), d.add(y.component_id), u.delete(y.component_id), e.value = e.value.filter((s) => i(s) !== y.component_id)) : c && C(y.component_id, { job_id: y.deletion_job_id });
  });
  return pe(() => {
    P(), typeof T == "function" && T();
  }), { acceptDeletion: C };
}
var St = `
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
`, Dt = {
  root: function(i) {
    var o = i.props;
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
}, Lt = Ge.extend({
  name: "tag",
  style: St,
  classes: Dt
}), It = {
  name: "BaseTag",
  extends: Ye,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Lt,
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
function Mt(e, i, o) {
  return (i = At(i)) in e ? Object.defineProperty(e, i, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[i] = o, e;
}
function At(e) {
  var i = jt(e, "string");
  return Ee(i) == "symbol" ? i : i + "";
}
function jt(e, i) {
  if (Ee(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var _ = o.call(e, i);
    if (Ee(_) != "object") return _;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (i === "string" ? String : Number)(e);
}
var Me = {
  name: "Tag",
  extends: It,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return it(Mt({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Pt = ["data-p"];
function Rt(e, i, o, _, d, u) {
  return n(), r("span", ke({
    class: e.cx("root"),
    "data-p": u.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (n(), Y(ut(e.$slots.icon), ke({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (n(), r("span", ke({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : f("", !0), e.value != null || e.$slots.default ? Je(e.$slots, "default", {
    key: 2
  }, function() {
    return [$("span", ke({
      class: e.cx("label")
    }, e.ptm("label")), N(e.value), 17)];
  }) : f("", !0)], 16, Pt);
}
Me.render = Rt;
const zt = {
  key: 0,
  class: "kx-header-stats",
  "aria-label": "Knowledge statistics"
}, Ot = {
  key: 0,
  "aria-hidden": "true"
}, Nt = { class: "kx-header-stat" }, Tt = { class: "kx-header-stat-label" }, Ht = /* @__PURE__ */ me({
  __name: "KnowledgeStats",
  props: {
    items: {}
  },
  setup(e) {
    return (i, o) => e.items.length ? (n(), r("span", zt, [
      (n(!0), r(se, null, he(e.items, (_, d) => (n(), r(se, { key: d }, [
        d ? (n(), r("span", Ot, " · ")) : f("", !0),
        $("span", Nt, [
          _.icon ? (n(), Y(l(G), {
            key: 0,
            icon: _.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : f("", !0),
          $("span", Tt, N(_.value.toLocaleString()) + " " + N(_.label), 1)
        ])
      ], 64))), 128))
    ])) : f("", !0);
  }
}), qt = { class: "kx-wcmount" }, Kt = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Ut = /* @__PURE__ */ me({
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
    const o = e, _ = i, d = b(null), u = b(!1);
    let C = null, P = 0;
    const T = /* @__PURE__ */ new Set();
    function I(g) {
      g.composedPath()[0] === C && (g.stopPropagation(), _("change", g.detail));
    }
    function y(g) {
      return g.composedPath()[0] !== C ? !1 : (g.stopPropagation(), !0);
    }
    function c(g) {
      y(g) && _("select", g.detail);
    }
    function s(g) {
      y(g) && _("created", g.detail);
    }
    function m(g) {
      y(g) && _("close", g.detail);
    }
    function j(g) {
      y(g) && _("error", g.detail);
    }
    function w(g) {
      if (typeof g == "string") return g;
      try {
        return JSON.stringify(g ?? {});
      } catch {
        return null;
      }
    }
    function R() {
      if (!C) return;
      const g = w(o.config);
      if (g !== null && C.setAttribute("config", g), o.schema !== void 0 && o.schema !== null) {
        const H = w(o.schema);
        H !== null && C.setAttribute("schema", H);
      }
      if (o.meta !== void 0 && o.meta !== null) {
        const H = w(o.meta);
        H !== null && C.setAttribute("meta", H);
      }
      o.provider && C.setAttribute("provider", o.provider), o.label && C.setAttribute("label", o.label);
      const B = o.attrs || {};
      for (const H of [...T])
        (!(H in B) || B[H] == null) && (C.removeAttribute(H), T.delete(H));
      for (const [H, U] of Object.entries(B)) {
        if (U == null) continue;
        const Q = typeof U == "object" ? w(U) : String(U);
        Q !== null && (C.setAttribute(H, Q), T.add(H));
      }
    }
    function O(g = C) {
      g && (g.removeEventListener("config-changed", I), g.removeEventListener("change", I), g.removeEventListener("select", c), g.removeEventListener("created", s), g.removeEventListener("close", m), g.removeEventListener("error", j), g === C && (C = null), T.clear());
    }
    async function V(g) {
      if (!customElements.get(g))
        try {
          await Ne(g, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function A() {
      const g = ++P, B = d.value, H = o.tag;
      if (u.value = !1, !!B && (O(), B.innerHTML = "", !!H))
        try {
          if (await V(H), g !== P || d.value !== B || o.tag !== H) return;
          const U = document.createElement(H);
          U.classList.add("kx-wcmount-surface"), C = U, R(), U.addEventListener("config-changed", I), U.addEventListener("change", I), U.addEventListener("select", c), U.addEventListener("created", s), U.addEventListener("close", m), U.addEventListener("error", j), U.style.display = "block", B.appendChild(U), u.value = !customElements.get(H);
        } catch {
          g === P && (u.value = !0);
        }
    }
    async function W() {
      u.value = !1, await De(), await A();
    }
    return Oe(A), fe(() => o.tag, A), fe(() => [o.config, o.schema, o.meta, o.provider, o.label, o.attrs], R, { deep: !0 }), pe(() => {
      P += 1, O();
    }), (g, B) => (n(), r("div", qt, [
      u.value ? (n(), r("div", Kt, [
        B[0] || (B[0] = $("span", null, "This setup panel couldn’t load.", -1)),
        $("button", {
          type: "button",
          onClick: W
        }, "Try again")
      ])) : (n(), r("div", {
        key: 1,
        ref_key: "host",
        ref: d
      }, null, 512))
    ]));
  }
});
function Ae() {
  let e = 0;
  return () => {
    const i = ++e;
    return () => i === e;
  };
}
const Bt = ["aria-label"], Vt = { class: "kx-field-lbl" }, Wt = { class: "kx-2p-r-note" }, Ft = ["datetime"], Gt = { key: 1 }, Yt = { class: "kx-drive-actions" }, Jt = {
  key: 0,
  role: "status"
}, Zt = {
  key: 1,
  role: "status"
}, Qt = {
  key: 2,
  role: "alert",
  class: "kx-err inline"
}, Xt = {
  key: 3,
  class: "kx-err inline"
}, en = {
  key: 4,
  class: "kx-2p-r-note"
}, tn = {
  key: 5,
  class: "kx-2p-r-note"
}, nn = ["href"], an = {
  key: 0,
  role: "status"
}, on = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, sn = {
  key: 2,
  class: "kx-drive-failures"
}, ln = ["href"], rn = { key: 0 }, un = {
  key: 1,
  class: "kx-err inline"
}, cn = { key: 2 }, dn = {
  key: 3,
  class: "kx-2p-r-note"
}, vn = /* @__PURE__ */ me({
  __name: "DriveSyncActivity",
  props: {
    sync: {}
  },
  setup(e) {
    const i = e, o = oe(() => `/api/v1/automations/${encodeURIComponent(i.sync.id)}`), _ = b(i.sync.drive_status), d = oe(() => _.value?.drives?.find((v) => v.source_kind === "collection")), u = oe(() => d.value?.last_round_at), C = oe(() => _.value?.delivery_failures?.count || 0), P = oe(() => _.value?.delivery_failures?.last_error), T = oe(() => !i.sync.deleting_at && ((i.sync.access_level || 0) & 2) !== 0 && !!d.value?.drive_key && d.value.enabled !== !1), I = oe(() => ((i.sync.access_level || 0) & 8) !== 0), y = b(!1), c = b(""), s = b(""), m = b(!1), j = b(!1), w = b(!1), R = Ae();
    let O = "", V = !1;
    async function A() {
      const v = R();
      y.value = !0, c.value = "";
      try {
        const { data: h } = await Z.get(`${o.value}/status`);
        if (!h.success) throw new Error(J({ response: { data: h } }, "Could not refresh sync status"));
        v() && (_.value = h);
      } catch (h) {
        v() && (c.value = J(h, "Could not refresh sync status"));
      } finally {
        v() && (y.value = !1);
      }
    }
    async function W() {
      const v = d.value;
      if (!(!v || !T.value || w.value)) {
        O ||= crypto.randomUUID(), w.value = !0, j.value = !1, s.value = "";
        try {
          const { data: h } = await Z.post(`${o.value}/control`, {
            control: "run_now",
            drive_key: v.drive_key,
            request_id: O
          });
          if (V) return;
          if (!h.success) throw new Error(J({ response: { data: h } }, "Could not start the sync"));
          if (h.state !== "succeeded" && h.state !== "pending") throw new Error("Sync request was not accepted");
          m.value = h.state === "pending", j.value = !m.value, j.value && (O = ""), await A();
        } catch (h) {
          V || (s.value = J(h, "Could not start the sync"));
        } finally {
          V || (w.value = !1);
        }
      }
    }
    const g = b(!1), B = b([]), H = b(""), U = b(!1), Q = b(""), de = Ae(), ie = oe(() => B.value.filter((v) => v.state === "dead" || v.state === "failed" || v.state === "uncertain"));
    function ae(v) {
      return /^google:drive:([\w-]+)$/.exec(v)?.[1];
    }
    function D(v) {
      return `https://drive.google.com/open?id=${encodeURIComponent(v)}`;
    }
    function E(v) {
      return typeof v == "string" ? v : v?.message || "No reason recorded";
    }
    function z(v) {
      return v === "resolved" ? "Delivered" : v === "dead" || v === "failed" || v === "uncertain" ? "Failed" : "Pending";
    }
    function ne(v) {
      return { pending: "Pending", indexed: "Indexed", failed: "Failed", superseded: "Superseded" }[v];
    }
    function le(v) {
      return new Date(v).toLocaleString();
    }
    async function X(v = !1) {
      const h = de(), t = v ? H.value : "";
      v || (B.value = [], H.value = ""), U.value = !0, Q.value = "";
      try {
        const { data: a } = await Z.get(`${o.value}/history`, {
          params: { kind: "deliveries", page_size: 25, ...t ? { page_token: t } : {} }
        });
        if (!a.success) throw new Error(J({ response: { data: a } }, "Could not read file activity"));
        if (t && a.next_page_token === t) throw new Error("Delivery history repeated its page");
        if (!h()) return;
        const M = new Map(B.value.map((L) => [L.item_key, L]));
        for (const L of Array.isArray(a.entries) ? a.entries : [])
          ae(L.item_key) && !M.has(L.item_key) && M.set(L.item_key, L);
        B.value = [...M.values()], H.value = a.next_page_token || "";
      } catch (a) {
        h() && (Q.value = J(a, "Could not read file activity"));
      } finally {
        h() && (U.value = !1);
      }
    }
    function ve() {
      g.value = !g.value, g.value && X();
    }
    fe(() => i.sync.drive_status, (v) => {
      _.value = v;
    }), fe(() => u.value, (v, h) => {
      v !== h && (j.value = !1, g.value && X());
    });
    const S = et(i.sync.id, () => {
      A();
    });
    return pe(() => {
      V = !0, R(), de(), S?.();
    }), (v, h) => (n(), r("section", {
      class: "kx-drive-sync",
      "aria-label": e.sync.title || "Linked Drive folder"
    }, [
      $("h4", Vt, N(e.sync.title || "Linked Drive folder"), 1),
      $("p", Wt, [
        h[2] || (h[2] = re("Last sync ", -1)),
        u.value ? (n(), r("time", {
          key: 0,
          datetime: u.value
        }, N(le(u.value)), 9, Ft)) : (n(), r("span", Gt, "Never"))
      ]),
      $("div", Yt, [
        T.value ? (n(), Y(l(F), {
          key: 0,
          type: "button",
          size: "small",
          label: m.value ? "Check sync request" : "Sync now",
          loading: w.value,
          onClick: W
        }, null, 8, ["label", "loading"])) : f("", !0),
        q(l(F), {
          type: "button",
          size: "small",
          severity: "secondary",
          text: "",
          label: "Refresh status",
          disabled: y.value,
          onClick: A
        }, null, 8, ["disabled"])
      ]),
      m.value ? (n(), r("p", Jt, "Sync request pending.")) : j.value ? (n(), r("p", Zt, "Sync requested.")) : f("", !0),
      s.value || c.value ? (n(), r("p", Qt, N(s.value || c.value), 1)) : f("", !0),
      d.value?.last_error?.message ? (n(), r("p", Xt, N(d.value.last_error.message), 1)) : f("", !0),
      C.value ? (n(), r("p", en, N(C.value) + " failed file " + N(C.value === 1 ? "delivery" : "deliveries"), 1)) : f("", !0),
      P.value?.message && !ie.value.some((t) => g.value && t.item_key === P.value?.item_key) ? (n(), r("p", tn, [
        P.value.item_key && ae(P.value.item_key) ? (n(), r("a", {
          key: 0,
          href: D(ae(P.value.item_key)),
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Drive file " + N(ae(P.value.item_key)), 9, nn)) : f("", !0),
        re(" " + N(P.value.message), 1)
      ])) : f("", !0),
      I.value ? (n(), Y(l(F), {
        key: 6,
        type: "button",
        size: "small",
        severity: "secondary",
        text: "",
        label: g.value ? "Hide file activity" : "Show file activity",
        "aria-expanded": g.value,
        onClick: ve
      }, null, 8, ["label", "aria-expanded"])) : f("", !0),
      I.value && g.value ? (n(), r(se, { key: 7 }, [
        U.value ? (n(), r("p", an, "Loading file activity…")) : f("", !0),
        Q.value ? (n(), r("p", on, N(Q.value), 1)) : f("", !0),
        B.value.length ? (n(), r("ul", sn, [
          (n(!0), r(se, null, he(B.value, (t) => (n(), r("li", {
            key: t.item_key
          }, [
            $("a", {
              href: D(ae(t.item_key)),
              target: "_blank",
              rel: "noopener noreferrer"
            }, "Drive file " + N(ae(t.item_key)), 9, ln),
            $("p", null, "Delivery: " + N(z(t.state)), 1),
            t.indexing ? (n(), r("p", rn, "Indexing: " + N(ne(t.indexing.status)), 1)) : f("", !0),
            t.indexing?.reason ? (n(), r("p", un, N(t.indexing.reason), 1)) : t.state !== "resolved" ? (n(), r("p", cn, N(E(t.error)), 1)) : f("", !0)
          ]))), 128))
        ])) : !U.value && !Q.value ? (n(), r("p", dn, "No files on this delivery history page.")) : f("", !0),
        Q.value ? (n(), Y(l(F), {
          key: 4,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          label: "Retry file activity",
          onClick: h[0] || (h[0] = (t) => X())
        })) : H.value ? (n(), Y(l(F), {
          key: 5,
          type: "button",
          size: "small",
          severity: "secondary",
          outlined: "",
          label: "More delivery history",
          disabled: U.value,
          onClick: h[1] || (h[1] = (t) => X(!0))
        }, null, 8, ["disabled"])) : f("", !0)
      ], 64)) : f("", !0)
    ], 8, Bt));
  }
}), je = "kickside.google.source:drive_folder", Pe = "kickside.knowledge.sink:kb_upload", Re = "kickside.sync:sync", fn = {
  key: 0,
  class: "kx-form"
}, pn = {
  key: 0,
  role: "status",
  class: "kx-2p-r-note"
}, gn = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, yn = {
  key: 2,
  class: "kx-drive-actions"
}, Be = 20, mn = /* @__PURE__ */ me({
  __name: "DriveFolderSyncs",
  props: {
    kbId: {},
    linkedSource: {}
  },
  setup(e) {
    const i = e, o = b([]), _ = b(!1), d = b(""), u = b(!1);
    let C = 0, P = 0;
    async function T(y, c) {
      try {
        const { data: s } = await Z.get(
          `/api/v1/automations/${encodeURIComponent(y.id)}/config`
        );
        if (!s.success) throw new Error(J({ response: { data: s } }, "Could not read sync settings"));
        return s.config?.source?.port === je && s.config.sink?.port === Pe && s.config.sink.config?.kb_id === c;
      } catch (s) {
        const m = s?.response?.status;
        if (m === 403 || m === 404) return !1;
        throw s;
      }
    }
    async function I(y = !1) {
      if (y && _.value) return;
      const c = ++P, s = i.kbId, m = y ? C : 0;
      y || (o.value = [], u.value = !1), _.value = !0, d.value = "";
      try {
        const { data: j } = await Z.get("/api/v1/automations", {
          params: { parent_id: s, limit: Be, offset: m }
        });
        if (c !== P) return;
        if (!j.success) throw new Error(J({ response: { data: j } }, "Could not list Drive syncs"));
        const w = Array.isArray(j.automations) ? j.automations : [], R = w.filter((A) => A.type === Re && !A.deleting_at && !A.availability), O = await Promise.all(R.map((A) => T(A, s)));
        if (c !== P) return;
        const V = new Map(o.value.map((A) => [A.id, A]));
        for (const [A, W] of R.entries())
          O[A] && V.set(W.id, W);
        o.value = [...V.values()], C = m + w.length, u.value = w.length === Be;
      } catch (j) {
        c === P && (d.value = J(j, "Could not list Drive syncs"));
      } finally {
        c === P && (_.value = !1);
      }
    }
    return nt(o, (y) => y.id, void 0, () => {
      I();
    }), fe(() => [i.kbId, i.linkedSource], () => {
      I();
    }, { immediate: !0 }), pe(() => {
      P += 1;
    }), (y, c) => o.value.length || _.value || d.value || u.value ? (n(), r("div", fn, [
      (n(!0), r(se, null, he(o.value, (s) => (n(), Y(vn, {
        key: s.id,
        sync: s
      }, null, 8, ["sync"]))), 128)),
      _.value ? (n(), r("p", pn, "Loading linked Google Drive sources…")) : f("", !0),
      d.value ? (n(), r("p", gn, N(d.value), 1)) : f("", !0),
      u.value || d.value ? (n(), r("div", yn, [
        d.value ? (n(), Y(l(F), {
          key: 0,
          type: "button",
          label: "Try again",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: c[0] || (c[0] = (s) => I())
        })) : (n(), Y(l(F), {
          key: 1,
          type: "button",
          label: "More linked Google Drive sources",
          severity: "secondary",
          size: "small",
          outlined: "",
          disabled: _.value,
          onClick: c[1] || (c[1] = (s) => I(!0))
        }, null, 8, ["disabled"]))
      ])) : f("", !0)
    ])) : f("", !0);
  }
}), kn = {
  key: 0,
  class: "kx-form kx-drive-source",
  "aria-label": "Google Drive source"
}, hn = {
  key: 0,
  role: "status"
}, bn = ["inert"], _n = {
  key: 1,
  class: "kx-drive-link"
}, wn = { class: "kx-drive-actions" }, xn = ["disabled"], $n = {
  key: 0,
  class: "kx-2p-r-note",
  role: "status"
}, Cn = {
  key: 2,
  role: "alert",
  class: "kx-err inline"
}, En = {
  key: 0,
  class: "kx-drive-actions"
}, Sn = { class: "kx-drive-actions" }, Dn = {
  key: 0,
  role: "status"
}, Ln = {
  key: 1,
  role: "alert",
  class: "kx-err inline"
}, In = {
  key: 2,
  class: "kx-2p-r-note"
}, Mn = {
  key: 3,
  class: "kx-drive-folders"
}, An = { class: "kx-drive-actions" }, jn = {
  key: 4,
  class: "kx-2p-r-note"
}, Pn = /* @__PURE__ */ me({
  __name: "DriveFolderSource",
  props: {
    kbId: {}
  },
  setup(e) {
    const i = e, o = oe(() => `/api/v1/knowledge/${encodeURIComponent(i.kbId)}/drive-folders`), _ = b(""), d = b(""), u = b([]), C = oe(() => u.value.at(-1)), P = b(), T = b([]), I = b(), y = b(!1), c = b(!1), s = b(""), m = b(""), j = b(""), w = b(""), R = b(!1), O = b(), V = b(!1);
    let A = 0, W;
    Oe(async () => {
      try {
        const { data: D } = await Z.get(o.value);
        D.available && D.actor_id && (_.value = D.actor_id, V.value = D.link_available === !0);
      } catch {
      }
    }), pe(() => {
      A += 1;
    });
    function g() {
      A += 1, P.value = void 0, T.value = [], I.value = void 0, y.value = !1, s.value = "", m.value = "", W = void 0;
    }
    function B(D) {
      const E = D?.connection_id, z = typeof E == "string" ? E : "";
      c.value || z === d.value || (d.value = z, u.value = [], g(), w.value = "", O.value = void 0);
    }
    async function H(D = !1) {
      const E = C.value;
      if (!E || !d.value || y.value) return;
      const z = ++A;
      y.value = !0, s.value = "";
      try {
        const { data: ne } = await Z.post(o.value, {
          connection_id: d.value,
          action: E.action,
          drive_id: E.drive_id,
          parent_id: E.parent_id,
          cursor: D ? I.value : void 0
        });
        if (z !== A) return;
        if (!ne.success) throw new Error(ne.error || "Could not load Drive folders");
        P.value = ne.parent;
        const le = new Map((D ? T.value : []).map((X) => [X.id, X]));
        for (const X of Array.isArray(ne.items) ? ne.items : []) le.set(X.id, X);
        T.value = [...le.values()], I.value = ne.next_cursor;
      } catch (ne) {
        z === A && (s.value = J(ne, "Could not load Drive folders"));
      } finally {
        z === A && (y.value = !1);
      }
    }
    function U(D) {
      c.value || (g(), D ? u.value.push(D) : u.value.pop(), H());
    }
    function Q(D) {
      C.value?.action === "list_shared_drives" ? U({ action: "list_folders", label: D.name, drive_id: D.id }) : U({ action: "list_folders", label: D.name, drive_id: C.value?.drive_id, parent_id: D.id });
    }
    async function de() {
      const D = P.value;
      if (c.value || y.value || !D || !d.value) return;
      W ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() };
      const E = A;
      c.value = !0, m.value = "";
      try {
        const { data: z } = await Z.post("/api/v1/automations/selected", {
          ...W,
          principal: { kind: "user", id: _.value },
          type: Re,
          parent_id: i.kbId,
          input: {
            title: `Google Drive · ${D.name}`,
            enabled: !0,
            reconcile: !0,
            trigger: {
              v: 2,
              source: je,
              backfill: "all",
              schedule: { type: "interval", expression: "15m" },
              config: { connection_id: d.value, folder_id: D.id, propagate_removals: !0 }
            },
            sink_port: Pe,
            sink_config: { kb_id: i.kbId },
            transform: { kind: "none" }
          }
        });
        if (E !== A) return;
        if (!z.success || z.id !== W.component_id)
          throw new Error(J({ response: { data: z } }, "Could not confirm the Drive folder link"));
        j.value = D.name, W = void 0;
      } catch (z) {
        E === A && (m.value = J(z, "Could not link the Drive folder"));
      } finally {
        E === A && (c.value = !1);
      }
    }
    async function ie() {
      const D = w.value.trim();
      if (!(R.value || c.value || !d.value || !D)) {
        R.value = !0, m.value = "", O.value = void 0, W = void 0;
        try {
          const { data: E } = await Z.post(
            `/api/v1/knowledge/${encodeURIComponent(i.kbId)}/drive-items`,
            { connection_id: d.value, value: D }
          ), z = E.item;
          if (!E.success || !z || z.kind !== "folder" && z.kind !== "file" || !z.id || !z.name || !z.source_url)
            throw new Error(E.error || "Could not find that Drive item");
          O.value = z;
        } catch (E) {
          m.value = J(E, "Could not find that Drive item. Check the link and this connection’s access.");
        } finally {
          R.value = !1;
        }
      }
    }
    async function ae() {
      const D = O.value;
      if (!(c.value || R.value || !D || !d.value)) {
        W ||= { component_id: crypto.randomUUID(), request_id: crypto.randomUUID() }, c.value = !0, m.value = "";
        try {
          const E = D.kind === "file" ? { connection_id: d.value, file_id: D.id, source_url: D.source_url } : { connection_id: d.value, folder_id: D.id }, { data: z } = await Z.post("/api/v1/automations/selected", {
            ...W,
            principal: { kind: "user", id: _.value },
            type: Re,
            parent_id: i.kbId,
            input: {
              title: `Google Drive · ${D.name}`,
              enabled: !0,
              reconcile: !0,
              trigger: {
                v: 2,
                source: je,
                backfill: "all",
                schedule: { type: "interval", expression: "15m" },
                config: E
              },
              sink_port: Pe,
              sink_config: { kb_id: i.kbId },
              transform: { kind: "none" }
            }
          });
          if (!z.success || z.id !== W.component_id)
            throw new Error(J({ response: { data: z } }, "Could not confirm the Drive link"));
          j.value = D.name, O.value = void 0, w.value = "", W = void 0;
        } catch (E) {
          m.value = J(E, `Could not link the Drive ${D.kind}`);
        } finally {
          c.value = !1;
        }
      }
    }
    return (D, E) => _.value ? (n(), r("section", kn, [
      E[6] || (E[6] = $("h3", { class: "kx-field-lbl" }, "Google Drive source", -1)),
      q(mn, {
        "kb-id": e.kbId,
        "linked-source": j.value
      }, null, 8, ["kb-id", "linked-source"]),
      j.value ? (n(), r("p", hn, N(j.value) + " is linked. File changes sync every 15 minutes. A separate reconciliation checks for missing files. Manage the sync in Automations. ", 1)) : f("", !0),
      $("div", {
        inert: c.value || R.value
      }, [
        q(Ut, {
          tag: "wc-connection-picker",
          provider: "google",
          label: "Google Drive connection",
          config: { connection_id: d.value },
          attrs: { "reply-only": "false" },
          onChange: B
        }, null, 8, ["config"])
      ], 8, bn),
      d.value && V.value ? (n(), r("div", _n, [
        E[5] || (E[5] = $("label", {
          class: "kx-field-lbl",
          for: "drive-link"
        }, "Paste a Google Drive folder or file link", -1)),
        $("div", wn, [
          Ze($("input", {
            id: "drive-link",
            "onUpdate:modelValue": E[0] || (E[0] = (z) => w.value = z),
            type: "url",
            inputmode: "url",
            placeholder: "Google Drive link or ID",
            disabled: c.value || R.value,
            onKeyup: ct(ie, ["enter"])
          }, null, 40, xn), [
            [Qe, w.value]
          ]),
          q(l(F), {
            type: "button",
            label: "Check link",
            size: "small",
            outlined: "",
            loading: R.value,
            disabled: !w.value.trim() || c.value,
            onClick: ie
          }, null, 8, ["loading", "disabled"])
        ]),
        O.value ? (n(), r("p", $n, [
          re(N(O.value.kind === "file" ? "File" : "Folder") + " found: ", 1),
          $("strong", null, N(O.value.name), 1),
          q(l(F), {
            type: "button",
            label: `Link this ${O.value.kind}`,
            size: "small",
            loading: c.value,
            disabled: R.value,
            onClick: ae
          }, null, 8, ["label", "loading", "disabled"])
        ])) : f("", !0)
      ])) : f("", !0),
      m.value ? (n(), r("p", Cn, N(m.value), 1)) : f("", !0),
      $("template", null, [
        d.value && !C.value ? (n(), r("div", En, [
          q(l(F), {
            type: "button",
            label: "My Drive",
            size: "small",
            outlined: "",
            onClick: E[1] || (E[1] = (z) => U({ action: "list_folders", label: "My Drive" }))
          }),
          q(l(F), {
            type: "button",
            label: "Shared drives",
            size: "small",
            outlined: "",
            onClick: E[2] || (E[2] = (z) => U({ action: "list_shared_drives", label: "Shared drives" }))
          })
        ])) : f("", !0),
        C.value ? (n(), r(se, { key: 1 }, [
          $("div", Sn, [
            q(l(F), {
              type: "button",
              label: "Back",
              severity: "secondary",
              size: "small",
              text: "",
              disabled: c.value,
              onClick: E[3] || (E[3] = (z) => U())
            }, null, 8, ["disabled"]),
            $("span", null, N(C.value.label), 1)
          ]),
          y.value ? (n(), r("p", Dn, "Loading Drive folders…")) : f("", !0),
          s.value ? (n(), r("p", Ln, N(s.value), 1)) : !y.value && !T.value.length && !I.value ? (n(), r("p", In, N(C.value.action === "list_shared_drives" ? "No shared drives found." : "No subfolders found."), 1)) : f("", !0),
          T.value.length ? (n(), r("ul", Mn, [
            (n(!0), r(se, null, he(T.value, (z) => (n(), r("li", {
              key: z.id
            }, [
              q(l(F), {
                type: "button",
                label: z.name,
                size: "small",
                text: "",
                disabled: c.value,
                onClick: (ne) => Q(z)
              }, null, 8, ["label", "disabled", "onClick"])
            ]))), 128))
          ])) : f("", !0),
          $("div", An, [
            s.value || I.value ? (n(), Y(l(F), {
              key: 0,
              type: "button",
              label: s.value ? "Try again" : "Load more",
              size: "small",
              outlined: "",
              disabled: y.value || c.value,
              onClick: E[4] || (E[4] = (z) => H(!!I.value))
            }, null, 8, ["label", "disabled"])) : f("", !0),
            P.value ? (n(), Y(l(F), {
              key: 1,
              type: "button",
              label: m.value ? "Retry linking folder" : "Link this folder",
              size: "small",
              loading: c.value,
              disabled: y.value,
              onClick: de
            }, null, 8, ["label", "loading", "disabled"])) : f("", !0)
          ]),
          P.value ? (n(), r("p", jn, "File changes directly in this folder sync every 15 minutes. A separate reconciliation also checks for missing files.")) : f("", !0)
        ], 64)) : f("", !0)
      ])
    ])) : f("", !0);
  }
}), Rn = 2e3;
function Ve(e) {
  const i = e.margin ?? 8, o = e.gap ?? 4, _ = Math.max(0, e.viewportWidth), d = Math.max(0, e.viewportHeight), u = Math.max(0, _ - i * 2), C = Math.min(Math.max(0, e.requestedWidth), u), P = e.align === "right" ? e.anchor.right - C : e.anchor.left, T = Math.max(i, Math.min(P, _ - i - C)), I = Math.max(0, d - e.anchor.bottom - o - i), y = Math.max(0, e.anchor.top - o - i), c = I < e.requestedMaxHeight && y > I ? "above" : "below", s = c === "above" ? y : I, m = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), s)), j = Math.min(Math.max(0, e.panelHeight ?? m), m), w = c === "above" ? e.anchor.top - o - j : e.anchor.bottom + o, R = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(T - R.left),
    width: Math.round(C),
    maxHeight: m,
    side: c,
    top: Math.round(w - R.top)
  };
}
const zn = /* @__PURE__ */ me({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Rn }
  },
  emits: ["update:open"],
  setup(e, { emit: i }) {
    const o = e, _ = i, d = b(null), u = b({ position: "fixed", visibility: "hidden" });
    function C() {
      const w = o.anchor, R = d.value;
      if (!w || !R) return;
      const O = w.getBoundingClientRect(), V = o.width === "anchor" ? Math.max(o.minWidth, O.width) : Math.max(o.minWidth, o.width), A = {
        anchor: O,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: V,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, W = Ve(A);
      Object.assign(R.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${W.width}px`,
        maxHeight: `${W.maxHeight}px`,
        visibility: "hidden"
      });
      const g = R.getBoundingClientRect(), B = Ve({
        ...A,
        containingBlockOrigin: { left: g.left, top: g.top },
        panelHeight: g.height
      }), H = {
        position: "fixed",
        left: `${B.left}px`,
        top: `${B.top}px`,
        width: `${B.width}px`,
        maxHeight: `${B.maxHeight}px`,
        "--anchored-panel-available-height": `${B.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      u.value = H;
    }
    let P = null, T = !1;
    function I() {
      T || !o.open || (T = !0, requestAnimationFrame(() => {
        T = !1, o.open && C();
      }));
    }
    function y() {
      typeof ResizeObserver > "u" || (P = new ResizeObserver(I), d.value && P.observe(d.value), o.anchor && P.observe(o.anchor));
    }
    function c() {
      P?.disconnect(), P = null, T = !1;
    }
    fe(() => o.open, async (w) => {
      c(), w && (u.value = { position: "fixed", visibility: "hidden" }, await De(), C(), y());
    }, { immediate: !0 });
    function s(w) {
      if (!o.open) return;
      const R = w.composedPath();
      d.value && R.includes(d.value) || o.anchor && R.includes(o.anchor) || _("update:open", !1);
    }
    function m(w) {
      !o.open || w.key !== "Escape" || (w.preventDefault(), w.stopImmediatePropagation(), _("update:open", !1));
    }
    function j() {
      o.open && C();
    }
    return document.addEventListener("click", s), document.addEventListener("keydown", m, !0), window.addEventListener("resize", j), window.addEventListener("scroll", j, !0), pe(() => {
      c(), document.removeEventListener("click", s), document.removeEventListener("keydown", m, !0), window.removeEventListener("resize", j), window.removeEventListener("scroll", j, !0);
    }), (w, R) => e.open ? (n(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: d,
      class: "anchored-panel",
      style: dt(u.value)
    }, [
      Je(w.$slots, "default")
    ], 4)) : f("", !0);
  }
}), Te = {
  document_count: "integer",
  embedding_count: "integer",
  claim_count: "integer"
}, We = Object.keys(Te), ze = [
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
function Le(e, i) {
  const o = { ...e, stat_items: i?.stat_items };
  for (const _ of ze) {
    const d = i?.[_];
    d === void 0 ? delete o[_] : o[_] = d;
  }
  return o;
}
const Fe = "No knowledge engine installed. Install a KB engine to create and browse knowledge bases.";
function On({ detail: e }) {
  const i = b(!1), o = b(""), _ = b(""), d = b(!1), u = b(""), C = b([]), P = b(""), T = b([]), I = b([]), y = b("");
  let c = !0;
  const s = Ae();
  let m = !1, j = !1, w = 0, R = !1;
  const O = /* @__PURE__ */ new Set(), V = oe(() => {
    const t = P.value.trim().toLowerCase();
    return t ? C.value.filter(
      (a) => (a.name || "").toLowerCase().includes(t) || (a.description || "").toLowerCase().includes(t)
    ) : C.value;
  });
  function A(t) {
    const a = t.toLowerCase();
    return a.includes("no implementation") || a.includes("no engine") || a.includes("contract unavailable") || a.includes("not found") && a.includes("binding");
  }
  async function W() {
    if (!c) return !1;
    const t = s();
    w++, i.value = !0, o.value = "", _.value = "", u.value = "";
    try {
      const { data: a } = await Z.get("/api/v1/knowledge/list");
      if (!a?.success) {
        const M = a?.error || "failed to load knowledge bases";
        if (A(M))
          return t() && c && (u.value = Fe), !1;
        throw new Error(M);
      }
      return t() && c && (C.value = a.items || [], d.value = !0), !0;
    } catch (a) {
      const M = J(a, "could not load knowledge bases");
      return t() && c && (A(M) ? u.value = Fe : _.value = M), !1;
    } finally {
      t() && (i.value = !1, c && j && !m && v(), O.size && ve());
    }
  }
  async function g() {
    try {
      const { data: t } = await Z.get("/api/v1/knowledge/models");
      T.value = t?.success ? t.models || [] : [];
    } catch {
      T.value = [];
    }
  }
  async function B() {
    try {
      const { data: t } = await Z.get("/api/v1/knowledge/engines");
      I.value = t?.success ? t.engines || [] : [];
    } catch {
      I.value = [];
    }
  }
  function H(t) {
    return I.value.find((a) => a.kb_type === t);
  }
  async function U() {
    y.value = "";
    try {
      const [t, a] = await Promise.all([
        Z.get("/api/v1/knowledge/engines"),
        Z.get("/api/v1/knowledge/models")
      ]);
      if (!t.data?.success) throw new Error(t.data?.error || "Could not load knowledge engines.");
      if (!a.data?.success) throw new Error(a.data?.error || "Could not load embedding models.");
      I.value = t.data.engines || [], T.value = a.data.models || [];
    } catch (t) {
      I.value = [], T.value = [], y.value = J(t, "Could not load knowledge engines.");
    }
  }
  function Q(t) {
    return !!t && typeof t == "object" && !Array.isArray(t);
  }
  function de(t) {
    if (Q(t)) return t;
    if (!(typeof t != "string" || !t))
      try {
        const a = JSON.parse(t);
        return Q(a) ? a : void 0;
      } catch {
        return;
      }
  }
  function ie(t, a) {
    if (!a) return;
    let M = t;
    for (const L of a.split(".")) {
      if (!Q(M)) return;
      M = M[L];
    }
    return M;
  }
  function ae(t, a) {
    if (!Array.isArray(a)) return [];
    const M = [];
    for (const L of a) {
      const ee = ie(t, L.path), K = typeof ee == "number" ? ee : Number(ee || 0);
      K < (L.min ?? 0) || M.push({ icon: L.icon, value: K, label: String(K === 1 ? L.singular : L.plural) });
    }
    return M;
  }
  function D(t, a) {
    return Object.prototype.hasOwnProperty.call(t, a);
  }
  function E(t, a) {
    return We.some((M) => D(t, M)) ? !0 : Array.isArray(a) ? a.some((M) => {
      const L = M.path || "";
      return L !== "" && D(t, L.split(".")[0]);
    }) : !1;
  }
  function z(t, a, M) {
    const L = String(a.kb_type || M || ""), ee = H(L), K = {
      kb_type: L || M,
      badge: ee?.badge
    };
    for (const ge of We) {
      const ye = a[ge];
      D(a, ge) && typeof ye == "number" && (K[ge] = ye);
    }
    return (E(a, ee?.stats_spec) || D(a, "kb_type")) && (K.stat_items = ae({ ...t, ...a }, ee?.stats_spec)), K;
  }
  function ne(t, a, M = []) {
    const L = {};
    typeof a.title == "string" && (L.name = a.title), typeof a.comment == "string" && (L.description = a.comment), typeof a.icon == "string" && (L.icon = a.icon), typeof a.status == "string" && (L.status = a.status), typeof a.auto_summary == "string" && (L.auto_summary = a.auto_summary), typeof a.auto_description == "string" && (L.auto_description = a.auto_description), typeof a.kb_type == "string" && (L.kb_type = a.kb_type), t.stats_from_store || Object.assign(L, z(t, a, L.kb_type || t.kb_type));
    const ee = { ...t, ...L };
    for (const K of M) {
      const ge = K === "title" ? "name" : K;
      t.stats_from_store && ze.some((ye) => ye === ge) || delete ee[ge];
    }
    return ee;
  }
  const le = b(null);
  function X(t, a) {
    const M = de(a.meta) || {}, L = a.deleted || [], ee = C.value.find((K) => K.id === t && K.stats_from_store) || (e.value?.id === t ? e.value : void 0);
    ee?.stats_from_store && (ze.some((K) => D(M, K) || L.includes(K)) || E(M, H(ee.kb_type || "")?.stats_spec)) && (O.add(t), ve()), C.value = C.value.map((K) => K.id === t ? ne(K, M, L) : K), e.value?.id === t && (e.value = ne(e.value, M, L));
  }
  async function ve() {
    if (!(R || i.value || !c || !O.size)) {
      R = !0;
      try {
        for (await Promise.resolve(); c && !i.value && O.size; ) {
          const t = [...O].slice(0, 100);
          for (const K of t) O.delete(K);
          const a = w, { data: M } = await Z.get(`/api/v1/knowledge/list?ids=${t.map(encodeURIComponent).join(",")}`);
          if (!c) return;
          if (a !== w) {
            for (const K of t) O.add(K);
            continue;
          }
          if (!M?.success) continue;
          const L = new Map(
            (M.items || []).map((K) => [K.id, K])
          ), ee = new Set(t);
          C.value = C.value.map((K) => K.stats_from_store && ee.has(K.id) ? Le(K, L.get(K.id)) : K), e.value?.stats_from_store && ee.has(e.value.id) && (e.value = Le(e.value, L.get(e.value.id)));
        }
      } catch {
      } finally {
        R = !1, O.size && ve();
      }
    }
  }
  function S() {
    c = !1, j = !1, O.clear(), h?.(), le.value?.(), le.value = null;
  }
  async function v() {
    if (c) {
      if (m || i.value) {
        j = !0;
        return;
      }
      m = !0;
      try {
        do
          j = !1, await W();
        while (c && j);
      } finally {
        m = !1;
      }
    }
  }
  const h = Xe("@message", (t) => {
    const a = yt(t, void 0, Te);
    if (!a) return;
    const M = C.value.some((L) => L.id === a.component_id);
    (M || e.value?.id === a.component_id) && X(a.component_id, a), !M && typeof a.meta.kb_type == "string" && a.meta.kb_type && v();
  });
  return pe(S), {
    loading: i,
    error: o,
    catalogError: _,
    catalogLoaded: d,
    notice: u,
    kbs: C,
    query: P,
    filtered: V,
    models: T,
    engines: I,
    dialogLoadError: y,
    load: W,
    loadModels: g,
    loadEngines: B,
    engineFor: H,
    loadDialogCatalog: U,
    detailUnsub: le,
    applyComponentMetaEvent: X,
    clearComponentSubscriptions: S
  };
}
function Nn({ detail: e, detailUnsub: i, kbs: o, engines: _, engineFor: d, applyComponentMetaEvent: u, route: C, navigate: P, loadEngines: T }) {
  const I = b(!1), y = b(""), c = b(null);
  let s = null, m = 0, j = 0;
  const w = oe(() => e.value ? d(e.value.kb_type || "")?.manage_ui_id : void 0), R = oe(() => (e.value ? d(e.value.kb_type || "")?.manage_views : void 0) || []), O = oe(() => R.value.length > 1), V = b(""), A = b("");
  let W = !1, g = 0;
  function B() {
    const S = e.value?.kb_type;
    return S ? `kx:kb:detail-view:${S}` : null;
  }
  fe(R, (S) => {
    if (!S.length) {
      V.value = "";
      return;
    }
    const v = S.map((a) => a.id);
    let h = "";
    try {
      const a = B();
      h = a && localStorage.getItem(a) || "";
    } catch {
    }
    const t = v.includes(h) ? h : v[0];
    t !== V.value && (V.value = t);
  }, { immediate: !0 });
  function H() {
    const S = { kb_id: e.value?.id, route: A.value };
    return V.value && (S.view = V.value), JSON.stringify(S);
  }
  function U(S) {
    if (S !== V.value) {
      V.value = S;
      try {
        const v = B();
        v && localStorage.setItem(v, S);
      } catch {
      }
      try {
        s?.setAttribute("config", H());
      } catch {
      }
    }
  }
  function Q(S) {
    S.stopPropagation();
    const v = e.value?.id;
    if (!v || W) return;
    const h = typeof S.detail == "string" ? S.detail : S.detail?.path ?? S.detail?.route ?? "", t = String(h || "").replace(/^\/+/, "");
    A.value = t, D(t ? `${v}/${t}` : v);
  }
  function de(S) {
    S.stopPropagation();
  }
  function ie(S = !0) {
    S && j++, s && (s.removeEventListener("kb-changed", de), s.removeEventListener("navigate", Q), s.remove(), s = null);
  }
  async function ae() {
    const S = ++j;
    ie(!1);
    const v = w.value, h = c.value, t = e.value?.id;
    if (!v || !h || !t) return;
    try {
      await Ne(v, { timeoutMs: 8e3 });
    } catch {
    }
    if (S !== j || e.value?.id !== t || w.value !== v || c.value !== h) return;
    h.replaceChildren();
    const a = document.createElement(v);
    try {
      a.setAttribute("config", H());
    } catch {
    }
    a.addEventListener("kb-changed", de), a.addEventListener("navigate", Q), h.appendChild(a), s = a;
  }
  function D(S) {
    W || P(S);
  }
  function E(S, v) {
    return m === S && e.value?.id === v;
  }
  async function z(S, v = !0) {
    const h = ++m, t = S.id;
    e.value = { ...S }, i.value?.(), i.value = t ? et(t, (a) => u(t, a), Te) : null, y.value = "", I.value = !0, ie(), v && D(t);
    try {
      const { data: a } = await Z.get(`/api/v1/knowledge/${t}`);
      if (!E(h, t)) return;
      if (a?.success) {
        const M = { ...e.value, ...a };
        e.value = a.stats_from_store ? Le(M, a) : M;
      } else y.value = a?.error || "could not load knowledge base";
    } catch (a) {
      if (!E(h, t)) return;
      y.value = J(a, "could not load knowledge base");
    } finally {
      E(h, t) && (I.value = !1);
    }
    E(h, t) && (_.value.length || await T(), E(h, t) && (await De(), E(h, t) && await ae()));
  }
  async function ne() {
    const S = e.value?.id;
    if (!S) return;
    const v = ++m;
    y.value = "";
    try {
      const { data: h } = await Z.get(`/api/v1/knowledge/${S}`);
      if (!E(v, S)) return;
      if (h?.success) {
        const t = { ...e.value, ...h };
        e.value = h.stats_from_store ? Le(t, h) : t;
      } else y.value = h?.error || "could not load knowledge base";
    } catch (h) {
      if (!E(v, S)) return;
      y.value = J(h, "could not load knowledge base");
    }
    if (E(v, S) && (await De(), !!E(v, S)))
      try {
        s?.setAttribute("config", H());
      } catch {
      }
  }
  function le() {
    const S = e.value?.id;
    if (!S || !A.value) {
      X();
      return;
    }
    P({ path: S, back: { within: S } });
  }
  function X(S = !0) {
    m++, ie(), i.value?.(), i.value = null, e.value = null, A.value = "", S && D("");
  }
  async function ve(S) {
    const v = ++g, h = String(S || "").split("/").filter(Boolean), t = h[0] || "", a = h.slice(1).join("/");
    W = !0;
    try {
      if (v !== g) return;
      if (!t)
        e.value && X(!1);
      else if (e.value?.id !== t) {
        A.value = a;
        const M = o.value.find((L) => L.id === t);
        if (await z(M || { id: t }, !1), v !== g) return;
      } else if (a !== A.value) {
        A.value = a;
        try {
          s?.setAttribute("config", H());
        } catch {
        }
      }
    } finally {
      v === g && (W = !1);
    }
  }
  return fe(C, (S) => {
    ve(S);
  }), pe(() => {
    ie(), i.value?.(), i.value = null;
  }), {
    detailLoading: I,
    detailError: y,
    detailHost: c,
    detailManageTag: w,
    detailViews: R,
    detailHasViews: O,
    detailView: V,
    innerRoute: A,
    setDetailView: U,
    openDetail: z,
    refreshOpenDetail: ne,
    closeDetail: X,
    backDetail: le,
    applyRoute: ve,
    pushRoute: D,
    unmountDetailWc: ie
  };
}
const Tn = { class: "kx" }, Hn = { class: "kx-head" }, qn = { class: "kx-head-icon" }, Kn = { class: "kx-head-actions" }, Un = {
  key: 0,
  class: "kx-count"
}, Bn = { class: "kx-search" }, Vn = {
  key: 0,
  class: "kx-err"
}, Wn = {
  key: 1,
  class: "kx-err",
  role: "alert"
}, Fn = {
  key: 2,
  class: "kx-notice"
}, Gn = { class: "kx-body" }, Yn = {
  key: 0,
  class: "kx-loading"
}, Jn = {
  key: 2,
  class: "kx-empty"
}, Zn = { class: "kx-empty-ico" }, Qn = {
  key: 3,
  class: "kx-empty"
}, Xn = {
  key: 4,
  class: "kx-grid"
}, ea = {
  key: 1,
  class: "kx-sub",
  role: "status"
}, ta = { class: "kx-card-head" }, na = { class: "kx-ficon" }, aa = { class: "kx-card-id" }, oa = ["title", "aria-label", "disabled", "onClick"], sa = {
  key: 0,
  class: "kx-sub"
}, ia = {
  key: 1,
  class: "kx-card-meta"
}, la = { class: "kx-card-actions" }, ra = { class: "kx-card-desc" }, ua = {
  key: 2,
  class: "kx-stats"
}, ca = ["title", "aria-label"], da = { class: "kx-bar" }, va = { class: "kx-bar-l" }, fa = ["title"], pa = {
  key: 0,
  class: "kx-sub"
}, ga = { class: "kx-summary-pop-h" }, ya = {
  key: 0,
  class: "kx-summary-pop-sum"
}, ma = {
  key: 1,
  class: "kx-summary-pop-desc"
}, ka = { class: "kx-bar-r" }, ha = {
  key: 0,
  class: "kx-viewseg",
  role: "tablist",
  "aria-label": "View mode"
}, ba = ["aria-selected", "onClick"], _a = {
  key: 0,
  class: "kx-err"
}, wa = {
  key: 0,
  class: "kx-loading"
}, xa = {
  key: 1,
  class: "kx-detail-meta"
}, $a = {
  key: 0,
  class: "kx-detail-desc"
}, Ca = { class: "kx-stats" }, Ea = {
  key: 0,
  class: "kx-stat"
}, xe = 2, $e = 4, Se = 8, Sa = /* @__PURE__ */ me({
  __name: "knowledge",
  setup(e) {
    const i = (x) => (x ?? 0).toLocaleString();
    function o(x, k) {
      return ((x.access_level ?? 0) & k) !== 0;
    }
    function _(x) {
      return typeof x.access_level == "number" && !o(x, xe | $e | Se);
    }
    function d(x) {
      if (x === "neutral") return "secondary";
      if (x === "warning") return "warn";
      if (x === "info" || x === "success" || x === "danger") return x;
    }
    const u = b(null), C = On({ detail: u }), {
      loading: P,
      error: T,
      catalogError: I,
      catalogLoaded: y,
      notice: c,
      kbs: s,
      query: m,
      filtered: j,
      models: w,
      engines: R,
      dialogLoadError: O,
      load: V,
      loadEngines: A,
      engineFor: W,
      loadDialogCatalog: g,
      detailUnsub: B,
      applyComponentMetaEvent: H
    } = C, U = mt(), Q = kt(), de = Nn({
      detail: u,
      detailUnsub: B,
      kbs: s,
      engines: R,
      engineFor: W,
      applyComponentMetaEvent: H,
      route: oe(() => U.value.route),
      navigate: (x) => Q("navigate", x),
      loadEngines: A
    }), {
      detailLoading: ie,
      detailError: ae,
      detailHost: D,
      detailManageTag: E,
      detailViews: z,
      detailHasViews: ne,
      detailView: le,
      setDetailView: X,
      openDetail: ve,
      refreshOpenDetail: S,
      closeDetail: v,
      backDetail: h,
      applyRoute: t
    } = de;
    function a(x) {
      u.value ? ae.value = x : T.value = x;
    }
    const M = b(!1), L = b(null);
    async function ee() {
      L.value = null, await g(), M.value = !0;
    }
    async function K(x) {
      if (o(x, xe)) {
        T.value = "", ae.value = "", O.value = "", R.value.length || await A();
        try {
          const { data: k } = await Z.get(`/api/v1/knowledge/${x.id}`);
          if (!k?.success) throw new Error(k?.error || "could not load knowledge base settings");
          if (!o(k, xe)) {
            await V(), u.value?.id === x.id && (u.value = { ...u.value, access_level: k.access_level }), a("You no longer have permission to edit this knowledge base.");
            return;
          }
          L.value = {
            id: x.id,
            name: k.name ?? x.name,
            description: k.description ?? x.description,
            icon: k.icon ?? x.icon,
            kb_type: k.kb_type ?? x.kb_type,
            embedding_model: k.embedding_model,
            config: k.config && typeof k.config == "object" ? k.config : {}
          }, M.value = !0;
        } catch (k) {
          L.value = null, M.value = !1, a(J(k, "could not load knowledge base settings"));
        }
      }
    }
    async function ge() {
      M.value = !1;
      const x = u.value?.id;
      if (await V(), x && L.value && L.value.id === x)
        try {
          const { data: k } = await Z.get(`/api/v1/knowledge/${x}`);
          k?.success && u.value && u.value.id === x && (u.value = { ...u.value, ...k });
        } catch {
        }
      L.value = null;
    }
    async function ye(x) {
      if (!(!o(x, $e) || !await pt.confirm({
        header: "Delete knowledge base",
        message: `Delete “${x.name || "(untitled)"}”? This removes the knowledge base and all of its contents. This can't be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }))) {
        a(""), T.value = "";
        try {
          const { data: p } = await Z.delete(`/api/v1/knowledge/${x.id}`);
          if (!p?.success) throw new Error(p?.error || "delete failed");
          ot(x.id, p), u.value?.id === x.id && v(), await V();
        } catch (p) {
          a(J(p, "delete failed"));
        }
      }
    }
    const be = b(!1), Ie = b(null), _e = b(null);
    function He(x) {
      o(x, Se) && (Ie.value = x, be.value = !0);
    }
    function qe() {
      be.value = !1, Ie.value = null;
    }
    const we = b(!1), Ke = b(null);
    function Ue(x) {
      x.key === "Escape" && be.value && qe();
    }
    Oe(() => {
      window.addEventListener("keydown", Ue);
    }), pe(() => {
      window.removeEventListener("keydown", Ue);
    });
    async function at() {
      const x = Ie.value;
      if (!_e.value || !x) return;
      if (_e.value.innerHTML = "", !customElements.get("kickside-share"))
        try {
          await Ne("kickside-share", { timeoutMs: 8e3 });
        } catch {
        }
      const k = document.createElement("kickside-share");
      k.setAttribute("config", JSON.stringify({
        resource_id: x.id,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(x.id)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(x.id)}`,
        title: x.name || ""
      })), k.style.display = "block", k.addEventListener("close", qe), _e.value.appendChild(k);
    }
    fe([be, _e], async () => {
      be.value && _e.value && await at();
    }), lt(async () => {
      try {
        await Promise.all([V(), A(), S()]), !u.value && U.value.route && await t(U.value.route);
      } catch (x) {
        T.value = J(x, "host API unavailable");
      }
    });
    const { acceptDeletion: ot } = nt(s, (x) => x.id, (x) => {
      u.value?.id === x && v();
    }, V);
    return (x, k) => (n(), r("div", Tn, [
      u.value ? (n(), r(se, { key: 1 }, [
        $("div", da, [
          $("div", va, [
            $("button", {
              class: "kx-back",
              onClick: k[1] || (k[1] = (p) => l(h)())
            }, [
              q(l(G), {
                icon: "tabler:arrow-left",
                "aria-hidden": "true"
              }),
              k[15] || (k[15] = re(" Back", -1))
            ]),
            $("h1", {
              class: "kx-title",
              title: u.value.name || "(untitled)"
            }, N(u.value.name || "(untitled)"), 9, fa),
            _(u.value) ? (n(), r("span", pa, "Read only")) : f("", !0),
            u.value.badge ? (n(), Y(l(Me), {
              key: 1,
              severity: d(u.value.badge.tone),
              class: "kx-pill kx-tag-caps"
            }, {
              default: ue(() => [
                q(l(G), {
                  icon: u.value.badge.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                re(N(u.value.badge.label), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : f("", !0),
            q(Ht, {
              items: u.value.stat_items || []
            }, null, 8, ["items"]),
            u.value.auto_summary || u.value.auto_description ? (n(), r("span", {
              key: 2,
              ref_key: "summaryAnchor",
              ref: Ke,
              class: "kx-summary"
            }, [
              q(l(F), {
                severity: "secondary",
                outlined: "",
                class: ce(["kx-summary-btn", { on: we.value }]),
                type: "button",
                title: "About this knowledge base",
                "aria-label": "About this knowledge base",
                "aria-expanded": we.value,
                onClick: k[2] || (k[2] = Ce((p) => we.value = !we.value, ["stop"]))
              }, {
                icon: ue(({ class: p }) => [
                  q(l(G), {
                    icon: "tabler:sparkles",
                    class: ce(p),
                    "aria-hidden": "true"
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["class", "aria-expanded"]),
              q(zn, {
                open: we.value,
                "onUpdate:open": k[4] || (k[4] = (p) => we.value = p),
                anchor: Ke.value,
                width: 340
              }, {
                default: ue(() => [
                  $("div", {
                    class: "kx-summary-pop",
                    onClick: k[3] || (k[3] = Ce(() => {
                    }, ["stop"]))
                  }, [
                    $("div", ga, [
                      q(l(G), {
                        icon: "tabler:sparkles",
                        "aria-hidden": "true"
                      }),
                      k[16] || (k[16] = $("span", null, "About this knowledge base", -1))
                    ]),
                    u.value.auto_summary ? (n(), r("p", ya, N(u.value.auto_summary), 1)) : f("", !0),
                    u.value.auto_description ? (n(), r("p", ma, N(u.value.auto_description), 1)) : f("", !0)
                  ])
                ]),
                _: 1
              }, 8, ["open", "anchor"])
            ], 512)) : f("", !0)
          ]),
          $("div", ka, [
            l(ne) ? (n(), r("div", ha, [
              (n(!0), r(se, null, he(l(z), (p) => (n(), r("button", {
                key: p.id,
                class: ce(["kx-viewseg-btn", { on: l(le) === p.id }]),
                role: "tab",
                "aria-selected": l(le) === p.id,
                onClick: (te) => l(X)(p.id)
              }, [
                p.icon ? (n(), Y(l(G), {
                  key: 0,
                  icon: p.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"])) : f("", !0),
                re(" " + N(p.label), 1)
              ], 10, ba))), 128))
            ])) : f("", !0),
            o(u.value, xe) ? (n(), Y(l(F), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Edit",
              onClick: k[5] || (k[5] = (p) => K(u.value))
            }, {
              icon: ue(({ class: p }) => [
                q(l(G), {
                  icon: "tabler:pencil",
                  class: ce(p),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0),
            o(u.value, Se) ? (n(), Y(l(F), {
              key: 2,
              type: "button",
              severity: "secondary",
              outlined: "",
              label: "Share",
              onClick: k[6] || (k[6] = (p) => He(u.value))
            }, {
              icon: ue(({ class: p }) => [
                q(l(G), {
                  icon: "tabler:share",
                  class: ce(p),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0),
            o(u.value, $e) ? (n(), Y(l(F), {
              key: 3,
              type: "button",
              severity: "danger",
              outlined: "",
              label: "Delete",
              onClick: k[7] || (k[7] = (p) => ye(u.value))
            }, {
              icon: ue(({ class: p }) => [
                q(l(G), {
                  icon: "tabler:trash",
                  class: ce(p),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0)
          ])
        ]),
        l(ae) ? (n(), r("div", _a, N(l(ae)), 1)) : f("", !0),
        $("div", {
          class: ce(["kx-body", { "kx-body-bleed": l(E) }])
        }, [
          l(ie) ? (n(), r("div", wa, [
            q(l(G), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            k[17] || (k[17] = re(" Loading… ", -1))
          ])) : (n(), r(se, { key: 1 }, [
            o(u.value, xe) ? (n(), Y(Pn, {
              key: u.value.id,
              "kb-id": u.value.id
            }, null, 8, ["kb-id"])) : f("", !0),
            l(E) ? f("", !0) : (n(), r("div", xa, [
              u.value.description ? (n(), r("div", $a, N(u.value.description), 1)) : f("", !0),
              $("div", Ca, [
                u.value.embedding_model ? (n(), r("span", Ea, [
                  q(l(G), {
                    icon: "tabler:vector",
                    "aria-hidden": "true"
                  }),
                  re(N(u.value.embedding_model), 1)
                ])) : f("", !0)
              ])
            ])),
            $("div", {
              ref_key: "detailHost",
              ref: D,
              class: "kx-detail-host"
            }, null, 512)
          ], 64))
        ], 2)
      ], 64)) : (n(), r(se, { key: 0 }, [
        $("header", Hn, [
          $("div", qn, [
            q(l(G), {
              icon: "tabler:books",
              "aria-hidden": "true"
            })
          ]),
          k[9] || (k[9] = $("div", { class: "kx-head-text" }, [
            $("h1", { class: "kx-head-title" }, "Knowledge"),
            $("p", { class: "kx-head-sub" }, "Knowledge bases your agents search and reason over.")
          ], -1)),
          $("div", Kn, [
            l(y) ? (n(), r("span", Un, N(l(s).length) + " knowledge base" + N(l(s).length !== 1 ? "s" : ""), 1)) : f("", !0),
            $("div", Bn, [
              q(l(G), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              Ze($("input", {
                "onUpdate:modelValue": k[0] || (k[0] = (p) => vt(m) ? m.value = p : null),
                class: "kx-search-input",
                type: "text",
                placeholder: "Search knowledge bases…"
              }, null, 512), [
                [Qe, l(m)]
              ])
            ]),
            l(s).length ? (n(), Y(l(F), {
              key: 1,
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: ee
            }, {
              icon: ue(({ class: p }) => [
                q(l(G), {
                  icon: "tabler:plus",
                  class: ce(p),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })) : f("", !0)
          ])
        ]),
        l(T) ? (n(), r("div", Vn, N(l(T)), 1)) : f("", !0),
        l(I) ? (n(), r("div", Wn, N(l(I)), 1)) : f("", !0),
        l(c) ? (n(), r("div", Fn, [
          q(l(G), {
            icon: "tabler:info-circle",
            "aria-hidden": "true"
          }),
          k[10] || (k[10] = $("span", null, [
            $("strong", null, "No knowledge engine installed."),
            re(" Install a KB engine to create and browse knowledge bases.")
          ], -1))
        ])) : f("", !0),
        $("div", Gn, [
          l(P) && !l(s).length ? (n(), r("div", Yn, [
            q(l(G), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            k[11] || (k[11] = re(" Loading… ", -1))
          ])) : l(I) ? (n(), Y(l(F), {
            key: 1,
            type: "button",
            label: "Retry",
            severity: "secondary",
            outlined: "",
            class: "kx-cat-retry",
            onClick: l(V)
          }, null, 8, ["onClick"])) : l(y) && !l(c) && !l(s).length ? (n(), r("div", Jn, [
            $("div", Zn, [
              q(l(G), {
                icon: "tabler:books",
                "aria-hidden": "true"
              })
            ]),
            k[12] || (k[12] = $("div", { class: "kx-empty-title" }, "No knowledge bases yet", -1)),
            k[13] || (k[13] = $("div", { class: "kx-empty-sub" }, "A knowledge base your agents can search and reason over.", -1)),
            q(l(F), {
              type: "button",
              "data-testid": "knowledge-create",
              label: "New knowledge base",
              onClick: ee
            }, {
              icon: ue(({ class: p }) => [
                q(l(G), {
                  icon: "tabler:plus",
                  class: ce(p),
                  "aria-hidden": "true"
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])) : f("", !0),
          l(s).length && !l(j).length ? (n(), r("div", Qn, [...k[14] || (k[14] = [
            $("div", { class: "kx-empty-title" }, "No matches", -1),
            $("div", { class: "kx-empty-sub" }, "No knowledge bases match the current search.", -1)
          ])])) : l(j).length ? (n(), r("div", Xn, [
            (n(!0), r(se, null, he(l(j), (p) => (n(), r("div", {
              key: p.id,
              class: "kx-card"
            }, [
              o(p, $e) ? (n(), Y(Et, {
                key: 0,
                state: p,
                onRetry: (te) => ye(p)
              }, null, 8, ["state", "onRetry"])) : p.deleting_at ? (n(), r("span", ea, "Deletion requested")) : f("", !0),
              $("div", ta, [
                $("span", na, [
                  q(l(G), {
                    icon: p.icon || p.badge?.icon || "tabler:books",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                $("div", aa, [
                  $("button", {
                    type: "button",
                    class: "kx-card-name kx-card-open",
                    title: p.name || "(untitled)",
                    "aria-label": `Open ${p.name || "knowledge base"}`,
                    disabled: !!p.deleting_at,
                    onClick: (te) => l(ve)(p)
                  }, N(p.name || "(untitled)"), 9, oa),
                  _(p) ? (n(), r("span", sa, "Read only")) : f("", !0),
                  p.badge ? (n(), r("div", ia, [
                    q(l(Me), {
                      severity: d(p.badge.tone),
                      class: "kx-pill kx-tag-caps"
                    }, {
                      default: ue(() => [
                        q(l(G), {
                          icon: p.badge.icon,
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        re(N(p.badge.label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ])) : f("", !0)
                ]),
                $("div", la, [
                  o(p, xe) ? (n(), Y(l(F), {
                    key: 0,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Edit",
                    "aria-label": `Edit ${p.name}`,
                    onClick: (te) => !p.deleting_at && K(p),
                    disabled: !!p.deleting_at
                  }, {
                    icon: ue(({ class: te }) => [
                      q(l(G), {
                        icon: "tabler:pencil",
                        class: ce(te),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : f("", !0),
                  o(p, Se) ? (n(), Y(l(F), {
                    key: 1,
                    type: "button",
                    severity: "secondary",
                    outlined: "",
                    size: "small",
                    title: "Share",
                    "aria-label": `Share ${p.name}`,
                    onClick: (te) => He(p),
                    disabled: !!p.deleting_at
                  }, {
                    icon: ue(({ class: te }) => [
                      q(l(G), {
                        icon: "tabler:share",
                        class: ce(te),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : f("", !0),
                  o(p, $e) ? (n(), Y(l(F), {
                    key: 2,
                    type: "button",
                    severity: "danger",
                    outlined: "",
                    size: "small",
                    title: "Delete",
                    "aria-label": `Delete ${p.name}`,
                    onClick: (te) => ye(p),
                    disabled: !!p.deleting_at
                  }, {
                    icon: ue(({ class: te }) => [
                      q(l(G), {
                        icon: "tabler:trash",
                        class: ce(te),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-label", "onClick", "disabled"])) : f("", !0)
                ])
              ]),
              $("div", ra, N(p.description || "No description"), 1),
              p.stat_items && p.stat_items.length ? (n(), r("div", ua, [
                (n(!0), r(se, null, he(p.stat_items, (te, st) => (n(), r("span", {
                  key: st,
                  class: "kx-stat",
                  title: `${i(te.value)} ${te.label}`,
                  "aria-label": `${i(te.value)} ${te.label}`
                }, [
                  te.icon ? (n(), Y(l(G), {
                    key: 0,
                    icon: te.icon,
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : f("", !0),
                  re(N(i(te.value)), 1)
                ], 8, ca))), 128))
              ])) : f("", !0)
            ]))), 128))
          ])) : f("", !0)
        ])
      ], 64)),
      q(ft, {
        open: M.value,
        api: l(Z),
        engines: l(R),
        models: l(w),
        target: L.value,
        "load-error": l(O),
        onRetry: l(g),
        onClose: k[8] || (k[8] = (p) => M.value = !1),
        onSaved: ge
      }, null, 8, ["open", "api", "engines", "models", "target", "load-error", "onRetry"]),
      be.value ? (n(), r("div", {
        key: 2,
        ref_key: "shareHost",
        ref: _e
      }, null, 512)) : f("", !0)
    ]));
  }
}), Pa = {
  rootComponent: Sa,
  plugins: [rt]
};
export {
  Pa as mountConfig
};
//# sourceMappingURL=lazy-mount-BylYJHTu.js.map
