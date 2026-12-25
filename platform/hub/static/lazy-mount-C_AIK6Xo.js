import { s as Ct, B as ht, a as Zo, b as Gt, c as Xt, f as rt, R as bo, L as Yo, d as ze, v as Wt, e as Oi, U as Li, I as So, g as zi, r as Xo, h as Ai, i as Jo, j as Qo, C as Ei, k as Mi, S as ei, _ as Ti, x as Yt, m as Pi, z as ti, n as Mn, o as on, T as sn, F as Ri, M as Co, p as Di, q as Vi, Y as Bi, t as Fi, u as Hi, D as Ui, O as ji, $ as Ni, J as Ki, w as qt, y as qi, P as Wi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as G, createElementVNode as u, renderSlot as pe, createTextVNode as L, toDisplayString as c, resolveComponent as xe, resolveDirective as ho, withDirectives as me, createBlock as ae, resolveDynamicComponent as un, withCtx as J, createCommentVNode as b, normalizeClass as oe, computed as N, createVNode as v, Transition as ni, Fragment as Y, renderList as fe, normalizeProps as Gi, createSlots as oi, withModifiers as Dt, defineComponent as Ge, unref as o, ref as V, watch as Be, nextTick as Vt, onMounted as wn, onBeforeUnmount as Bn, normalizeStyle as Bt, onUnmounted as vo, useId as Zi, vModelText as ii, vShow as an, vModelCheckbox as Yi, withKeys as Xi, isRef as wt } from "vue";
import { Icon as I } from "@iconify/vue";
import { s as Ji, m as Tn, r as ut, a as go, b as dn, c as Pn, K as je, e as Ae, d as Qn, f as Qi, i as Io, u as es, g as _o, h as ts, j as ns, k as Rn, l as os, n as is, o as ss, p as as, q as ls, t as si, v as yo, w as rs, x as us, y as cn, z as Fn, A as xn, B as he, C as ds, D as cs, E as ps, F as fs, G as ms, H as Hn, I as pn, J as ai, L as Zt, _ as $o } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
import { api as Un, loadByTagName as li, host as ri, on as bs } from "@wippy-fe/proxy";
var jn = {
  name: "SpinnerIcon",
  extends: Ct
};
function hs(e) {
  return ks(e) || ys(e) || gs(e) || vs();
}
function vs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gs(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function ys(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ks(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ws(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), hs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
jn.render = ws;
var Ss = `
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`, Cs = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Gt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Zo(n.value) && !s.$slots.default,
      "p-badge-sm": n.size === "small",
      "p-badge-lg": n.size === "large",
      "p-badge-xl": n.size === "xlarge",
      "p-badge-info": n.severity === "info",
      "p-badge-success": n.severity === "success",
      "p-badge-warn": n.severity === "warn",
      "p-badge-danger": n.severity === "danger",
      "p-badge-secondary": n.severity === "secondary",
      "p-badge-contrast": n.severity === "contrast"
    }];
  }
}, Is = ht.extend({
  name: "badge",
  style: Ss,
  classes: Cs
}), _s = {
  name: "BaseBadge",
  extends: Xt,
  props: {
    value: {
      type: [String, Number],
      default: null
    },
    severity: {
      type: String,
      default: null
    },
    size: {
      type: String,
      default: null
    }
  },
  style: Is,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function fn(e) {
  "@babel/helpers - typeof";
  return fn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, fn(e);
}
function xo(e, t, n) {
  return (t = $s(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function $s(e) {
  var t = xs(e, "string");
  return fn(t) == "symbol" ? t : t + "";
}
function xs(e, t) {
  if (fn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (fn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ui = {
  name: "Badge",
  extends: _s,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return rt(xo(xo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Os = ["data-p"];
function Ls(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [pe(e.$slots, "default", {}, function() {
    return [L(c(e.value), 1)];
  })], 16, Os);
}
ui.render = Ls;
var zs = `
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: " ";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;
function mn(e) {
  "@babel/helpers - typeof";
  return mn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mn(e);
}
function lt(e, t, n) {
  return (t = As(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function As(e) {
  var t = Es(e, "string");
  return mn(t) == "symbol" ? t : t + "";
}
function Es(e, t) {
  if (mn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (mn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ms = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", lt(lt(lt(lt(lt(lt(lt(lt(lt({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", lt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Ts = ht.extend({
  name: "button",
  style: zs,
  classes: Ms
}), Ps = {
  name: "BaseButton",
  extends: Xt,
  props: {
    label: {
      type: String,
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    iconPos: {
      type: String,
      default: "left"
    },
    iconClass: {
      type: [String, Object],
      default: null
    },
    badge: {
      type: String,
      default: null
    },
    badgeClass: {
      type: [String, Object],
      default: null
    },
    badgeSeverity: {
      type: String,
      default: "secondary"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    },
    link: {
      type: Boolean,
      default: !1
    },
    severity: {
      type: String,
      default: null
    },
    raised: {
      type: Boolean,
      default: !1
    },
    rounded: {
      type: Boolean,
      default: !1
    },
    text: {
      type: Boolean,
      default: !1
    },
    outlined: {
      type: Boolean,
      default: !1
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    },
    plain: {
      type: Boolean,
      default: !1
    },
    fluid: {
      type: Boolean,
      default: null
    }
  },
  style: Ts,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function bn(e) {
  "@babel/helpers - typeof";
  return bn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, bn(e);
}
function Ve(e, t, n) {
  return (t = Rs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Rs(e) {
  var t = Ds(e, "string");
  return bn(t) == "symbol" ? t : t + "";
}
function Ds(e, t) {
  if (bn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (bn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ce = {
  name: "Button",
  extends: Ps,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
        context: {
          disabled: this.disabled
        }
      });
    }
  },
  computed: {
    disabled: function() {
      return this.$attrs.disabled || this.$attrs.disabled === "" || this.loading;
    },
    defaultAriaLabel: function() {
      return this.label ? this.label + (this.badge ? " " + this.badge : "") : this.$attrs.ariaLabel;
    },
    hasIcon: function() {
      return this.icon || this.$slots.icon;
    },
    attrs: function() {
      return G(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        "aria-label": this.defaultAriaLabel,
        "data-pc-name": "button",
        "data-p-disabled": this.disabled,
        "data-p-severity": this.severity
      };
    },
    hasFluid: function() {
      return Zo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return rt(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return rt(Ve(Ve({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return rt(Ve(Ve({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: jn,
    Badge: ui
  },
  directives: {
    ripple: bo
  }
}, Vs = ["data-p"], Bs = ["data-p"];
function Fs(e, t, n, s, i, l) {
  var f = xe("SpinnerIcon"), m = xe("Badge"), h = ho("ripple");
  return e.asChild ? pe(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : me((a(), ae(un(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: J(function() {
      return [pe(e.$slots, "default", {}, function() {
        return [e.loading ? pe(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), ae(f, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : pe(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Vs)) : b("", !0)];
        }), e.label ? (a(), r("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Bs)) : b("", !0), e.badge ? (a(), ae(m, {
          key: 3,
          value: e.badge,
          class: oe(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : b("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[h]]);
}
ce.render = Fs;
var ko = {
  name: "TimesIcon",
  extends: Ct
};
function Hs(e) {
  return Ks(e) || Ns(e) || js(e) || Us();
}
function Us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function js(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function Ns(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ks(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function qs(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Hs(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ko.render = qs;
var di = {
  name: "WindowMaximizeIcon",
  extends: Ct
};
function Ws(e) {
  return Xs(e) || Ys(e) || Zs(e) || Gs();
}
function Gs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Zs(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function Ys(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Xs(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Js(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ws(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
di.render = Js;
var ci = {
  name: "WindowMinimizeIcon",
  extends: Ct
};
function Qs(e) {
  return oa(e) || na(e) || ta(e) || ea();
}
function ea() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ta(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function na(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function oa(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ia(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Qs(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ci.render = ia;
var sa = ht.extend({
  name: "focustrap-directive"
}), aa = Oi.extend({
  style: sa
});
function hn(e) {
  "@babel/helpers - typeof";
  return hn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, hn(e);
}
function Oo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Lo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Oo(Object(n), !0).forEach(function(s) {
      la(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Oo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function la(e, t, n) {
  return (t = ra(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ra(e) {
  var t = ua(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function ua(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var da = aa.extend("focustrap", {
  mounted: function(t, n) {
    var s = n.value || {}, i = s.disabled;
    i || (this.createHiddenFocusableElements(t, n), this.bind(t, n), this.autoElementFocus(t, n)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, n) {
    var s = n.value || {}, i = s.disabled;
    i && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, n) {
      var s = this, i = n.value || {}, l = i.onFocusIn, f = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(m) {
        m.forEach(function(h) {
          if (h.type === "childList" && !t.contains(document.activeElement)) {
            var y = function(O) {
              var $ = So(O) ? So(O, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? O : Wt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Wt(O);
              return Gt($) ? $ : O.nextSibling && y(O.nextSibling);
            };
            ze(y(h.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(m) {
        return l && l(m);
      }, t.$_pfocustrap_focusoutlistener = function(m) {
        return f && f(m);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Lo(Lo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, m = f === void 0 ? "" : f, h = s.autoFocus, y = h === void 0 ? !1 : h, S = Wt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      y && !S && (S = Wt(t, this.getComputedSelector(m))), ze(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Wt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      ze(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Yo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      ze(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, m = i.firstFocusableSelector, h = m === void 0 ? "" : m, y = i.lastFocusableSelector, S = y === void 0 ? "" : y, O = function(C) {
        return Li("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: C?.bind(s)
        });
      }, $ = O(this.onFirstHiddenElementFocus), g = O(this.onLastHiddenElementFocus);
      $.$_pfocustrap_lasthiddenfocusableelement = g, $.$_pfocustrap_focusableselector = h, $.setAttribute("data-pc-section", "firstfocusableelement"), g.$_pfocustrap_firsthiddenfocusableelement = $, g.$_pfocustrap_focusableselector = S, g.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend($), t.append(g);
    }
  }
});
function zo() {
  Ai({
    variableName: Xo("scrollbar.width").name
  });
}
function Ao() {
  zi({
    variableName: Xo("scrollbar.width").name
  });
}
var ca = `
    .p-dialog {
        max-height: 90%;
        transform: scale(1);
        border-radius: dt('dialog.border.radius');
        box-shadow: dt('dialog.shadow');
        background: dt('dialog.background');
        border: 1px solid dt('dialog.border.color');
        color: dt('dialog.color');
        will-change: transform;
    }

    .p-dialog-content {
        overflow-y: auto;
        padding: dt('dialog.content.padding');
        flex-grow: 1;
    }

    .p-dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('dialog.header.padding');
    }

    .p-dialog-title {
        font-weight: dt('dialog.title.font.weight');
        font-size: dt('dialog.title.font.size');
    }

    .p-dialog-footer {
        flex-shrink: 0;
        padding: dt('dialog.footer.padding');
        display: flex;
        justify-content: flex-end;
        gap: dt('dialog.footer.gap');
    }

    .p-dialog-header-actions {
        display: flex;
        align-items: center;
        gap: dt('dialog.header.gap');
    }

    .p-dialog-top .p-dialog,
    .p-dialog-bottom .p-dialog,
    .p-dialog-left .p-dialog,
    .p-dialog-right .p-dialog,
    .p-dialog-topleft .p-dialog,
    .p-dialog-topright .p-dialog,
    .p-dialog-bottomleft .p-dialog,
    .p-dialog-bottomright .p-dialog {
        margin: 1rem;
    }

    .p-dialog-maximized {
        width: 100vw !important;
        height: 100vh !important;
        top: 0px !important;
        left: 0px !important;
        max-height: 100%;
        height: 100%;
        border-radius: 0;
    }

    .p-dialog .p-resizable-handle {
        position: absolute;
        font-size: 0.1px;
        display: block;
        cursor: se-resize;
        width: 12px;
        height: 12px;
        right: 1px;
        bottom: 1px;
    }

    .p-dialog-enter-active {
        animation: p-animate-dialog-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-dialog-leave-active {
        animation: p-animate-dialog-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes p-animate-dialog-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-dialog-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`, pa = {
  mask: function(t) {
    var n = t.position, s = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" || n === "topleft" || n === "bottomleft" ? "flex-start" : n === "right" || n === "topright" || n === "bottomright" ? "flex-end" : "center",
      alignItems: n === "top" || n === "topleft" || n === "topright" ? "flex-start" : n === "bottom" || n === "bottomleft" || n === "bottomright" ? "flex-end" : "center",
      pointerEvents: s ? "auto" : "none"
    };
  },
  root: {
    display: "flex",
    flexDirection: "column",
    pointerEvents: "auto"
  }
}, fa = {
  mask: function(t) {
    var n = t.props, s = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = s.find(function(l) {
      return l === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, i ? "p-dialog-".concat(i) : ""];
  },
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-dialog p-component", {
      "p-dialog-maximized": n.maximizable && s.maximized
    }];
  },
  header: "p-dialog-header",
  title: "p-dialog-title",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: "p-dialog-content",
  footer: "p-dialog-footer"
}, ma = ht.extend({
  name: "dialog",
  style: ca,
  classes: fa,
  inlineStyles: pa
}), ba = {
  name: "BaseDialog",
  extends: Xt,
  props: {
    header: {
      type: null,
      default: null
    },
    footer: {
      type: null,
      default: null
    },
    visible: {
      type: Boolean,
      default: !1
    },
    modal: {
      type: Boolean,
      default: null
    },
    contentStyle: {
      type: null,
      default: null
    },
    contentClass: {
      type: String,
      default: null
    },
    contentProps: {
      type: null,
      default: null
    },
    maximizable: {
      type: Boolean,
      default: !1
    },
    dismissableMask: {
      type: Boolean,
      default: !1
    },
    closable: {
      type: Boolean,
      default: !0
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    },
    showHeader: {
      type: Boolean,
      default: !0
    },
    blockScroll: {
      type: Boolean,
      default: !1
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    position: {
      type: String,
      default: "center"
    },
    breakpoints: {
      type: Object,
      default: null
    },
    draggable: {
      type: Boolean,
      default: !0
    },
    keepInViewport: {
      type: Boolean,
      default: !0
    },
    minX: {
      type: Number,
      default: 0
    },
    minY: {
      type: Number,
      default: 0
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    maximizeIcon: {
      type: String,
      default: void 0
    },
    minimizeIcon: {
      type: String,
      default: void 0
    },
    closeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    maximizeButtonProps: {
      type: Object,
      default: function() {
        return {
          severity: "secondary",
          text: !0,
          rounded: !0
        };
      }
    },
    _instance: null
  },
  style: ma,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, pi = {
  name: "Dialog",
  extends: ba,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: N(function() {
        return t._instance;
      })
    };
  },
  data: function() {
    return {
      containerVisible: this.visible,
      maximized: !1,
      focusableMax: null,
      focusableClose: null,
      target: null
    };
  },
  documentKeydownListener: null,
  container: null,
  mask: null,
  content: null,
  headerContainer: null,
  footerContainer: null,
  maximizableButton: null,
  closeButton: null,
  styleElement: null,
  dragging: null,
  documentDragListener: null,
  documentDragEndListener: null,
  lastPageX: null,
  lastPageY: null,
  maskMouseDownTarget: null,
  updated: function() {
    this.visible && (this.containerVisible = this.visible);
  },
  beforeUnmount: function() {
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Yt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Yt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Pi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), ze(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Yt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(t) {
      this.maskMouseDownTarget = t.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var t = function(i) {
        return i && i.querySelector("[autofocus]");
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && ze(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? zo() : Ao());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && zo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ao();
    },
    onKeyDown: function(t) {
      t.code === "Escape" && this.closeOnEscape && !t.isComposing && this.close();
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeyDown.bind(this), window.document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (window.document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
    },
    containerRef: function(t) {
      this.container = t;
    },
    maskRef: function(t) {
      this.mask = t;
    },
    contentRef: function(t) {
      this.content = t;
    },
    headerContainerRef: function(t) {
      this.headerContainer = t;
    },
    footerContainerRef: function(t) {
      this.footerContainer = t;
    },
    maximizableRef: function(t) {
      this.maximizableButton = t ? t.$el : void 0;
    },
    closeButtonRef: function(t) {
      this.closeButton = t ? t.$el : void 0;
    },
    createStyle: function() {
      if (!this.styleElement && !this.isUnstyled) {
        var t;
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Ti(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
        var n = "";
        for (var s in this.breakpoints)
          n += `
                        @media screen and (max-width: `.concat(s, `) {
                            .p-dialog[`).concat(this.$attrSelector, `] {
                                width: `).concat(this.breakpoints[s], ` !important;
                            }
                        }
                    `);
        this.styleElement.innerHTML = n;
      }
    },
    destroyStyle: function() {
      this.styleElement && (document.head.removeChild(this.styleElement), this.styleElement = null);
    },
    initDrag: function(t) {
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && ei(document.body, {
        "user-select": "none"
      }), this.$emit("dragstart", t));
    },
    bindGlobalListeners: function() {
      this.draggable && (this.bindDocumentDragListener(), this.bindDocumentDragEndListener()), this.closeOnEscape && this.bindDocumentKeyDownListener();
    },
    unbindGlobalListeners: function() {
      this.unbindDocumentDragListener(), this.unbindDocumentDragEndListener(), this.unbindDocumentKeyDownListener();
    },
    bindDocumentDragListener: function() {
      var t = this;
      this.documentDragListener = function(n) {
        if (t.dragging) {
          var s = Qo(t.container), i = Ei(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, m = t.container.getBoundingClientRect(), h = m.left + l, y = m.top + f, S = Mi(), O = getComputedStyle(t.container), $ = parseFloat(O.marginLeft), g = parseFloat(O.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = h - $ + "px"), y >= t.minY && y + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = y - g + "px")) : (t.lastPageX = n.pageX, t.container.style.left = h - $ + "px", t.lastPageY = n.pageY, t.container.style.top = y - g + "px");
        }
      }, window.document.addEventListener("mousemove", this.documentDragListener);
    },
    unbindDocumentDragListener: function() {
      this.documentDragListener && (window.document.removeEventListener("mousemove", this.documentDragListener), this.documentDragListener = null);
    },
    bindDocumentDragEndListener: function() {
      var t = this;
      this.documentDragEndListener = function(n) {
        t.dragging && (t.dragging = !1, document.body.removeAttribute("data-p-unselectable-text"), !t.isUnstyled && (document.body.style["user-select"] = ""), t.$emit("dragend", n));
      }, window.document.addEventListener("mouseup", this.documentDragEndListener);
    },
    unbindDocumentDragEndListener: function() {
      this.documentDragEndListener && (window.document.removeEventListener("mouseup", this.documentDragEndListener), this.documentDragEndListener = null);
    }
  },
  computed: {
    maximizeIconComponent: function() {
      return this.maximized ? this.minimizeIcon ? "span" : "WindowMinimizeIcon" : this.maximizeIcon ? "span" : "WindowMaximizeIcon";
    },
    ariaLabelledById: function() {
      return this.header != null || this.$attrs["aria-labelledby"] !== null ? this.$id + "_header" : null;
    },
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return rt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: bo,
    focustrap: da
  },
  components: {
    Button: ce,
    Portal: Jo,
    WindowMinimizeIcon: ci,
    WindowMaximizeIcon: di,
    TimesIcon: ko
  }
};
function vn(e) {
  "@babel/helpers - typeof";
  return vn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vn(e);
}
function Eo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Mo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Eo(Object(n), !0).forEach(function(s) {
      ha(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Eo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ha(e, t, n) {
  return (t = va(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function va(e) {
  var t = ga(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function ga(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ya = ["data-p"], ka = ["aria-labelledby", "aria-modal", "data-p"], wa = ["id"], Sa = ["data-p"];
function Ca(e, t, n, s, i, l) {
  var f = xe("Button"), m = xe("Portal"), h = ho("focustrap");
  return a(), ae(m, {
    appendTo: e.appendTo
  }, {
    default: J(function() {
      return [i.containerVisible ? (a(), r("div", G({
        key: 0,
        ref: l.maskRef,
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        onMousedown: t[1] || (t[1] = function() {
          return l.onMaskMouseDown && l.onMaskMouseDown.apply(l, arguments);
        }),
        onMouseup: t[2] || (t[2] = function() {
          return l.onMaskMouseUp && l.onMaskMouseUp.apply(l, arguments);
        }),
        "data-p": l.dataP
      }, e.ptm("mask")), [v(ni, G({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: J(function() {
          return [e.visible ? me((a(), r("div", G({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? pe(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(S) {
              return l.maximize(S);
            },
            initDragCallback: l.initDrag
          }) : (a(), r(Y, {
            key: 1
          }, [e.showHeader ? (a(), r("div", G({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [pe(e.$slots, "header", {
            class: oe(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", G({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, wa)) : b("", !0)];
          }), u("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? pe(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return l.maximize(S);
            }
          }, function() {
            return [v(f, G({
              ref: l.maximizableRef,
              autofocus: i.focusableMax,
              class: e.cx("pcMaximizeButton"),
              onClick: l.maximize,
              tabindex: e.maximizable ? "0" : "-1",
              unstyled: e.unstyled
            }, e.maximizeButtonProps, {
              pt: e.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: J(function(y) {
                return [pe(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), ae(un(l.maximizeIconComponent), G({
                    class: [y.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : b("", !0), e.closable ? pe(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [v(f, G({
              ref: l.closeButtonRef,
              autofocus: i.focusableClose,
              class: e.cx("pcCloseButton"),
              onClick: l.close,
              "aria-label": l.closeAriaLabel,
              unstyled: e.unstyled
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: J(function(y) {
                return [pe(e.$slots, "closeicon", {}, function() {
                  return [(a(), ae(un(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, y.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : b("", !0)], 16)], 16)) : b("", !0), u("div", G({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Mo(Mo({}, e.contentProps), e.ptm("content"))), [pe(e.$slots, "default")], 16, Sa), e.footer || e.$slots.footer ? (a(), r("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [pe(e.$slots, "footer", {}, function() {
            return [L(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, ka)), [[h, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ya)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
pi.render = Ca;
var fi = {
  name: "BlankIcon",
  extends: Ct
};
function Ia(e) {
  return Oa(e) || xa(e) || $a(e) || _a();
}
function _a() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $a(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function xa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Oa(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function La(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ia(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
fi.render = La;
var mi = {
  name: "CheckIcon",
  extends: Ct
};
function za(e) {
  return Ta(e) || Ma(e) || Ea(e) || Aa();
}
function Aa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ea(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function Ma(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ta(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Pa(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), za(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mi.render = Pa;
var bi = {
  name: "ChevronDownIcon",
  extends: Ct
};
function Ra(e) {
  return Fa(e) || Ba(e) || Va(e) || Da();
}
function Da() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Va(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function Ba(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Fa(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ha(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ra(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
bi.render = Ha;
var hi = {
  name: "SearchIcon",
  extends: Ct
};
function Ua(e) {
  return qa(e) || Ka(e) || Na(e) || ja();
}
function ja() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Na(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function Ka(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qa(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Wa(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ua(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
hi.render = Wa;
var Ga = `
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`, Za = {
  root: "p-iconfield"
}, Ya = ht.extend({
  name: "iconfield",
  style: Ga,
  classes: Za
}), Xa = {
  name: "BaseIconField",
  extends: Xt,
  style: Ya,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, vi = {
  name: "IconField",
  extends: Xa,
  inheritAttrs: !1
};
function Ja(e, t, n, s, i, l) {
  return a(), r("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [pe(e.$slots, "default")], 16);
}
vi.render = Ja;
var Qa = {
  root: "p-inputicon"
}, el = ht.extend({
  name: "inputicon",
  classes: Qa
}), tl = {
  name: "BaseInputIcon",
  extends: Xt,
  style: el,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, gi = {
  name: "InputIcon",
  extends: tl,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function nl(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [pe(e.$slots, "default")], 16);
}
gi.render = nl;
var yi = {
  name: "BaseInput",
  extends: Ji,
  props: {
    size: {
      type: String,
      default: null
    },
    fluid: {
      type: Boolean,
      default: null
    },
    variant: {
      type: String,
      default: null
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcFluid: {
      default: void 0
    }
  },
  computed: {
    $variant: function() {
      var t;
      return (t = this.variant) !== null && t !== void 0 ? t : this.$primevue.config.inputStyle || this.$primevue.config.inputVariant;
    },
    $fluid: function() {
      var t;
      return (t = this.fluid) !== null && t !== void 0 ? t : !!this.$pcFluid;
    },
    // @deprecated use $fluid instead
    hasFluid: function() {
      return this.$fluid;
    }
  }
}, ol = `
    .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('inputtext.color');
        background: dt('inputtext.background');
        padding-block: dt('inputtext.padding.y');
        padding-inline: dt('inputtext.padding.x');
        border: 1px solid dt('inputtext.border.color');
        transition:
            background dt('inputtext.transition.duration'),
            color dt('inputtext.transition.duration'),
            border-color dt('inputtext.transition.duration'),
            outline-color dt('inputtext.transition.duration'),
            box-shadow dt('inputtext.transition.duration');
        appearance: none;
        border-radius: dt('inputtext.border.radius');
        outline-color: transparent;
        box-shadow: dt('inputtext.shadow');
    }

    .p-inputtext:enabled:hover {
        border-color: dt('inputtext.hover.border.color');
    }

    .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
        box-shadow: dt('inputtext.focus.ring.shadow');
        outline: dt('inputtext.focus.ring.width') dt('inputtext.focus.ring.style') dt('inputtext.focus.ring.color');
        outline-offset: dt('inputtext.focus.ring.offset');
    }

    .p-inputtext.p-invalid {
        border-color: dt('inputtext.invalid.border.color');
    }

    .p-inputtext.p-variant-filled {
        background: dt('inputtext.filled.background');
    }

    .p-inputtext.p-variant-filled:enabled:hover {
        background: dt('inputtext.filled.hover.background');
    }

    .p-inputtext.p-variant-filled:enabled:focus {
        background: dt('inputtext.filled.focus.background');
    }

    .p-inputtext:disabled {
        opacity: 1;
        background: dt('inputtext.disabled.background');
        color: dt('inputtext.disabled.color');
    }

    .p-inputtext::placeholder {
        color: dt('inputtext.placeholder.color');
    }

    .p-inputtext.p-invalid::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }

    .p-inputtext-sm {
        font-size: dt('inputtext.sm.font.size');
        padding-block: dt('inputtext.sm.padding.y');
        padding-inline: dt('inputtext.sm.padding.x');
    }

    .p-inputtext-lg {
        font-size: dt('inputtext.lg.font.size');
        padding-block: dt('inputtext.lg.padding.y');
        padding-inline: dt('inputtext.lg.padding.x');
    }

    .p-inputtext-fluid {
        width: 100%;
    }
`, il = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": s.size === "small",
      "p-inputtext-lg p-inputfield-lg": s.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, sl = ht.extend({
  name: "inputtext",
  style: ol,
  classes: il
}), al = {
  name: "BaseInputText",
  extends: yi,
  style: sl,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function gn(e) {
  "@babel/helpers - typeof";
  return gn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gn(e);
}
function ll(e, t, n) {
  return (t = rl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function rl(e) {
  var t = ul(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function ul(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ki = {
  name: "InputText",
  extends: al,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return G(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return rt(ll({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, dl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function cl(e, t, n, s, i, l) {
  return a(), r("input", G({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": l.dataP,
    onInput: t[0] || (t[0] = function() {
      return l.onInput && l.onInput.apply(l, arguments);
    })
  }, l.attrs), null, 16, dl);
}
ki.render = cl;
var pl = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, fl = `
.p-virtualscroller {
    position: relative;
    overflow: auto;
    contain: strict;
    transform: translateZ(0);
    will-change: scroll-position;
    outline: 0 none;
}

.p-virtualscroller-content {
    position: absolute;
    top: 0;
    left: 0;
    min-height: 100%;
    min-width: 100%;
    will-change: transform;
}

.p-virtualscroller-spacer {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 1px;
    transform-origin: 0 0;
    pointer-events: none;
}

.p-virtualscroller-loader {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.p-virtualscroller-loader-mask {
    display: flex;
    align-items: center;
    justify-content: center;
}

.p-virtualscroller-horizontal > .p-virtualscroller-content {
    display: flex;
}

.p-virtualscroller-inline .p-virtualscroller-content {
    position: static;
}

.p-virtualscroller .p-virtualscroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    inset-block-start: 0;
    inset-inline-start: 0;
}
`, To = ht.extend({
  name: "virtualscroller",
  css: fl,
  style: pl
}), ml = {
  name: "BaseVirtualScroller",
  extends: Xt,
  props: {
    id: {
      type: String,
      default: null
    },
    style: null,
    class: null,
    items: {
      type: Array,
      default: null
    },
    itemSize: {
      type: [Number, Array],
      default: 0
    },
    scrollHeight: null,
    scrollWidth: null,
    orientation: {
      type: String,
      default: "vertical"
    },
    numToleratedItems: {
      type: Number,
      default: null
    },
    delay: {
      type: Number,
      default: 0
    },
    resizeDelay: {
      type: Number,
      default: 10
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loaderDisabled: {
      type: Boolean,
      default: !1
    },
    columns: {
      type: Array,
      default: null
    },
    loading: {
      type: Boolean,
      default: !1
    },
    showSpacer: {
      type: Boolean,
      default: !0
    },
    showLoader: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: 0
    },
    inline: {
      type: Boolean,
      default: !1
    },
    step: {
      type: Number,
      default: 0
    },
    appendOnly: {
      type: Boolean,
      default: !1
    },
    autoSize: {
      type: Boolean,
      default: !1
    }
  },
  style: To,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    To.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
}
function Po(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function ln(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Po(Object(n), !0).forEach(function(s) {
      wi(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Po(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function wi(e, t, n) {
  return (t = bl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function bl(e) {
  var t = hl(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function hl(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Si = {
  name: "VirtualScroller",
  extends: ml,
  inheritAttrs: !1,
  emits: ["update:numToleratedItems", "scroll", "scroll-index-change", "lazy-load"],
  data: function() {
    var t = this.isBoth();
    return {
      first: t ? {
        rows: 0,
        cols: 0
      } : 0,
      last: t ? {
        rows: 0,
        cols: 0
      } : 0,
      page: t ? {
        rows: 0,
        cols: 0
      } : 0,
      numItemsInViewport: t ? {
        rows: 0,
        cols: 0
      } : 0,
      lastScrollPos: t ? {
        top: 0,
        left: 0
      } : 0,
      d_numToleratedItems: this.numToleratedItems,
      d_loading: this.loading,
      loaderArr: [],
      spacerStyle: {},
      contentStyle: {}
    };
  },
  element: null,
  content: null,
  lastScrollPos: null,
  scrollTimeout: null,
  resizeTimeout: null,
  defaultWidth: 0,
  defaultHeight: 0,
  defaultContentWidth: 0,
  defaultContentHeight: 0,
  isRangeChanged: !1,
  lazyLoadState: {},
  resizeListener: null,
  resizeObserver: null,
  initialized: !1,
  watch: {
    numToleratedItems: function(t) {
      this.d_numToleratedItems = t;
    },
    loading: function(t, n) {
      this.lazy && t !== n && t !== this.d_loading && (this.d_loading = t);
    },
    items: {
      handler: function(t, n) {
        (!n || n.length !== (t || []).length) && (this.init(), this.calculateAutoSize());
      },
      deep: !0
    },
    itemSize: function() {
      this.init(), this.calculateAutoSize();
    },
    orientation: function() {
      this.lastScrollPos = this.isBoth() ? {
        top: 0,
        left: 0
      } : 0;
    },
    scrollHeight: function() {
      this.init(), this.calculateAutoSize();
    },
    scrollWidth: function() {
      this.init(), this.calculateAutoSize();
    }
  },
  mounted: function() {
    this.viewInit(), this.lastScrollPos = this.isBoth() ? {
      top: 0,
      left: 0
    } : 0, this.lazyLoadState = this.lazyLoadState || {};
  },
  updated: function() {
    !this.initialized && this.viewInit();
  },
  unmounted: function() {
    this.unbindResizeListener(), this.initialized = !1;
  },
  methods: {
    viewInit: function() {
      Mn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = on(this.element), this.defaultHeight = sn(this.element), this.defaultContentWidth = on(this.content), this.defaultContentHeight = sn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
    },
    init: function() {
      this.disabled || (this.setSize(), this.calculateOptions(), this.setSpacerSize());
    },
    isVertical: function() {
      return this.orientation === "vertical";
    },
    isHorizontal: function() {
      return this.orientation === "horizontal";
    },
    isBoth: function() {
      return this.orientation === "both";
    },
    scrollTo: function(t) {
      this.element && this.element.scrollTo(t);
    },
    scrollToIndex: function(t) {
      var n = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), l = this.isHorizontal(), f = i ? t.every(function(p) {
        return p > -1;
      }) : t > -1;
      if (f) {
        var m = this.first, h = this.element, y = h.scrollTop, S = y === void 0 ? 0 : y, O = h.scrollLeft, $ = O === void 0 ? 0 : O, g = this.calculateNumItems(), k = g.numToleratedItems, C = this.getContentPosition(), j = this.itemSize, K = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 ? arguments[1] : void 0;
          return w <= te ? 0 : w;
        }, z = function(w, te, de) {
          return w * te + de;
        }, R = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: w,
            top: te,
            behavior: s
          });
        }, E = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, F = !1;
        i ? (E = {
          rows: K(t[0], k[0]),
          cols: K(t[1], k[1])
        }, R(z(E.cols, j[1], C.left), z(E.rows, j[0], C.top)), F = this.lastScrollPos.top !== S || this.lastScrollPos.left !== $, d = E.rows !== m.rows || E.cols !== m.cols) : (E = K(t, k), l ? R(z(E, j, C.left), S) : R($, z(E, j, C.top)), F = this.lastScrollPos !== (l ? $ : S), d = E !== m), this.isRangeChanged = d, F && (this.first = E);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), m = l ? t.every(function(j) {
          return j > -1;
        }) : t > -1;
        if (m) {
          var h = this.getRenderedRange(), y = h.first, S = h.viewport, O = function() {
            var K = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, z = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: K,
              top: z,
              behavior: i
            });
          }, $ = n === "to-start", g = n === "to-end";
          if ($) {
            if (l)
              S.first.rows - y.rows > t[0] ? O(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - y.cols > t[1] && O((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - y > t) {
              var k = (S.first - 1) * this.itemSize;
              f ? O(k, 0) : O(0, k);
            }
          } else if (g) {
            if (l)
              S.last.rows - y.rows <= t[0] + 1 ? O(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - y.cols <= t[1] + 1 && O((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - y <= t + 1) {
              var C = (S.first + 1) * this.itemSize;
              f ? O(C, 0) : O(0, C);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(O, $) {
        return Math.floor(O / ($ || O));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, m = f.scrollTop, h = f.scrollLeft;
        if (i)
          n = {
            rows: t(m, this.itemSize[0]),
            cols: t(h, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var y = l ? h : m;
          n = t(y, this.itemSize), s = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: s
        }
      };
    },
    calculateNumItems: function() {
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, m = function($, g) {
        return Math.ceil($ / (g || $));
      }, h = function($) {
        return Math.ceil($ / 2);
      }, y = t ? {
        rows: m(f, s[0]),
        cols: m(l, s[1])
      } : m(n ? l : f, s), S = this.d_numToleratedItems || (t ? [h(y.rows), h(y.cols)] : h(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, m = function(S, O, $) {
        var g = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + O + (S < $ ? 2 : 3) * $, g);
      }, h = n ? {
        rows: m(s.rows, l.rows, f[0]),
        cols: m(s.cols, l.cols, f[1], !0)
      } : m(s, l, f);
      this.last = h, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: l.rows
      }).map(function() {
        return Array.from({
          length: l.cols
        });
      }) : Array.from({
        length: l
      })), this.lazy && Promise.resolve().then(function() {
        var y;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : h, ((y = t.items) === null || y === void 0 ? void 0 : y.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [on(t.element), sn(t.element)], f = l[0], m = l[1];
          (n || s) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = m < t.defaultHeight ? m + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, n, s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, i = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(i ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, s) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), n = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), s = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), i = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), l = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: n,
          right: s,
          top: i,
          bottom: l,
          x: n + s,
          y: i + l
        };
      }
      return {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        x: 0,
        y: 0
      };
    },
    setSize: function() {
      var t = this;
      if (this.element) {
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), m = function(y, S) {
          return t.element.style[y] = S;
        };
        n || s ? (m("height", f), m("width", l)) : m("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, y, S) {
          var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = ln(ln({}, t.spacerStyle), wi({}, "".concat(h), (y || []).length * S + O + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, O) {
          return S * O;
        }, m = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = ln(ln({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(O, "px, 0)")
          });
        };
        if (s)
          m(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var h = f(l, this.itemSize);
          i ? m(h, 0) : m(0, h);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), m = function(le, M) {
        return le ? le > M ? le - M : le : 0;
      }, h = function(le, M) {
        return Math.floor(le / (M || le));
      }, y = function(le, M, q, _, Q, T) {
        return le <= Q ? Q : T ? q - _ - Q : M + Q - 1;
      }, S = function(le, M, q, _, Q, T, B, Z) {
        if (le <= T) return 0;
        var ee = Math.max(0, B ? le < M ? q : le - T : le > M ? q : le - 2 * T), ie = n.getLast(ee, Z);
        return ee > ie ? ie - Q : ee;
      }, O = function(le, M, q, _, Q, T) {
        var B = M + _ + 2 * Q;
        return le >= Q && (B += Q + 1), n.getLast(B, T);
      }, $ = m(s.scrollTop, f.top), g = m(s.scrollLeft, f.left), k = i ? {
        rows: 0,
        cols: 0
      } : 0, C = this.last, j = !1, K = this.lastScrollPos;
      if (i) {
        var z = this.lastScrollPos.top <= $, R = this.lastScrollPos.left <= g;
        if (!this.appendOnly || this.appendOnly && (z || R)) {
          var E = {
            rows: h($, this.itemSize[0]),
            cols: h(g, this.itemSize[1])
          }, d = {
            rows: y(E.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: y(E.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R)
          };
          k = {
            rows: S(E.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: S(E.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R, !0)
          }, C = {
            rows: O(E.rows, k.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: O(E.cols, k.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, j = k.rows !== this.first.rows || C.rows !== this.last.rows || k.cols !== this.first.cols || C.cols !== this.last.cols || this.isRangeChanged, K = {
            top: $,
            left: g
          };
        }
      } else {
        var F = l ? g : $, p = this.lastScrollPos <= F;
        if (!this.appendOnly || this.appendOnly && p) {
          var w = h(F, this.itemSize), te = y(w, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          k = S(w, te, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), C = O(w, k, this.last, this.numItemsInViewport, this.d_numToleratedItems), j = k !== this.first || C !== this.last || this.isRangeChanged, K = F;
        }
      }
      return {
        first: k,
        last: C,
        isRangeChanged: j,
        scrollPos: K
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, l = n.isRangeChanged, f = n.scrollPos;
      if (l) {
        var m = {
          first: s,
          last: i
        };
        if (this.setContentPosition(m), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", m), this.lazy && this.isPageChanged(s)) {
          var h, y, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0)
          }, O = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          O && this.$emit("lazy-load", S), this.lazyLoadState = S;
        }
      }
    },
    onScroll: function(t) {
      var n = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var s = this.onScrollPositionChange(t), i = s.isRangeChanged, l = i || (this.step ? this.isPageChanged() : !1);
            l && (this.d_loading = !0);
          }
          this.scrollTimeout = setTimeout(function() {
            n.onScrollChange(t), n.d_loading && n.showLoader && (!n.lazy || n.loading === void 0) && (n.d_loading = !1, n.page = n.getPageByFirst());
          }, this.delay);
        }
      } else
        this.onScrollChange(t);
    },
    onResize: function() {
      var t = this;
      this.resizeTimeout && clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(function() {
        if (Mn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [on(t.element), sn(t.element)], f = l[0], m = l[1], h = f !== t.defaultWidth, y = m !== t.defaultHeight, S = n ? h || y : i ? h : s ? y : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = m, t.defaultContentWidth = on(t.content), t.defaultContentHeight = sn(t.content), t.init());
        }
      }, this.resizeDelay);
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = this.onResize.bind(this), window.addEventListener("resize", this.resizeListener), window.addEventListener("orientationchange", this.resizeListener), this.resizeObserver = new ResizeObserver(function() {
        t.onResize();
      }), this.resizeObserver.observe(this.element));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), window.removeEventListener("orientationchange", this.resizeListener), this.resizeListener = null), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null);
    },
    getOptions: function(t) {
      var n = (this.items || []).length, s = this.isBoth() ? this.first.rows + t : this.first + t;
      return {
        index: s,
        count: n,
        first: s === 0,
        last: s === n - 1,
        even: s % 2 === 0,
        odd: s % 2 !== 0
      };
    },
    getLoaderOptions: function(t, n) {
      var s = this.loaderArr.length;
      return ln({
        index: t,
        count: s,
        first: t === 0,
        last: t === s - 1,
        even: t % 2 === 0,
        odd: t % 2 !== 0
      }, n);
    },
    getPageByFirst: function(t) {
      return Math.floor(((t ?? this.first) + this.d_numToleratedItems * 4) / (this.step || 1));
    },
    isPageChanged: function(t) {
      return this.step && !this.lazy ? this.page !== this.getPageByFirst(t ?? this.first) : !0;
    },
    setContentEl: function(t) {
      this.content = t || this.content || ti(this.element, '[data-pc-section="content"]');
    },
    elementRef: function(t) {
      this.element = t;
    },
    contentRef: function(t) {
      this.content = t;
    }
  },
  computed: {
    containerClass: function() {
      return ["p-virtualscroller", this.class, {
        "p-virtualscroller-inline": this.inline,
        "p-virtualscroller-both p-both-scroll": this.isBoth(),
        "p-virtualscroller-horizontal p-horizontal-scroll": this.isHorizontal()
      }];
    },
    contentClass: function() {
      return ["p-virtualscroller-content", {
        "p-virtualscroller-loading": this.d_loading
      }];
    },
    loaderClass: function() {
      return ["p-virtualscroller-loader", {
        "p-virtualscroller-loader-mask": !this.$slots.loader
      }];
    },
    loadedItems: function() {
      var t = this;
      return this.items && !this.d_loading ? this.isBoth() ? this.items.slice(this.appendOnly ? 0 : this.first.rows, this.last.rows).map(function(n) {
        return t.columns ? n : n.slice(t.appendOnly ? 0 : t.first.cols, t.last.cols);
      }) : this.isHorizontal() && this.columns ? this.items : this.items.slice(this.appendOnly ? 0 : this.first, this.last) : [];
    },
    loadedRows: function() {
      return this.d_loading ? this.loaderDisabled ? this.loaderArr : [] : this.loadedItems;
    },
    loadedColumns: function() {
      if (this.columns) {
        var t = this.isBoth(), n = this.isHorizontal();
        if (t || n)
          return this.d_loading && this.loaderDisabled ? t ? this.loaderArr[0] : this.loaderArr : this.columns.slice(t ? this.first.cols : this.first, t ? this.last.cols : this.last);
      }
      return this.columns;
    }
  },
  components: {
    SpinnerIcon: jn
  }
}, vl = ["tabindex"];
function gl(e, t, n, s, i, l) {
  var f = xe("SpinnerIcon");
  return e.disabled ? (a(), r(Y, {
    key: 1
  }, [pe(e.$slots, "default"), pe(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), r("div", G({
    key: 0,
    ref: l.elementRef,
    class: l.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return l.onScroll && l.onScroll.apply(l, arguments);
    })
  }, e.ptmi("root")), [pe(e.$slots, "content", {
    styleClass: l.contentClass,
    items: l.loadedItems,
    getItemOptions: l.getOptions,
    loading: i.d_loading,
    getLoaderOptions: l.getLoaderOptions,
    itemSize: e.itemSize,
    rows: l.loadedRows,
    columns: l.loadedColumns,
    contentRef: l.contentRef,
    spacerStyle: i.spacerStyle,
    contentStyle: i.contentStyle,
    vertical: l.isVertical(),
    horizontal: l.isHorizontal(),
    both: l.isBoth()
  }, function() {
    return [u("div", G({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), r(Y, null, fe(l.loadedItems, function(m, h) {
      return pe(e.$slots, "item", {
        key: h,
        item: m,
        options: l.getOptions(h)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : b("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", G({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(Y, {
    key: 0
  }, fe(i.loaderArr, function(m, h) {
    return pe(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : b("", !0), pe(e.$slots, "loadingicon", {}, function() {
    return [v(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : b("", !0)], 16, vl));
}
Si.render = gl;
var yl = `
    .p-select {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('select.background');
        border: 1px solid dt('select.border.color');
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            outline-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration');
        border-radius: dt('select.border.radius');
        outline-color: transparent;
        box-shadow: dt('select.shadow');
    }

    .p-select:not(.p-disabled):hover {
        border-color: dt('select.hover.border.color');
    }

    .p-select:not(.p-disabled).p-focus {
        border-color: dt('select.focus.border.color');
        box-shadow: dt('select.focus.ring.shadow');
        outline: dt('select.focus.ring.width') dt('select.focus.ring.style') dt('select.focus.ring.color');
        outline-offset: dt('select.focus.ring.offset');
    }

    .p-select.p-variant-filled {
        background: dt('select.filled.background');
    }

    .p-select.p-variant-filled:not(.p-disabled):hover {
        background: dt('select.filled.hover.background');
    }

    .p-select.p-variant-filled:not(.p-disabled).p-focus {
        background: dt('select.filled.focus.background');
    }

    .p-select.p-invalid {
        border-color: dt('select.invalid.border.color');
    }

    .p-select.p-disabled {
        opacity: 1;
        background: dt('select.disabled.background');
    }

    .p-select-clear-icon {
        align-self: center;
        color: dt('select.clear.icon.color');
        inset-inline-end: dt('select.dropdown.width');
    }

    .p-select-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('select.dropdown.color');
        width: dt('select.dropdown.width');
        border-start-end-radius: dt('select.border.radius');
        border-end-end-radius: dt('select.border.radius');
    }

    .p-select-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        padding: dt('select.padding.y') dt('select.padding.x');
        text-overflow: ellipsis;
        cursor: pointer;
        color: dt('select.color');
        background: transparent;
        border: 0 none;
        outline: 0 none;
        font-size: 1rem;
    }

    .p-select-label.p-placeholder {
        color: dt('select.placeholder.color');
    }

    .p-select.p-invalid .p-select-label.p-placeholder {
        color: dt('select.invalid.placeholder.color');
    }

    .p-select.p-disabled .p-select-label {
        color: dt('select.disabled.color');
    }

    .p-select-label-empty {
        overflow: hidden;
        opacity: 0;
    }

    input.p-select-label {
        cursor: default;
    }

    .p-select-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('select.overlay.background');
        color: dt('select.overlay.color');
        border: 1px solid dt('select.overlay.border.color');
        border-radius: dt('select.overlay.border.radius');
        box-shadow: dt('select.overlay.shadow');
        min-width: 100%;
        transform-origin: inherit;
        will-change: transform;
    }

    .p-select-header {
        padding: dt('select.list.header.padding');
    }

    .p-select-filter {
        width: 100%;
    }

    .p-select-list-container {
        overflow: auto;
    }

    .p-select-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('select.option.group.padding');
        background: dt('select.option.group.background');
        color: dt('select.option.group.color');
        font-weight: dt('select.option.group.font.weight');
    }

    .p-select-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('select.list.padding');
        gap: dt('select.list.gap');
        display: flex;
        flex-direction: column;
    }

    .p-select-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('select.option.padding');
        border: 0 none;
        color: dt('select.option.color');
        background: transparent;
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration'),
            outline-color dt('select.transition.duration');
        border-radius: dt('select.option.border.radius');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled).p-focus {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled):hover {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option.p-select-option-selected {
        background: dt('select.option.selected.background');
        color: dt('select.option.selected.color');
    }

    .p-select-option.p-select-option-selected.p-focus {
        background: dt('select.option.selected.focus.background');
        color: dt('select.option.selected.focus.color');
    }
   
    .p-select-option-blank-icon {
        flex-shrink: 0;
    }

    .p-select-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('select.checkmark.gutter.start');
        margin-inline-end: dt('select.checkmark.gutter.end');
        color: dt('select.checkmark.color');
    }

    .p-select-empty-message {
        padding: dt('select.empty.message.padding');
    }

    .p-select-fluid {
        display: flex;
        width: 100%;
    }

    .p-select-sm .p-select-label {
        font-size: dt('select.sm.font.size');
        padding-block: dt('select.sm.padding.y');
        padding-inline: dt('select.sm.padding.x');
    }

    .p-select-sm .p-select-dropdown .p-icon {
        font-size: dt('select.sm.font.size');
        width: dt('select.sm.font.size');
        height: dt('select.sm.font.size');
    }

    .p-select-lg .p-select-label {
        font-size: dt('select.lg.font.size');
        padding-block: dt('select.lg.padding.y');
        padding-inline: dt('select.lg.padding.x');
    }

    .p-select-lg .p-select-dropdown .p-icon {
        font-size: dt('select.lg.font.size');
        width: dt('select.lg.font.size');
        height: dt('select.lg.font.size');
    }

    .p-floatlabel-in .p-select-filter {
        padding-block-start: dt('select.padding.y');
        padding-block-end: dt('select.padding.y');
    }
`, kl = {
  root: function(t) {
    var n = t.instance, s = t.props, i = t.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": s.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": i.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": i.focused || i.overlayVisible,
      "p-select-open": i.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": s.size === "small",
      "p-select-lg p-inputfield-lg": s.size === "large"
    }];
  },
  label: function(t) {
    var n, s = t.instance, i = t.props;
    return ["p-select-label", {
      "p-placeholder": !i.editable && s.label === i.placeholder,
      "p-select-label-empty": !i.editable && !s.$slots.value && (s.label === "p-emptylabel" || ((n = s.label) === null || n === void 0 ? void 0 : n.length) === 0)
    }];
  },
  clearIcon: "p-select-clear-icon",
  dropdown: "p-select-dropdown",
  loadingicon: "p-select-loading-icon",
  dropdownIcon: "p-select-dropdown-icon",
  overlay: "p-select-overlay p-component",
  header: "p-select-header",
  pcFilter: "p-select-filter",
  listContainer: "p-select-list-container",
  list: "p-select-list",
  optionGroup: "p-select-option-group",
  optionGroupLabel: "p-select-option-group-label",
  option: function(t) {
    var n = t.instance, s = t.props, i = t.state, l = t.option, f = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(l) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === f,
      "p-disabled": n.isOptionDisabled(l)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, wl = ht.extend({
  name: "select",
  style: yl,
  classes: kl
}), Sl = {
  name: "BaseSelect",
  extends: yi,
  props: {
    options: Array,
    optionLabel: [String, Function],
    optionValue: [String, Function],
    optionDisabled: [String, Function],
    optionGroupLabel: [String, Function],
    optionGroupChildren: [String, Function],
    scrollHeight: {
      type: String,
      default: "14rem"
    },
    filter: Boolean,
    filterPlaceholder: String,
    filterLocale: String,
    filterMatchMode: {
      type: String,
      default: "contains"
    },
    filterFields: {
      type: Array,
      default: null
    },
    editable: Boolean,
    placeholder: {
      type: String,
      default: null
    },
    dataKey: null,
    showClear: {
      type: Boolean,
      default: !1
    },
    inputId: {
      type: String,
      default: null
    },
    inputClass: {
      type: [String, Object],
      default: null
    },
    inputStyle: {
      type: Object,
      default: null
    },
    labelId: {
      type: String,
      default: null
    },
    labelClass: {
      type: [String, Object],
      default: null
    },
    labelStyle: {
      type: Object,
      default: null
    },
    panelClass: {
      type: [String, Object],
      default: null
    },
    overlayStyle: {
      type: Object,
      default: null
    },
    overlayClass: {
      type: [String, Object],
      default: null
    },
    panelStyle: {
      type: Object,
      default: null
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    clearIcon: {
      type: String,
      default: void 0
    },
    dropdownIcon: {
      type: String,
      default: void 0
    },
    filterIcon: {
      type: String,
      default: void 0
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    resetFilterOnHide: {
      type: Boolean,
      default: !1
    },
    resetFilterOnClear: {
      type: Boolean,
      default: !1
    },
    virtualScrollerOptions: {
      type: Object,
      default: null
    },
    autoOptionFocus: {
      type: Boolean,
      default: !1
    },
    autoFilterFocus: {
      type: Boolean,
      default: !1
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    },
    focusOnHover: {
      type: Boolean,
      default: !0
    },
    highlightOnSelect: {
      type: Boolean,
      default: !0
    },
    checkmark: {
      type: Boolean,
      default: !1
    },
    filterMessage: {
      type: String,
      default: null
    },
    selectionMessage: {
      type: String,
      default: null
    },
    emptySelectionMessage: {
      type: String,
      default: null
    },
    emptyFilterMessage: {
      type: String,
      default: null
    },
    emptyMessage: {
      type: String,
      default: null
    },
    tabindex: {
      type: Number,
      default: 0
    },
    ariaLabel: {
      type: String,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    }
  },
  style: wl,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function kn(e) {
  "@babel/helpers - typeof";
  return kn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, kn(e);
}
function Cl(e) {
  return xl(e) || $l(e) || _l(e) || Il();
}
function Il() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _l(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function $l(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xl(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ro(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Do(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ro(Object(n), !0).forEach(function(s) {
      Rt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ro(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Rt(e, t, n) {
  return (t = Ol(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ol(e) {
  var t = Ll(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function Ll(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var zn = {
  name: "Select",
  extends: Sl,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur", "before-show", "before-hide", "show", "hide", "filter"],
  outsideClickListener: null,
  scrollHandler: null,
  resizeListener: null,
  labelClickListener: null,
  matchMediaOrientationListener: null,
  overlay: null,
  list: null,
  virtualScroller: null,
  searchTimeout: null,
  searchValue: null,
  isModelValueChanged: !1,
  data: function() {
    return {
      clicked: !1,
      focused: !1,
      focusedOptionIndex: -1,
      filterValue: null,
      overlayVisible: !1,
      queryOrientation: null
    };
  },
  watch: {
    modelValue: function() {
      this.isModelValueChanged = !0;
    },
    options: function() {
      this.autoUpdateModel();
    }
  },
  mounted: function() {
    this.autoUpdateModel(), this.bindLabelClickListener(), this.bindMatchMediaOrientationListener();
  },
  updated: function() {
    this.overlayVisible && this.isModelValueChanged && this.scrollInView(this.findSelectedOptionIndex()), this.isModelValueChanged = !1;
  },
  beforeUnmount: function() {
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Yt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? qt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? qt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? qt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
    },
    getPTItemOptions: function(t, n, s, i) {
      return this.ptm(i, {
        context: {
          option: t,
          index: s,
          selected: this.isSelected(t),
          focused: this.focusedOptionIndex === this.getOptionIndex(s, n),
          disabled: this.isOptionDisabled(t)
        }
      });
    },
    isOptionDisabled: function(t) {
      return this.optionDisabled ? qt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return qt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return qt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && ze(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && ze(n.$refs.focusInput);
      };
      setTimeout(function() {
        s();
      }, 0);
    },
    onFocus: function(t) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", t));
    },
    onBlur: function(t) {
      var n = this;
      setTimeout(function() {
        var s, i;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", t), (s = (i = n.formField).onBlur) === null || s === void 0 || s.call(i, t);
      }, 100);
    },
    onKeyDown: function(t) {
      var n = this;
      if (this.disabled) {
        t.preventDefault();
        return;
      }
      if (Ni())
        switch (t.code) {
          case "Backspace":
            this.onBackspaceKey(t, this.editable);
            break;
          case "Enter":
          case "NumpadDecimal":
            this.onEnterKey(t);
            break;
          default:
            t.preventDefault();
            return;
        }
      var s = t.metaKey || t.ctrlKey;
      switch (t.code) {
        case "ArrowDown":
          this.onArrowDownKey(t);
          break;
        case "ArrowUp":
          this.onArrowUpKey(t, this.editable);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          this.onArrowLeftKey(t, this.editable);
          break;
        case "Home":
          this.onHomeKey(t, this.editable);
          break;
        case "End":
          this.onEndKey(t, this.editable);
          break;
        case "PageDown":
          this.onPageDownKey(t);
          break;
        case "PageUp":
          this.onPageUpKey(t);
          break;
        case "Space":
          this.onSpaceKey(t, this.editable);
          break;
        case "Enter":
        case "NumpadEnter":
          this.onEnterKey(t);
          break;
        case "Escape":
          this.onEscapeKey(t);
          break;
        case "Tab":
          this.onTabKey(t);
          break;
        case "Backspace":
          this.onBackspaceKey(t, this.editable);
          break;
        case "ShiftLeft":
        case "ShiftRight":
          break;
        default:
          !s && Ki(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && ze(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Gt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Wt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      ze(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Yo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      ze(n);
    },
    onOptionSelect: function(t, n) {
      var s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var i = this.getOptionValue(n);
        this.updateModel(t, i), s && this.hide(!0);
      }
    },
    onOptionMouseMove: function(t, n) {
      this.focusOnHover && this.changeFocusedOptionIndex(t, n);
    },
    onFilterChange: function(t) {
      var n = t.target.value;
      this.filterValue = n, this.focusedOptionIndex = -1, this.$emit("filter", {
        originalEvent: t,
        value: n
      }), !this.virtualScrollerDisabled && this.virtualScroller.scrollToIndex(0);
    },
    onFilterKeyDown: function(t) {
      if (!t.isComposing)
        switch (t.code) {
          case "ArrowDown":
            this.onArrowDownKey(t);
            break;
          case "ArrowUp":
            this.onArrowUpKey(t, !0);
            break;
          case "ArrowLeft":
          case "ArrowRight":
            this.onArrowLeftKey(t, !0);
            break;
          case "Home":
            this.onHomeKey(t, !0);
            break;
          case "End":
            this.onEndKey(t, !0);
            break;
          case "Enter":
          case "NumpadEnter":
            this.onEnterKey(t);
            break;
          case "Escape":
            this.onEscapeKey(t);
            break;
          case "Tab":
            this.onTabKey(t);
            break;
        }
    },
    onFilterBlur: function() {
      this.focusedOptionIndex = -1;
    },
    onFilterUpdated: function() {
      this.overlayVisible && this.alignOverlay();
    },
    onOverlayClick: function(t) {
      ji.emit("overlay-click", {
        originalEvent: t,
        target: this.$el
      });
    },
    onOverlayKeyDown: function(t) {
      switch (t.code) {
        case "Escape":
          this.onEscapeKey(t);
          break;
      }
    },
    onArrowDownKey: function(t) {
      if (!this.overlayVisible)
        this.show(), this.editable && this.changeFocusedOptionIndex(t, this.findSelectedOptionIndex());
      else {
        var n = this.focusedOptionIndex !== -1 ? this.findNextOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findFirstOptionIndex() : this.findFirstFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, n);
      }
      t.preventDefault();
    },
    onArrowUpKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (t.altKey && !n)
        this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(), t.preventDefault();
      else {
        var s = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, s), !this.overlayVisible && this.show(), t.preventDefault();
      }
    },
    onArrowLeftKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var s = t.currentTarget;
        t.shiftKey ? s.setSelectionRange(0, t.target.selectionStart) : (s.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(t, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onEndKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var s = t.currentTarget;
        if (t.shiftKey)
          s.setSelectionRange(t.target.selectionStart, s.value.length);
        else {
          var i = s.value.length;
          s.setSelectionRange(i, i), this.focusedOptionIndex = -1;
        }
      } else
        this.changeFocusedOptionIndex(t, this.findLastOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onPageUpKey: function(t) {
      this.scrollInView(0), t.preventDefault();
    },
    onPageDownKey: function(t) {
      this.scrollInView(this.visibleOptions.length - 1), t.preventDefault();
    },
    onEnterKey: function(t) {
      this.overlayVisible ? (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.hide(!0)) : (this.focusedOptionIndex = -1, this.onArrowDownKey(t)), t.preventDefault();
    },
    onSpaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      !n && this.onEnterKey(t);
    },
    onEscapeKey: function(t) {
      this.overlayVisible && this.hide(!0), t.preventDefault(), t.stopPropagation();
    },
    onTabKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n || (this.overlayVisible && this.hasFocusableElements() ? (ze(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      Yt.set("overlay", t, this.$primevue.config.zIndex.overlay), ei(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && ze(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && ze(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Yt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Hi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Qo(this.$el) + "px", Ui(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var s = n.composedPath();
        t.overlayVisible && t.overlay && !s.includes(t.$el) && !s.includes(t.overlay) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var t = this;
      this.scrollHandler || (this.scrollHandler = new Fi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Bi() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Mn(n) && (this.labelClickListener = function() {
          ze(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Mn(t) && t.removeEventListener("click", this.labelClickListener);
      }
    },
    bindMatchMediaOrientationListener: function() {
      var t = this;
      if (!this.matchMediaOrientationListener) {
        var n = matchMedia("(orientation: portrait)");
        this.queryOrientation = n, this.matchMediaOrientationListener = function() {
          t.alignOverlay();
        }, this.queryOrientation.addEventListener("change", this.matchMediaOrientationListener);
      }
    },
    unbindMatchMediaOrientationListener: function() {
      this.matchMediaOrientationListener && (this.queryOrientation.removeEventListener("change", this.matchMediaOrientationListener), this.queryOrientation = null, this.matchMediaOrientationListener = null);
    },
    hasFocusableElements: function() {
      return Vi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
    },
    isOptionExactMatched: function(t) {
      var n;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((n = this.getOptionLabel(t)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale)) == this.searchValue.toLocaleLowerCase(this.filterLocale);
    },
    isOptionStartsWith: function(t) {
      var n;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((n = this.getOptionLabel(t)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)));
    },
    isValidOption: function(t) {
      return Gt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Di(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Co(this.visibleOptions, function(n) {
        return t.isValidOption(n);
      });
    },
    findNextOptionIndex: function(t) {
      var n = this, s = t < this.visibleOptions.length - 1 ? this.visibleOptions.slice(t + 1).findIndex(function(i) {
        return n.isValidOption(i);
      }) : -1;
      return s > -1 ? s + t + 1 : t;
    },
    findPrevOptionIndex: function(t) {
      var n = this, s = t > 0 ? Co(this.visibleOptions.slice(0, t), function(i) {
        return n.isValidOption(i);
      }) : -1;
      return s > -1 ? s : t;
    },
    findSelectedOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidSelectedOption(n);
      });
    },
    findFirstFocusedOptionIndex: function() {
      var t = this.findSelectedOptionIndex();
      return t < 0 ? this.findFirstOptionIndex() : t;
    },
    findLastFocusedOptionIndex: function() {
      var t = this.findSelectedOptionIndex();
      return t < 0 ? this.findLastOptionIndex() : t;
    },
    searchOptions: function(t, n) {
      var s = this;
      this.searchValue = (this.searchValue || "") + n;
      var i = -1, l = !1;
      return Gt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
        return s.isOptionExactMatched(f);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(f) {
        return s.isOptionStartsWith(f);
      })), i !== -1 && (l = !0), i === -1 && this.focusedOptionIndex === -1 && (i = this.findFirstFocusedOptionIndex()), i !== -1 && this.changeFocusedOptionIndex(t, i)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        s.searchValue = "", s.searchTimeout = null;
      }, 500), l;
    },
    changeFocusedOptionIndex: function(t, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = ti(t.list, 'li[id="'.concat(s, '"]'));
        i ? i.scrollIntoView && i.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }) : t.virtualScrollerDisabled || t.virtualScroller && t.virtualScroller.scrollToIndex(n !== -1 ? n : t.focusedOptionIndex);
      });
    },
    autoUpdateModel: function() {
      this.autoOptionFocus && (this.focusedOptionIndex = this.findFirstFocusedOptionIndex()), this.selectOnFocus && this.autoOptionFocus && !this.$filled && this.onOptionSelect(null, this.visibleOptions[this.focusedOptionIndex], !1);
    },
    updateModel: function(t, n) {
      this.writeValue(n, t), this.$emit("change", {
        originalEvent: t,
        value: n
      });
    },
    flatOptions: function(t) {
      var n = this;
      return (t || []).reduce(function(s, i, l) {
        s.push({
          optionGroup: i,
          group: !0,
          index: l
        });
        var f = n.getOptionGroupChildren(i);
        return f && f.forEach(function(m) {
          return s.push(m);
        }), s;
      }, []);
    },
    overlayRef: function(t) {
      this.overlay = t;
    },
    listRef: function(t, n) {
      this.list = t, n && n(t);
    },
    virtualScrollerRef: function(t) {
      this.virtualScroller = t;
    }
  },
  computed: {
    visibleOptions: function() {
      var t = this, n = this.optionGroupLabel ? this.flatOptions(this.options) : this.options || [];
      if (this.filterValue) {
        var s = Ri.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var m = t.getOptionGroupChildren(f), h = m.filter(function(y) {
              return s.includes(y);
            });
            h.length > 0 && l.push(Do(Do({}, f), {}, Rt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Cl(h))));
          }), this.flatOptions(l);
        }
        return s;
      }
      return n;
    },
    // @deprecated use $filled instead
    hasSelectedOption: function() {
      return this.$filled;
    },
    label: function() {
      var t = this.findSelectedOptionIndex();
      return t !== -1 ? this.getOptionLabel(this.visibleOptions[t]) : this.placeholder || "p-emptylabel";
    },
    editableInputValue: function() {
      var t = this.findSelectedOptionIndex();
      return t !== -1 ? this.getOptionLabel(this.visibleOptions[t]) : this.d_value || "";
    },
    equalityKey: function() {
      return this.optionValue ? null : this.dataKey;
    },
    searchFields: function() {
      return this.filterFields || [this.optionLabel];
    },
    filterResultMessageText: function() {
      return Gt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
    },
    filterMessageText: function() {
      return this.filterMessage || this.$primevue.config.locale.searchMessage || "";
    },
    emptyFilterMessageText: function() {
      return this.emptyFilterMessage || this.$primevue.config.locale.emptySearchMessage || this.$primevue.config.locale.emptyFilterMessage || "";
    },
    emptyMessageText: function() {
      return this.emptyMessage || this.$primevue.config.locale.emptyMessage || "";
    },
    selectionMessageText: function() {
      return this.selectionMessage || this.$primevue.config.locale.selectionMessage || "";
    },
    emptySelectionMessageText: function() {
      return this.emptySelectionMessage || this.$primevue.config.locale.emptySelectionMessage || "";
    },
    selectedMessageText: function() {
      return this.$filled ? this.selectionMessageText.replaceAll("{0}", "1") : this.emptySelectionMessageText;
    },
    focusedOptionId: function() {
      return this.focusedOptionIndex !== -1 ? "".concat(this.$id, "_").concat(this.focusedOptionIndex) : null;
    },
    ariaSetSize: function() {
      var t = this;
      return this.visibleOptions.filter(function(n) {
        return !t.isOptionGroup(n);
      }).length;
    },
    isClearIconVisible: function() {
      return this.showClear && this.d_value != null && !this.disabled && !this.loading;
    },
    virtualScrollerDisabled: function() {
      return !this.virtualScrollerOptions;
    },
    containerDataP: function() {
      return rt(Rt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return rt(Rt(Rt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return rt(Rt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return rt(Rt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: bo
  },
  components: {
    InputText: ki,
    VirtualScroller: Si,
    Portal: Jo,
    InputIcon: gi,
    IconField: vi,
    TimesIcon: ko,
    ChevronDownIcon: bi,
    SpinnerIcon: jn,
    SearchIcon: hi,
    CheckIcon: mi,
    BlankIcon: fi
  }
}, zl = ["id", "data-p"], Al = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], El = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Ml = ["data-p"], Tl = ["id"], Pl = ["id"], Rl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Dl(e, t, n, s, i, l) {
  var f = xe("SpinnerIcon"), m = xe("InputText"), h = xe("SearchIcon"), y = xe("InputIcon"), S = xe("IconField"), O = xe("CheckIcon"), $ = xe("BlankIcon"), g = xe("VirtualScroller"), k = xe("Portal"), C = ho("ripple");
  return a(), r("div", G({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), r("input", G({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: l.editableInputValue,
    placeholder: e.placeholder,
    tabindex: e.disabled ? -1 : e.tabindex,
    disabled: e.disabled,
    autocomplete: "off",
    role: "combobox",
    "aria-label": e.ariaLabel,
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": i.overlayVisible,
    "aria-controls": i.overlayVisible ? e.$id + "_list" : void 0,
    "aria-activedescendant": i.focused ? l.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return l.onFocus && l.onFocus.apply(l, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return l.onBlur && l.onBlur.apply(l, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return l.onKeyDown && l.onKeyDown.apply(l, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return l.onEditableInput && l.onEditableInput.apply(l, arguments);
    }),
    "data-p": l.labelDataP
  }, e.ptm("label")), null, 16, Al)) : (a(), r("span", G({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (l.label === "p-emptylabel" ? void 0 : l.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": i.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": i.focused ? l.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return l.onFocus && l.onFocus.apply(l, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return l.onBlur && l.onBlur.apply(l, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return l.onKeyDown && l.onKeyDown.apply(l, arguments);
    }),
    "data-p": l.labelDataP
  }, e.ptm("label")), [pe(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var j;
    return [L(c(l.label === "p-emptylabel" ? " " : (j = l.label) !== null && j !== void 0 ? j : "empty"), 1)];
  })], 16, El)), l.isClearIconVisible ? pe(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), ae(un(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : b("", !0), u("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? pe(e.$slots, "loadingicon", {
    key: 0,
    class: oe(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), ae(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : pe(e.$slots, "dropdownicon", {
    key: 1,
    class: oe(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), ae(un(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(k, {
    appendTo: e.appendTo
  }, {
    default: J(function() {
      return [v(ni, G({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: J(function() {
          return [i.overlayVisible ? (a(), r("div", G({
            key: 0,
            ref: l.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return l.onOverlayClick && l.onOverlayClick.apply(l, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return l.onOverlayKeyDown && l.onOverlayKeyDown.apply(l, arguments);
            }),
            "data-p": l.overlayDataP
          }, e.ptm("overlay")), [u("span", G({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return l.onFirstHiddenFocus && l.onFirstHiddenFocus.apply(l, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), pe(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), r("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [v(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: J(function() {
              return [v(m, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: l.onFilterUpdated,
                onVnodeUpdated: l.onFilterUpdated,
                class: oe(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": l.focusedOptionId,
                onKeydown: l.onFilterKeyDown,
                onBlur: l.onFilterBlur,
                onInput: l.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: J(function() {
                  return [pe(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), ae(h, Gi(G({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), u("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : b("", !0), u("div", G({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [v(g, G({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), oi({
            content: J(function(j) {
              var K = j.styleClass, z = j.contentRef, R = j.items, E = j.getItemOptions, d = j.contentStyle, F = j.itemSize;
              return [u("ul", G({
                ref: function(w) {
                  return l.listRef(w, z);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), K],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(Y, null, fe(R, function(p, w) {
                return a(), r(Y, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(w, E))
                }, [l.isOptionGroup(p) ? (a(), r("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(w, E),
                  style: {
                    height: F ? F + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [pe(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(w, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Pl)) : me((a(), r("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(w, E),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(w, E)
                  }),
                  style: {
                    height: F ? F + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(w, E)),
                  onMousedown: function(de) {
                    return l.onOptionSelect(de, p);
                  },
                  onMousemove: function(de) {
                    return l.onOptionMouseMove(de, l.getOptionIndex(w, E));
                  },
                  onClick: t[8] || (t[8] = Dt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(w, E),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, E, w, "option")), [e.checkmark ? (a(), r(Y, {
                  key: 0
                }, [l.isSelected(p) ? (a(), ae(O, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), ae($, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : b("", !0), pe(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(w, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Rl)), [[C]])], 64);
              }), 128)), i.filterValue && (!R || R && R.length === 0) ? (a(), r("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [pe(e.$slots, "emptyfilter", {}, function() {
                return [L(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [pe(e.$slots, "empty", {}, function() {
                return [L(c(l.emptyMessageText), 1)];
              })], 16)) : b("", !0)], 16, Tl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: J(function(j) {
              var K = j.options;
              return [pe(e.$slots, "loader", {
                options: K
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), pe(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), r("span", G({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : b("", !0), u("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), u("span", G({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return l.onLastHiddenFocus && l.onLastHiddenFocus.apply(l, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, Ml)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, zl);
}
zn.render = Dl;
const Vl = ["role"], Bl = { class: "kx-empty-title" }, Fl = {
  key: 0,
  class: "kx-empty-sub"
}, On = /* @__PURE__ */ Ge({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, n) => (a(), r("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      u("div", {
        class: oe(["kx-empty-ico", e.tone])
      }, [
        v(o(I), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", Bl, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Fl, [
        pe(t.$slots, "hint", {}, () => [
          L(c(e.hint), 1)
        ])
      ])) : b("", !0),
      e.cta ? (a(), ae(o(ce), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, oi({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: J(({ class: s }) => [
            v(o(I), {
              icon: e.ctaIcon,
              class: oe(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : b("", !0)
    ], 8, Vl));
  }
}), Hl = ["disabled", "onClick"], Ul = /* @__PURE__ */ Ge({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = V(null), l = V(null), f = V({ left: "0px", top: "0px", visibility: "hidden" });
    let m = null;
    function h() {
      const g = i.value?.getBoundingClientRect(), k = l.value?.getBoundingClientRect();
      if (!g || !k) return;
      const C = Math.max(0, Math.min(n.x - g.left, g.width - k.width)), j = Math.max(0, Math.min(n.y - g.top, g.height - k.height));
      f.value = { left: `${C}px`, top: `${j}px`, visibility: "visible" };
    }
    function y() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(g) {
      const k = y();
      if (!k.length) return;
      const C = k.indexOf(document.activeElement), j = g === "first" ? 0 : g === "last" ? k.length - 1 : (C + g + k.length) % k.length;
      k[j]?.focus();
    }
    function O(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), S(1)) : g.key === "ArrowUp" ? (g.preventDefault(), S(-1)) : g.key === "Home" ? (g.preventDefault(), S("first")) : g.key === "End" ? (g.preventDefault(), S("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), S(g.shiftKey ? -1 : 1));
    }
    function $(g) {
      g.action(), s("close");
    }
    return Be(() => [n.x, n.y], () => {
      Vt(h);
    }), wn(() => {
      m = document.activeElement instanceof HTMLElement ? document.activeElement : null, Vt(() => {
        h(), S("first");
      }), window.addEventListener("resize", h);
    }), Bn(() => {
      window.removeEventListener("resize", h), m?.focus?.();
    }), (g, k) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: k[2] || (k[2] = (C) => s("close")),
      onContextmenu: k[3] || (k[3] = Dt((C) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: Bt(f.value),
        onClick: k[0] || (k[0] = Dt(() => {
        }, ["stop"])),
        onContextmenu: k[1] || (k[1] = Dt(() => {
        }, ["prevent", "stop"])),
        onKeydown: O
      }, [
        (a(!0), r(Y, null, fe(e.items, (C, j) => (a(), r("button", {
          key: j,
          type: "button",
          role: "menuitem",
          class: oe(["kx-ctx-item", { danger: C.danger }]),
          disabled: C.disabled,
          onClick: (K) => $(C)
        }, c(C.label), 11, Hl))), 128))
      ], 36)
    ], 544));
  }
}), jl = { class: "kx-search" }, Nl = ["aria-label", "value", "placeholder"], Vo = /* @__PURE__ */ Ge({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", jl, [
      v(o(I), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      u("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": e.placeholder || "Search",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: i[0] || (i[0] = (l) => n("update:modelValue", l.target.value))
      }, null, 40, Nl),
      e.modelValue ? (a(), r("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => n("update:modelValue", ""))
      }, [
        v(o(I), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : b("", !0)
    ]));
  }
}), rn = "data-kx-cut-title";
function Kl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Yn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Kl(e))
    e.hasAttribute(rn) || e.setAttribute(rn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(rn)) {
    const s = e.getAttribute(rn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(rn);
  }
}
const Ce = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Yn(e, n.text)), n.observer.observe(e)), Yn(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Yn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, ql = 2e3;
function Bo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), m = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(m, s - t - f)), y = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), O = y < e.requestedMaxHeight && S > y ? "above" : "below", $ = O === "above" ? S : y, g = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), $)), k = Math.min(Math.max(0, e.panelHeight ?? g), g), C = O === "above" ? e.anchor.top - n - k : e.anchor.bottom + n, j = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - j.left),
    width: Math.round(f),
    maxHeight: g,
    side: O,
    top: Math.round(C - j.top)
  };
}
const Ci = /* @__PURE__ */ Ge({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: ql }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = V(null), l = V({ position: "fixed", visibility: "hidden" });
    function f() {
      const C = n.anchor, j = i.value;
      if (!C || !j) return;
      const K = C.getBoundingClientRect(), z = n.width === "anchor" ? Math.max(n.minWidth, K.width) : Math.max(n.minWidth, n.width), R = {
        anchor: K,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: z,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, E = Bo(R);
      Object.assign(j.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${E.width}px`,
        maxHeight: `${E.maxHeight}px`,
        visibility: "hidden"
      });
      const d = j.getBoundingClientRect(), F = Bo({
        ...R,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${F.left}px`,
        top: `${F.top}px`,
        width: `${F.width}px`,
        maxHeight: `${F.maxHeight}px`,
        "--anchored-panel-available-height": `${F.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      l.value = p;
    }
    let m = null, h = !1;
    function y() {
      h || !n.open || (h = !0, requestAnimationFrame(() => {
        h = !1, n.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (m = new ResizeObserver(y), i.value && m.observe(i.value), n.anchor && m.observe(n.anchor));
    }
    function O() {
      m?.disconnect(), m = null, h = !1;
    }
    Be(() => n.open, async (C) => {
      O(), C && (l.value = { position: "fixed", visibility: "hidden" }, await Vt(), f(), S());
    }, { immediate: !0 });
    function $(C) {
      if (!n.open) return;
      const j = C.composedPath();
      i.value && j.includes(i.value) || n.anchor && j.includes(n.anchor) || s("update:open", !1);
    }
    function g(C) {
      !n.open || C.key !== "Escape" || (C.preventDefault(), C.stopImmediatePropagation(), s("update:open", !1));
    }
    function k() {
      n.open && f();
    }
    return document.addEventListener("click", $), document.addEventListener("keydown", g, !0), window.addEventListener("resize", k), window.addEventListener("scroll", k, !0), Bn(() => {
      O(), document.removeEventListener("click", $), document.removeEventListener("keydown", g, !0), window.removeEventListener("resize", k), window.removeEventListener("scroll", k, !0);
    }), (C, j) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Bt(l.value)
    }, [
      pe(C.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function Wl(e, t) {
  if (e && typeof e == "object") {
    const n = e, s = n.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
const uo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Gl(e) {
  const t = e.meta?.type || "";
  return t && uo[t] ? t : e.kind;
}
function Zl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Yl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Xl(e, t) {
  return String(e.meta?.icon || t);
}
function dt(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function co() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Jl(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e.dependencies || []) {
    const s = String(n.component || n.name || n.id || "");
    s && t.set(s, {
      ...n,
      dependencyId: n.id,
      component: s,
      is_root: n.is_root ?? !0,
      used_by: n.used_by || [],
      used_by_count: n.used_by_count || 0,
      source: n.source || "hub"
    });
  }
  for (const n of e.modules || []) {
    const s = String(n.name || "");
    if (!s) continue;
    const i = t.get(s);
    if (i)
      t.set(s, {
        ...i,
        version: i.version || n.version || "",
        is_root: i.is_root ?? n.is_root ?? !n.transitive,
        used_by: i.used_by || n.used_by || [],
        used_by_count: i.used_by_count ?? n.used_by_count ?? 0,
        source: i.source || n.source || "hub"
      });
    else {
      const l = n.used_by || [], f = n.used_by_count || l.length || 0;
      if (n.is_root !== !0 && n.transitive === !0 && f === 0) continue;
      const m = s.split("/");
      t.set(s, {
        id: s,
        namespace: m.length > 1 ? m[0] : "",
        name: m[m.length - 1] || s,
        component: s,
        version: n.version || "",
        is_root: n.is_root ?? !n.transitive,
        used_by: l,
        used_by_count: f,
        source: n.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((n) => n.installed !== !1);
}
function Fo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Ql({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: m }) {
  const h = V(null), y = V(null), S = V(""), O = V([]), $ = V(!1), g = V("readme"), k = V([]), C = N(() => O.value.filter((q) => q.kind === "env.variable")), j = N(() => O.value.filter((q) => q.kind === "ns.requirement")), K = N(() => {
    const q = {};
    for (const _ of O.value) {
      if (_.kind === "env.variable" || _.kind === "ns.requirement") continue;
      const Q = Gl(_);
      (q[Q] ||= []).push(_);
    }
    return Object.entries(q).map(([_, Q]) => ({
      key: _,
      label: uo[_]?.label || _,
      icon: uo[_]?.icon || "tabler:point",
      items: Q
    })).sort((_, Q) => Q.items.length - _.items.length);
  }), z = N(() => k.value.find((q) => q.version === h.value?.version) || k.value[0]), R = N(() => h.value ? s(h.value.component) : void 0), E = N(() => !!(R.value && i(R.value))), d = N(() => R.value && !i(R.value) ? l(R.value) : ""), F = N(() => !!(R.value && f(R.value))), p = N(() => Tn(y.value) || !!(R.value && m(R.value)));
  async function w(q) {
    try {
      const _ = t.value.find((B) => B.component === q);
      return _?.entries ? _.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((B) => B.component === q)?.entries || [];
    } catch (_) {
      return dt("modules:entries", _), [];
    }
  }
  async function te(q, _) {
    if (_ && _.full_name) return _;
    const Q = n.value.find((T) => Pn(T, q));
    if (Q) return Q;
    try {
      const T = q.split("/").pop() || q, Z = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((ee) => Pn(ee, q));
      if (Z) return Z;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function de(q) {
    const _ = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : go(q), Q = s(_), T = "full_name" in q ? q : void 0;
    h.value = {
      component: _,
      label: T ? dn(T) : _,
      description: T?.description || "",
      version: Q ? ut(Q) : String(T?.latest_version || ""),
      installed: !!Q,
      installedId: Q?.id
    }, y.value = T || null, S.value = "", O.value = [], k.value = [], g.value = "readme", $.value = !0;
    try {
      const [B, Z, ee, ie] = await Promise.all([
        te(_, T),
        e.getReadme(_).then((ne) => ne.content || "").catch(() => ""),
        Q ? w(_) : Promise.resolve([]),
        e.listVersions(_).then((ne) => ne.items || []).catch(() => [])
      ]);
      y.value = B, S.value = Z, O.value = ee, k.value = ie, h.value && (h.value = {
        ...h.value,
        label: dn(B),
        description: B.description || h.value.description,
        version: Q ? ut(Q) : String(B.latest_version || h.value.version)
      }), Z || (g.value = "overview");
    } finally {
      $.value = !1;
    }
  }
  function le() {
    h.value = null;
  }
  async function M() {
    if (!h.value) return;
    const q = h.value.component, _ = s(q);
    h.value = {
      ...h.value,
      installed: !!_,
      installedId: _?.id,
      version: _ ? ut(_) : h.value.version
    }, O.value = _ ? await w(q) : [];
  }
  return {
    selected: h,
    selectedModule: y,
    detailReadme: S,
    detailEntries: O,
    detailLoading: $,
    detailTab: g,
    detailVersions: k,
    envVars: C,
    requirements: j,
    detailGroups: K,
    versionMeta: z,
    selectedInstalledDep: R,
    selectedCanUpdate: E,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: F,
    selectedIsPrivate: p,
    loadEntriesFor: w,
    findModule: te,
    openDetail: de,
    closeDetail: le,
    refreshSelectedDetail: M
  };
}
const er = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function tr(e, t) {
  const n = V(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Be(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), vo(l);
  const f = N(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), m = N(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: m };
}
function Ho(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function nr({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: m, showToast: h, notifyModulesChanged: y }) {
  const S = V(!1), O = V(null), $ = V("block"), g = V(!1), k = V(!1), C = V(null), j = V(null), K = V([]), z = V(null), R = V(null), E = V([]), { phase: d, elapsedSec: F } = tr(g, er), p = N(() => {
    const q = n.value;
    return !t.value?.installed || !q || s(q) ? "" : i(q);
  }), w = N(() => O.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : E.value.length > 0 ? `Still required by: ${E.value.join(", ")}. Uninstall those root modules first.` : j.value ? Ho(j.value) : R.value && !C.value ? R.value : C.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), te = N(() => O.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : E.value.length > 0 ? `Still required by: ${E.value.join(", ")}. Uninstall those root modules first.` : j.value ? Ho(j.value) : "" : "No module selected.");
  async function de(q) {
    l(q) && (O.value = q, $.value = "block", z.value = null, R.value = null, E.value = [], C.value = null, j.value = null, K.value = [], S.value = !0, le());
  }
  async function le() {
    const q = O.value;
    if (q) {
      k.value = !0, z.value = null, R.value = null, E.value = [], C.value = null, j.value = null, K.value = [];
      try {
        const _ = await e.uninstall({ id: q.id, component: q.component, dry_run: !0, migration_policy: $.value });
        C.value = _.preview || _.payload?.preview || null, j.value = _.applicable === !1 ? _.blocked ?? null : null, !C.value && !j.value && (R.value = "Uninstall preview returned no preview data.");
      } catch (_) {
        if (_ instanceof je && _.code === "NOT_FOUND") {
          S.value = !1, O.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await m();
          return;
        }
        dt("modules:uninstall-preview", _), _ instanceof je && (z.value = _.code), R.value = Ae(_, "uninstall preview failed");
      } finally {
        k.value = !1;
      }
    }
  }
  async function M() {
    const q = O.value;
    if (!(!q || te.value)) {
      g.value = !0, z.value = null, R.value = null, K.value = [];
      try {
        const _ = await e.uninstall({ id: q.id, component: q.component, migration_policy: $.value });
        K.value = Qn(_), h("ok", `Module uninstalled: ${q.id}`), y(), await f(), await m();
      } catch (_) {
        if (dt("modules:uninstall", _), _ instanceof je && (z.value = _.code, E.value = Qi(_.details), K.value = Qn(_.details), _.code === "NOT_FOUND")) {
          S.value = !1, O.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await m();
          return;
        }
        R.value = Ae(_, "uninstall failed");
      } finally {
        g.value = !1;
      }
    }
  }
  return Be($, () => {
    S.value && O.value && !g.value && le();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: O,
    uninstallPolicy: $,
    uninstallRunning: g,
    uninstallPreviewLoading: k,
    uninstallPreview: C,
    uninstallExecution: K,
    uninstallCode: z,
    uninstallError: R,
    uninstallRequiredBy: E,
    uninstallPhase: d,
    uninstallElapsedSec: F,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: w,
    uninstallActionBlockedReason: te,
    openUninstallDialog: de,
    previewUninstall: le,
    runUninstall: M
  };
}
function St(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function or(e) {
  for (const t of e.plans || []) {
    const n = St(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Dn(e, t, n = !1) {
  const s = "plans" in t ? or(t) : St(t);
  if (s) throw new je("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new je("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const l = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (l.success !== !0)
    throw new je("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Vn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const po = "kickside/kickside", Je = "keeper/keeper", wo = "0.5.116", ir = `>=${wo}`, Ii = { includeEntries: !1, includeMigrations: !1 };
function _i(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function An(e) {
  const t = _i(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function $i(e) {
  return e.modules?.find((t) => t.name === Je && t.installed !== !1);
}
async function fo(e) {
  const t = await e.listDependencies(Ii), n = $i(t);
  if (An(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === Je && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${wo} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Uo(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function sr(e, t) {
  const n = Vn(e), s = Vn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((m) => m.name === l.name || !l.name.includes(":") && m.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Uo(f[0].value) !== Uo(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const xi = `Update Keeper to ${wo} or newer first, then retry the KickSide update.`;
async function ar(e, t, n) {
  const s = t.root, i = An(n) ? `>=${_i(n)}` : ir, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: Je, version: i, parameters: Vn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], m = f && St(f);
  if (m) throw new Error(`Keeper: ${m}`);
  const h = l.install_payload?.dependencies, y = h?.[0], S = f?.graph?.find(($) => $.module === Je)?.version, O = new Map(t.state.modules?.map(($) => [$.name, $.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || y?.component !== Je || y.id !== s.id || y.version !== i || !sr(s.parameters, y.parameters) || !An(S) || f?.graph?.some(($) => $.module !== Je && O.get($.module) !== $.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${xi}`);
  await Dn(e, l);
  for (let $ = 0; $ < 12; $++) {
    try {
      const g = await e.listDependencies(Ii), k = $i(g), C = await e.securityProjectionStatus();
      if (k?.version && An(k.version) && C.current) return k.version;
    } catch {
    }
    $ < 11 && await new Promise((g) => setTimeout(g, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function lr({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: m, refreshSelectedDetail: h }) {
  const y = V({}), S = V(!1), O = V(!1), $ = V(null);
  let g = !1;
  const k = N(() => t.value.filter((T) => {
    const B = E(T);
    return s(T) && i(T) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && z(B.latestVersion, ut(T));
  }));
  function C(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function j(T, B) {
    const Z = C(T), ee = C(B), ie = Math.max(Z.length, ee.length);
    for (let ne = 0; ne < ie; ne++) {
      const ve = Z[ne] || 0, ge = ee[ne] || 0;
      if (ve !== ge) return ve > ge ? 1 : -1;
    }
    return String(T || "").localeCompare(String(B || ""));
  }
  function K(T = []) {
    const B = T.find((Z) => Z.is_latest) || T[0];
    return String(B?.version || "");
  }
  function z(T, B) {
    return !!(T && B && T !== B && j(T, B) > 0);
  }
  function R(T) {
    const B = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function E(T) {
    return T?.component && y.value[T.component] || null;
  }
  function d(T, B) {
    const Z = y.value[T];
    y.value = {
      ...y.value,
      [T]: {
        component: T,
        currentVersion: B.currentVersion ?? Z?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? Z?.latestVersion ?? "",
        status: B.status ?? Z?.status ?? "current",
        message: B.message
      }
    };
  }
  function F(T) {
    const B = E(T);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(T) {
    const B = E(T)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function w(T) {
    const B = E(T)?.status;
    return B === "planning" || B === "updating";
  }
  async function te() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const T = {};
    let B = 0, Z = 0;
    try {
      for (const ee of t.value) {
        if (!s(ee) || !i(ee)) continue;
        const ie = ut(ee);
        try {
          const ne = await e.listVersions(ee.component), ve = K(ne.items), ge = z(ve, ie) ? "available" : "current";
          ge === "available" && B++, T[ee.component] = { component: ee.component, currentVersion: ie, latestVersion: ve, status: ge }, y.value = { ...T };
        } catch (ne) {
          Z++, T[ee.component] = {
            component: ee.component,
            currentVersion: ie,
            latestVersion: "",
            status: "failed",
            message: Ae(ne, "version scan failed")
          }, y.value = { ...T };
        }
      }
      l("ok", `Found ${B} update${B === 1 ? "" : "s"}${Z ? `, ${Z} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function de(T, B) {
    const Z = T.component;
    d(Z, { status: "planning", message: void 0 });
    try {
      const ee = await e.planInstall({ id: T.dependencyId, component: Z, version: B, migration_policy: "up" }), ie = St(ee);
      return ie ? (d(Z, { status: "blocked", message: ie }), null) : ee;
    } catch (ee) {
      const ie = Ae(ee, "update plan failed");
      return d(Z, { status: "failed", message: ie }), null;
    }
  }
  async function le(T) {
    const B = y.value[Je]?.latestVersion;
    d(Je, { currentVersion: T.active, status: "planning" });
    try {
      const Z = await ar(e, T, B);
      d(Je, { status: "updated", currentVersion: Z, latestVersion: Z });
    } catch (Z) {
      throw d(Je, { status: "failed", message: Ae(Z, "Keeper update failed") }), Z;
    }
  }
  async function M(T) {
    if (!e || !T.component || O.value || g) return !1;
    g = !0;
    let B = !1;
    try {
      let Z = E(T);
      if (!Z) {
        const ve = ut(T), ge = await e.listVersions(T.component), Ee = K(ge.items);
        Z = {
          component: T.component,
          currentVersion: ve,
          latestVersion: Ee,
          status: z(Ee, ve) ? "available" : "current"
        }, d(T.component, Z);
      }
      if (!Z.latestVersion || !z(Z.latestVersion, ut(T))) return !0;
      const ee = R(Z.latestVersion), ie = T.component === po ? await fo(e) : null;
      let ne = await de(T, ee);
      if (!ne) return !1;
      if (ie && (await le(ie), B = !0, ne = await de(T, ee), !ne)) {
        const ve = E(T)?.message || "KickSide update paused";
        return d(T.component, { message: `Keeper was updated. ${ve}` }), !1;
      }
      return d(T.component, { status: "updating" }), await Dn(e, ne), d(T.component, {
        status: "updated",
        currentVersion: Z.latestVersion,
        latestVersion: Z.latestVersion
      }), B || f(), !0;
    } catch (Z) {
      const ee = Ae(Z, "update failed");
      return d(T.component, { status: "failed", message: B ? `Keeper was updated. ${ee}` : ee }), !1;
    } finally {
      try {
        B && (f(), await q());
      } finally {
        g = !1;
      }
    }
  }
  async function q() {
    try {
      await m(), await h();
    } catch (T) {
      l("error", `Module status could not be refreshed: ${Ae(T, "refresh failed")}`);
    }
  }
  async function _(T, B) {
    for (const ie of T) d(ie.component, { status: "planning" });
    const Z = await e.planBatchInstall({
      dependencies: T.map((ie) => ({
        id: ie.dependencyId,
        component: ie.component,
        version: R(E(ie).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ee = /* @__PURE__ */ new Map();
    for (const ie of Z.plans) {
      const ne = St(ie);
      ne && ee.set(ie.dependency?.component || "Unknown module", ne);
    }
    if (!Z.applicable || ee.size) {
      for (const ne of T) d(ne.component, {
        status: ee.has(ne.component) ? "blocked" : "skipped",
        message: ee.get(ne.component) || "Batch not applied because its plan is blocked"
      });
      const ie = ee.size ? [...ee].map(([ne, ve]) => `${ne}: ${ve}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return $.value = {
        message: B ? `Keeper was updated. ${ie}` : ie,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", $.value.message), null;
    }
    if (!Z.install_payload?.dependencies?.length)
      throw new je("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Z;
  }
  async function Q() {
    if (O.value || g || k.value.length === 0) return;
    O.value = !0, $.value = null;
    let T = [...k.value], B = !1, Z = !1, ee = "plan";
    try {
      const ie = T.some((ge) => ge.component === po) ? await fo(e) : null;
      let ne = await _(T, !1);
      if (!ne || ie && (ee = "install", await le(ie), B = !0, T = T.filter((ge) => ge.component !== Je), ee = "plan", ne = await _(T, !0), !ne))
        return;
      const ve = T.length + (B ? 1 : 0);
      for (const ge of T) d(ge.component, { status: "updating" });
      ee = "install", await Dn(e, ne), Z = !0;
      for (const ge of T) d(ge.component, { status: "updated" });
      l("ok", `Updated ${ve} module${ve === 1 ? "" : "s"}`);
    } catch (ie) {
      const ne = Ae(ie, "update failed"), ve = B ? `Keeper was updated. ${ne}` : ne;
      for (const ge of T) d(ge.component, { status: "failed", message: ve });
      $.value = {
        message: `Could not ${ee} updates. ${ve}`,
        code: ie instanceof je ? ie.code : void 0
      }, l("error", ve);
    } finally {
      try {
        (B || Z) && f(), await q();
      } finally {
        O.value = !1;
      }
    }
  }
  return {
    updateScan: y,
    updateScanLoading: S,
    updateAllRunning: O,
    updateAllError: $,
    availableUpdates: k,
    updateInfoForDep: E,
    updateStatusLabel: F,
    updateStatusIcon: p,
    updateStatusBusy: w,
    scanInstalledUpdates: te,
    updateInstalledDependency: M,
    updateAllAvailable: Q
  };
}
function rr({ hub: e, loadCatalog: t }) {
  const n = V(!1), s = V(!1), i = V(!1), l = V(!1), f = V(null), m = V(""), h = V(!1), y = V(!1), S = V(null), O = N(() => f.value?.orgs || []), $ = N(() => f.value?.username || f.value?.user_id || ""), g = N(() => !!f.value?.authenticated), k = N(() => !!(f.value?.authenticated && f.value?.expired)), C = N(() => g.value ? "Hub token" : "Set Hub token"), j = N(() => {
    const F = f.value?.expires_at;
    if (!F) return "";
    const p = new Date(F);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function K(F) {
    f.value = F?.authenticated ? F : null;
    const p = Io(F);
    i.value = p, l.value = p;
  }
  async function z() {
    try {
      const { data: F } = await Un.get("/api/v1/user/me");
      n.value = !!(F?.success && F?.security?.is_admin);
    } catch (F) {
      dt("modules:auth", F), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function R() {
    try {
      const F = await e.authStatus();
      K(F);
    } catch (F) {
      dt("modules:hub-auth", F);
    }
  }
  async function E() {
    const F = m.value.trim();
    if (!F) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, y.value = !0;
    try {
      const p = await e.authenticate(F);
      K(p), Io(p) ? (m.value = "", h.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (p) {
      S.value = Ae(p, "failed to save Hub token");
    } finally {
      y.value = !1;
    }
  }
  async function d() {
    S.value = null;
    try {
      await e.logout();
    } catch (F) {
      S.value = Ae(F, "failed to clear Hub token");
      return;
    }
    K(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: f,
    hubToken: m,
    showTokenPanel: h,
    hubConnecting: y,
    hubError: S,
    hubOrgs: O,
    hubIdentity: $,
    hubTokenStored: g,
    hubTokenExpired: k,
    hubTokenActionLabel: C,
    hubExpiry: j,
    applyHubAuthStatus: K,
    loadAuth: z,
    loadHubAuth: R,
    saveHubToken: E,
    clearHubToken: d
  };
}
const ur = ["kickside", "kickside-plugin"], jo = "kickside", dr = "https://portal.wippy.ai/account/tokens", cr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", pr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function fr() {
  const e = yo(Un), t = V(!0), n = V(null), s = rr({ hub: e, loadCatalog: nn }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: m,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: O,
    hubError: $,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: C,
    hubTokenExpired: j,
    hubTokenActionLabel: K,
    hubExpiry: z,
    loadAuth: R,
    loadHubAuth: E,
    saveHubToken: d,
    clearHubToken: F
  } = s, p = V([]), w = es(e, N(() => new Set(p.value.map((D) => D.component.toLowerCase()))), Wl), te = w.running;
  Be(te, (D, ue) => {
    ue && !D && Pt();
  });
  const de = V(""), le = V("all"), M = V(!1), q = V(null), _ = V(!0), Q = V([]), T = V(!1), B = V(null), Z = V(""), ee = V("downloads"), ie = Ql({
    hub: e,
    installed: p,
    catalog: Q,
    installedDepFor: kt,
    installedCanUpdate: Tt,
    installedUpdateDisabledReason: _n,
    installedCanUninstall: Kt,
    installedIsPrivate: Sn
  }), {
    selected: ne,
    selectedModule: ve,
    detailReadme: ge,
    detailEntries: Ee,
    detailLoading: Qe,
    detailTab: vt,
    detailVersions: gt,
    envVars: Oe,
    requirements: It,
    detailGroups: Ne,
    versionMeta: et,
    selectedInstalledDep: ct,
    selectedCanUpdate: Ze,
    selectedUpdateDisabledReason: pt,
    selectedCanUninstall: _t,
    selectedIsPrivate: $t,
    openDetail: Ke,
    closeDetail: Fe,
    refreshSelectedDetail: ft
  } = ie, mt = nr({
    hub: e,
    selected: ne,
    selectedInstalledDep: ct,
    installedIsRoot: st,
    installedUninstallDisabledReason: In,
    installedCanUninstall: Kt,
    refreshAll: Pt,
    refreshSelectedDetail: ft,
    showToast: Re,
    notifyModulesChanged: co
  }), {
    uninstallDialogOpen: xt,
    uninstallDep: x,
    uninstallPolicy: P,
    uninstallRunning: H,
    uninstallPreviewLoading: X,
    uninstallPreview: se,
    uninstallExecution: re,
    uninstallCode: be,
    uninstallError: Me,
    uninstallRequiredBy: qe,
    uninstallPhase: Te,
    uninstallElapsedSec: tt,
    selectedUninstallBlockedReason: nt,
    uninstallBlockedReason: He,
    uninstallActionBlockedReason: ke,
    openUninstallDialog: Ye,
    previewUninstall: Xe,
    runUninstall: Se
  } = mt, Ue = lr({
    hub: e,
    installed: p,
    installedError: q,
    installedCanUpdate: Tt,
    installedIsRoot: st,
    showToast: Re,
    notifyModulesChanged: co,
    refreshAll: Pt,
    refreshSelectedDetail: ft
  }), {
    updateScanLoading: ot,
    updateAllRunning: Jt,
    updateAllError: Ot,
    availableUpdates: Lt,
    updateInfoForDep: zt,
    updateStatusLabel: it,
    updateStatusIcon: Ft,
    updateStatusBusy: At,
    scanInstalledUpdates: Et,
    updateInstalledDependency: Ie,
    updateAllAvailable: U
  } = Ue, A = N(() => {
    const D = /* @__PURE__ */ new Set();
    for (const ue of p.value)
      if (ue.installed !== !1)
        for (const at of _o(ue)) D.add(at);
    return D;
  }), $e = N(() => ts(Q.value, Z.value)), bt = N(() => $e.value.filter((D) => !qn(D) && !ns(D))), yt = N(() => Z.value.trim() || bt.value.length < 7 ? [] : [...bt.value].sort((D, ue) => (ue.total_downloads || 0) - (D.total_downloads || 0)).slice(0, 6)), Nn = N(() => new Set(yt.value.map(Rn))), Ht = N(() => os(bt.value.filter((D) => !Nn.value.has(Rn(D))), ee.value)), Qt = N(() => p.value.filter((D) => D.installed !== !1).length), Ut = N(() => {
    const D = de.value.trim().toLowerCase(), ue = le.value, at = p.value.filter((De) => De.installed === !1 || ue === "root" && !st(De) || ue === "transitive" && st(De) || ue === "local" && De.source !== "local" ? !1 : D ? [
      De.component,
      De.id,
      De.name,
      De.namespace,
      De.version,
      De.source,
      en(De),
      We(De),
      Fo(De),
      ut(De)
    ].filter(Boolean).join(" ").toLowerCase().includes(D) : !0);
    return is(at, Pe);
  }), Mt = N(() => l.value && !i.value), Le = V(null), jt = N(() => Le.value !== null);
  function Pe(D) {
    return Q.value.find((ue) => Pn(ue, D));
  }
  function Kn(D) {
    return Fn({ full_name: D.component });
  }
  function Nt(D) {
    const ue = Pe(D.component);
    return ue ? cn(ue) : "tabler:package";
  }
  function Sn(D) {
    return Tn(Pe(D.component)) || Tn(D);
  }
  function st(D) {
    return ss(D || {});
  }
  function en(D) {
    return as(D);
  }
  function We(D) {
    return ls(D);
  }
  function Cn(D) {
    return Pe(D.component)?.description || us(D);
  }
  function In(D) {
    if (st(D)) return "";
    const ue = We(D);
    return ue ? `Installed as a dependency; ${ue}` : "Installed as a dependency of another module";
  }
  function Tt(D) {
    return !!(D?.component && D.source !== "local");
  }
  function _n(D) {
    return D.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Kt(D) {
    return !!(D && st(D));
  }
  function qn(D) {
    return _o(D).some((ue) => A.value.has(ue));
  }
  function kt(D) {
    return p.value.find((ue) => Pn(ue, D));
  }
  function Re(D, ue) {
    const at = ri?.toast;
    typeof at == "function" ? at({ severity: D === "ok" ? "success" : "error", summary: ue }) : (n.value = { kind: D, message: ue }, setTimeout(() => {
      n.value?.message === ue && (n.value = null);
    }, 5e3));
  }
  function tn() {
    ne.value && W({
      full_name: ne.value.component,
      latest_version: ne.value.version,
      description: ne.value.description
    });
  }
  function Wn() {
    const D = ne.value && kt(ne.value.component);
    D && Tt(D) && ye(D);
  }
  function Gn() {
    const D = ne.value && kt(ne.value.component);
    D && Kt(D) && Ye(D);
  }
  async function $n() {
    M.value = !0, q.value = null;
    try {
      p.value = Jl(await e.listDependencies());
    } catch (D) {
      p.value = [], dt("modules:listDependencies", D), q.value = Ae(D, "dependency graph unavailable");
    }
    M.value = !1;
  }
  async function nn() {
    T.value = !0, B.value = null;
    try {
      Q.value = (await e.fetchAllByKeyword(ur, 100, !0)).filter(rs);
    } catch (D) {
      D instanceof je && (D.code === "UNAUTHORIZED" || D.code === "FORBIDDEN") ? m.value = !1 : D instanceof je && D.status === 503 ? B.value = cr : (dt("modules:catalog", D), B.value = Ae(D, `failed to load ${jo} catalog`));
    } finally {
      T.value = !1;
    }
  }
  async function Zn() {
    T.value = !0, await E(), await nn();
  }
  async function Pt() {
    await Promise.all([$n(), nn()]);
  }
  function W(D) {
    const ue = go(D);
    Le.value = {
      mode: "install",
      component: ue,
      version: D.latest_version ? String(D.latest_version) : "",
      currentId: null,
      catalogItem: Pe(ue) || D,
      installedDep: null
    };
  }
  function ye(D) {
    Tt(D) && (Le.value = {
      mode: "update",
      component: D.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: D.dependencyId || null,
      catalogItem: Pe(D.component) || null,
      installedDep: D
    });
  }
  function we() {
    Le.value = null;
  }
  async function _e() {
    await Pt(), await ft(), we();
  }
  return wn(() => {
    li("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), qi(async () => {
    let D;
    try {
      if (await R(), !i.value) return;
      D = Zn(), await Promise.all([$n(), w.refresh()]);
    } finally {
      t.value = !1;
    }
    await D;
  }), {
    LABEL: jo,
    HUB_PORTAL: dr,
    UNINSTALL_MIGRATION_OPTIONS: pr,
    initialLoading: t,
    accessDenied: Mt,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: O,
    hubError: $,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: C,
    hubTokenExpired: j,
    hubTokenActionLabel: K,
    hubExpiry: z,
    selected: ne,
    selectedModule: ve,
    detailReadme: ge,
    detailEntries: Ee,
    detailLoading: Qe,
    detailTab: vt,
    detailVersions: gt,
    envVars: Oe,
    requirements: It,
    detailGroups: Ne,
    versionMeta: et,
    selectedInstalledDep: ct,
    selectedCanUpdate: Ze,
    selectedUpdateDisabledReason: pt,
    selectedCanUninstall: _t,
    selectedIsPrivate: $t,
    selectedUninstallBlockedReason: nt,
    entryName: Zl,
    entryDesc: Yl,
    entryIcon: Xl,
    installed: p,
    installedFilter: de,
    installedKindFilter: le,
    installedTotal: Qt,
    updateScanLoading: ot,
    updateAllRunning: Jt,
    updateAllError: Ot,
    availableUpdates: Lt,
    installedLoading: M,
    installedError: q,
    installedOpen: _,
    catalog: Q,
    catalogLoading: T,
    catalogError: B,
    browseFilter: Z,
    sortBy: ee,
    availableItems: bt,
    featured: yt,
    sortedItems: Ht,
    visibleInstalled: Ut,
    catalogItemFor: Pe,
    installedAccent: Kn,
    installedIcon: Nt,
    installedIsPrivate: Sn,
    installedIsRoot: st,
    installedRole: en,
    installedSummary: Cn,
    installedUsedBy: We,
    installedCanUpdate: Tt,
    installedUpdateDisabledReason: _n,
    installedCanUninstall: Kt,
    installedMigrationSummary: Fo,
    updateInfoForDep: zt,
    updateStatusLabel: it,
    updateStatusIcon: Ft,
    updateStatusBusy: At,
    scanInstalledUpdates: Et,
    updateInstalledDependency: Ie,
    updateAllAvailable: U,
    installDialogOpen: jt,
    installTarget: Le,
    closeInstallDialog: we,
    onInstallChanged: _e,
    uninstallDialogOpen: xt,
    uninstallDep: x,
    uninstallPolicy: P,
    uninstallRunning: H,
    uninstallPreviewLoading: X,
    uninstallPreview: se,
    uninstallExecution: re,
    uninstallCode: be,
    uninstallError: Me,
    uninstallRequiredBy: qe,
    uninstallBlockedReason: He,
    uninstallActionBlockedReason: ke,
    uninstallPhase: Te,
    uninstallElapsedSec: tt,
    previewUninstall: Xe,
    executionStepLabel: si,
    openDetail: Ke,
    closeDetail: Fe,
    detailInstall: tn,
    detailUpdate: Wn,
    detailUninstall: Gn,
    refreshAll: Pt,
    saveHubToken: d,
    clearHubToken: F,
    openUpdateDialog: ye,
    openUninstallDialog: Ye,
    installedUninstallDisabledReason: In,
    runUninstall: Se,
    installRun: w,
    installsLocked: te
  };
}
const mr = ["aria-label", "aria-busy"], br = /* @__PURE__ */ Ge({
  __name: "NativeDialog",
  props: {
    visible: { type: Boolean },
    busy: { type: Boolean },
    label: {},
    headerClass: {},
    contentClass: {},
    footerClass: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = V(null);
    async function l() {
      await Vt();
      const m = i.value;
      m && (n.visible && !m.open ? m.showModal() : !n.visible && m.open && m.close());
    }
    function f(m) {
      m.preventDefault(), n.busy || s("close");
    }
    return Be(() => n.visible, l), wn(l), Bn(() => {
      i.value?.open && i.value.close();
    }), (m, h) => (a(), r("dialog", {
      ref_key: "dialog",
      ref: i,
      autofocus: "",
      tabindex: "-1",
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: f,
      onClose: h[1] || (h[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      u("header", {
        class: oe(e.headerClass)
      }, [
        pe(m.$slots, "header"),
        v(o(ce), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (y) => s("close"))
        }, {
          icon: J(({ class: y }) => [
            v(o(I), {
              icon: "tabler:x",
              "aria-hidden": "true",
              class: oe(y)
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: oe(e.contentClass)
      }, [
        pe(m.$slots, "default")
      ], 2),
      m.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        pe(m.$slots, "footer")
      ], 2)) : b("", !0)
    ], 40, mr));
  }
}), hr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], vr = { class: "p-select-label" }, gr = {
  key: 0,
  class: "kx-ps-val"
}, yr = { class: "kx-ps-val-label" }, kr = {
  key: 1,
  class: "kx-ps-ph"
}, wr = { class: "p-select-dropdown" }, Sr = { class: "p-select-overlay kx-ps-panel" }, Cr = {
  key: 0,
  class: "p-select-header"
}, Ir = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], _r = ["id", "aria-label"], $r = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, xr = ["id", "aria-selected", "onClick", "onMousemove"], Or = { class: "kx-ps-opt-body" }, Lr = { class: "kx-ps-opt-title" }, zr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Ar = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Er = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Mr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Tr = ["disabled"], Pr = 8, No = /* @__PURE__ */ Ge({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    searchPlaceholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = V(null), l = V(null), f = V(!1), m = V(""), h = V(0), y = Zi(), S = N(() => n.remote || n.items.length > Pr), O = N(() => n.items.some((z) => z.group)), $ = N(() => {
      const z = m.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && z && ![d.title, d.subtitle, d.id, d.group].some((w) => w?.toLowerCase().includes(z))) continue;
        const F = d.group || "Other", p = R.get(F);
        p ? p.push(d) : R.set(F, [d]);
      }
      let E = 0;
      return [...R.entries()].sort((d, F) => d[0].localeCompare(F[0])).map(([d, F]) => ({ group: d, items: F.map((p) => ({ item: p, index: E++ })) }));
    }), g = N(() => $.value.flatMap((z) => z.items)), k = N(() => n.items.find((z) => z.id === n.modelValue)), C = N(() => g.value[h.value] ? `${y}-${h.value}` : void 0);
    Be(m, () => {
      h.value = 0;
    }), Be([f, m], ([z, R]) => {
      z && n.remote && s("search", R);
    }), Be(() => n.disabled, (z) => {
      z && (f.value = !1);
    }), Be(f, async (z) => {
      if (!z) {
        i.value?.focus();
        return;
      }
      m.value = "", h.value = Math.max(0, g.value.findIndex(({ item: R }) => R.id === n.modelValue)), await Vt(), l.value?.focus();
    });
    function j(z) {
      n.disabled || n.loading || (s("update:modelValue", z.id), f.value = !1);
    }
    async function K(z) {
      if (z.key === "Escape" && f.value) {
        z.preventDefault(), z.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(z.key)) return;
      if (z.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (z.key === "Enter") {
        const d = g.value[h.value];
        d && j(d.item);
        return;
      }
      const R = g.value.length - 1;
      h.value = z.key === "Home" ? 0 : z.key === "End" ? R : Math.max(0, Math.min(R, h.value + (z.key === "ArrowDown" ? 1 : -1))), await Vt(), i.value?.getRootNode()?.querySelector(`[id="${C.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (z, R) => (a(), r(Y, null, [
      u("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": f.value,
        "aria-controls": o(y),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: R[0] || (R[0] = (E) => f.value = !f.value),
        onKeydown: K
      }, [
        u("span", vr, [
          k.value ? (a(), r("span", gr, [
            k.value.icon ? (a(), ae(o(I), {
              key: 0,
              icon: k.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : b("", !0),
            u("span", yr, c(k.value.title), 1)
          ])) : (a(), r("span", kr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", wr, [
          v(o(I), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, hr),
      v(Ci, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (E) => f.value = E),
        anchor: i.value
      }, {
        default: J(() => [
          u("div", Sr, [
            S.value ? (a(), r("div", Cr, [
              me(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": R[1] || (R[1] = (E) => m.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(y),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": C.value,
                onKeydown: K
              }, null, 40, Ir), [
                [ii, m.value]
              ])
            ])) : b("", !0),
            u("ul", {
              id: o(y),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(Y, null, fe($.value, (E) => (a(), r(Y, {
                key: E.group
              }, [
                O.value ? (a(), r("li", $r, c(E.group), 1)) : b("", !0),
                (a(!0), r(Y, null, fe(E.items, ({ item: d, index: F }) => (a(), r("li", {
                  id: `${o(y)}-${F}`,
                  key: d.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": F === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => j(d),
                  onMousemove: (p) => h.value = F
                }, [
                  d.icon ? (a(), ae(o(I), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : b("", !0),
                  u("span", Or, [
                    u("span", Lr, c(d.title), 1),
                    d.subtitle ? (a(), r("span", zr, c(d.subtitle), 1)) : b("", !0)
                  ])
                ], 42, xr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", Ar, "Loading…")) : !g.value.length && !e.error ? (a(), r("li", Er, "No matches")) : b("", !0)
            ], 8, _r),
            e.error ? (a(), r("div", Mr, c(e.error), 1)) : b("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (E) => s("more"))
            }, "Load more", 8, Tr)) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Rr(e) {
  if (!e) return null;
  let t;
  if (typeof e == "number")
    t = e;
  else {
    const n = e.trim();
    if (/^\d+$/.test(n))
      t = Number(n);
    else {
      const s = Date.parse(n);
      return Number.isNaN(s) ? null : s;
    }
  }
  return Number.isFinite(t) ? t < 1e12 ? t * 1e3 : t : null;
}
function mo(e, t) {
  const n = Rr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, m = 6e4, h = 60 * m, y = 24 * h, S = 30 * y, O = 365 * y, $ = s - n;
  if (f && $ < 0) {
    const C = -$;
    return C < m ? "in <1m" : C < h ? `in ${Math.floor(C / m)}m` : C < y ? `in ${Math.floor(C / h)}h` : `in ${Math.floor(C / y)}d`;
  }
  const g = Math.max(0, $);
  if (g < m) return "just now";
  const k = i ? " ago" : "";
  return g < h ? `${Math.floor(g / m)}m${k}` : g < y ? `${Math.floor(g / h)}h${k}` : l === "year" ? g < S ? `${Math.floor(g / y)}d${k}` : g < O ? `${Math.floor(g / S)}mo${k}` : `${Math.floor(g / O)}y${k}` : `${Math.floor(g / y)}d${k}`;
}
function En() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function Dr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Ko(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const Xn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Vr(e) {
  return e.severity === "warning";
}
function Br(e) {
  return e.severity === "info";
}
const Fr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function qo(e) {
  return Fr.includes(e) ? e : "clean";
}
function Hr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Ur(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const y = String(h.module || ""), S = h.version ? String(h.version) : void 0, O = h.outcome_code === "TIMEOUT";
    O && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const $ = (O ? [] : h.findings || []).map((g, k) => ({
      id: `${y}#${k}`,
      module: y,
      version: S,
      severity: Hr(g.severity),
      title: String(g.title || "Issue"),
      detail: g.detail ? String(g.detail) : void 0,
      location: g.location ? String(g.location) : void 0
    }));
    for (const g of $) s.push(g);
    n.push({
      module: y,
      version: S,
      status: Ko(qo(h.status), $),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: $
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, m = t.overall_status ? Ko(qo(t.overall_status), s) : Dr(s);
  return {
    status: i && m !== "critical" ? "timed_out" : m,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: n,
    findings: s,
    scanned: f,
    total: l
  };
}
const jr = "existing_short";
function Nr({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const m = V([]), h = V({}), y = V({}), S = N(() => {
    const x = /* @__PURE__ */ new Map();
    for (const P of m.value) {
      const H = String(P.module || "");
      x.has(H) || x.set(H, []), x.get(H).push(P);
    }
    return Array.from(x.entries()).map(([P, H]) => ({ module: P, items: H, direct: !H.every((X) => xn(X, e.component)) })).sort((P, H) => P.direct === H.direct ? P.module.localeCompare(H.module) : P.direct ? -1 : 1);
  }), O = N(() => m.value.filter((x) => !xn(x, e.component))), $ = N(() => m.value.filter((x) => !ie(x))), g = N(() => m.value.length - O.value.length), k = N(() => m.value.filter((x) => x.missing === !0).map(he).filter(Boolean)), C = N(() => m.value.filter((x) => !w(x.value)).length), j = N(() => gt().length), K = V(!1), z = V(null);
  let R = null;
  const E = V(0), d = V({}), F = N(() => Object.keys(d.value).length);
  let p = 0;
  function w(x) {
    return x == null || typeof x == "string" && !x.trim();
  }
  function te(x) {
    return x == null ? "" : typeof x == "object" ? JSON.stringify(x) : String(x);
  }
  function de(x) {
    if (x.expected_type) return x.expected_type;
    const P = [x.value, x.default, ...(x.suggestions || []).map((H) => H.value)];
    for (const H of P) {
      if (typeof H == "boolean" || typeof H == "number") return typeof H;
      if (Array.isArray(H)) return "array";
      if (H && typeof H == "object") return "object";
    }
    return "string";
  }
  function le(x, P) {
    if (typeof P != "string") return P;
    const H = P.trim(), X = de(x);
    if (X === "boolean") return /^(true|false)$/.test(H) ? H === "true" : P;
    if (X === "number" || X === "integer") return H && Number.isFinite(Number(H)) ? Number(H) : P;
    if (X === "array" || X === "object")
      try {
        return JSON.parse(H);
      } catch {
        return P;
      }
    return P;
  }
  function M(x, P) {
    const H = de(x);
    return H === "array" ? Array.isArray(P) : H === "object" ? P !== null && typeof P == "object" && !Array.isArray(P) : H === "integer" ? typeof P == "number" && Number.isInteger(P) : typeof P === H && (H !== "number" || Number.isFinite(P));
  }
  function q(x) {
    const P = y.value[he(x)];
    return P !== void 0 && !w(P) && !M(x, le(x, P));
  }
  function _(x, P) {
    const H = he(x);
    if (!H || ie(x)) return;
    const X = te(P ?? ""), se = le(x, P ?? ""), re = w(se) || !M(x, se) ? void 0 : { value: typeof se == "string" ? se.trim() : se, transitive: xn(x, e.component) };
    if (y.value[H] === X && JSON.stringify(h.value[H]) === JSON.stringify(re)) return;
    y.value = { ...y.value, [H]: X };
    const be = { ...h.value };
    re ? be[H] = re : delete be[H], h.value = be, i();
  }
  function Q(x) {
    return q(x);
  }
  function T(x) {
    const P = de(x);
    return P === "boolean" ? "expects true or false" : `expects ${P === "integer" || P === "object" || P === "array" ? "an" : "a"} ${P}`;
  }
  const B = N(() => m.value.filter(q).map(he).filter(Boolean));
  function Z(x) {
    const P = y.value[he(x)];
    return P !== void 0 ? P : te(x.value);
  }
  function ee(x) {
    return x.missing === !0;
  }
  function ie(x) {
    return xn(x, e.component) && x.missing !== !0 && x.value_source !== "provided" && x.value_source !== "provided_bare" && !(he(x) in h.value) && !(he(x) in y.value);
  }
  function ne() {
    const x = [], P = [];
    for (const [H, X] of Object.entries(h.value))
      (X.transitive ? P : x).push({ name: H, value: X.value });
    return { parameters: x, requirement_bindings: P };
  }
  function ve(x) {
    const P = /* @__PURE__ */ new Set(), H = [];
    for (const X of x.suggestions || []) {
      const se = te(X.value).trim();
      if (!se || P.has(se)) continue;
      P.add(se);
      const re = String(X.label || se).trim(), be = [X.kind, X.source, X.description].filter(Boolean).map(String).join(" | ");
      H.push({ label: re && re !== se ? `${re} (${se})` : se, value: se, title: be });
    }
    return H;
  }
  function ge(x) {
    for (const P of t.value?.recommended_parameters || [])
      if (P.name === x && te(P.value).trim() !== "") return te(P.value);
    return "";
  }
  function Ee(x) {
    const P = new Set((x.suggestions || []).filter((H) => H.source === jr).map((H) => te(H.value).trim()).filter(Boolean));
    return P.size === 1 ? [...P][0] : "";
  }
  function Qe(x) {
    const P = he(x);
    if (!P || ie(x) || !w(Z(x))) return "";
    const H = Ee(x);
    if (H) return H;
    const X = ge(P).trim();
    if (X) return X;
    const se = te(x.default).trim();
    if (se) return se;
    const re = ve(x).map((Me) => Me.value).filter(Boolean);
    if (re.length === 1) return re[0];
    const be = vt(x);
    return be.length && be[0].score > 0 && (be.length === 1 || be[0].score > be[1].score) ? be[0].value : "";
  }
  function vt(x) {
    return String(x.expected_kind || "").trim() !== "security.scope" ? [] : (x.suggestions || []).map((P) => {
      const H = te(P.value).trim(), X = String(P.label || "").toLowerCase(), se = String(P.description || "").toLowerCase();
      let re = 0;
      return H || (re -= 1e3), (X.includes("system") || se.includes("system") || se.includes("internal")) && (re -= 50), (X.includes("admin") || se.includes("full access") || se.includes("assign sparingly")) && (re -= 50), (se.includes("signed-in") || se.includes("authenticated")) && (re += 30), (X === "user" || X === "member") && (re += 20), { value: H, score: re };
    }).filter((P) => P.value).sort((P, H) => H.score - P.score || P.value.localeCompare(H.value));
  }
  function gt() {
    const x = [];
    for (const P of $.value) {
      if (!ee(P)) continue;
      const H = he(P), X = Qe(P);
      H && X && x.push({ name: H, value: X });
    }
    return x;
  }
  function Oe(x) {
    return Qe(x) !== "";
  }
  function It(x) {
    const P = he(x), H = Qe(x);
    if (!P || !H) {
      s.value = "requirements", E.value++;
      return;
    }
    _(x, H);
  }
  function Ne() {
    const x = gt();
    if (!x.length) {
      s.value = "requirements", E.value++;
      return;
    }
    for (const P of x) {
      const H = m.value.find((X) => he(X) === P.name);
      H && _(H, String(P.value));
    }
  }
  function et() {
    return $.value.filter((x) => w(Z(x)) && (x.missing || x.value_source === "conflict" || x.expected_type || ve(x).length)).map((x) => ({ name: x.full_id || he(x) }));
  }
  const ct = N(() => et().length);
  function Ze(x, P) {
    return w(P) || !M(x, P) ? !1 : !x.expected_kind || !!x.suggestions?.some((H) => H.value === P);
  }
  function pt(x) {
    const P = { ...d.value };
    for (const H of x) {
      const X = P[H];
      X?.value !== void 0 && (delete P[H], _(X, X.value));
    }
    return P;
  }
  async function _t(x) {
    if (!f.value || K.value) return;
    const P = pt(x), H = p;
    if (await l(), H !== p || !f.value) return;
    const X = {};
    for (const se of $.value) {
      const re = he(se), be = P[re];
      be && w(Z(se)) && se.expected_type === be.expected_type && se.expected_kind === be.expected_kind && Ze(se, be.value) && (X[re] = be);
    }
    d.value = X;
  }
  function $t(x) {
    const P = { ...d.value };
    for (const H of x) delete P[H];
    d.value = P;
  }
  function Ke(x) {
    !f.value || K.value || pt(x);
  }
  async function Fe(x) {
    const P = et();
    if (!f.value || !P.length || K.value) return;
    mt();
    const H = p, X = new AbortController();
    R = X, K.value = !0, z.value = null, d.value = {}, await new Promise((se) => {
      let re = !1, be = !1;
      const Me = (nt) => {
        if (re) return;
        if (re = !0, clearTimeout(qe), X.signal.aborted || H !== p || R !== X) {
          se();
          return;
        }
        R = null;
        const He = nt && typeof nt == "object" ? nt : {};
        if (He.success === !0) {
          const ke = new Set(P.map((Se) => Se.name)), Ye = {}, Xe = new Map((He.requirements || []).map((Se) => [Se.full_id, Se]));
          m.value = m.value.map((Se) => ({
            ...Se,
            resolution_error: Xe.get(Se.full_id)?.resolution_error
          }));
          for (const Se of He.parameters || []) {
            const Ue = m.value.find((ot) => (ot.full_id || he(ot)) === Se.name || he(ot) === Se.name);
            if (!Ue || !ke.has(Ue.full_id || he(Ue)) || !Ze(Ue, Se.value) || typeof Se.reason != "string" || !Se.reason.trim()) {
              z.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            Ye[he(Ue)] = { ...Ue, value: Se.value, choice_reason: Se.reason };
          }
          d.value = Ye, Object.keys(Ye).length ? z.value = { tone: "success", message: "Review AI suggestions before applying." } : z.value || (z.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          z.value = {
            tone: "warning",
            code: He.code,
            kind: He.kind,
            details: He.details,
            message: He.error || "AI could not resolve these settings. Choose a value manually."
          };
        K.value = !1, se();
      }, qe = setTimeout(() => {
        Me({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), X.abort();
      }, 2e4);
      X.signal.addEventListener("abort", () => {
        re || (re = !0, clearTimeout(qe), se());
      }, { once: !0 });
      const Te = n.value, tt = {
        component: Te?.component || e.component,
        ...Te?.version ? { version: Te.version } : {},
        ...Te?.id ? { current_id: Te.id } : {},
        parameters: Te?.parameters || [],
        requirement_bindings: Te?.requirement_bindings || [],
        requirements: P,
        signal: X.signal,
        accept: () => {
          re || (be = !0);
        },
        respond: Me
      };
      x?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: tt, bubbles: !0, composed: !0 })), be || Me({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function ft(x) {
    t.value = x, m.value = (x.requirements || []).filter((H) => H.name !== "required_setup" && H.short_name !== "required_setup");
    const P = new Set(m.value.map(he));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([H]) => P.has(H))), y.value = Object.fromEntries(Object.entries(y.value).filter(([H]) => {
      const X = m.value.find((se) => he(se) === H);
      return X !== void 0 && q(X);
    }));
  }
  function mt() {
    R?.abort(), R = null, K.value = !1, p++, d.value = {}, z.value = null;
  }
  function xt() {
    mt(), m.value = [], h.value = {}, y.value = {}, K.value = !1, z.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: F,
    acceptSuggestions: _t,
    rejectSuggestions: $t,
    editSuggestions: Ke,
    displayValue: te,
    requirements: m,
    requirementGroups: S,
    rootRequirements: O,
    editableRequirements: $,
    transitiveRequirementCount: g,
    missingRequirements: k,
    boundRequirementCount: C,
    autoFitCount: j,
    aiResolving: K,
    aiResolutionNotice: z,
    typeInvalidRequirements: B,
    highlightTick: E,
    aiResolvableCount: ct,
    setParameter: _,
    requirementTypeInvalid: Q,
    requirementTypeHint: T,
    requirementValue: Z,
    requirementMissing: ee,
    requirementReadOnly: ie,
    requirementOptions: ve,
    intent: ne,
    applyPlan: ft,
    recommendedValueFor: ge,
    autoFitValue: Qe,
    canAutoFitRequirement: Oe,
    autoFitRequirement: It,
    autoFitRequirements: Ne,
    resolveRequirementsWithAI: Fe,
    abortAI: mt,
    resetRequirements: xt
  };
}
function Ln(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Kr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = V(En()), l = V(/* @__PURE__ */ new Set()), f = V(!1);
  let m = 0, h = null;
  const y = N(() => i.value.findings.filter(Vr)), S = N(() => i.value.findings.filter(Br)), O = N(() => y.value.filter((z) => !l.value.has(z.id)));
  function $(z) {
    const R = new Set(l.value);
    R.add(z.id), l.value = R;
  }
  function g() {
    const z = new Set(l.value);
    for (const R of y.value) z.add(R.id);
    l.value = z;
  }
  function k(z) {
    const R = z ? Ln(z) : null;
    R !== h && (m++, h = R, i.value = { ...En(), total: z?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function C() {
    const z = n.value?.install_payload;
    if (!t || !e.component || !s.value || !z) return;
    const R = n.value?.graph || [], E = Ln(R), d = ++m;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const F = await t.scan({ component: z.component, version: z.version });
      if (d !== m) return;
      const p = Ur(F);
      if (Ln(p.modules) !== E)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (F) {
      if (d === m) {
        let p = "error", w = Ae(F, "The reviewer did not return a result.");
        F instanceof je && (F.code === "TIMEOUT" || F.status === 504 ? (p = "timed_out", F.code !== "TIMEOUT" && (w = "The reviewer did not respond before the deadline.")) : (F.code === "UNAVAILABLE" || F.code === "UNKNOWN" || F.code === "NETWORK" || F.status === 404 || F.status === 503) && (p = "unavailable")), i.value = { ...En(), status: p, total: R.length, error: w };
      }
    }
  }
  function j() {
    if (!s.value || !n.value) return;
    const z = n.value.graph || [];
    m++, h = Ln(z), i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: z.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function K() {
    m++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: y, notes: S, unacknowledgedSoft: O, acknowledge: $, acknowledgeAllSoft: g, resetScanForPlan: k, runScanNow: C, skipScan: j, cancelScan: K };
}
const qr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Jn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Wr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Gr(e, t) {
  const n = yo(Un), s = V("overview"), i = V(""), l = V("pin"), f = V([]), m = V(!1), h = N(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), y = N(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function S() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const O = N(() => e.installedDep ? ut(e.installedDep) : ""), $ = V(""), g = V(!1), k = V(null), C = V(null), j = V(!1), K = V(!1), z = V(null), R = V(null), E = V(null), d = N(() => (k.value?.graph || []).filter((W) => W.direct || W.module === e.component)), F = N(() => (k.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = N(() => ds(k.value?.graph || [])), w = N(() => {
    const W = [], ye = (we, _e) => {
      for (const D of we)
        W.push({ ...D, level: _e }), ye(D.children, _e + 1);
    };
    return ye(p.value, 0), W;
  }), te = N(() => k.value?.module_count || k.value?.graph?.length || 0), de = N(() => (k.value?.graph || []).reduce((W, ye) => W + (ye.size_bytes || 0), 0));
  function le(W) {
    return fs(W, { currentVersion: O.value, targetModule: e.component });
  }
  const M = Nr({ props: e, plan: k, plannedRequest: C, activeSection: s, invalidatePlan: tn, refreshPlan: kt, planCurrent: K }), {
    pendingSuggestions: q,
    pendingCount: _,
    acceptSuggestions: Q,
    rejectSuggestions: T,
    editSuggestions: B,
    displayValue: Z,
    requirements: ee,
    requirementGroups: ie,
    rootRequirements: ne,
    transitiveRequirementCount: ve,
    editableRequirements: ge,
    missingRequirements: Ee,
    boundRequirementCount: Qe,
    autoFitCount: vt,
    aiResolvableCount: gt,
    aiResolving: Oe,
    aiResolutionNotice: It,
    resolveRequirementsWithAI: Ne,
    highlightTick: et,
    setParameter: ct,
    requirementValue: Ze,
    requirementMissing: pt,
    requirementReadOnly: _t,
    requirementOptions: $t,
    typeInvalidRequirements: Ke,
    requirementTypeInvalid: Fe,
    requirementTypeHint: ft,
    canAutoFitRequirement: mt,
    autoFitRequirement: xt,
    autoFitRequirements: x,
    intent: P,
    applyPlan: H,
    resetRequirements: X,
    abortAI: se
  } = M, re = V("up"), be = V([]), Me = N(() => be.value.length > 0), qe = N({
    get: () => Me.value ? "up" : re.value,
    set: (W) => {
      re.value = W;
    }
  }), Te = N(() => Me.value ? [Jn[0]] : Jn), tt = N(() => k.value?.migrations || []), nt = N(() => k.value?.dependency?.id || k.value?.install_payload?.id || ""), He = Kr({ props: e, hub: n, plan: k, planCurrent: K }), {
    scan: ke,
    acknowledged: Ye,
    criticalConfirmed: Xe,
    softFindings: Se,
    notes: Ue,
    unacknowledgedSoft: ot,
    acknowledge: Jt,
    acknowledgeAllSoft: Ot,
    resetScanForPlan: Lt,
    runScanNow: zt,
    skipScan: it,
    cancelScan: Ft
  } = He, At = N(() => ke.value.findings.length - Ue.value.length), Et = N(() => {
    const W = j.value || Oe.value ? { tone: "loading" } : _.value ? { tone: "warn", badge: String(_.value) } : Ee.value.length || Ke.value.length ? { tone: "danger", badge: String(Ee.value.length + Ke.value.length) } : ee.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[ke.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: j.value ? { tone: "loading" } : z.value ? { tone: "danger" } : k.value ? { tone: "none", badge: String(te.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: ye, badge: At.value ? String(At.value) : void 0 },
      review: tt.value.length ? { tone: "none", badge: String(tt.value.length) } : { tone: "none" }
    };
  }), Ie = V(!1), U = V(!1), A = V(null), $e = V(null), bt = V(null), yt = V(null), Nn = N(() => Qn(A.value || yt.value)), Ht = V(""), Qt = V(0);
  let Ut = null, Mt = null, Le = 0, jt = 0, Pe = 0;
  function Kn() {
    Ht.value = "", Qt.value = 0;
    const W = Date.now();
    Ut = setInterval(() => {
      Qt.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ye = bs("keeper.hub", (we) => {
        const _e = qr[Wr(we)];
        _e && (Ht.value = _e);
      });
      Mt = typeof ye == "function" ? ye : null;
    } catch {
      Mt = null;
    }
  }
  function Nt() {
    if (Ut && (clearInterval(Ut), Ut = null), Mt) {
      try {
        Mt();
      } catch {
      }
      Mt = null;
    }
  }
  function Sn() {
    const { parameters: W, requirement_bindings: ye } = P(), _e = [...(e.mode === "update" ? Vn(e.installedDep?.parameters) : []).filter((D) => !W.some((ue) => ue.name === D.name || !D.name.includes(":") && ue.name.split(":").pop() === D.name)), ...W];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: qe.value,
      parameters: _e.length ? _e : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function st(W, ye) {
    const we = ri?.toast;
    typeof we == "function" && we({ severity: W === "ok" ? "success" : "error", summary: ye });
  }
  async function en(W) {
    const ye = k.value;
    if (!n || !e.component || !ye || !K.value || St(ye) || _.value || Oe.value) return;
    const we = ++Pe, _e = () => we === Pe && e.open;
    W ? U.value = !0 : Ie.value = !0, A.value = null, bt.value = null, $e.value = null, yt.value = null, W || Kn();
    let D = !1;
    try {
      if (!W && e.mode === "update" && e.component === po) {
        if (await fo(n)) throw new Error(xi);
        if (!_e()) return;
      }
      const ue = await Dn(n, ye, W);
      if (!_e() || (W || await ms(n, be.value, {
        isCurrent: _e,
        onPhase: (at) => {
          Ht.value = at;
        }
      }), !_e())) return;
      if (A.value = ue, !W) {
        const at = e.mode === "update" ? "updated" : "installed";
        st("ok", `Module ${at}: ${ue.dependency?.id || e.component}`), co(), D = !0;
      }
    } catch (ue) {
      if (!_e()) return;
      dt("install:run", ue), ue instanceof je && (bt.value = ue.code, yt.value = ue.details), $e.value = Ae(ue, W ? "preview failed" : "install failed"), st("error", $e.value);
    } finally {
      we === Pe && (W ? U.value = !1 : (Ie.value = !1, Nt()));
    }
    D && t("changed");
  }
  const We = N(() => !k.value || z.value ? "modules" : _.value || Oe.value || Ee.value.length || Ke.value.length || !K.value || St(k.value) ? "requirements" : ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !Xe.value || ot.value.length ? "scan" : null), Cn = N(() => Ie.value || U.value || j.value || !k.value || !!z.value || !K.value || _.value > 0 || Oe.value || ke.value.status === "scanning" || s.value === "scan" && ke.value.status === "idle"), In = N(() => {
    if (_.value) return `Review ${_.value} AI suggestion${_.value === 1 ? "" : "s"}`;
    if (Oe.value) return "Resolving settings…";
    if (!K.value) return "Validating settings…";
    const W = Ee.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Tt = N(() => Ie.value || U.value || j.value || !k.value || !!z.value || !K.value || _.value > 0 || Oe.value), _n = N(() => Ie.value ? e.mode === "update" ? "Updating…" : "Installing…" : ke.value.status === "scanning" ? "Waiting for security scan…" : We.value === "scan" && ke.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ke.value.status === "timed_out" && (!We.value || We.value === "scan") ? We.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : We.value === "scan" && s.value === "scan" && (ke.value.status === "warnings" || ke.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Kt() {
    if (Cn.value) return;
    const W = We.value;
    if (W === "requirements") {
      s.value = "requirements", et.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !Xe.value || (Ot(), We.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    en(!1);
  }
  function qn() {
    if (!k.value || !K.value || St(k.value) || _.value || Oe.value || Ke.value.length) {
      s.value = "requirements", et.value++;
      return;
    }
    s.value = "review", en(!0);
  }
  async function kt() {
    if (!n || !e.component) return;
    Re && (clearTimeout(Re), Re = null);
    const W = ++Le;
    K.value = !1, j.value = !0, z.value = null, R.value = null, E.value = null;
    const ye = Sn();
    try {
      const we = await n.planInstall(ye);
      if (W !== Le || !e.open) return;
      const _e = ps(we.requirements || []);
      if (be.value = _e, W !== Le) return;
      C.value = ye, H(we), K.value = Ke.value.length === 0, Lt(we.graph || []);
    } catch (we) {
      if (W !== Le || !e.open) return;
      dt("install:plan", we), k.value = null, C.value = null, ke.value = En(), z.value = Ae(we, "failed to plan install"), we instanceof je && (R.value = we.code, E.value = we.details);
    } finally {
      W === Le && (j.value = !1);
    }
  }
  let Re = null;
  function tn() {
    Le++, K.value = !1, se(), Wn();
  }
  function Wn() {
    Re && clearTimeout(Re), Re = setTimeout(() => {
      kt();
    }, 350);
  }
  async function Gn() {
    if (f.value = [], !(!n || !e.component)) {
      m.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        dt("install:versions", W);
      } finally {
        m.value = !1;
      }
    }
  }
  async function $n() {
    if ($.value = "", !(!n || !e.component)) {
      g.value = !0;
      try {
        const W = await n.getReadme(e.component);
        $.value = W.content || "";
      } catch {
      } finally {
        g.value = !1;
      }
    }
  }
  function nn() {
    Le++, s.value = "overview", k.value = null, C.value = null, K.value = !1, j.value = !1, be.value = [], Ie.value = !1, U.value = !1, z.value = null, R.value = null, E.value = null, qe.value = "up", A.value = null, $e.value = null, bt.value = null, yt.value = null, X(), Lt(), $.value = "", f.value = [];
  }
  async function Zn() {
    const W = ++jt;
    nn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Gn(), $n()]), !(!e.open || W !== jt) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await kt());
  }
  Be(() => e.open, (W) => {
    if (W) {
      Zn();
      return;
    }
    se(), Nt(), Pe++, Ie.value = !1, U.value = !1, jt++, Le++, Ft(), Re && (clearTimeout(Re), Re = null);
  }, { immediate: !0 }), Be([i, l], () => {
    e.open && n && tn();
  }, { flush: "sync" }), Be(qe, () => {
    e.open && n && (k.value || j.value) && tn();
  }, { flush: "sync" }), vo(() => {
    Pe++, se(), Nt(), jt++, Le++, Ft(), Re && clearTimeout(Re);
  });
  function Pt() {
    se(), Pe++, Ie.value = !1, U.value = !1, Nt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Et,
    blockingSection: We,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: m,
    versionMeta: y,
    currentVersion: O,
    // overview
    readme: $,
    readmeLoading: g,
    // plan
    plan: k,
    planCurrent: K,
    planLoading: j,
    planError: z,
    planCode: R,
    planErrorDetails: E,
    directModules: d,
    transitiveModules: F,
    planTree: p,
    planRows: w,
    moduleCount: te,
    totalSize: de,
    badgesForNode: le,
    // requirements
    requirements: ee,
    requirementGroups: ie,
    rootRequirements: ne,
    editableRequirements: ge,
    transitiveRequirementCount: ve,
    missingRequirements: Ee,
    boundRequirementCount: Qe,
    autoFitCount: vt,
    aiResolvableCount: gt,
    aiResolving: Oe,
    aiResolutionNotice: It,
    resolveRequirementsWithAI: Ne,
    pendingSuggestions: q,
    pendingCount: _,
    acceptSuggestions: Q,
    rejectSuggestions: T,
    editSuggestions: B,
    displayValue: Z,
    highlightTick: et,
    setParameter: ct,
    requirementValue: Ze,
    requirementMissing: pt,
    requirementReadOnly: _t,
    requirementOptions: $t,
    requirementConfiguredBy: cs,
    typeInvalidRequirements: Ke,
    requirementTypeInvalid: Fe,
    requirementTypeHint: ft,
    canAutoFitRequirement: mt,
    autoFitRequirement: xt,
    autoFitRequirements: x,
    // review / options
    requiredSetup: Me,
    migrationPolicy: qe,
    migrationOptions: Te,
    migrations: tt,
    destinationId: nt,
    INSTALL_MIGRATION_OPTIONS: Jn,
    // scan
    scan: ke,
    acknowledged: Ye,
    criticalConfirmed: Xe,
    softFindings: Se,
    notes: Ue,
    scanIssueCount: At,
    unacknowledgedSoft: ot,
    acknowledge: Jt,
    acknowledgeAllSoft: Ot,
    runScanNow: zt,
    skipScan: it,
    // execution
    running: Ie,
    dryRunning: U,
    result: A,
    resultError: $e,
    resultCode: bt,
    resultErrorDetails: yt,
    resultExecution: Nn,
    executionStepLabel: si,
    progressPhase: Ht,
    elapsedSec: Qt,
    requirementStatusMessage: In,
    primaryDisabled: Cn,
    previewDisabled: Tt,
    primaryLabel: _n,
    primaryAction: Kt,
    preview: qn,
    refreshPlan: kt,
    close: Pt
  };
}
const Zr = { class: "km-2p-head-icon" }, Yr = { class: "km-2p-head-text" }, Xr = { class: "km-2p-head-title" }, Jr = { class: "km-2p-head-sub" }, Qr = { class: "km-dim km-mono" }, eu = { class: "km-2p" }, tu = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, nu = ["onClick"], ou = { class: "km-2p-navlabel" }, iu = { class: "km-2p-navstatus" }, su = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, au = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, lu = {
  key: 4,
  class: "km-navbadge"
}, ru = { class: "km-sec" }, uu = { class: "km-ov-hero" }, du = { class: "km-ov-icon" }, cu = { class: "km-grow km-min0" }, pu = { class: "km-row-wrap" }, fu = { class: "km-ov-name" }, mu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, bu = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, hu = { class: "km-ov-org km-mono" }, vu = {
  key: 0,
  class: "km-ov-desc"
}, gu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, yu = {
  key: 2,
  class: "km-hint"
}, ku = { class: "km-field" }, wu = { class: "km-ver-row" }, Su = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Cu = ["aria-pressed"], Iu = ["title"], _u = ["aria-pressed"], $u = { class: "km-hint" }, xu = { class: "km-ov-meta" }, Ou = { class: "km-meta-row" }, Lu = {
  key: 0,
  class: "km-meta-row"
}, zu = {
  key: 1,
  class: "km-meta-row"
}, Au = ["title"], Eu = {
  key: 2,
  class: "km-meta-row"
}, Mu = {
  key: 3,
  class: "km-meta-row"
}, Tu = {
  key: 4,
  class: "km-meta-row"
}, Pu = {
  key: 5,
  class: "km-meta-row"
}, Ru = {
  key: 3,
  class: "km-loading"
}, Du = {
  key: 4,
  class: "km-ov-readme"
}, Vu = { class: "km-sec" }, Bu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Fu = {
  key: 0,
  class: "km-code"
}, Hu = { class: "km-sec-title" }, Uu = {
  key: 0,
  class: "km-dim"
}, ju = { class: "km-mlist" }, Nu = ["title"], Ku = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, qu = { class: "km-mrow-badge kx-tag-caps" }, Wu = { class: "km-mrow-name km-mono" }, Gu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Zu = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Yu = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Xu = { class: "km-sec" }, Ju = {
  key: 1,
  class: "km-empty-inline"
}, Qu = { class: "km-sec-title" }, ed = { class: "km-dim" }, td = { class: "km-req-toolbar" }, nd = {
  key: 0,
  class: "km-code"
}, od = {
  key: 1,
  class: "km-code"
}, id = {
  key: 2,
  class: "km-mono"
}, sd = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, ad = { class: "km-grow" }, ld = { class: "km-req-group-head" }, rd = { class: "km-mono" }, ud = {
  key: 0,
  class: "km-dim"
}, dd = { class: "km-req-meta" }, cd = { class: "km-mono km-req-name" }, pd = {
  key: 0,
  class: "km-req-flag"
}, fd = {
  key: 1,
  class: "km-chip km-mono"
}, md = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], bd = ["id"], hd = ["value", "title"], vd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, gd = { class: "km-req-foot" }, yd = {
  key: 0,
  class: "km-req-src"
}, kd = {
  key: 1,
  class: "km-req-invalid"
}, wd = {
  key: 2,
  class: "km-req-invalid"
}, Sd = {
  key: 3,
  class: "km-req-info"
}, Cd = {
  key: 4,
  class: "km-req-info"
}, Id = ["aria-label"], _d = { class: "km-mono" }, $d = { class: "km-row-gap" }, xd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Od = { class: "km-code" }, Ld = { key: 0 }, zd = {
  key: 4,
  class: "km-req-desc"
}, Ad = { class: "km-sec" }, Ed = { class: "km-sec-title" }, Md = {
  key: 0,
  class: "km-scan-run"
}, Td = {
  key: 1,
  class: "km-msg km-msg-info"
}, Pd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Rd = { class: "km-grow" }, Dd = {
  key: 3,
  class: "km-empty-inline"
}, Vd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Bd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Fd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Hd = {
  key: 1,
  class: "km-scan-overall"
}, Ud = {
  key: 2,
  class: "km-msg km-msg-err"
}, jd = { class: "km-scan-mod-head" }, Nd = { class: "km-mono km-scan-mod-name" }, Kd = { class: "km-chip" }, qd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Wd = { class: "km-grow km-min0" }, Gd = { class: "km-finding-head" }, Zd = { class: "km-finding-title" }, Yd = {
  key: 0,
  class: "km-finding-detail"
}, Xd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Jd = ["onClick"], Qd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, ec = {
  key: 3,
  class: "km-check km-mt"
}, tc = {
  key: 7,
  class: "km-adv km-mt"
}, nc = { class: "km-adv-body" }, oc = { class: "km-grow km-min0" }, ic = { class: "km-finding-head" }, sc = { class: "km-finding-title" }, ac = {
  key: 0,
  class: "km-finding-detail"
}, lc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, rc = { class: "km-sec" }, uc = { class: "km-sec-title" }, dc = { class: "km-review-grid" }, cc = { class: "km-review-tile" }, pc = { class: "km-review-tile" }, fc = { class: "km-review-tile" }, mc = { class: "km-review-tile" }, bc = { class: "km-field" }, hc = {
  key: 0,
  class: "km-hint"
}, vc = {
  key: 1,
  class: "km-mig-list"
}, gc = { class: "km-mono km-trunc" }, yc = { class: "km-chip" }, kc = { class: "km-hint" }, wc = { class: "km-adv" }, Sc = { class: "km-adv-body" }, Cc = { class: "km-meta-row" }, Ic = { class: "km-mono" }, _c = { class: "km-meta-row" }, $c = { class: "km-mono" }, xc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Oc = { class: "km-panel-title" }, Lc = {
  key: 0,
  class: "km-dim"
}, zc = {
  key: 1,
  class: "km-dim"
}, Ac = {
  key: 0,
  class: "km-dim"
}, Ec = {
  key: 1,
  class: "km-ledger"
}, Mc = { class: "km-ledger-step" }, Tc = { class: "km-grow" }, Pc = { class: "km-chip" }, Rc = {
  key: 0,
  class: "km-ledger-msg"
}, Dc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Vc = {
  key: 0,
  class: "km-code"
}, Bc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Fc = { class: "km-grow km-running-label" }, Hc = { class: "km-dim" }, Uc = {
  key: 0,
  class: "km-foot-note"
}, jc = /* @__PURE__ */ Ge({
  __name: "InstallDialog",
  props: {
    open: { type: Boolean },
    mode: {},
    component: {},
    version: {},
    currentId: {},
    catalogItem: {},
    installedDep: {}
  },
  emits: ["close", "changed"],
  setup(e, { emit: t }) {
    const n = e, i = Gr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = N(() => n.catalogItem || { full_name: n.component, component: n.component }), m = N(() => Fn(f.value)), h = N(() => n.mode === "update" ? "Update module" : "Install module");
    function y(E) {
      const d = i.requirementOptions(E), F = i.requirementValue(E);
      return F && !d.some((p) => p.value === F) ? [{ label: `${F} (current)`, value: F }, ...d] : d;
    }
    function S(E) {
      return `km-req-options-${he(E).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function O(E) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(E.value_source || "")] || "";
    }
    const $ = V(null), g = V(!1);
    let k;
    vo(() => clearTimeout(k)), Be(() => i.highlightTick.value, async (E, d, F) => {
      let p = !0;
      if (F(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Vt(), !p)) return;
      $.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), g.value = !0, clearTimeout(k), k = setTimeout(() => {
        g.value = !1;
      }, 1200);
    });
    function C(E) {
      return Xn[E.severity].tone;
    }
    function j(E) {
      return E === "critical" || E === "error" ? "km-dot-danger" : E === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function K(E) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${E}`;
    }
    function z(E) {
      return E === "failed" || E === "rollback_failed" ? "km-ledger-bad" : E === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const R = N(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return wn(() => {
      li("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (E, d) => {
      const F = xe("wc-render-markdown");
      return a(), ae(br, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Bt({ "--accent": m.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: J(() => [
          u("span", Zr, [
            v(o(I), {
              icon: o(cn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Yr, [
            u("span", Xr, c(h.value), 1),
            u("span", Jr, [
              L(c(o(dn)(f.value)) + " ", 1),
              u("span", Qr, c(n.component), 1)
            ])
          ])
        ]),
        footer: J(() => [
          o(i).running.value ? (a(), r("div", Bc, [
            v(o(I), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Fc, c(R.value), 1),
            u("span", Hc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(Y, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Uc, [
              v(o(I), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              L(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : b("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), ae(o(ce), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => o(i).autoFitRequirements())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = L(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : b("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            v(o(ce), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => o(i).close())
            }, {
              default: J(() => [...d[83] || (d[83] = [
                L("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), ae(o(ce), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: !o(i).planCurrent.value,
              onClick: d[19] || (d[19] = (p) => o(i).skipScan())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = L(" Skip scan ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : b("", !0),
            v(o(ce), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: oe(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = L(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            v(o(ce), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                L(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: J(() => [
          u("div", eu, [
            u("nav", tu, [
              (a(), r(Y, null, fe(l, (p) => u("button", {
                key: p.key,
                class: oe(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (w) => o(i).activeSection.value = p.key
              }, [
                v(o(I), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", ou, c(p.label), 1),
                u("span", iu, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), ae(o(I), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), ae(o(I), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", su)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", au)) : b("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", lu, c(o(i).sectionStatus.value[p.key].badge), 1)) : b("", !0)
                ])
              ], 10, nu)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: $,
              class: "km-2p-main"
            }, [
              me(u("section", ru, [
                u("div", uu, [
                  u("span", du, [
                    v(o(I), {
                      icon: o(cn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", cu, [
                    u("div", pu, [
                      u("span", fu, c(o(dn)(f.value)), 1),
                      o(Hn)(f.value) ? (a(), r("span", mu, "app")) : b("", !0),
                      f.value.deprecated ? (a(), r("span", bu, "deprecated")) : b("", !0)
                    ]),
                    u("div", hu, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", vu, c(f.value.description), 1)) : b("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", gu, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : b("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", yu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                u("div", ku, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", wu, [
                    v(No, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", Su, [
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        v(o(I), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = L()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, Iu)
                      ], 10, Cu),
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        v(o(I), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = L(" Track updates ", -1))
                      ], 10, _u)
                    ])
                  ]),
                  u("p", $u, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", xu, [
                  u("div", Ou, [
                    v(o(I), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(pn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Lu, [
                    v(o(I), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : b("", !0),
                  f.value.license ? (a(), r("div", zu, [
                    v(o(I), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(ai)(f.value.license)), 9, Au)
                  ])) : b("", !0),
                  f.value.type ? (a(), r("div", Eu, [
                    v(o(I), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : b("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", Mu, [
                    v(o(I), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Tu, [
                    v(o(I), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Zt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  f.value.update_time ? (a(), r("div", Pu, [
                    v(o(I), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(mo)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Ru, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = L(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", Du, [
                  v(F, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "overview"]
              ]),
              me(u("section", Vu, [
                o(i).planLoading.value ? (a(), r(Y, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(Y, null, fe(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Bu, [
                  o(i).planCode.value ? (a(), r("span", Fu, c(o(i).planCode.value), 1)) : b("", !0),
                  L(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(Y, { key: 2 }, [
                  u("div", Hu, [
                    v(o(I), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    L(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Uu, "· " + c(o(Zt)(o(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", ju, [
                    (a(!0), r(Y, null, fe(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: oe(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Bt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Zt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), ae(o(I), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Ku)),
                      u("span", qu, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", Wu, c(p.module), 1),
                      p.version ? (a(), r("span", Gu, c(p.version), 1)) : b("", !0),
                      p.constraint ? (a(), r("span", Zu, c(p.constraint), 1)) : b("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(Y, null, fe(o(i).badgesForNode(p), (w) => (a(), r("span", {
                        key: w.label,
                        class: oe(K(w.tone))
                      }, c(w.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Yu, c(o(Zt)(p.size_bytes)), 1)) : b("", !0)
                    ], 14, Nu))), 128))
                  ])
                ], 64)) : b("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "modules"]
              ]),
              me(u("section", Xu, [
                o(i).planLoading.value ? (a(), r(Y, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(Y, null, fe(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(Y, { key: 2 }, [
                  u("div", Qu, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = L(" Configuration ", -1)),
                    u("span", ed, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", td, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), ae(o(ce), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI($.value))
                    }, {
                      default: J(() => [
                        v(o(I), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: oe(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        L(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0),
                    o(i).missingRequirements.value.length ? (a(), ae(o(ce), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => o(i).autoFitRequirements())
                    }, {
                      default: J(() => [
                        v(o(I), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = L(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: oe(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", nd, c(o(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", od, c(o(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    L(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", id, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  o(i).pendingCount.value ? (a(), r("div", sd, [
                    u("span", ad, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    v(o(ce), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: J(() => [...d[43] || (d[43] = [
                        L("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    v(o(ce), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: J(() => [...d[44] || (d[44] = [
                        L("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    v(o(ce), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: J(() => [...d[45] || (d[45] = [
                        L("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : b("", !0),
                  (a(!0), r(Y, null, fe(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", ld, [
                      v(o(I), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", rd, c(p.module), 1),
                      p.direct ? b("", !0) : (a(), r("span", ud, "dependency"))
                    ]),
                    (a(!0), r(Y, null, fe(p.items, (w) => (a(), r("div", {
                      key: o(he)(w),
                      class: oe(["km-req", { "is-missing": o(i).requirementMissing(w), "is-invalid": o(i).requirementTypeInvalid(w), "is-flash": g.value && (o(i).requirementMissing(w) || o(i).requirementTypeInvalid(w)) }])
                    }, [
                      u("div", dd, [
                        u("span", cd, c(w.name || o(he)(w)), 1),
                        w.required || w.missing ? (a(), r("span", pd, "required")) : b("", !0),
                        w.expected_kind ? (a(), r("span", fd, c(w.expected_kind), 1)) : b("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(w) && o(i).canAutoFitRequirement(w) ? (a(), ae(o(ce), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (te) => o(i).autoFitRequirement(w)
                        }, {
                          default: J(() => [
                            v(o(I), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = L(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : b("", !0)
                      ]),
                      o(i).requirementReadOnly(w) ? (a(), r("div", vd, c(o(i).requirementValue(w) || o(i).displayValue(w.default) || "not set"), 1)) : (a(), r(Y, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": w.name || o(he)(w),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(w),
                          list: y(w).length ? S(w) : void 0,
                          placeholder: o(i).displayValue(w.default) || (w.expected_kind ? `Enter ${w.expected_kind} id` : "Enter registry id or value"),
                          onInput: (te) => o(i).setParameter(w, te.target.value)
                        }, null, 40, md),
                        y(w).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(w)
                        }, [
                          (a(!0), r(Y, null, fe(y(w), (te) => (a(), r("option", {
                            key: te.value,
                            value: te.value,
                            title: te.title
                          }, c(te.label), 9, hd))), 128))
                        ], 8, bd)) : b("", !0)
                      ], 64)),
                      u("div", gd, [
                        O(w) ? (a(), r("span", yd, [
                          v(o(I), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(O(w)), 1)
                        ])) : b("", !0),
                        o(i).requirementTypeInvalid(w) ? (a(), r("span", kd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(o(i).requirementTypeHint(w)), 1)
                        ])) : w.invalid ? (a(), r("span", wd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(w.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        o(i).requirementMissing(w) && !o(i).canAutoFitRequirement(w) ? (a(), r("span", Sd, [
                          v(o(I), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = L(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        o(i).requirementReadOnly(w) ? (a(), r("span", Cd, [
                          v(o(I), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" configured by " + c(o(i).requirementConfiguredBy(w)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(he)(w)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${w.name || o(he)(w)}`
                      }, [
                        u("div", _d, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(he)(w)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(he)(w)].choice_reason), 1),
                        u("div", $d, [
                          v(o(ce), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (te) => o(i).acceptSuggestions([o(he)(w)])
                          }, {
                            default: J(() => [...d[49] || (d[49] = [
                              L("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(ce), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => o(i).rejectSuggestions([o(he)(w)])
                          }, {
                            default: J(() => [...d[50] || (d[50] = [
                              L("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(ce), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => o(i).editSuggestions([o(he)(w)])
                          }, {
                            default: J(() => [...d[51] || (d[51] = [
                              L("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Id)) : b("", !0),
                      w.resolution_error ? (a(), r("div", xd, [
                        u("span", Od, c(w.resolution_error.kind || w.resolution_error.code), 1),
                        L(" " + c(w.resolution_error.message) + " ", 1),
                        w.resolution_error.details ? (a(), r("pre", Ld, c(JSON.stringify(w.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      w.description ? (a(), r("div", zd, c(w.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Ju, [
                  v(o(I), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [an, o(i).activeSection.value === "requirements"]
              ]),
              me(u("section", Ad, [
                u("div", Ed, [
                  v(o(I), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = L(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", Md, [
                  v(o(I), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = L(" Skip scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  v(o(ce), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = L(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Td, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = L(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = L(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Pd, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Rd, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", Dd, [
                  v(o(I), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Vd, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  L(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Bd, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  L(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(Y, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Fd, [
                    v(o(I), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    L(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    v(o(ce), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: J(() => [
                        v(o(I), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = L(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", Hd, c(o(i).scan.value.summary), 1)) : b("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Ud, [
                    v(o(I), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = L(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : b("", !0),
                  (a(!0), r(Y, null, fe(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", jd, [
                      u("span", {
                        class: oe(["km-dot", j(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", Nd, [
                        L(c(p.module), 1),
                        p.version ? (a(), r(Y, { key: 0 }, [
                          L("@" + c(p.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Kd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", qd, c(p.summary), 1)) : b("", !0),
                    (a(!0), r(Y, null, fe(p.findings.filter((w) => w.severity !== "info"), (w) => (a(), r("div", {
                      key: w.id,
                      class: oe(["km-finding", `km-sev-${C(w)}`])
                    }, [
                      v(o(I), {
                        icon: o(Xn)[w.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Wd, [
                        u("div", Gd, [
                          u("span", Zd, c(w.title), 1)
                        ]),
                        w.detail ? (a(), r("div", Yd, c(w.detail), 1)) : b("", !0),
                        w.location ? (a(), r("div", Xd, c(w.location), 1)) : b("", !0),
                        w.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: oe(["km-ack", { done: o(i).acknowledged.value.has(w.id) }]),
                          onClick: (te) => o(i).acknowledge(w)
                        }, [
                          v(o(I), {
                            icon: o(i).acknowledged.value.has(w.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          L(" " + c(o(i).acknowledged.value.has(w.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Jd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((w) => w.severity !== "info") ? b("", !0) : (a(), r("p", Qd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", ec, [
                    me(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Yi, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", tc, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", nc, [
                    (a(!0), r(Y, null, fe(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: oe(["km-finding", `km-sev-${C(p)}`])
                    }, [
                      v(o(I), {
                        icon: o(Xn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", oc, [
                        u("div", ic, [
                          u("span", sc, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", ac, c(p.detail), 1)) : b("", !0),
                        p.location ? (a(), r("div", lc, c(p.location), 1)) : b("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : b("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "scan"]
              ]),
              me(u("section", rc, [
                u("div", uc, [
                  v(o(I), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = L(" Review & install", -1))
                ]),
                u("div", dc, [
                  u("div", cc, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", pc, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", fc, [
                    v(o(I), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", mc, [
                    v(o(I), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", bc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  v(No, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", hc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  o(i).migrations.value.length ? (a(), r("div", vc, [
                    (a(!0), r(Y, null, fe(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(I), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", gc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", yc, c(p.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  u("p", kc, [
                    v(o(I), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = L(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", wc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", Sc, [
                    u("div", Cc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", Ic, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", _c, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", $c, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", xc, [
                  u("div", Oc, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(Y, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Lc, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", zc, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(Y, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", Ac, c(o(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", Ec, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(Y, null, fe(o(i).resultExecution.value, (p, w) => (a(), r("div", {
                    key: `${p.step}-${w}`,
                    class: oe(["km-ledger-row", z(p.status)])
                  }, [
                    u("span", Mc, c(w + 1), 1),
                    u("span", Tc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Pc, c(p.status), 1),
                    p.message ? (a(), r("span", Rc, c(p.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                o(i).resultError.value ? (a(), r("div", Dc, [
                  o(i).resultCode.value ? (a(), r("span", Vc, c(o(i).resultCode.value), 1)) : b("", !0),
                  L(c(o(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Nc = { class: "mod-icon" }, Kc = { class: "mod-name kx-cut" }, qc = { class: "mod-tags" }, Wc = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Gc = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Zc = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, Yc = { class: "hub-tag kx-tag-sm" }, Xc = { class: "mod-org kx-cut" }, Jc = ["title"], Qc = { class: "mod-desc kx-cut" }, Wo = /* @__PURE__ */ Ge({
  __name: "ModuleCard",
  props: {
    module: {}
  },
  emits: ["open"],
  setup(e) {
    const t = e, n = N(() => t.module);
    return (s, i) => (a(), r("button", {
      type: "button",
      class: "hub-card",
      style: Bt({ "--accent": o(Fn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", Nc, [
        v(o(I), {
          icon: o(cn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      me((a(), r("span", Kc, [
        L(c(o(dn)(n.value)), 1)
      ])), [
        [o(Ce)]
      ]),
      u("span", qc, [
        o(Hn)(n.value) ? (a(), r("span", Wc, "app")) : b("", !0),
        o(Tn)(n.value) ? (a(), r("span", Gc, [
          v(o(I), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = L("private", -1))
        ])) : b("", !0),
        n.value.deprecated ? (a(), r("span", Zc, "deprecated")) : b("", !0),
        u("span", Yc, c(n.value.latest_version || "—"), 1)
      ]),
      me((a(), r("span", Xc, [
        L(c(o(go)(n.value)), 1)
      ])), [
        [o(Ce)]
      ]),
      u("span", {
        class: "mod-downloads",
        title: `${o(pn)(n.value.total_downloads)} downloads`
      }, [
        v(o(I), {
          icon: "tabler:download",
          class: "km-i-xs",
          "aria-hidden": "true"
        }),
        L(c(o(pn)(n.value.total_downloads)), 1)
      ], 8, Jc),
      me((a(), r("span", Qc, [
        L(c(n.value.description), 1)
      ])), [
        [o(Ce)]
      ])
    ], 4));
  }
}), ep = { class: "d-hero" }, tp = { class: "d-hero-icon" }, np = { class: "km-min0" }, op = { class: "d-hero-head" }, ip = { class: "d-hero-name kx-cut" }, sp = { class: "hub-tag kx-tag-sm" }, ap = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, lp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, rp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, up = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, dp = { class: "d-hero-org kx-cut" }, cp = { class: "d-hero-body" }, pp = {
  key: 0,
  class: "d-hero-desc"
}, fp = { class: "d-hero-actions" }, mp = ["href"], bp = ["href"], hp = { class: "d-grid" }, vp = { class: "d-side" }, gp = { class: "d-block" }, yp = { class: "d-row" }, kp = { class: "d-row-v kx-cut" }, wp = {
  key: 0,
  class: "d-row"
}, Sp = { class: "d-row-v kx-cut" }, Cp = {
  key: 1,
  class: "d-row"
}, Ip = ["title"], _p = {
  key: 2,
  class: "d-row"
}, $p = { class: "d-row-v kx-cut" }, xp = {
  key: 3,
  class: "d-row"
}, Op = { class: "d-row-v kx-cut" }, Lp = {
  key: 4,
  class: "d-row"
}, zp = { class: "d-row-v kx-cut" }, Ap = {
  key: 5,
  class: "d-row"
}, Ep = { class: "d-row-v kx-cut" }, Mp = {
  key: 6,
  class: "d-row"
}, Tp = { class: "d-row-v kx-cut" }, Pp = {
  key: 0,
  class: "d-block"
}, Rp = { class: "d-row" }, Dp = { class: "d-row-v kx-cut" }, Vp = {
  key: 0,
  class: "d-words d-used-by"
}, Bp = {
  key: 1,
  class: "d-block"
}, Fp = { class: "d-words" }, Hp = {
  key: 2,
  class: "d-block"
}, Up = { class: "km-dep-list" }, jp = { class: "km-trunc" }, Np = { class: "km-dim" }, Kp = {
  key: 3,
  class: "d-block"
}, qp = { class: "d-words" }, Wp = { class: "d-main" }, Gp = { class: "d-tabs" }, Zp = ["disabled"], Yp = {
  key: 0,
  class: "km-dim"
}, Xp = { class: "d-tab-body" }, Jp = {
  key: 0,
  class: "km-loading"
}, Qp = {
  key: 0,
  class: "d-empty"
}, ef = {
  key: 1,
  class: "rm"
}, tf = {
  key: 2,
  class: "km-stack-lg"
}, nf = { key: 0 }, of = { class: "d-block-title d-accent" }, sf = { class: "km-dim" }, af = { class: "km-2col" }, lf = { class: "d-field-i" }, rf = { class: "km-grow km-min0" }, uf = { class: "d-cfg-name" }, df = {
  key: 0,
  class: "d-cfg-desc"
}, cf = { key: 1 }, pf = { class: "d-block-title" }, ff = { class: "km-2col" }, mf = { class: "d-field-i d-field-i-req" }, bf = { class: "km-grow km-min0" }, hf = { class: "d-cfg-name" }, vf = {
  key: 0,
  class: "d-cfg-desc"
}, gf = { class: "d-field-i d-field-i-req" }, yf = { class: "km-grow km-min0" }, kf = { class: "d-cfg-name" }, wf = {
  key: 0,
  class: "d-cfg-desc"
}, Sf = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Cf = { class: "d-block-title" }, If = { key: 0 }, _f = { class: "d-sub" }, $f = { class: "d-words" }, xf = {
  key: 1,
  class: "km-muted"
}, Of = {
  key: 1,
  class: "km-muted"
}, Lf = {
  key: 2,
  class: "km-stack"
}, zf = { class: "km-group-head" }, Af = { class: "km-dim" }, Ef = { class: "km-2col" }, Mf = { class: "d-entry-name" }, Tf = { class: "d-entry-id" }, Pf = {
  key: 0,
  class: "km-muted"
}, Rf = {
  key: 1,
  class: "d-vers"
}, Df = { class: "d-ver-tag" }, Vf = {
  key: 0,
  class: "km-dim"
}, Bf = {
  key: 1,
  class: "km-dim km-inline"
}, Ff = {
  key: 2,
  class: "km-dim"
}, Hf = /* @__PURE__ */ Ge({
  __name: "ModuleDetailView",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      selectedModule: n,
      selectedIsPrivate: s,
      selectedCanUpdate: i,
      selectedUpdateDisabledReason: l,
      selectedCanUninstall: f,
      selectedUninstallBlockedReason: m,
      detailUpdate: h,
      detailUninstall: y,
      detailInstall: S,
      closeDetail: O,
      versionMeta: $,
      detailTab: g,
      detailReadme: k,
      detailLoading: C,
      detailVersions: j,
      envVars: K,
      requirements: z,
      selectedInstalledDep: R,
      installedUsedBy: E,
      entryIcon: d,
      entryName: F,
      entryDesc: p,
      detailGroups: w,
      installsLocked: te
    } = t.page, de = N(() => t.page.selected.value);
    return (le, M) => {
      const q = xe("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Bt({ "--accent": o(n) ? o(Fn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: M[0] || (M[0] = //@ts-ignore
          (..._) => o(O) && o(O)(..._))
        }, [
          v(o(I), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          M[4] || (M[4] = L(" Back to modules ", -1))
        ]),
        u("header", ep, [
          u("div", tp, [
            v(o(I), {
              icon: o(n) ? o(cn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", np, [
            u("div", op, [
              me((a(), r("h2", ip, [
                L(c(de.value.label), 1)
              ])), [
                [o(Ce)]
              ]),
              u("span", sp, c(de.value.version || "—"), 1),
              o(Hn)(o(n)) ? (a(), r("span", ap, "app")) : b("", !0),
              de.value.installed ? (a(), r("span", lp, "installed")) : b("", !0),
              o(s) ? (a(), r("span", rp, [
                v(o(I), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                M[5] || (M[5] = L("private", -1))
              ])) : b("", !0),
              o(n)?.deprecated ? (a(), r("span", up, "deprecated")) : b("", !0)
            ]),
            me((a(), r("div", dp, [
              L(c(de.value.component), 1)
            ])), [
              [o(Ce)]
            ])
          ]),
          u("div", cp, [
            de.value.description ? (a(), r("p", pp, c(de.value.description), 1)) : b("", !0),
            u("div", fp, [
              de.value.installed ? (a(), r(Y, { key: 0 }, [
                o(i) ? (a(), ae(o(ce), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(te),
                  title: o(te) ? "Modules are still installing" : void 0,
                  onClick: o(h)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[6] || (M[6] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), ae(o(ce), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[7] || (M[7] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), ae(o(ce), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(y)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[8] || (M[8] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(m) ? (a(), ae(o(ce), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(m)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[9] || (M[9] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : b("", !0)
              ], 64)) : (a(), ae(o(ce), {
                key: 1,
                size: "small",
                disabled: o(te),
                title: o(te) ? "Modules are still installing" : void 0,
                onClick: o(S)
              }, {
                default: J(() => [
                  v(o(I), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  M[10] || (M[10] = L(" Install ", -1))
                ]),
                _: 1
              }, 8, ["disabled", "title", "onClick"])),
              o(n)?.repository ? (a(), r("a", {
                key: 2,
                href: String(o(n).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Repository",
                "aria-label": "Repository"
              }, [
                v(o(I), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                M[11] || (M[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, mp)) : b("", !0),
              o(n)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Homepage",
                "aria-label": "Homepage"
              }, [
                v(o(I), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                M[12] || (M[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, bp)) : b("", !0)
            ])
          ])
        ]),
        u("div", hp, [
          u("aside", vp, [
            u("section", gp, [
              u("div", yp, [
                v(o(I), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[13] || (M[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                me((a(), r("span", kp, [
                  L(c(o(pn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(Ce)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", wp, [
                v(o(I), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[14] || (M[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                me((a(), r("span", Sp, [
                  L(c(o(n).favorites_count), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(n)?.license ? (a(), r("div", Cp, [
                v(o(I), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[15] || (M[15] = u("span", { class: "d-row-k" }, "License", -1)),
                me((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  L(c(o(ai)(o(n).license)), 1)
                ], 8, Ip)), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(n)?.type ? (a(), r("div", _p, [
                v(o(I), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[16] || (M[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                me((a(), r("span", $p, [
                  L(c(o(n).type), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(s) ? (a(), r("div", xp, [
                v(o(I), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[18] || (M[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                me((a(), r("span", Op, [...M[17] || (M[17] = [
                  L("Private", -1)
                ])])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(n)?.update_time ? (a(), r("div", Lp, [
                v(o(I), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[19] || (M[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                me((a(), r("span", zp, [
                  L(c(o(mo)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o($)?.entry_count ? (a(), r("div", Ap, [
                v(o(I), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[20] || (M[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                me((a(), r("span", Ep, [
                  L(c(o($).entry_count), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o($)?.size_bytes ? (a(), r("div", Mp, [
                v(o(I), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[21] || (M[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                me((a(), r("span", Tp, [
                  L(c(o(Zt)(o($).size_bytes)), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0)
            ]),
            o(R) ? (a(), r("section", Pp, [
              M[23] || (M[23] = u("div", { class: "d-block-title" }, "In this workspace", -1)),
              u("div", Rp, [
                v(o(I), {
                  icon: "tabler:id",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[22] || (M[22] = u("span", { class: "d-row-k" }, "Id", -1)),
                me((a(), r("span", Dp, [
                  L(c(o(R).id), 1)
                ])), [
                  [o(Ce)]
                ])
              ]),
              o(E)(o(R)) ? (a(), r("p", Vp, c(o(E)(o(R)).replace(/^used/, "Used")), 1)) : b("", !0)
            ])) : b("", !0),
            (o(n)?.keywords || []).length ? (a(), r("section", Bp, [
              M[24] || (M[24] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Fp, c(o(n).keywords.join(", ")), 1)
            ])) : b("", !0),
            (o($)?.dependencies || []).length ? (a(), r("section", Hp, [
              M[25] || (M[25] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Up, [
                (a(!0), r(Y, null, fe(o($).dependencies, (_, Q) => (a(), r("div", {
                  key: Q,
                  class: "km-dep"
                }, [
                  u("span", jp, c(_.org) + "/" + c(_.name), 1),
                  u("span", Np, c(_.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (o($)?.lua_modules || []).length ? (a(), r("section", Kp, [
              M[26] || (M[26] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", qp, c(o($).lua_modules.join(", ")), 1)
            ])) : b("", !0)
          ]),
          u("main", Wp, [
            u("div", Gp, [
              u("button", {
                class: oe(["d-tab", { active: o(g) === "readme" }]),
                disabled: !o(k) && !o(C),
                onClick: M[1] || (M[1] = (_) => g.value = "readme")
              }, "Readme", 10, Zp),
              u("button", {
                class: oe(["d-tab", { active: o(g) === "overview" }]),
                onClick: M[2] || (M[2] = (_) => g.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: oe(["d-tab", { active: o(g) === "versions" }]),
                onClick: M[3] || (M[3] = (_) => g.value = "versions")
              }, [
                M[27] || (M[27] = L("Versions ", -1)),
                o(j).length ? (a(), r("span", Yp, c(o(j).length), 1)) : b("", !0)
              ], 2)
            ]),
            u("div", Xp, [
              o(C) ? (a(), r("div", Jp, [
                v(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                M[28] || (M[28] = L(" Loading… ", -1))
              ])) : o(g) === "readme" ? (a(), r(Y, { key: 1 }, [
                o(k) ? (a(), r("article", ef, [
                  v(q, { source: o(k) }, null, 8, ["source"])
                ])) : (a(), r("div", Qp, [
                  v(o(I), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  M[29] || (M[29] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(g) === "overview" ? (a(), r("div", tf, [
                o(K).length ? (a(), r("section", nf, [
                  u("div", of, [
                    v(o(I), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    M[30] || (M[30] = L(" Environment ", -1)),
                    u("span", sf, c(o(K).length), 1)
                  ]),
                  M[31] || (M[31] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", af, [
                    (a(!0), r(Y, null, fe(o(K), (_) => (a(), r("div", {
                      key: _.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", lf, [
                        v(o(I), {
                          icon: o(d)(_, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", rf, [
                        u("span", uf, c(o(F)(_)), 1),
                        o(p)(_) ? (a(), r("span", df, c(o(p)(_)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                o(z).length || (o($)?.requirements || []).length ? (a(), r("section", cf, [
                  u("div", pf, [
                    v(o(I), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    M[32] || (M[32] = L(" Requires", -1))
                  ]),
                  M[33] || (M[33] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", ff, [
                    o(z).length ? (a(!0), r(Y, { key: 0 }, fe(o(z), (_) => (a(), r("div", {
                      key: _.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", mf, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", bf, [
                        u("span", hf, c(o(F)(_)), 1),
                        o(p)(_) ? (a(), r("span", vf, c(o(p)(_)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(Y, { key: 1 }, fe(o($).requirements, (_, Q) => (a(), r("div", {
                      key: Q,
                      class: "d-field d-field-req"
                    }, [
                      u("span", gf, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", yf, [
                        u("span", kf, c(_.name), 1),
                        _.description ? (a(), r("span", wf, c(_.description), 1)) : b("", !0),
                        _.default ? (a(), r("span", Sf, "default: " + c(_.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                u("section", null, [
                  u("div", Cf, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    M[34] || (M[34] = L(" Provides", -1))
                  ]),
                  de.value.installed ? o(w).length ? (a(), r("div", Lf, [
                    (a(!0), r(Y, null, fe(o(w), (_) => (a(), r("div", {
                      key: _.key
                    }, [
                      u("div", zf, [
                        v(o(I), {
                          icon: _.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        L(" " + c(_.label) + " ", 1),
                        u("span", Af, c(_.items.length), 1)
                      ]),
                      u("div", Ef, [
                        (a(!0), r(Y, null, fe(_.items, (Q) => (a(), r("div", {
                          key: Q.id,
                          class: "d-entry"
                        }, [
                          u("div", Mf, c(Q.meta && Q.meta.title || o(F)(Q)), 1),
                          u("div", Tf, c(Q.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", Of, "No registry entries.")) : (a(), r("div", If, [
                    (o($)?.entry_kinds || []).length ? (a(), r(Y, { key: 0 }, [
                      u("p", _f, "Publishes " + c(o($).entry_count || o($).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", $f, c(o($).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", xf, [...M[35] || (M[35] = [
                      L("See the ", -1),
                      u("strong", null, "Readme", -1),
                      L(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(Y, { key: 3 }, [
                o(j).length ? (a(), r("div", Rf, [
                  (a(!0), r(Y, null, fe(o(j), (_) => (a(), r("div", {
                    key: _.version,
                    class: "d-ver-row"
                  }, [
                    u("span", Df, c(_.version), 1),
                    _.create_time ? (a(), r("span", Vf, c(o(mo)(_.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    M[36] || (M[36] = u("span", { class: "km-grow" }, null, -1)),
                    _.download_count ? (a(), r("span", Bf, [
                      v(o(I), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      L(" " + c(o(pn)(_.download_count)), 1)
                    ])) : b("", !0),
                    _.size_bytes ? (a(), r("span", Ff, c(o(Zt)(_.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Pf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Uf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, jf = { class: "km-first-boot-title" }, Nf = {
  key: 0,
  class: "km-first-boot-msg"
}, Kf = { class: "km-first-boot-list" }, qf = { class: "km-first-boot-name kx-cut" }, Wf = { class: "km-first-boot-state" }, Gf = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, Zf = {
  key: 1,
  class: "km-first-boot-msg"
}, Yf = {
  key: 2,
  class: "km-first-boot-msg"
}, Xf = {
  key: 3,
  class: "km-first-boot-msg"
}, Jf = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, Qf = { class: "km-first-boot-title" }, em = { class: "km-first-boot-list" }, tm = { class: "km-first-boot-name kx-cut" }, nm = { class: "km-first-boot-state" }, om = {
  key: 0,
  class: "km-first-boot-msg"
}, im = {
  key: 1,
  class: "km-first-boot-msg"
}, Go = 3e3, sm = /* @__PURE__ */ Ge({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, n = yo(Un), s = V(null);
    let i, l = !1, f = !1, m = Go;
    const h = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, y = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    }, S = N(() => {
      const g = t.run;
      return !g || g.status === "none" ? null : g.status === "running" ? g.active ? "running" : "interrupted" : (t.runRows || []).some((k) => k.status === "failed") ? "failed" : null;
    }), O = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    async function $() {
      try {
        const g = await n.firstBootStatus();
        if (l) return;
        s.value = g;
        const k = g.retryable === !1 && g.modules.length === 0;
        g.configured && g.status !== "completed" && !k ? (f = !0, m = g.status === "failed" ? Math.min(3e4, m * 2) : Go, i = setTimeout($, m)) : f && (f = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout($, m), m = Math.min(3e4, m * 2);
      }
    }
    return wn($), Bn(() => {
      l = !0, i && clearTimeout(i);
    }), (g, k) => (a(), r(Y, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Uf, [
        u("p", jf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", Nf, c(s.value.message), 1)) : b("", !0),
        u("ul", Kf, [
          (a(!0), r(Y, null, fe(s.value.modules, (C) => (a(), r("li", {
            key: C.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[C.status],
              class: oe(["km-i", C.status === "installing" && "spin", `km-first-boot-${C.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", qf, [
              L(c(C.component), 1)
            ])), [
              [o(Ce)]
            ]),
            u("span", Wf, c(y[C.status]), 1),
            C.status === "failed" ? (a(), ae($o, {
              key: 0,
              code: C.code,
              detail: C.message
            }, null, 8, ["code", "detail"])) : C.message ? me((a(), r("span", Gf, [
              L(c(C.message), 1)
            ])), [
              [o(Ce)]
            ]) : b("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", Zf, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", Yf, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", Xf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
      ])) : b("", !0),
      S.value ? (a(), r("section", Jf, [
        u("p", Qf, c(O[S.value]), 1),
        u("ul", em, [
          (a(!0), r(Y, null, fe(e.runRows, (C) => (a(), r("li", {
            key: C.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[C.status],
              class: oe(["km-i", C.status === "installing" && S.value === "running" && "spin", `km-first-boot-${C.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", tm, [
              L(c(C.component), 1)
            ])), [
              [o(Ce)]
            ]),
            u("span", nm, c(C.needsSettings ? "Needs settings" : y[C.status]), 1),
            C.status === "failed" ? (a(), ae($o, {
              key: 0,
              code: C.code,
              detail: C.detail,
              missing: C.missing
            }, null, 8, ["code", "detail", "missing"])) : b("", !0)
          ]))), 128))
        ]),
        S.value === "running" ? (a(), r("p", om, "Install and Update wait until these modules finish.")) : S.value === "interrupted" ? (a(), r("p", im, "Open setup and resume the install to finish the rest.")) : b("", !0)
      ])) : b("", !0)
    ], 64));
  }
}), am = { class: "km-hub-auth-panel" }, lm = { class: "km-hub-auth-row" }, rm = {
  key: 0,
  class: "km-hub-auth-meta"
}, um = {
  key: 1,
  class: "km-hub-auth-meta"
}, dm = {
  key: 2,
  class: "km-hub-auth-orgs"
}, cm = { class: "km-hub-auth-org-name" }, pm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, fm = { class: "km-hub-auth-hint" }, mm = ["href"], bm = { class: "km-hub-auth-actions" }, hm = /* @__PURE__ */ Ge({
  __name: "HubTokenPanel",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      HUB_PORTAL: n,
      hubStatus: s,
      hubToken: i,
      hubConnecting: l,
      hubOrgs: f,
      hubIdentity: m,
      hubTokenStored: h,
      hubTokenExpired: y,
      hubExpiry: S,
      saveHubToken: O,
      clearHubToken: $
    } = t.page;
    return (g, k) => (a(), r("div", am, [
      k[5] || (k[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: oe(["km-hub-auth-active", o(y) && "is-expired"])
      }, [
        u("div", lm, [
          v(o(I), {
            icon: o(y) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: oe(["km-i-sm", o(y) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            L(c(o(y) ? "Token expired" : "Token active"), 1),
            o(m) ? (a(), r(Y, { key: 0 }, [
              k[2] || (k[2] = L(" — ", -1)),
              u("strong", null, c(o(m)), 1)
            ], 64)) : b("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", rm, c(o(s).registry), 1)) : b("", !0),
        o(S) ? (a(), r("div", um, "Expires " + c(o(S)), 1)) : b("", !0),
        o(f).length ? (a(), r("div", dm, [
          k[3] || (k[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(Y, null, fe(o(f), (C) => (a(), r("div", {
            key: C.id || C.name,
            class: "km-hub-auth-org"
          }, [
            v(o(I), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", cm, c(C.display_name || C.name), 1),
            C.role ? (a(), r("span", pm, c(C.role), 1)) : b("", !0)
          ]))), 128))
        ])) : b("", !0)
      ], 2)) : b("", !0),
      u("p", fm, [
        L(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(Y, { key: 0 }, [
          L("create a new one")
        ], 64)) : b("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, mm)
      ]),
      me(u("input", {
        "onUpdate:modelValue": k[0] || (k[0] = (C) => wt(i) ? i.value = C : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: k[1] || (k[1] = Xi(
          //@ts-ignore
          (...C) => o(O) && o(O)(...C),
          ["enter"]
        ))
      }, null, 544), [
        [ii, o(i)]
      ]),
      u("div", bm, [
        v(o(ce), {
          size: "small",
          disabled: o(l),
          onClick: o(O)
        }, {
          default: J(() => [
            v(o(I), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: oe(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            L(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), ae(o(ce), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o($)
        }, {
          default: J(() => [
            v(o(I), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            k[4] || (k[4] = L(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : b("", !0)
      ])
    ]));
  }
}), vm = { class: "km" }, gm = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, ym = {
  key: 2,
  class: "km-denied"
}, km = { class: "km-denied-box" }, wm = {
  key: 3,
  class: "km-scroll"
}, Sm = {
  key: 1,
  class: "km-list"
}, Cm = { class: "km-controls km-sec-bar-toolbar" }, Im = { class: "km-actions" }, _m = { class: "km-actions-note" }, $m = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, xm = { key: 0 }, Om = {
  key: 1,
  class: "km-msg km-msg-err"
}, Lm = {
  key: 2,
  class: "km-msg km-msg-warn"
}, zm = {
  key: 3,
  class: "km-msg km-msg-err"
}, Am = {
  key: 4,
  class: "km-loading km-center",
  role: "status"
}, Em = { key: 0 }, Mm = { class: "hub-section-head" }, Tm = { class: "mod-grid" }, Pm = { class: "mod-list" }, Rm = { class: "hub-section-head" }, Dm = { class: "hub-section-title" }, Vm = { class: "hub-section-sub" }, Bm = { class: "mod-grid" }, Fm = { class: "mod-list" }, Hm = {
  key: 0,
  class: "km-installed"
}, Um = ["aria-expanded"], jm = { class: "km-sub kx-cut" }, Nm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Km = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, qm = {
  key: 1,
  class: "inst-toolbar"
}, Wm = {
  key: 2,
  class: "inst-grid"
}, Gm = { class: "inst-list" }, Zm = ["onClick"], Ym = { class: "inst-icon" }, Xm = { class: "inst-main" }, Jm = { class: "inst-head" }, Qm = { class: "inst-name kx-cut" }, eb = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, tb = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, nb = ["title"], ob = { class: "inst-text kx-cut" }, ib = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, sb = { class: "hub-tag kx-tag-sm inst-ver" }, ab = { class: "inst-migs" }, lb = { class: "inst-actions" }, rb = ["disabled", "aria-label", "onClick"], ub = ["disabled", "aria-label", "onClick"], db = ["title", "aria-label"], cb = ["aria-label", "onClick"], pb = ["title", "aria-label"], fb = { class: "km-modal-body" }, mb = { class: "km-uninstall-target" }, bb = { class: "km-mono" }, hb = { class: "km-dim" }, vb = {
  key: 0,
  class: "km-msg km-msg-err"
}, gb = {
  key: 0,
  class: "km-code"
}, yb = {
  key: 1,
  class: "km-mt"
}, kb = {
  key: 1,
  class: "km-msg km-msg-info"
}, wb = {
  key: 2,
  class: "km-running"
}, Sb = {
  key: 3,
  class: "km-uninstall-preview"
}, Cb = {
  key: 0,
  class: "km-msg"
}, Ib = {
  key: 1,
  class: "km-preview-block"
}, _b = { class: "km-mono" }, $b = { class: "km-dim" }, xb = {
  key: 2,
  class: "km-preview-block"
}, Ob = { class: "km-mono" }, Lb = { class: "km-dim" }, zb = {
  key: 3,
  class: "km-preview-block"
}, Ab = { class: "km-mono" }, Eb = { class: "km-dim" }, Mb = {
  key: 4,
  class: "km-ledger"
}, Tb = { class: "km-ledger-step" }, Pb = { class: "km-grow" }, Rb = { class: "km-chip" }, Db = {
  key: 0,
  class: "km-ledger-msg"
}, Vb = {
  key: 5,
  class: "km-running"
}, Bb = { class: "km-grow km-running-label" }, Fb = { class: "km-dim" }, Hb = 168, Ub = /* @__PURE__ */ Ge({
  __name: "modules",
  setup(e) {
    const t = fr(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: m,
      hubError: h,
      hubTokenExpired: y,
      hubTokenActionLabel: S,
      showTokenPanel: O,
      selected: $,
      openDetail: g,
      installed: k,
      installedFilter: C,
      installedKindFilter: j,
      installedTotal: K,
      updateScanLoading: z,
      updateAllRunning: R,
      updateAllError: E,
      availableUpdates: d,
      installedLoading: F,
      installedError: p,
      installedOpen: w,
      catalog: te,
      catalogLoading: de,
      catalogError: le,
      browseFilter: M,
      sortBy: q,
      availableItems: _,
      featured: Q,
      sortedItems: T,
      visibleInstalled: B,
      catalogItemFor: Z,
      installedAccent: ee,
      installedIcon: ie,
      installedIsRoot: ne,
      installedIsPrivate: ve,
      installedRole: ge,
      installedSummary: Ee,
      installedCanUpdate: Qe,
      installedUpdateDisabledReason: vt,
      installedCanUninstall: gt,
      installedUninstallDisabledReason: Oe,
      installedMigrationSummary: It,
      updateInfoForDep: Ne,
      updateStatusLabel: et,
      updateStatusIcon: ct,
      updateStatusBusy: Ze,
      scanInstalledUpdates: pt,
      updateInstalledDependency: _t,
      updateAllAvailable: $t,
      refreshAll: Ke,
      installTarget: Fe,
      closeInstallDialog: ft,
      onInstallChanged: mt,
      openUpdateDialog: xt,
      uninstallDialogOpen: x,
      uninstallDep: P,
      uninstallPolicy: H,
      uninstallRunning: X,
      uninstallPreviewLoading: se,
      uninstallPreview: re,
      uninstallExecution: be,
      uninstallCode: Me,
      uninstallError: qe,
      uninstallRequiredBy: Te,
      uninstallBlockedReason: tt,
      uninstallActionBlockedReason: nt,
      uninstallPhase: He,
      uninstallElapsedSec: ke,
      installRun: Ye,
      installsLocked: Xe,
      openUninstallDialog: Se,
      previewUninstall: Ue,
      executionStepLabel: ot,
      runUninstall: Jt
    } = t, Ot = N(() => R.value || d.value.length > 0);
    function Lt(Ie) {
      const U = Ne(Ie);
      return !!(U && U.status !== "current");
    }
    const zt = V(null), it = V(null), Ft = N(() => [
      { label: "Refresh", action: () => {
        Ke();
      }, disabled: F.value || de.value },
      ...Ot.value ? [{ label: "Scan updates again", action: () => {
        pt();
      }, disabled: z.value || R.value || F.value }] : [],
      { label: S.value, action: Et }
    ]);
    function At() {
      const Ie = zt.value?.getBoundingClientRect();
      Ie && (it.value = { x: Ie.right - Hb, y: Ie.bottom + 4 });
    }
    function Et() {
      O.value = !0;
    }
    return (Ie, U) => (a(), r("div", vm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: oe(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : b("", !0),
      o(i) ? (a(), r("div", gm, [
        v(o(I), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        U[10] || (U[10] = L(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", ym, [
        u("div", km, [
          v(o(I), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          U[11] || (U[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          U[12] || (U[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", wm, [
        o($) ? (a(), ae(Hf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", Sm, [
          v(sm, {
            run: o(Ye).run.value,
            "run-rows": o(Ye).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", Cm, [
              v(Vo, {
                modelValue: o(M),
                "onUpdate:modelValue": U[0] || (U[0] = (A) => wt(M) ? M.value = A : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(zn), {
                modelValue: o(q),
                "onUpdate:modelValue": U[1] || (U[1] = (A) => wt(q) ? q.value = A : null),
                class: "km-sort",
                options: [
                  { label: "Top downloads", value: "downloads" },
                  { label: "Name A→Z", value: "name" },
                  { label: "Recently updated", value: "recent" }
                ],
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Sort modules"
              }, null, 8, ["modelValue"]),
              u("div", Im, [
                u("span", _m, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(K)} installed`), 1),
                Ot.value ? (a(), ae(o(ce), {
                  key: 0,
                  size: "small",
                  disabled: o(Xe) || o(R) || o(z),
                  onClick: o($t)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: o(R) ? "tabler:loader-2" : "tabler:download",
                      class: oe(["km-i", o(R) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    U[13] || (U[13] = L(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), ae(o(ce), {
                  key: 1,
                  size: "small",
                  disabled: o(z) || o(F) || o(K) === 0,
                  onClick: o(pt)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: o(z) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: oe(["km-i", o(z) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    U[14] || (U[14] = L(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: zt,
                  class: "km-more"
                }, [
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!it.value,
                    onClick: At
                  }, {
                    icon: J(({ class: A }) => [
                      v(o(I), {
                        icon: "tabler:dots",
                        class: oe(A),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            o(E) ? (a(), r("div", $m, [
              L(c(o(E).message) + " ", 1),
              o(E).code ? (a(), r("code", xm, "(" + c(o(E).code) + ")", 1)) : b("", !0)
            ])) : b("", !0),
            o(h) ? (a(), r("div", Om, c(o(h)), 1)) : b("", !0),
            !o(m) && o(y) ? (a(), r("div", Lm, [
              U[16] || (U[16] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(ce), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: Et
              }, {
                default: J(() => [...U[15] || (U[15] = [
                  L("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : b("", !0),
            o(le) ? (a(), r("div", zm, c(o(le)), 1)) : b("", !0),
            o(de) || o(F) ? (a(), r("div", Am, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              U[17] || (U[17] = L(" Loading the catalog… ", -1))
            ])) : o(_).length > 0 ? (a(), r(Y, { key: 5 }, [
              o(Q).length ? (a(), r("div", Em, [
                u("div", Mm, [
                  v(o(I), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  U[18] || (U[18] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  U[19] || (U[19] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", Tm, [
                  u("div", Pm, [
                    (a(!0), r(Y, null, fe(o(Q), (A) => (a(), ae(Wo, {
                      key: o(Rn)(A),
                      class: "feat-card",
                      module: A,
                      onOpen: ($e) => o(g)(A)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : b("", !0),
              u("div", null, [
                u("div", Rm, [
                  v(o(I), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Dm, c(o(Q).length ? "All modules" : "Available"), 1),
                  u("span", Vm, c(o(_).length) + " available", 1)
                ]),
                u("div", Bm, [
                  u("div", Fm, [
                    (a(!0), r(Y, null, fe(o(T), (A) => (a(), ae(Wo, {
                      key: o(Rn)(A),
                      class: "mod-card",
                      module: A,
                      onOpen: ($e) => o(g)(A)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !o(le) && o(te).length === 0 ? (a(), ae(On, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(m) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(m) ? void 0 : "Set Hub token",
              onCta: Et
            }, null, 8, ["title", "hint", "cta"])) : !o(le) && o(M) ? (a(), ae(On, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(le) ? b("", !0) : (a(), ae(On, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(k).length > 0 || o(p) ? (a(), r("section", Hm, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": o(w),
              onClick: U[2] || (U[2] = (A) => w.value = !o(w))
            }, [
              v(o(I), {
                icon: o(w) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              U[20] || (U[20] = u("span", { class: "km-h2" }, "Installed", -1)),
              me((a(), r("span", jm, [
                L(c(o(B).length), 1),
                o(B).length !== o(K) ? (a(), r(Y, { key: 0 }, [
                  L(" of " + c(o(K)), 1)
                ], 64)) : b("", !0),
                L(" module" + c(o(B).length === 1 ? "" : "s"), 1)
              ])), [
                [o(Ce)]
              ]),
              o(d).length ? (a(), r("span", Nm, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, Um),
            o(w) ? (a(), r(Y, { key: 0 }, [
              o(p) ? (a(), r("div", Km, c(o(p)), 1)) : b("", !0),
              o(k).length > 0 ? (a(), r("div", qm, [
                v(Vo, {
                  modelValue: o(C),
                  "onUpdate:modelValue": U[3] || (U[3] = (A) => wt(C) ? C.value = A : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(zn), {
                  modelValue: o(j),
                  "onUpdate:modelValue": U[4] || (U[4] = (A) => wt(j) ? j.value = A : null),
                  class: "km-sort",
                  options: [
                    { label: "All installed", value: "all" },
                    { label: "Root only", value: "root" },
                    { label: "Transitive only", value: "transitive" },
                    { label: "Local replacements", value: "local" }
                  ],
                  "option-label": "label",
                  "option-value": "value",
                  "aria-label": "Filter installed modules"
                }, null, 8, ["modelValue"])
              ])) : b("", !0),
              o(B).length > 0 ? (a(), r("div", Wm, [
                u("div", Gm, [
                  (a(!0), r(Y, null, fe(o(B), (A) => (a(), r("button", {
                    key: A.id,
                    class: oe(["inst-row", Lt(A) && "has-update"]),
                    style: Bt({ "--accent": o(ee)(A) }),
                    onClick: ($e) => o(g)(A)
                  }, [
                    u("span", Ym, [
                      v(o(I), {
                        icon: o(ie)(A),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Xm, [
                      u("span", Jm, [
                        me((a(), r("span", Qm, [
                          L(c(A.component), 1)
                        ])), [
                          [o(Ce)]
                        ]),
                        o(Hn)(o(Z)(A.component)) ? (a(), r("span", eb, "app")) : b("", !0),
                        u("span", {
                          class: oe(["hub-tag kx-tag-sm", o(ne)(A) && "inst-common badge-installed"])
                        }, c(o(ge)(A)), 3),
                        o(ve)(A) ? (a(), r("span", tb, [
                          v(o(I), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          U[21] || (U[21] = L("private", -1))
                        ])) : b("", !0),
                        A.source ? (a(), r("span", {
                          key: 2,
                          class: oe(["hub-tag kx-tag-sm", A.source === "hub" && "inst-common"])
                        }, c(A.source), 3)) : b("", !0),
                        Lt(A) ? (a(), r("span", {
                          key: 3,
                          class: oe(["hub-tag kx-tag-sm inst-update", o(Ne)(A)?.status]),
                          title: o(Ne)(A)?.message || ""
                        }, [
                          v(o(I), {
                            icon: o(ct)(A),
                            class: oe(o(Ze)(A) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          L(c(o(et)(A)), 1)
                        ], 10, nb)) : b("", !0)
                      ]),
                      me((a(), r("span", ob, [
                        L(c(o(Ee)(A)), 1)
                      ])), [
                        [o(Ce)]
                      ]),
                      o(Ne)(A)?.message ? me((a(), r("span", ib, [
                        L(c(o(Ne)(A)?.message), 1)
                      ])), [
                        [o(Ce)]
                      ]) : b("", !0)
                    ]),
                    u("span", sb, c(o(ut)(A)), 1),
                    u("span", ab, c(o(It)(A)), 1),
                    u("div", lb, [
                      o(Ne)(A)?.status === "available" || o(Ze)(A) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Xe) || o(Ze)(A) || o(R),
                        "aria-label": `Update ${A.component}`,
                        onClick: Dt(($e) => o(_t)(A), ["stop"])
                      }, [
                        v(o(I), {
                          icon: o(ct)(A),
                          class: oe(["km-i", o(Ze)(A) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, rb)) : o(Qe)(A) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(Xe) || o(R),
                        "aria-label": `Open update planner for ${A.component}`,
                        onClick: Dt(($e) => o(xt)(A), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, ub)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(vt)(A),
                        "aria-label": `Cannot update ${A.component}: ${o(vt)(A)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, db)),
                      o(gt)(A) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${A.component}`,
                        onClick: Dt(($e) => o(Se)(A), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, cb)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(Oe)(A),
                        "aria-label": `Cannot uninstall ${A.component}: ${o(Oe)(A)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, pb))
                    ]),
                    v(o(I), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, Zm))), 128))
                ])
              ])) : o(k).length > 0 ? (a(), ae(On, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : b("", !0)
            ], 64)) : b("", !0)
          ])) : b("", !0)
        ]))
      ])),
      it.value ? (a(), ae(Ul, {
        key: 4,
        x: it.value.x,
        y: it.value.y,
        items: Ft.value,
        onClose: U[5] || (U[5] = (A) => it.value = null)
      }, null, 8, ["x", "y", "items"])) : b("", !0),
      v(Ci, {
        open: o(O),
        "onUpdate:open": U[6] || (U[6] = (A) => wt(O) ? O.value = A : null),
        anchor: zt.value,
        align: "right",
        width: 300
      }, {
        default: J(() => [
          v(hm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(Fe) ? (a(), ae(jc, {
        key: 5,
        open: !0,
        mode: o(Fe).mode,
        component: o(Fe).component,
        version: o(Fe).version,
        "current-id": o(Fe).currentId,
        "catalog-item": o(Fe).catalogItem,
        "installed-dep": o(Fe).installedDep,
        onClose: o(ft),
        onChanged: o(mt)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      v(o(pi), {
        visible: o(x),
        "onUpdate:visible": U[9] || (U[9] = (A) => wt(x) ? x.value = A : null),
        modal: "",
        closable: !o(X),
        "dismissable-mask": !o(X),
        "close-on-escape": !o(X),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: J(() => [...U[22] || (U[22] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: J(() => [
          v(o(ce), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(X),
            onClick: U[8] || (U[8] = (A) => x.value = !1)
          }, {
            default: J(() => [...U[35] || (U[35] = [
              L("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(ce), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(X) || o(se),
            onClick: o(Ue)
          }, {
            default: J(() => [
              v(o(I), {
                icon: o(se) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", o(se) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U[36] || (U[36] = L(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(ce), {
            size: "small",
            severity: "danger",
            disabled: !!o(nt),
            title: o(nt) || void 0,
            onClick: o(Jt)
          }, {
            default: J(() => [
              v(o(I), {
                icon: o(X) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", o(X) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U[37] || (U[37] = L(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: J(() => [
          u("div", fb, [
            u("p", mb, [
              U[23] || (U[23] = L(" Uninstall ", -1)),
              u("code", bb, c(o(P)?.component), 1),
              u("span", hb, "(" + c(o(P)?.id) + ")", 1)
            ]),
            u("div", null, [
              U[24] || (U[24] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(zn), {
                modelValue: o(H),
                "onUpdate:modelValue": U[7] || (U[7] = (A) => wt(H) ? H.value = A : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              U[25] || (U[25] = u("p", { class: "km-req-desc" }, [
                L("Default "),
                u("code", { class: "km-mono" }, "block"),
                L(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                L(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(qe) ? (a(), r("div", vb, [
              o(Me) ? (a(), r("span", gb, c(o(Me)), 1)) : b("", !0),
              L(c(o(qe)) + " ", 1),
              o(Te).length ? (a(), r("div", yb, "required by: " + c(o(Te).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            o(tt) ? (a(), r("div", kb, [
              U[26] || (U[26] = u("strong", null, "Uninstall blocked:", -1)),
              L(" " + c(o(tt)), 1)
            ])) : b("", !0),
            o(se) ? (a(), r("div", wb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              U[27] || (U[27] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(re) ? (a(), r("div", Sb, [
              o(re).warnings?.length ? (a(), r("div", Cb, [
                (a(!0), r(Y, null, fe(o(re).warnings, (A) => (a(), r("div", { key: A }, c(A), 1))), 128))
              ])) : b("", !0),
              o(re).removed?.length ? (a(), r("div", Ib, [
                U[29] || (U[29] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(Y, null, fe(o(re).removed, (A) => (a(), r("div", {
                  key: A.name || A.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", _b, c(A.name || A.component), 1),
                  U[28] || (U[28] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", $b, c(A.version), 1)
                ]))), 128))
              ])) : b("", !0),
              o(re).kept?.length ? (a(), r("div", xb, [
                U[31] || (U[31] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(Y, null, fe(o(re).kept, (A) => (a(), r("div", {
                  key: A.name || A.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Ob, c(A.name || A.component), 1),
                  U[30] || (U[30] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Lb, c(A.version), 1)
                ]))), 128))
              ])) : b("", !0),
              o(re).kept_under_uncertainty?.length ? (a(), r("div", zb, [
                U[33] || (U[33] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(Y, null, fe(o(re).kept_under_uncertainty, (A) => (a(), r("div", {
                  key: A.name || A.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Ab, c(A.name || A.component), 1),
                  U[32] || (U[32] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Eb, c(A.reason || A.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            o(be).length ? (a(), r("div", Mb, [
              U[34] || (U[34] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(Y, null, fe(o(be), (A, $e) => (a(), r("div", {
                key: `${A.step}-${$e}`,
                class: oe(["km-ledger-row", A.status === "failed" || A.status === "rollback_failed" ? "km-ledger-bad" : A.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Tb, c($e + 1), 1),
                u("span", Pb, c(o(ot)(A)), 1),
                u("span", Rb, c(A.status), 1),
                A.message ? (a(), r("span", Db, c(A.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            o(X) ? (a(), r("div", Vb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Bb, c(o(He)), 1),
              u("span", Fb, c(o(ke)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Zb = {
  rootComponent: Ub,
  plugins: [Wi]
};
export {
  Zb as mountConfig
};
//# sourceMappingURL=lazy-mount-C_AIK6Xo.js.map
