import { s as Et, B as Ot, a as Ho, b as on, c as dn, f as mt, R as co, L as jo, d as Re, v as nn, e as gi, U as yi, I as go, g as ki, r as Ko, h as wi, i as No, j as qo, C as Si, k as Ci, S as Wo, _ as Ii, x as sn, m as _i, z as Go, n as Dn, o as pn, T as fn, F as $i, M as yo, p as xi, q as Oi, Y as Li, t as zi, u as Ai, D as Mi, O as Ei, $ as Ti, J as Pi, w as tn, y as Ri, P as Di } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as W, createElementVNode as r, renderSlot as re, createTextVNode as O, toDisplayString as c, resolveComponent as Me, resolveDirective as po, withDirectives as Xe, createBlock as be, resolveDynamicComponent as gn, withCtx as ee, createCommentVNode as b, normalizeClass as ie, computed as K, createVNode as m, Transition as Zo, Fragment as Y, renderList as ue, normalizeProps as Vi, createSlots as Bi, withModifiers as Mn, defineComponent as jt, ref as V, watch as nt, nextTick as ln, onBeforeUnmount as fo, normalizeStyle as Ht, onUnmounted as mo, onMounted as Nn, unref as n, useId as Fi, vModelText as En, vShow as mn, vModelCheckbox as Ui, useTemplateRef as Hi, isRef as At, withKeys as ji } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Ki, m as yn, r as bt, a as Vn, b as rn, c as Bn, K as Mt, d as ko, e as Ue, f as Yn, p as Fn, g as an, i as Un, h as wo, j as So, k as Ni, l as Hn, n as qi, o as Wi, q as Gi, t as Zi, u as Yi, v as Yo, w as un, x as kn, y as bo, z as Xi, A as An, B as me, C as Ji, D as Qi, E as es, F as ts, G as ns, H as hn, I as wn, J as jn, L as vn } from "./requiredSetup-C_TW_Maw.js";
import { api as qn, loadByTagName as Xo, host as Jo, on as os } from "@wippy-fe/proxy";
var Wn = {
  name: "SpinnerIcon",
  extends: Et
};
function is(e) {
  return rs(e) || ls(e) || as(e) || ss();
}
function ss() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function as(e, t) {
  if (e) {
    if (typeof e == "string") return Xn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Xn(e, t) : void 0;
  }
}
function ls(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function rs(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function us(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), is(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Wn.render = us;
var ds = `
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
`, cs = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": on(o.value) && String(o.value).length === 1,
      "p-badge-dot": Ho(o.value) && !s.$slots.default,
      "p-badge-sm": o.size === "small",
      "p-badge-lg": o.size === "large",
      "p-badge-xl": o.size === "xlarge",
      "p-badge-info": o.severity === "info",
      "p-badge-success": o.severity === "success",
      "p-badge-warn": o.severity === "warn",
      "p-badge-danger": o.severity === "danger",
      "p-badge-secondary": o.severity === "secondary",
      "p-badge-contrast": o.severity === "contrast"
    }];
  }
}, ps = Ot.extend({
  name: "badge",
  style: ds,
  classes: cs
}), fs = {
  name: "BaseBadge",
  extends: dn,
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
  style: ps,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
}
function Co(e, t, o) {
  return (t = ms(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ms(e) {
  var t = bs(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function bs(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Qo = {
  name: "Badge",
  extends: fs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return mt(Co(Co({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, hs = ["data-p"];
function vs(e, t, o, s, i, l) {
  return a(), u("span", W({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [re(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, hs);
}
Qo.render = vs;
var gs = `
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
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function ft(e, t, o) {
  return (t = ys(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ys(e) {
  var t = ks(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function ks(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ws = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", ft(ft(ft(ft(ft(ft(ft(ft(ft({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", ft({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, Ss = Ot.extend({
  name: "button",
  style: gs,
  classes: ws
}), Cs = {
  name: "BaseButton",
  extends: dn,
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
  style: Ss,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
}
function Fe(e, t, o) {
  return (t = Is(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Is(e) {
  var t = _s(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function _s(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var le = {
  name: "Button",
  extends: Cs,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(t) {
      var o = t === "root" ? this.ptmi : this.ptm;
      return o(t, {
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
      return W(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Ho(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return mt(Fe(Fe(Fe(Fe(Fe(Fe(Fe(Fe(Fe(Fe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return mt(Fe(Fe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return mt(Fe(Fe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Wn,
    Badge: Qo
  },
  directives: {
    ripple: co
  }
}, $s = ["data-p"], xs = ["data-p"];
function Os(e, t, o, s, i, l) {
  var p = Me("SpinnerIcon"), h = Me("Badge"), v = po("ripple");
  return e.asChild ? re(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : Xe((a(), be(gn(e.as), W({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [re(e.$slots, "default", {}, function() {
        return [e.loading ? re(e.$slots, "loadingicon", W({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", W({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), be(p, W({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : re(e.$slots, "icon", W({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", W({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, $s)) : b("", !0)];
        }), e.label ? (a(), u("span", W({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, xs)) : b("", !0), e.badge ? (a(), be(h, {
          key: 3,
          value: e.badge,
          class: ie(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : b("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
le.render = Os;
var ho = {
  name: "TimesIcon",
  extends: Et
};
function Ls(e) {
  return Es(e) || Ms(e) || As(e) || zs();
}
function zs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function As(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Jn(e, t) : void 0;
  }
}
function Ms(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Es(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ts(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ls(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ho.render = Ts;
var ei = {
  name: "WindowMaximizeIcon",
  extends: Et
};
function Ps(e) {
  return Bs(e) || Vs(e) || Ds(e) || Rs();
}
function Rs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ds(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Qn(e, t) : void 0;
  }
}
function Vs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Bs(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Fs(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ps(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ei.render = Fs;
var ti = {
  name: "WindowMinimizeIcon",
  extends: Et
};
function Us(e) {
  return Ns(e) || Ks(e) || js(e) || Hs();
}
function Hs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function js(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function Ks(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ns(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function qs(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Us(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ti.render = qs;
var Ws = Ot.extend({
  name: "focustrap-directive"
}), Gs = gi.extend({
  style: Ws
});
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function Io(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function _o(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Io(Object(o), !0).forEach(function(s) {
      Zs(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Io(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Zs(e, t, o) {
  return (t = Ys(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ys(e) {
  var t = Xs(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Xs(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Js = Gs.extend("focustrap", {
  mounted: function(t, o) {
    var s = o.value || {}, i = s.disabled;
    i || (this.createHiddenFocusableElements(t, o), this.bind(t, o), this.autoElementFocus(t, o)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, o) {
    var s = o.value || {}, i = s.disabled;
    i && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, o) {
      var s = this, i = o.value || {}, l = i.onFocusIn, p = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(h) {
        h.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var k = function(_) {
              var S = go(_) ? go(_, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? _ : nn(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : nn(_);
              return on(S) ? S : _.nextSibling && k(_.nextSibling);
            };
            Re(k(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(h) {
        return l && l(h);
      }, t.$_pfocustrap_focusoutlistener = function(h) {
        return p && p(h);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: _o(_o({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, p = s.firstFocusableSelector, h = p === void 0 ? "" : p, v = s.autoFocus, k = v === void 0 ? !1 : v, C = nn(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !C && (C = nn(t, this.getComputedSelector(h))), Re(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? nn(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Re(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? jo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Re(l);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, l = i.tabIndex, p = l === void 0 ? 0 : l, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, k = i.lastFocusableSelector, C = k === void 0 ? "" : k, _ = function(j) {
        return yi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: j?.bind(s)
        });
      }, S = _(this.onFirstHiddenElementFocus), E = _(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = E, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), E.$_pfocustrap_firsthiddenfocusableelement = S, E.$_pfocustrap_focusableselector = C, E.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(E);
    }
  }
});
function $o() {
  wi({
    variableName: Ko("scrollbar.width").name
  });
}
function xo() {
  ki({
    variableName: Ko("scrollbar.width").name
  });
}
var Qs = `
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
`, ea = {
  mask: function(t) {
    var o = t.position, s = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: o === "left" || o === "topleft" || o === "bottomleft" ? "flex-start" : o === "right" || o === "topright" || o === "bottomright" ? "flex-end" : "center",
      alignItems: o === "top" || o === "topleft" || o === "topright" ? "flex-start" : o === "bottom" || o === "bottomleft" || o === "bottomright" ? "flex-end" : "center",
      pointerEvents: s ? "auto" : "none"
    };
  },
  root: {
    display: "flex",
    flexDirection: "column",
    pointerEvents: "auto"
  }
}, ta = {
  mask: function(t) {
    var o = t.props, s = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = s.find(function(l) {
      return l === o.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": o.modal
    }, i ? "p-dialog-".concat(i) : ""];
  },
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-dialog p-component", {
      "p-dialog-maximized": o.maximizable && s.maximized
    }];
  },
  header: "p-dialog-header",
  title: "p-dialog-title",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: "p-dialog-content",
  footer: "p-dialog-footer"
}, na = Ot.extend({
  name: "dialog",
  style: Qs,
  classes: ta,
  inlineStyles: ea
}), oa = {
  name: "BaseDialog",
  extends: dn,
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
  style: na,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ni = {
  name: "Dialog",
  extends: oa,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: K(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && sn.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && sn.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && _i(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Re(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && sn.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      }, o = this.$slots.footer && t(this.footerContainer);
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Re(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? $o() : xo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && $o();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && xo();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Ii(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
        var o = "";
        for (var s in this.breakpoints)
          o += `
                        @media screen and (max-width: `.concat(s, `) {
                            .p-dialog[`).concat(this.$attrSelector, `] {
                                width: `).concat(this.breakpoints[s], ` !important;
                            }
                        }
                    `);
        this.styleElement.innerHTML = o;
      }
    },
    destroyStyle: function() {
      this.styleElement && (document.head.removeChild(this.styleElement), this.styleElement = null);
    },
    initDrag: function(t) {
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Wo(document.body, {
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
      this.documentDragListener = function(o) {
        if (t.dragging) {
          var s = qo(t.container), i = Si(t.container), l = o.pageX - t.lastPageX, p = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + l, k = h.top + p, C = Ci(), _ = getComputedStyle(t.container), S = parseFloat(_.marginLeft), E = parseFloat(_.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < C.width && (t.lastPageX = o.pageX, t.container.style.left = v - S + "px"), k >= t.minY && k + i < C.height && (t.lastPageY = o.pageY, t.container.style.top = k - E + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - S + "px", t.lastPageY = o.pageY, t.container.style.top = k - E + "px");
        }
      }, window.document.addEventListener("mousemove", this.documentDragListener);
    },
    unbindDocumentDragListener: function() {
      this.documentDragListener && (window.document.removeEventListener("mousemove", this.documentDragListener), this.documentDragListener = null);
    },
    bindDocumentDragEndListener: function() {
      var t = this;
      this.documentDragEndListener = function(o) {
        t.dragging && (t.dragging = !1, document.body.removeAttribute("data-p-unselectable-text"), !t.isUnstyled && (document.body.style["user-select"] = ""), t.$emit("dragend", o));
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
      return mt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: co,
    focustrap: Js
  },
  components: {
    Button: le,
    Portal: No,
    WindowMinimizeIcon: ti,
    WindowMaximizeIcon: ei,
    TimesIcon: ho
  }
};
function $n(e) {
  "@babel/helpers - typeof";
  return $n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $n(e);
}
function Oo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Lo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Oo(Object(o), !0).forEach(function(s) {
      ia(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Oo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function ia(e, t, o) {
  return (t = sa(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function sa(e) {
  var t = aa(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function aa(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var la = ["data-p"], ra = ["aria-labelledby", "aria-modal", "data-p"], ua = ["id"], da = ["data-p"];
function ca(e, t, o, s, i, l) {
  var p = Me("Button"), h = Me("Portal"), v = po("focustrap");
  return a(), be(h, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [i.containerVisible ? (a(), u("div", W({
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
      }, e.ptm("mask")), [m(Zo, W({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? Xe((a(), u("div", W({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? re(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(C) {
              return l.maximize(C);
            },
            initDragCallback: l.initDrag
          }) : (a(), u(Y, {
            key: 1
          }, [e.showHeader ? (a(), u("div", W({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [re(e.$slots, "header", {
            class: ie(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", W({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ua)) : b("", !0)];
          }), r("div", W({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? re(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(C) {
              return l.maximize(C);
            }
          }, function() {
            return [m(p, W({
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
              icon: ee(function(k) {
                return [re(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), be(gn(l.maximizeIconComponent), W({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : b("", !0), e.closable ? re(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [m(p, W({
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
              icon: ee(function(k) {
                return [re(e.$slots, "closeicon", {}, function() {
                  return [(a(), be(gn(e.closeIcon ? "span" : "TimesIcon"), W({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : b("", !0)], 16)], 16)) : b("", !0), r("div", W({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Lo(Lo({}, e.contentProps), e.ptm("content"))), [re(e.$slots, "default")], 16, da), e.footer || e.$slots.footer ? (a(), u("div", W({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [re(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, ra)), [[v, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, la)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ni.render = ca;
var oi = {
  name: "BlankIcon",
  extends: Et
};
function pa(e) {
  return ha(e) || ba(e) || ma(e) || fa();
}
function fa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ma(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function ba(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ha(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function va(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), pa(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
oi.render = va;
var ii = {
  name: "CheckIcon",
  extends: Et
};
function ga(e) {
  return Sa(e) || wa(e) || ka(e) || ya();
}
function ya() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ka(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function wa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Sa(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ca(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ga(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = Ca;
var si = {
  name: "ChevronDownIcon",
  extends: Et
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
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function xa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Oa(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function La(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ia(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = La;
var ai = {
  name: "SearchIcon",
  extends: Et
};
function za(e) {
  return Ta(e) || Ea(e) || Ma(e) || Aa();
}
function Aa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ma(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
  }
}
function Ea(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ta(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Pa(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), za(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ai.render = Pa;
var Ra = `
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
`, Da = {
  root: "p-iconfield"
}, Va = Ot.extend({
  name: "iconfield",
  style: Ra,
  classes: Da
}), Ba = {
  name: "BaseIconField",
  extends: dn,
  style: Va,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, li = {
  name: "IconField",
  extends: Ba,
  inheritAttrs: !1
};
function Fa(e, t, o, s, i, l) {
  return a(), u("div", W({
    class: e.cx("root")
  }, e.ptmi("root")), [re(e.$slots, "default")], 16);
}
li.render = Fa;
var Ua = {
  root: "p-inputicon"
}, Ha = Ot.extend({
  name: "inputicon",
  classes: Ua
}), ja = {
  name: "BaseInputIcon",
  extends: dn,
  style: Ha,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, ri = {
  name: "InputIcon",
  extends: ja,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ka(e, t, o, s, i, l) {
  return a(), u("span", W({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [re(e.$slots, "default")], 16);
}
ri.render = Ka;
var ui = {
  name: "BaseInput",
  extends: Ki,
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
}, Na = `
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
`, qa = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-inputtext p-component", {
      "p-filled": o.$filled,
      "p-inputtext-sm p-inputfield-sm": s.size === "small",
      "p-inputtext-lg p-inputfield-lg": s.size === "large",
      "p-invalid": o.$invalid,
      "p-variant-filled": o.$variant === "filled",
      "p-inputtext-fluid": o.$fluid
    }];
  }
}, Wa = Ot.extend({
  name: "inputtext",
  style: Na,
  classes: qa
}), Ga = {
  name: "BaseInputText",
  extends: ui,
  style: Wa,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function xn(e) {
  "@babel/helpers - typeof";
  return xn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, xn(e);
}
function Za(e, t, o) {
  return (t = Ya(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ya(e) {
  var t = Xa(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function Xa(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var di = {
  name: "InputText",
  extends: Ga,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return W(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return mt(Za({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ja = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Qa(e, t, o, s, i, l) {
  return a(), u("input", W({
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
  }, l.attrs), null, 16, Ja);
}
di.render = Qa;
var el = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, tl = `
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
`, zo = Ot.extend({
  name: "virtualscroller",
  css: tl,
  style: el
}), nl = {
  name: "BaseVirtualScroller",
  extends: dn,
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
  style: zo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    zo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function On(e) {
  "@babel/helpers - typeof";
  return On = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, On(e);
}
function Ao(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function bn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ao(Object(o), !0).forEach(function(s) {
      ci(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Ao(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function ci(e, t, o) {
  return (t = ol(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ol(e) {
  var t = il(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function il(e, t) {
  if (On(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (On(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pi = {
  name: "VirtualScroller",
  extends: nl,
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
    loading: function(t, o) {
      this.lazy && t !== o && t !== this.d_loading && (this.d_loading = t);
    },
    items: {
      handler: function(t, o) {
        (!o || o.length !== (t || []).length) && (this.init(), this.calculateAutoSize());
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
      Dn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = pn(this.element), this.defaultHeight = fn(this.element), this.defaultContentWidth = pn(this.content), this.defaultContentHeight = fn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var o = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), l = this.isHorizontal(), p = i ? t.every(function(f) {
        return f > -1;
      }) : t > -1;
      if (p) {
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, _ = v.scrollLeft, S = _ === void 0 ? 0 : _, E = this.calculateNumItems(), T = E.numToleratedItems, j = this.getContentPosition(), A = this.itemSize, L = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 ? arguments[1] : void 0;
          return y <= $ ? 0 : y;
        }, F = function(y, $, ce) {
          return y * $ + ce;
        }, U = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: y,
            top: $,
            behavior: s
          });
        }, P = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, J = !1;
        i ? (P = {
          rows: L(t[0], T[0]),
          cols: L(t[1], T[1])
        }, U(F(P.cols, A[1], j.left), F(P.rows, A[0], j.top)), J = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = P.rows !== h.rows || P.cols !== h.cols) : (P = L(t, T), l ? U(F(P, A, j.left), C) : U(S, F(P, A, j.top)), J = this.lastScrollPos !== (l ? S : C), d = P !== h), this.isRangeChanged = d, J && (this.first = P);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var l = this.isBoth(), p = this.isHorizontal(), h = l ? t.every(function(A) {
          return A > -1;
        }) : t > -1;
        if (h) {
          var v = this.getRenderedRange(), k = v.first, C = v.viewport, _ = function() {
            var L = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, F = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: L,
              top: F,
              behavior: i
            });
          }, S = o === "to-start", E = o === "to-end";
          if (S) {
            if (l)
              C.first.rows - k.rows > t[0] ? _(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && _((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var T = (C.first - 1) * this.itemSize;
              p ? _(T, 0) : _(0, T);
            }
          } else if (E) {
            if (l)
              C.last.rows - k.rows <= t[0] + 1 ? _(C.first.cols * this.itemSize[1], (C.first.rows + 1) * this.itemSize[0]) : C.last.cols - k.cols <= t[1] + 1 && _((C.first.cols + 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.last - k <= t + 1) {
              var j = (C.first + 1) * this.itemSize;
              p ? _(j, 0) : _(0, j);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(_, S) {
        return Math.floor(_ / (S || _));
      }, o = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), p = this.element, h = p.scrollTop, v = p.scrollLeft;
        if (i)
          o = {
            rows: t(h, this.itemSize[0]),
            cols: t(v, this.itemSize[1])
          }, s = {
            rows: o.rows + this.numItemsInViewport.rows,
            cols: o.cols + this.numItemsInViewport.cols
          };
        else {
          var k = l ? v : h;
          o = t(k, this.itemSize), s = o + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: o,
          last: s
        }
      };
    },
    calculateNumItems: function() {
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, E) {
        return Math.ceil(S / (E || S));
      }, v = function(S) {
        return Math.ceil(S / 2);
      }, k = t ? {
        rows: h(p, s[0]),
        cols: h(l, s[1])
      } : h(o ? l : p, s), C = this.d_numToleratedItems || (t ? [v(k.rows), v(k.cols)] : v(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: C
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, p = i.numToleratedItems, h = function(C, _, S) {
        var E = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + _ + (C < S ? 2 : 3) * S, E);
      }, v = o ? {
        rows: h(s.rows, l.rows, p[0]),
        cols: h(s.cols, l.cols, p[1], !0)
      } : h(s, l, p);
      this.last = v, this.numItemsInViewport = l, this.d_numToleratedItems = p, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = o ? Array.from({
        length: l.rows
      }).map(function() {
        return Array.from({
          length: l.cols
        });
      }) : Array.from({
        length: l
      })), this.lazy && Promise.resolve().then(function() {
        var k;
        t.lazyLoadState = {
          first: t.step ? o ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : v, ((k = t.items) === null || k === void 0 ? void 0 : k.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var o = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [pn(t.element), fn(t.element)], p = l[0], h = l[1];
          (o || s) && (t.element.style.width = p < t.defaultWidth ? p + "px" : t.scrollWidth || t.defaultWidth + "px"), (o || i) && (t.element.style.height = h < t.defaultHeight ? h + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, o, s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, i = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(i ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((o = this.items) === null || o === void 0 ? void 0 : o.length) || 0, s) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), o = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), s = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), i = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), l = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: o,
          right: s,
          top: i,
          bottom: l,
          x: o + s,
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), p = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), h = function(k, C) {
          return t.element.style[k] = C;
        };
        o || s ? (h("height", p), h("width", l)) : h("height", p);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), p = function(v, k, C) {
          var _ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = bn(bn({}, t.spacerStyle), ci({}, "".concat(v), (k || []).length * C + _ + "px"));
        };
        s ? (p("height", o, this.itemSize[0], l.y), p("width", this.columns || o[1], this.itemSize[1], l.x)) : i ? p("width", this.columns || o, this.itemSize, l.x) : p("height", o, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, p = function(C, _) {
          return C * _;
        }, h = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = bn(bn({}, o.contentStyle), {
            transform: "translate3d(".concat(C, "px, ").concat(_, "px, 0)")
          });
        };
        if (s)
          h(p(l.cols, this.itemSize[1]), p(l.rows, this.itemSize[0]));
        else {
          var v = p(l, this.itemSize);
          i ? h(v, 0) : h(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var o = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), p = this.getContentPosition(), h = function(H, te) {
        return H ? H > te ? H - te : H : 0;
      }, v = function(H, te) {
        return Math.floor(H / (te || H));
      }, k = function(H, te, q, G, ae, M) {
        return H <= ae ? ae : M ? q - G - ae : te + ae - 1;
      }, C = function(H, te, q, G, ae, M, B, Z) {
        if (H <= M) return 0;
        var ne = Math.max(0, B ? H < te ? q : H - M : H > te ? q : H - 2 * M), X = o.getLast(ne, Z);
        return ne > X ? X - ae : ne;
      }, _ = function(H, te, q, G, ae, M) {
        var B = te + G + 2 * ae;
        return H >= ae && (B += ae + 1), o.getLast(B, M);
      }, S = h(s.scrollTop, p.top), E = h(s.scrollLeft, p.left), T = i ? {
        rows: 0,
        cols: 0
      } : 0, j = this.last, A = !1, L = this.lastScrollPos;
      if (i) {
        var F = this.lastScrollPos.top <= S, U = this.lastScrollPos.left <= E;
        if (!this.appendOnly || this.appendOnly && (F || U)) {
          var P = {
            rows: v(S, this.itemSize[0]),
            cols: v(E, this.itemSize[1])
          }, d = {
            rows: k(P.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], F),
            cols: k(P.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], U)
          };
          T = {
            rows: C(P.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], F),
            cols: C(P.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], U, !0)
          }, j = {
            rows: _(P.rows, T.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: _(P.cols, T.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, A = T.rows !== this.first.rows || j.rows !== this.last.rows || T.cols !== this.first.cols || j.cols !== this.last.cols || this.isRangeChanged, L = {
            top: S,
            left: E
          };
        }
      } else {
        var J = l ? E : S, f = this.lastScrollPos <= J;
        if (!this.appendOnly || this.appendOnly && f) {
          var y = v(J, this.itemSize), $ = k(y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f);
          T = C(y, $, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f), j = _(y, T, this.last, this.numItemsInViewport, this.d_numToleratedItems), A = T !== this.first || j !== this.last || this.isRangeChanged, L = J;
        }
      }
      return {
        first: T,
        last: j,
        isRangeChanged: A,
        scrollPos: L
      };
    },
    onScrollChange: function(t) {
      var o = this.onScrollPositionChange(t), s = o.first, i = o.last, l = o.isRangeChanged, p = o.scrollPos;
      if (l) {
        var h = {
          first: s,
          last: i
        };
        if (this.setContentPosition(h), this.first = s, this.last = i, this.lastScrollPos = p, this.$emit("scroll-index-change", h), this.lazy && this.isPageChanged(s)) {
          var v, k, C = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, _ = this.lazyLoadState.first !== C.first || this.lazyLoadState.last !== C.last;
          _ && this.$emit("lazy-load", C), this.lazyLoadState = C;
        }
      }
    },
    onScroll: function(t) {
      var o = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var s = this.onScrollPositionChange(t), i = s.isRangeChanged, l = i || (this.step ? this.isPageChanged() : !1);
            l && (this.d_loading = !0);
          }
          this.scrollTimeout = setTimeout(function() {
            o.onScrollChange(t), o.d_loading && o.showLoader && (!o.lazy || o.loading === void 0) && (o.d_loading = !1, o.page = o.getPageByFirst());
          }, this.delay);
        }
      } else
        this.onScrollChange(t);
    },
    onResize: function() {
      var t = this;
      this.resizeTimeout && clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(function() {
        if (Dn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [pn(t.element), fn(t.element)], p = l[0], h = l[1], v = p !== t.defaultWidth, k = h !== t.defaultHeight, C = o ? v || k : i ? v : s ? k : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = h, t.defaultContentWidth = pn(t.content), t.defaultContentHeight = fn(t.content), t.init());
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
      var o = (this.items || []).length, s = this.isBoth() ? this.first.rows + t : this.first + t;
      return {
        index: s,
        count: o,
        first: s === 0,
        last: s === o - 1,
        even: s % 2 === 0,
        odd: s % 2 !== 0
      };
    },
    getLoaderOptions: function(t, o) {
      var s = this.loaderArr.length;
      return bn({
        index: t,
        count: s,
        first: t === 0,
        last: t === s - 1,
        even: t % 2 === 0,
        odd: t % 2 !== 0
      }, o);
    },
    getPageByFirst: function(t) {
      return Math.floor(((t ?? this.first) + this.d_numToleratedItems * 4) / (this.step || 1));
    },
    isPageChanged: function(t) {
      return this.step && !this.lazy ? this.page !== this.getPageByFirst(t ?? this.first) : !0;
    },
    setContentEl: function(t) {
      this.content = t || this.content || Go(this.element, '[data-pc-section="content"]');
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
      return this.items && !this.d_loading ? this.isBoth() ? this.items.slice(this.appendOnly ? 0 : this.first.rows, this.last.rows).map(function(o) {
        return t.columns ? o : o.slice(t.appendOnly ? 0 : t.first.cols, t.last.cols);
      }) : this.isHorizontal() && this.columns ? this.items : this.items.slice(this.appendOnly ? 0 : this.first, this.last) : [];
    },
    loadedRows: function() {
      return this.d_loading ? this.loaderDisabled ? this.loaderArr : [] : this.loadedItems;
    },
    loadedColumns: function() {
      if (this.columns) {
        var t = this.isBoth(), o = this.isHorizontal();
        if (t || o)
          return this.d_loading && this.loaderDisabled ? t ? this.loaderArr[0] : this.loaderArr : this.columns.slice(t ? this.first.cols : this.first, t ? this.last.cols : this.last);
      }
      return this.columns;
    }
  },
  components: {
    SpinnerIcon: Wn
  }
}, sl = ["tabindex"];
function al(e, t, o, s, i, l) {
  var p = Me("SpinnerIcon");
  return e.disabled ? (a(), u(Y, {
    key: 1
  }, [re(e.$slots, "default"), re(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), u("div", W({
    key: 0,
    ref: l.elementRef,
    class: l.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return l.onScroll && l.onScroll.apply(l, arguments);
    })
  }, e.ptmi("root")), [re(e.$slots, "content", {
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
    return [r("div", W({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), u(Y, null, ue(l.loadedItems, function(h, v) {
      return re(e.$slots, "item", {
        key: v,
        item: h,
        options: l.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", W({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : b("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", W({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(Y, {
    key: 0
  }, ue(i.loaderArr, function(h, v) {
    return re(e.$slots, "loader", {
      key: v,
      options: l.getLoaderOptions(v, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : b("", !0), re(e.$slots, "loadingicon", {}, function() {
    return [m(p, W({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : b("", !0)], 16, sl));
}
pi.render = al;
var ll = `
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
`, rl = {
  root: function(t) {
    var o = t.instance, s = t.props, i = t.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": s.disabled,
      "p-invalid": o.$invalid,
      "p-variant-filled": o.$variant === "filled",
      "p-focus": i.focused,
      "p-inputwrapper-filled": o.$filled,
      "p-inputwrapper-focus": i.focused || i.overlayVisible,
      "p-select-open": i.overlayVisible,
      "p-select-fluid": o.$fluid,
      "p-select-sm p-inputfield-sm": s.size === "small",
      "p-select-lg p-inputfield-lg": s.size === "large"
    }];
  },
  label: function(t) {
    var o, s = t.instance, i = t.props;
    return ["p-select-label", {
      "p-placeholder": !i.editable && s.label === i.placeholder,
      "p-select-label-empty": !i.editable && !s.$slots.value && (s.label === "p-emptylabel" || ((o = s.label) === null || o === void 0 ? void 0 : o.length) === 0)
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
    var o = t.instance, s = t.props, i = t.state, l = t.option, p = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": o.isSelected(l) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === p,
      "p-disabled": o.isOptionDisabled(l)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, ul = Ot.extend({
  name: "select",
  style: ll,
  classes: rl
}), dl = {
  name: "BaseSelect",
  extends: ui,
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
  style: ul,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function Ln(e) {
  "@babel/helpers - typeof";
  return Ln = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ln(e);
}
function cl(e) {
  return bl(e) || ml(e) || fl(e) || pl();
}
function pl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fl(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? so(e, t) : void 0;
  }
}
function ml(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function bl(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Mo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Eo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Mo(Object(o), !0).forEach(function(s) {
      Ut(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Mo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Ut(e, t, o) {
  return (t = hl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function hl(e) {
  var t = vl(e, "string");
  return Ln(t) == "symbol" ? t : t + "";
}
function vl(e, t) {
  if (Ln(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Ln(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Tn = {
  name: "Select",
  extends: dl,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (sn.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? tn(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? tn(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? tn(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
    },
    getPTItemOptions: function(t, o, s, i) {
      return this.ptm(i, {
        context: {
          option: t,
          index: s,
          selected: this.isSelected(t),
          focused: this.focusedOptionIndex === this.getOptionIndex(s, o),
          disabled: this.isOptionDisabled(t)
        }
      });
    },
    isOptionDisabled: function(t) {
      return this.optionDisabled ? tn(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return tn(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return tn(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var o = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return o.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Re(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Re(o.$refs.focusInput);
      };
      setTimeout(function() {
        s();
      }, 0);
    },
    onFocus: function(t) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", t));
    },
    onBlur: function(t) {
      var o = this;
      setTimeout(function() {
        var s, i;
        o.focused = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.$emit("blur", t), (s = (i = o.formField).onBlur) === null || s === void 0 || s.call(i, t);
      }, 100);
    },
    onKeyDown: function(t) {
      var o = this;
      if (this.disabled) {
        t.preventDefault();
        return;
      }
      if (Ti())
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
          !s && Pi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            o.$refs.filterInput && Re(o.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var o = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, o);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && on(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? nn(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Re(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? jo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Re(o);
    },
    onOptionSelect: function(t, o) {
      var s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var i = this.getOptionValue(o);
        this.updateModel(t, i), s && this.hide(!0);
      }
    },
    onOptionMouseMove: function(t, o) {
      this.focusOnHover && this.changeFocusedOptionIndex(t, o);
    },
    onFilterChange: function(t) {
      var o = t.target.value;
      this.filterValue = o, this.focusedOptionIndex = -1, this.$emit("filter", {
        originalEvent: t,
        value: o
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
      Ei.emit("overlay-click", {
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
        var o = this.focusedOptionIndex !== -1 ? this.findNextOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findFirstOptionIndex() : this.findFirstFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, o);
      }
      t.preventDefault();
    },
    onArrowUpKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (t.altKey && !o)
        this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(), t.preventDefault();
      else {
        var s = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, s), !this.overlayVisible && this.show(), t.preventDefault();
      }
    },
    onArrowLeftKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (o) {
        var s = t.currentTarget;
        t.shiftKey ? s.setSelectionRange(0, t.target.selectionStart) : (s.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(t, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onEndKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (o) {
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
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      !o && this.onEnterKey(t);
    },
    onEscapeKey: function(t) {
      this.overlayVisible && this.hide(!0), t.preventDefault(), t.stopPropagation();
    },
    onTabKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o || (this.overlayVisible && this.hasFocusableElements() ? (Re(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      sn.set("overlay", t, this.$primevue.config.zIndex.overlay), Wo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && Re(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Re(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      sn.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Ai(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = qo(this.$el) + "px", Mi(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(o) {
        var s = o.composedPath();
        t.overlayVisible && t.overlay && !s.includes(t.$el) && !s.includes(t.overlay) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var t = this;
      this.scrollHandler || (this.scrollHandler = new zi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Li() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var o = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        o && Dn(o) && (this.labelClickListener = function() {
          Re(t.$refs.focusInput);
        }, o.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Dn(t) && t.removeEventListener("click", this.labelClickListener);
      }
    },
    bindMatchMediaOrientationListener: function() {
      var t = this;
      if (!this.matchMediaOrientationListener) {
        var o = matchMedia("(orientation: portrait)");
        this.queryOrientation = o, this.matchMediaOrientationListener = function() {
          t.alignOverlay();
        }, this.queryOrientation.addEventListener("change", this.matchMediaOrientationListener);
      }
    },
    unbindMatchMediaOrientationListener: function() {
      this.matchMediaOrientationListener && (this.queryOrientation.removeEventListener("change", this.matchMediaOrientationListener), this.queryOrientation = null, this.matchMediaOrientationListener = null);
    },
    hasFocusableElements: function() {
      return Oi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
    },
    isOptionExactMatched: function(t) {
      var o;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((o = this.getOptionLabel(t)) === null || o === void 0 ? void 0 : o.toLocaleLowerCase(this.filterLocale)) == this.searchValue.toLocaleLowerCase(this.filterLocale);
    },
    isOptionStartsWith: function(t) {
      var o;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((o = this.getOptionLabel(t)) === null || o === void 0 ? void 0 : o.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)));
    },
    isValidOption: function(t) {
      return on(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return xi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return yo(this.visibleOptions, function(o) {
        return t.isValidOption(o);
      });
    },
    findNextOptionIndex: function(t) {
      var o = this, s = t < this.visibleOptions.length - 1 ? this.visibleOptions.slice(t + 1).findIndex(function(i) {
        return o.isValidOption(i);
      }) : -1;
      return s > -1 ? s + t + 1 : t;
    },
    findPrevOptionIndex: function(t) {
      var o = this, s = t > 0 ? yo(this.visibleOptions.slice(0, t), function(i) {
        return o.isValidOption(i);
      }) : -1;
      return s > -1 ? s : t;
    },
    findSelectedOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidSelectedOption(o);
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
    searchOptions: function(t, o) {
      var s = this;
      this.searchValue = (this.searchValue || "") + o;
      var i = -1, l = !1;
      return on(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
        return s.isOptionExactMatched(p);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(p) {
        return s.isOptionStartsWith(p);
      })), i !== -1 && (l = !0), i === -1 && this.focusedOptionIndex === -1 && (i = this.findFirstFocusedOptionIndex()), i !== -1 && this.changeFocusedOptionIndex(t, i)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        s.searchValue = "", s.searchTimeout = null;
      }, 500), l;
    },
    changeFocusedOptionIndex: function(t, o) {
      this.focusedOptionIndex !== o && (this.focusedOptionIndex = o, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[o], !1));
    },
    scrollInView: function() {
      var t = this, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = Go(t.list, 'li[id="'.concat(s, '"]'));
        i ? i.scrollIntoView && i.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }) : t.virtualScrollerDisabled || t.virtualScroller && t.virtualScroller.scrollToIndex(o !== -1 ? o : t.focusedOptionIndex);
      });
    },
    autoUpdateModel: function() {
      this.autoOptionFocus && (this.focusedOptionIndex = this.findFirstFocusedOptionIndex()), this.selectOnFocus && this.autoOptionFocus && !this.$filled && this.onOptionSelect(null, this.visibleOptions[this.focusedOptionIndex], !1);
    },
    updateModel: function(t, o) {
      this.writeValue(o, t), this.$emit("change", {
        originalEvent: t,
        value: o
      });
    },
    flatOptions: function(t) {
      var o = this;
      return (t || []).reduce(function(s, i, l) {
        s.push({
          optionGroup: i,
          group: !0,
          index: l
        });
        var p = o.getOptionGroupChildren(i);
        return p && p.forEach(function(h) {
          return s.push(h);
        }), s;
      }, []);
    },
    overlayRef: function(t) {
      this.overlay = t;
    },
    listRef: function(t, o) {
      this.list = t, o && o(t);
    },
    virtualScrollerRef: function(t) {
      this.virtualScroller = t;
    }
  },
  computed: {
    visibleOptions: function() {
      var t = this, o = this.optionGroupLabel ? this.flatOptions(this.options) : this.options || [];
      if (this.filterValue) {
        var s = $i.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(p) {
            var h = t.getOptionGroupChildren(p), v = h.filter(function(k) {
              return s.includes(k);
            });
            v.length > 0 && l.push(Eo(Eo({}, p), {}, Ut({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", cl(v))));
          }), this.flatOptions(l);
        }
        return s;
      }
      return o;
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
      return on(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return this.visibleOptions.filter(function(o) {
        return !t.isOptionGroup(o);
      }).length;
    },
    isClearIconVisible: function() {
      return this.showClear && this.d_value != null && !this.disabled && !this.loading;
    },
    virtualScrollerDisabled: function() {
      return !this.virtualScrollerOptions;
    },
    containerDataP: function() {
      return mt(Ut({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return mt(Ut(Ut({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return mt(Ut({}, this.size, this.size));
    },
    overlayDataP: function() {
      return mt(Ut({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: co
  },
  components: {
    InputText: di,
    VirtualScroller: pi,
    Portal: No,
    InputIcon: ri,
    IconField: li,
    TimesIcon: ho,
    ChevronDownIcon: si,
    SpinnerIcon: Wn,
    SearchIcon: ai,
    CheckIcon: ii,
    BlankIcon: oi
  }
}, gl = ["id", "data-p"], yl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], kl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], wl = ["data-p"], Sl = ["id"], Cl = ["id"], Il = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function _l(e, t, o, s, i, l) {
  var p = Me("SpinnerIcon"), h = Me("InputText"), v = Me("SearchIcon"), k = Me("InputIcon"), C = Me("IconField"), _ = Me("CheckIcon"), S = Me("BlankIcon"), E = Me("VirtualScroller"), T = Me("Portal"), j = po("ripple");
  return a(), u("div", W({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", W({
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
  }, e.ptm("label")), null, 16, yl)) : (a(), u("span", W({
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
  }, e.ptm("label")), [re(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var A;
    return [O(c(l.label === "p-emptylabel" ? " " : (A = l.label) !== null && A !== void 0 ? A : "empty"), 1)];
  })], 16, kl)), l.isClearIconVisible ? re(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), be(gn(e.clearIcon ? "i" : "TimesIcon"), W({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : b("", !0), r("div", W({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? re(e.$slots, "loadingicon", {
    key: 0,
    class: ie(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", W({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), be(p, W({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : re(e.$slots, "dropdownicon", {
    key: 1,
    class: ie(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), be(gn(e.dropdownIcon ? "span" : "ChevronDownIcon"), W({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), m(T, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [m(Zo, W({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
          return [i.overlayVisible ? (a(), u("div", W({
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
          }, e.ptm("overlay")), [r("span", W({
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
          }), null, 16), re(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), u("div", W({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [m(C, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [m(h, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: l.onFilterUpdated,
                onVnodeUpdated: l.onFilterUpdated,
                class: ie(e.cx("pcFilter")),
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), m(k, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [re(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", W({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), be(v, Vi(W({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), r("span", W({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : b("", !0), r("div", W({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [m(E, W({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Bi({
            content: ee(function(A) {
              var L = A.styleClass, F = A.contentRef, U = A.items, P = A.getItemOptions, d = A.contentStyle, J = A.itemSize;
              return [r("ul", W({
                ref: function(y) {
                  return l.listRef(y, F);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), L],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, ue(U, function(f, y) {
                return a(), u(Y, {
                  key: l.getOptionRenderKey(f, l.getOptionIndex(y, P))
                }, [l.isOptionGroup(f) ? (a(), u("li", W({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(y, P),
                  style: {
                    height: J ? J + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [re(e.$slots, "optiongroup", {
                  option: f.optionGroup,
                  index: l.getOptionIndex(y, P)
                }, function() {
                  return [r("span", W({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(f.optionGroup)), 17)];
                })], 16, Cl)) : Xe((a(), u("li", W({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(y, P),
                  class: e.cx("option", {
                    option: f,
                    focusedOption: l.getOptionIndex(y, P)
                  }),
                  style: {
                    height: J ? J + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(f),
                  "aria-selected": l.isSelected(f),
                  "aria-disabled": l.isOptionDisabled(f),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(y, P)),
                  onMousedown: function(ce) {
                    return l.onOptionSelect(ce, f);
                  },
                  onMousemove: function(ce) {
                    return l.onOptionMouseMove(ce, l.getOptionIndex(y, P));
                  },
                  onClick: t[8] || (t[8] = Mn(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(f),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(y, P),
                  "data-p-disabled": l.isOptionDisabled(f)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(f, P, y, "option")), [e.checkmark ? (a(), u(Y, {
                  key: 0
                }, [l.isSelected(f) ? (a(), be(_, W({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), be(S, W({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : b("", !0), re(e.$slots, "option", {
                  option: f,
                  selected: l.isSelected(f),
                  index: l.getOptionIndex(y, P)
                }, function() {
                  return [r("span", W({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(f)), 17)];
                })], 16, Il)), [[j]])], 64);
              }), 128)), i.filterValue && (!U || U && U.length === 0) ? (a(), u("li", W({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [re(e.$slots, "emptyfilter", {}, function() {
                return [O(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", W({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [re(e.$slots, "empty", {}, function() {
                return [O(c(l.emptyMessageText), 1)];
              })], 16)) : b("", !0)], 16, Sl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(A) {
              var L = A.options;
              return [re(e.$slots, "loader", {
                options: L
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), re(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", W({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : b("", !0), r("span", W({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), r("span", W({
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
          }), null, 16)], 16, wl)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, gl);
}
Tn.render = _l;
const $l = 2e3;
function To(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), l), h = e.align === "right" ? e.anchor.right - p : e.anchor.left, v = Math.max(t, Math.min(h, s - t - p)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), _ = k < e.requestedMaxHeight && C > k ? "above" : "below", S = _ === "above" ? C : k, E = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), T = Math.min(Math.max(0, e.panelHeight ?? E), E), j = _ === "above" ? e.anchor.top - o - T : e.anchor.bottom + o, A = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - A.left),
    width: Math.round(p),
    maxHeight: E,
    side: _,
    top: Math.round(j - A.top)
  };
}
const fi = /* @__PURE__ */ jt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: $l }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = V(null), l = V({ position: "fixed", visibility: "hidden" });
    function p() {
      const j = o.anchor, A = i.value;
      if (!j || !A) return;
      const L = j.getBoundingClientRect(), F = o.width === "anchor" ? Math.max(o.minWidth, L.width) : Math.max(o.minWidth, o.width), U = {
        anchor: L,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: F,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, P = To(U);
      Object.assign(A.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${P.width}px`,
        maxHeight: `${P.maxHeight}px`,
        visibility: "hidden"
      });
      const d = A.getBoundingClientRect(), J = To({
        ...U,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), f = {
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
      l.value = f;
    }
    let h = null, v = !1;
    function k() {
      v || !o.open || (v = !0, requestAnimationFrame(() => {
        v = !1, o.open && p();
      }));
    }
    function C() {
      typeof ResizeObserver > "u" || (h = new ResizeObserver(k), i.value && h.observe(i.value), o.anchor && h.observe(o.anchor));
    }
    function _() {
      h?.disconnect(), h = null, v = !1;
    }
    nt(() => o.open, async (j) => {
      _(), j && (l.value = { position: "fixed", visibility: "hidden" }, await ln(), p(), C());
    }, { immediate: !0 });
    function S(j) {
      if (!o.open) return;
      const A = j.composedPath();
      i.value && A.includes(i.value) || o.anchor && A.includes(o.anchor) || s("update:open", !1);
    }
    function E(j) {
      !o.open || j.key !== "Escape" || (j.preventDefault(), j.stopImmediatePropagation(), s("update:open", !1));
    }
    function T() {
      o.open && p();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", E, !0), window.addEventListener("resize", T), window.addEventListener("scroll", T, !0), fo(() => {
      _(), document.removeEventListener("click", S), document.removeEventListener("keydown", E, !0), window.removeEventListener("resize", T), window.removeEventListener("scroll", T, !0);
    }), (j, A) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ht(l.value)
    }, [
      re(j.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function xl(e) {
  if (!e) return null;
  let t;
  if (typeof e == "number")
    t = e;
  else {
    const o = e.trim();
    if (/^\d+$/.test(o))
      t = Number(o);
    else {
      const s = Date.parse(o);
      return Number.isNaN(s) ? null : s;
    }
  }
  return Number.isFinite(t) ? t < 1e12 ? t * 1e3 : t : null;
}
function Kn(e, t) {
  const o = xl(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", p = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, _ = 365 * k, S = s - o;
  if (p && S < 0) {
    const j = -S;
    return j < h ? "in <1m" : j < v ? `in ${Math.floor(j / h)}m` : j < k ? `in ${Math.floor(j / v)}h` : `in ${Math.floor(j / k)}d`;
  }
  const E = Math.max(0, S);
  if (E < h) return "just now";
  const T = i ? " ago" : "";
  return E < v ? `${Math.floor(E / h)}m${T}` : E < k ? `${Math.floor(E / v)}h${T}` : l === "year" ? E < C ? `${Math.floor(E / k)}d${T}` : E < _ ? `${Math.floor(E / C)}mo${T}` : `${Math.floor(E / _)}y${T}` : `${Math.floor(E / k)}d${T}`;
}
const ao = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Ol(e) {
  const t = e.meta?.type || "";
  return t && ao[t] ? t : e.kind;
}
function Ll(e) {
  return String(e.id).split(":").pop() || e.id;
}
function zl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Al(e, t) {
  return String(e.meta?.icon || t);
}
function ht(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function lo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Ml(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e.dependencies || []) {
    const s = String(o.component || o.name || o.id || "");
    s && t.set(s, {
      ...o,
      dependencyId: o.id,
      component: s,
      is_root: o.is_root ?? !0,
      used_by: o.used_by || [],
      used_by_count: o.used_by_count || 0,
      source: o.source || "hub"
    });
  }
  for (const o of e.modules || []) {
    const s = String(o.name || "");
    if (!s) continue;
    const i = t.get(s);
    if (i)
      t.set(s, {
        ...i,
        version: i.version || o.version || "",
        is_root: i.is_root ?? o.is_root ?? !o.transitive,
        used_by: i.used_by || o.used_by || [],
        used_by_count: i.used_by_count ?? o.used_by_count ?? 0,
        source: i.source || o.source || "hub"
      });
    else {
      const l = o.used_by || [], p = o.used_by_count || l.length || 0;
      if (o.is_root !== !0 && o.transitive === !0 && p === 0) continue;
      const h = s.split("/");
      t.set(s, {
        id: s,
        namespace: h.length > 1 ? h[0] : "",
        name: h[h.length - 1] || s,
        component: s,
        version: o.version || "",
        is_root: o.is_root ?? !o.transitive,
        used_by: l,
        used_by_count: p,
        source: o.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((o) => o.installed !== !1);
}
function Po(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function El({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: p, installedIsPrivate: h }) {
  const v = V(null), k = V(null), C = V(""), _ = V([]), S = V(!1), E = V("readme"), T = V([]), j = K(() => _.value.filter((q) => q.kind === "env.variable")), A = K(() => _.value.filter((q) => q.kind === "ns.requirement")), L = K(() => {
    const q = {};
    for (const G of _.value) {
      if (G.kind === "env.variable" || G.kind === "ns.requirement") continue;
      const ae = Ol(G);
      (q[ae] ||= []).push(G);
    }
    return Object.entries(q).map(([G, ae]) => ({
      key: G,
      label: ao[G]?.label || G,
      icon: ao[G]?.icon || "tabler:point",
      items: ae
    })).sort((G, ae) => ae.items.length - G.items.length);
  }), F = K(() => T.value.find((q) => q.version === v.value?.version) || T.value[0]), U = K(() => v.value ? s(v.value.component) : void 0), P = K(() => !!(U.value && i(U.value))), d = K(() => U.value && !i(U.value) ? l(U.value) : ""), J = K(() => !!(U.value && p(U.value))), f = K(() => yn(k.value) || !!(U.value && h(U.value)));
  async function y(q) {
    try {
      const G = t.value.find((B) => B.component === q);
      return G?.entries ? G.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((B) => B.component === q)?.entries || [];
    } catch (G) {
      return ht("modules:entries", G), [];
    }
  }
  async function $(q, G) {
    if (G && G.full_name) return G;
    const ae = o.value.find((M) => Bn(M, q));
    if (ae) return ae;
    try {
      const M = q.split("/").pop() || q, Z = ((await e.browseModules({ query: M, pageSize: 50 })).items || []).find((ne) => Bn(ne, q));
      if (Z) return Z;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function ce(q) {
    const G = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : Vn(q), ae = s(G), M = "full_name" in q ? q : void 0;
    v.value = {
      component: G,
      label: M ? rn(M) : G,
      description: M?.description || "",
      version: ae ? bt(ae) : String(M?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, k.value = M || null, C.value = "", _.value = [], T.value = [], E.value = "readme", S.value = !0;
    try {
      const [B, Z, ne, X] = await Promise.all([
        $(G, M),
        e.getReadme(G).then((se) => se.content || "").catch(() => ""),
        ae ? y(G) : Promise.resolve([]),
        e.listVersions(G).then((se) => se.items || []).catch(() => [])
      ]);
      k.value = B, C.value = Z, _.value = ne, T.value = X, v.value && (v.value = {
        ...v.value,
        label: rn(B),
        description: B.description || v.value.description,
        version: ae ? bt(ae) : String(B.latest_version || v.value.version)
      }), Z || (E.value = "overview");
    } finally {
      S.value = !1;
    }
  }
  function H() {
    v.value = null;
  }
  async function te() {
    if (!v.value) return;
    const q = v.value.component, G = s(q);
    v.value = {
      ...v.value,
      installed: !!G,
      installedId: G?.id,
      version: G ? bt(G) : v.value.version
    }, _.value = G ? await y(q) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: _,
    detailLoading: S,
    detailTab: E,
    detailVersions: T,
    envVars: j,
    requirements: A,
    detailGroups: L,
    versionMeta: F,
    selectedInstalledDep: U,
    selectedCanUpdate: P,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: J,
    selectedIsPrivate: f,
    loadEntriesFor: y,
    findModule: $,
    openDetail: ce,
    closeDetail: H,
    refreshSelectedDetail: te
  };
}
const Tl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Pl(e, t) {
  const o = V(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  nt(e, (v) => {
    l(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), mo(l);
  const p = K(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = K(() => Math.floor(o.value / 1e3));
  return { phase: p, elapsedSec: h };
}
function Rl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: p, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = V(!1), _ = V(null), S = V("block"), E = V(!1), T = V(!1), j = V(null), A = V([]), L = V(null), F = V(null), U = V([]), { phase: P, elapsedSec: d } = Pl(E, Tl), J = K(() => {
    const te = o.value;
    return !t.value?.installed || !te || s(te) ? "" : i(te);
  }), f = K(() => _.value ? E.value ? "Uninstall is running." : T.value ? "Waiting for uninstall preview to finish." : U.value.length > 0 ? `Still required by: ${U.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : F.value && !j.value ? F.value : j.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), y = K(() => _.value ? E.value ? "Uninstall is running." : T.value ? "Waiting for uninstall preview to finish." : U.value.length > 0 ? `Still required by: ${U.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function $(te) {
    l(te) && (_.value = te, S.value = "block", L.value = null, F.value = null, U.value = [], j.value = null, A.value = [], C.value = !0, ce());
  }
  async function ce() {
    const te = _.value;
    if (te) {
      T.value = !0, L.value = null, F.value = null, U.value = [], j.value = null, A.value = [];
      try {
        const q = await e.uninstall({ id: te.id, component: te.component, dry_run: !0, migration_policy: S.value });
        j.value = q.preview || q.payload?.preview || null, j.value || (F.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (ht("modules:uninstall-preview", q), q instanceof Mt && (L.value = q.code, U.value = ko(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        F.value = Ue(q, "uninstall preview failed");
      } finally {
        T.value = !1;
      }
    }
  }
  async function H() {
    const te = _.value;
    if (!(!te || y.value)) {
      E.value = !0, L.value = null, F.value = null, A.value = [];
      try {
        const q = await e.uninstall({ id: te.id, component: te.component, migration_policy: S.value });
        A.value = Yn(q), v("ok", `Module uninstalled: ${te.id}`), k(), await p(), await h();
      } catch (q) {
        if (ht("modules:uninstall", q), q instanceof Mt && (L.value = q.code, U.value = ko(q.details), A.value = Yn(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        F.value = Ue(q, "uninstall failed");
      } finally {
        E.value = !1;
      }
    }
  }
  return nt(S, () => {
    C.value && _.value && !E.value && ce();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: _,
    uninstallPolicy: S,
    uninstallRunning: E,
    uninstallPreviewLoading: T,
    uninstallPreview: j,
    uninstallExecution: A,
    uninstallCode: L,
    uninstallError: F,
    uninstallRequiredBy: U,
    uninstallPhase: P,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: J,
    uninstallBlockedReason: f,
    uninstallActionBlockedReason: y,
    openUninstallDialog: $,
    previewUninstall: ce,
    runUninstall: H
  };
}
function Dl(e, t) {
  if (e && typeof e == "object") {
    const o = e, s = o.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof o.message == "string" && o.message) return o.message;
  }
  return t;
}
const ro = "kickside/kickside", Ee = "keeper/keeper", vo = "0.5.116", Vl = `>=${vo}`, mi = { includeEntries: !1, includeMigrations: !1 };
function bi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Pn(e) {
  const t = bi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function hi(e) {
  return e.modules?.find((t) => t.name === Ee && t.installed !== !1);
}
async function uo(e) {
  const t = await e.listDependencies(mi), o = hi(t);
  if (Pn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === Ee && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${vo} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Ro(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Bl(e, t) {
  const o = Fn(e), s = Fn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const p = s.filter((h) => h.name === l.name || !l.name.includes(":") && h.name.split(":").at(-1) === l.name);
    if (p.length !== 1 || i.has(p[0].name) || Ro(p[0].value) !== Ro(l.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const vi = `Update Keeper to ${vo} or newer first, then retry the KickSide update.`;
async function Fl(e, t, o) {
  const s = t.root, i = Pn(o) ? `>=${bi(o)}` : Vl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: Ee, version: i, parameters: Fn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = l.plans?.[0], h = p && an(p);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = l.install_payload?.dependencies, k = v?.[0], C = p?.graph?.find((S) => S.module === Ee)?.version, _ = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || k?.component !== Ee || k.id !== s.id || k.version !== i || !Bl(s.parameters, k.parameters) || !Pn(C) || p?.graph?.some((S) => S.module !== Ee && _.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${vi}`);
  await Un(e, l);
  for (let S = 0; S < 12; S++) {
    try {
      const E = await e.listDependencies(mi), T = hi(E), j = await e.securityProjectionStatus();
      if (T?.version && Pn(T.version) && j.current) return T.version;
    } catch {
    }
    S < 11 && await new Promise((E) => setTimeout(E, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Ul({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: p, refreshAll: h, refreshSelectedDetail: v }) {
  const k = V({}), C = V(!1), _ = V(!1), S = V(null);
  let E = !1;
  const T = K(() => t.value.filter((M) => {
    const B = P(M);
    return s(M) && i(M) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && F(B.latestVersion, bt(M));
  }));
  function j(M) {
    return (String(M || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function A(M, B) {
    const Z = j(M), ne = j(B), X = Math.max(Z.length, ne.length);
    for (let se = 0; se < X; se++) {
      const ve = Z[se] || 0, he = ne[se] || 0;
      if (ve !== he) return ve > he ? 1 : -1;
    }
    return String(M || "").localeCompare(String(B || ""));
  }
  function L(M = []) {
    const B = M.find((Z) => Z.is_latest) || M[0];
    return String(B?.version || "");
  }
  function F(M, B) {
    return !!(M && B && M !== B && A(M, B) > 0);
  }
  function U(M) {
    const B = String(M || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function P(M) {
    return M?.component && k.value[M.component] || null;
  }
  function d(M, B) {
    const Z = k.value[M];
    k.value = {
      ...k.value,
      [M]: {
        component: M,
        currentVersion: B.currentVersion ?? Z?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? Z?.latestVersion ?? "",
        status: B.status ?? Z?.status ?? "current",
        message: B.message
      }
    };
  }
  function J(M) {
    const B = P(M);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function f(M) {
    const B = P(M)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function y(M) {
    const B = P(M)?.status;
    return B === "planning" || B === "updating";
  }
  async function $() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const M = {};
    let B = 0, Z = 0;
    try {
      for (const ne of t.value) {
        if (!s(ne) || !i(ne)) continue;
        const X = bt(ne);
        try {
          const se = await e.listVersions(ne.component), ve = L(se.items), he = F(ve, X) ? "available" : "current";
          he === "available" && B++, M[ne.component] = { component: ne.component, currentVersion: X, latestVersion: ve, status: he }, k.value = { ...M };
        } catch (se) {
          Z++, M[ne.component] = {
            component: ne.component,
            currentVersion: X,
            latestVersion: "",
            status: "failed",
            message: Ue(se, "version scan failed")
          }, k.value = { ...M };
        }
      }
      l("ok", `Found ${B} update${B === 1 ? "" : "s"}${Z ? `, ${Z} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function ce(M, B) {
    const Z = M.component;
    d(Z, { status: "planning", message: void 0 });
    try {
      const ne = await e.planInstall({ id: M.dependencyId, component: Z, version: B, migration_policy: "up" }), X = an(ne);
      return X ? (d(Z, { status: "blocked", message: X }), null) : ne;
    } catch (ne) {
      const X = Ue(ne, "update plan failed");
      return d(Z, { status: "failed", message: X }), null;
    }
  }
  async function H(M) {
    const B = k.value[Ee]?.latestVersion;
    d(Ee, { currentVersion: M.active, status: "planning" });
    try {
      const Z = await Fl(e, M, B);
      d(Ee, { status: "updated", currentVersion: Z, latestVersion: Z });
    } catch (Z) {
      throw d(Ee, { status: "failed", message: Ue(Z, "Keeper update failed") }), Z;
    }
  }
  async function te(M) {
    if (!e || !M.component || _.value || E) return !1;
    E = !0;
    let B = !1;
    try {
      let Z = P(M);
      if (!Z) {
        const ve = bt(M), he = await e.listVersions(M.component), Oe = L(he.items);
        Z = {
          component: M.component,
          currentVersion: ve,
          latestVersion: Oe,
          status: F(Oe, ve) ? "available" : "current"
        }, d(M.component, Z);
      }
      if (!Z.latestVersion || !F(Z.latestVersion, bt(M))) return !0;
      const ne = U(Z.latestVersion), X = M.component === ro ? await uo(e) : null;
      let se = await ce(M, ne);
      if (!se) return !1;
      if (X && (await H(X), B = !0, se = await ce(M, ne), !se)) {
        const ve = P(M)?.message || "KickSide update paused";
        return d(M.component, { message: `Keeper was updated. ${ve}` }), !1;
      }
      return d(M.component, { status: "updating" }), await Un(e, se), d(M.component, {
        status: "updated",
        currentVersion: Z.latestVersion,
        latestVersion: Z.latestVersion
      }), B || p(), !0;
    } catch (Z) {
      const ne = Ue(Z, "update failed");
      return d(M.component, { status: "failed", message: B ? `Keeper was updated. ${ne}` : ne }), !1;
    } finally {
      try {
        B && (p(), await q());
      } finally {
        E = !1;
      }
    }
  }
  async function q() {
    try {
      await h(), await v();
    } catch (M) {
      l("error", `Module status could not be refreshed: ${Ue(M, "refresh failed")}`);
    }
  }
  async function G(M, B) {
    for (const X of M) d(X.component, { status: "planning" });
    const Z = await e.planBatchInstall({
      dependencies: M.map((X) => ({
        id: X.dependencyId,
        component: X.component,
        version: U(P(X).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ne = /* @__PURE__ */ new Map();
    for (const X of Z.plans) {
      const se = an(X);
      se && ne.set(X.dependency?.component || "Unknown module", se);
    }
    if (!Z.applicable || ne.size) {
      for (const se of M) d(se.component, {
        status: ne.has(se.component) ? "blocked" : "skipped",
        message: ne.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const X = ne.size ? [...ne].map(([se, ve]) => `${se}: ${ve}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: B ? `Keeper was updated. ${X}` : X,
        code: "PLAN_NOT_APPLICABLE"
      }, null;
    }
    if (!Z.install_payload?.dependencies?.length)
      throw new Mt("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Z;
  }
  async function ae() {
    if (_.value || E || T.value.length === 0) return;
    _.value = !0, S.value = null;
    let M = [...T.value], B = !1, Z = !1, ne = "plan";
    try {
      const X = M.some((he) => he.component === ro) ? await uo(e) : null;
      let se = await G(M, !1);
      if (!se || X && (ne = "install", await H(X), B = !0, M = M.filter((he) => he.component !== Ee), ne = "plan", se = await G(M, !0), !se))
        return;
      const ve = M.length + (B ? 1 : 0);
      for (const he of M) d(he.component, { status: "updating" });
      ne = "install", await Un(e, se), Z = !0;
      for (const he of M) d(he.component, { status: "updated" });
      l("ok", `Updated ${ve} module${ve === 1 ? "" : "s"}`);
    } catch (X) {
      const se = X instanceof Mt ? X : void 0, ve = se?.details, he = ne === "plan" && ve?.reason === "materialized_declaration_mismatch" && !B && M.some((Je) => Je.component === Ee), Oe = he ? "Keeper needs an update before the other modules can update. Update Keeper first, then run Update all." : Dl(X, "update failed"), $e = B ? `Keeper was updated. ${Oe}` : Oe;
      for (const Je of M)
        he && Je.component === Ee ? d(Je.component, { status: "available" }) : d(Je.component, { status: "failed", message: $e });
      S.value = {
        message: he ? $e : `Could not ${ne} updates. ${$e}`,
        code: he ? void 0 : se?.code,
        keeperFirst: he
      }, ne === "install" && l("error", $e);
    } finally {
      try {
        (B || Z) && p(), await q();
      } finally {
        _.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: C,
    updateAllRunning: _,
    updateAllError: S,
    availableUpdates: T,
    updateInfoForDep: P,
    updateStatusLabel: J,
    updateStatusIcon: f,
    updateStatusBusy: y,
    scanInstalledUpdates: $,
    updateInstalledDependency: te,
    updateAllAvailable: ae
  };
}
function Hl({ hub: e, loadCatalog: t }) {
  const o = V(!1), s = V(!1), i = V(!1), l = V(!1), p = V(null), h = V(""), v = V(!1), k = V(!1), C = V(null), _ = K(() => p.value?.orgs || []), S = K(() => p.value?.username || p.value?.user_id || ""), E = K(() => !!p.value?.authenticated), T = K(() => !!(p.value?.authenticated && p.value?.expired)), j = K(() => i.value ? "tabler:key" : T.value ? "tabler:alert-triangle" : "tabler:key-off"), A = K(() => i.value ? "Hub token set" : T.value ? "Hub token expired" : "Set Hub token"), L = K(() => {
    const f = p.value?.expires_at;
    if (!f) return "";
    const y = new Date(f);
    return isNaN(y.getTime()) ? "" : y.toLocaleDateString();
  });
  function F(f) {
    p.value = f?.authenticated ? f : null;
    const y = wo(f);
    i.value = y, l.value = y;
  }
  async function U() {
    try {
      const { data: f } = await qn.get("/api/v1/user/me");
      o.value = !!(f?.success && f?.security?.is_admin);
    } catch (f) {
      ht("modules:auth", f), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function P() {
    try {
      const f = await e.authStatus();
      F(f);
    } catch (f) {
      ht("modules:hub-auth", f);
    }
  }
  async function d() {
    const f = h.value.trim();
    if (!f) {
      C.value = "Paste a Hub token first.";
      return;
    }
    C.value = null, k.value = !0;
    try {
      const y = await e.authenticate(f);
      F(y), wo(y) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (y) {
      C.value = Ue(y, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function J() {
    C.value = null;
    try {
      await e.logout();
    } catch (f) {
      C.value = Ue(f, "failed to clear Hub token");
      return;
    }
    F(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: p,
    hubToken: h,
    showTokenPanel: v,
    hubConnecting: k,
    hubError: C,
    hubOrgs: _,
    hubIdentity: S,
    hubTokenStored: E,
    hubTokenExpired: T,
    hubTokenIcon: j,
    hubTokenButtonLabel: A,
    hubExpiry: L,
    applyHubAuthStatus: F,
    loadAuth: U,
    loadHubAuth: P,
    saveHubToken: d,
    clearHubToken: J
  };
}
const jl = ["kickside", "kickside-plugin"], Do = "kickside", Kl = "https://portal.wippy.ai/account/tokens", Nl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function ql() {
  const e = bo(qn), t = V(!0), o = V(null), s = Hl({ hub: e, loadCatalog: zn }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: p,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: _,
    hubError: S,
    hubOrgs: E,
    hubIdentity: T,
    hubTokenStored: j,
    hubTokenExpired: A,
    hubTokenIcon: L,
    hubTokenButtonLabel: F,
    hubExpiry: U,
    loadAuth: P,
    loadHubAuth: d,
    saveHubToken: J,
    clearHubToken: f
  } = s, y = V([]), $ = V(""), ce = V("all"), H = V(!1), te = V(null), q = V(!0), G = V([]), ae = V(!1), M = V(null), B = V(""), Z = V("downloads"), ne = El({
    hub: e,
    installed: y,
    catalog: G,
    installedDepFor: xt,
    installedCanUpdate: $t,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: ut,
    installedIsPrivate: Ve
  }), {
    selected: X,
    selectedModule: se,
    detailReadme: ve,
    detailEntries: he,
    detailLoading: Oe,
    detailTab: $e,
    detailVersions: Je,
    envVars: Tt,
    requirements: He,
    detailGroups: Kt,
    versionMeta: vt,
    selectedInstalledDep: je,
    selectedCanUpdate: ct,
    selectedUpdateDisabledReason: ot,
    selectedCanUninstall: it,
    selectedIsPrivate: Ke,
    openDetail: st,
    closeDetail: Ce,
    refreshSelectedDetail: Ne
  } = ne, gt = Rl({
    hub: e,
    selected: X,
    selectedInstalledDep: je,
    installedIsRoot: Ye,
    installedUninstallDisabledReason: Yt,
    installedCanUninstall: ut,
    refreshAll: N,
    refreshSelectedDetail: Ne,
    showToast: Jt,
    notifyModulesChanged: lo
  }), {
    uninstallDialogOpen: De,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: z,
    uninstallPreviewLoading: R,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: Le,
    uninstallPhase: at,
    uninstallElapsedSec: Ie,
    selectedUninstallBlockedReason: yt,
    uninstallBlockedReason: kt,
    uninstallActionBlockedReason: qe,
    openUninstallDialog: ge,
    previewUninstall: wt,
    runUninstall: St
  } = gt, we = Ul({
    hub: e,
    installed: y,
    installedError: te,
    installedCanUpdate: $t,
    installedIsRoot: Ye,
    showToast: Jt,
    notifyModulesChanged: lo,
    refreshAll: N,
    refreshSelectedDetail: Ne
  }), {
    updateScanLoading: We,
    updateAllRunning: pt,
    updateAllError: Nt,
    availableUpdates: Rt,
    updateInfoForDep: cn,
    updateStatusLabel: Qe,
    updateStatusIcon: qt,
    updateStatusBusy: Wt,
    scanInstalledUpdates: ze,
    updateInstalledDependency: et,
    updateAllAvailable: Ct
  } = we, It = K(() => {
    const D = /* @__PURE__ */ new Set();
    for (const fe of y.value)
      if (fe.installed !== !1)
        for (const en of So(fe)) D.add(en);
    return D;
  }), Lt = K(() => Ni(G.value, B.value)), _e = K(() => Lt.value.filter((D) => !Ae(D))), Gt = K(() => B.value.trim() || _e.value.length < 7 ? [] : [..._e.value].sort((D, fe) => (fe.total_downloads || 0) - (D.total_downloads || 0)).slice(0, 6)), zt = K(() => new Set(Gt.value.map(Hn))), Dt = K(() => qi(_e.value.filter((D) => !zt.value.has(Hn(D))), Z.value)), lt = K(() => y.value.filter((D) => D.installed !== !1).length), rt = K(() => {
    const D = $.value.trim().toLowerCase(), fe = ce.value, en = y.value.filter((Be) => Be.installed === !1 || fe === "root" && !Ye(Be) || fe === "transitive" && Ye(Be) || fe === "local" && Be.source !== "local" ? !1 : D ? [
      Be.component,
      Be.id,
      Be.name,
      Be.namespace,
      Be.version,
      Be.source,
      Zt(Be),
      Ft(Be),
      Po(Be),
      bt(Be)
    ].filter(Boolean).join(" ").toLowerCase().includes(D) : !0);
    return Wi(en, Ze);
  }), Te = K(() => y.value.filter((D) => D.installed !== !1 && !!Ze(D.component)).length), Pe = K(() => rt.value.filter((D) => !!Ze(D.component)).length), Ge = K(() => l.value && !i.value), xe = V(null), _t = K(() => xe.value !== null);
  function Ze(D) {
    return G.value.find((fe) => Bn(fe, D));
  }
  function Vt(D) {
    return kn({ full_name: D.component });
  }
  function Bt(D) {
    const fe = Ze(D.component);
    return fe ? un(fe) : "tabler:package";
  }
  function Ve(D) {
    return yn(Ze(D.component)) || yn(D);
  }
  function Ye(D) {
    return Gi(D || {});
  }
  function Zt(D) {
    return Zi(D);
  }
  function Ft(D) {
    return Yi(D);
  }
  function Yt(D) {
    if (Ye(D)) return "";
    const fe = Ft(D);
    return fe ? `Installed as a dependency; ${fe}` : "Installed as a dependency of another module";
  }
  function $t(D) {
    return !!(D?.component && D.source !== "local");
  }
  function Xt(D) {
    return D.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function ut(D) {
    return !!(D && Ye(D));
  }
  function Ae(D) {
    return So(D).some((fe) => It.value.has(fe));
  }
  function xt(D) {
    return y.value.find((fe) => Bn(fe, D));
  }
  function Jt(D, fe) {
    const en = Jo?.toast;
    typeof en == "function" ? en({ severity: D === "ok" ? "success" : "error", summary: fe }) : (o.value = { kind: D, message: fe }, setTimeout(() => {
      o.value?.message === fe && (o.value = null);
    }, 5e3));
  }
  function Qt() {
    X.value && ye({
      full_name: X.value.component,
      latest_version: X.value.version,
      description: X.value.description
    });
  }
  function x() {
    const D = X.value && xt(X.value.component);
    D && $t(D) && ke(D);
  }
  function g() {
    const D = X.value && xt(X.value.component);
    D && ut(D) && ge(D);
  }
  async function tt() {
    H.value = !0, te.value = null;
    try {
      y.value = Ml(await e.listDependencies());
    } catch (D) {
      y.value = [], ht("modules:listDependencies", D), te.value = Ue(D, "dependency graph unavailable");
    }
    H.value = !1;
  }
  async function zn() {
    ae.value = !0, M.value = null;
    try {
      G.value = (await e.fetchAllByKeyword(jl, 100, !0)).filter(Xi);
    } catch (D) {
      ht("modules:catalog", D), D instanceof Mt && (D.code === "UNAUTHORIZED" || D.code === "FORBIDDEN") ? h.value = !1 : M.value = Ue(D, `failed to load ${Do} catalog`);
    } finally {
      ae.value = !1;
    }
  }
  async function N() {
    await Promise.all([tt(), zn()]);
  }
  function ye(D) {
    const fe = Vn(D);
    xe.value = {
      mode: "install",
      component: fe,
      version: D.latest_version ? String(D.latest_version) : "",
      currentId: null,
      catalogItem: Ze(fe) || D,
      installedDep: null
    };
  }
  function ke(D) {
    $t(D) && (xe.value = {
      mode: "update",
      component: D.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: D.dependencyId || null,
      catalogItem: Ze(D.component) || null,
      installedDep: D
    });
  }
  function Se() {
    xe.value = null;
  }
  async function dt() {
    await N(), await Ne(), Se();
  }
  return Nn(() => {
    Xo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ri(async () => {
    try {
      if (await P(), !i.value) return;
      await d(), await N();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Do,
    HUB_PORTAL: Kl,
    UNINSTALL_MIGRATION_OPTIONS: Nl,
    initialLoading: t,
    accessDenied: Ge,
    statusBanner: o,
    hubConnected: p,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: _,
    hubError: S,
    hubOrgs: E,
    hubIdentity: T,
    hubTokenStored: j,
    hubTokenExpired: A,
    hubTokenIcon: L,
    hubTokenButtonLabel: F,
    hubExpiry: U,
    selected: X,
    selectedModule: se,
    detailReadme: ve,
    detailEntries: he,
    detailLoading: Oe,
    detailTab: $e,
    detailVersions: Je,
    envVars: Tt,
    requirements: He,
    detailGroups: Kt,
    versionMeta: vt,
    selectedCanUpdate: ct,
    selectedUpdateDisabledReason: ot,
    selectedCanUninstall: it,
    selectedIsPrivate: Ke,
    selectedUninstallBlockedReason: yt,
    entryName: Ll,
    entryDesc: zl,
    entryIcon: Al,
    installed: y,
    installedFilter: $,
    installedKindFilter: ce,
    installedTotal: lt,
    updateScanLoading: We,
    updateAllRunning: pt,
    updateAllError: Nt,
    availableUpdates: Rt,
    installedLoading: H,
    installedError: te,
    installedOpen: q,
    catalog: G,
    catalogLoading: ae,
    catalogError: M,
    catalogInstalledTotal: Te,
    visibleCatalogInstalled: Pe,
    browseFilter: B,
    sortBy: Z,
    availableItems: _e,
    featured: Gt,
    sortedItems: Dt,
    visibleInstalled: rt,
    catalogItemFor: Ze,
    installedAccent: Vt,
    installedIcon: Bt,
    installedIsPrivate: Ve,
    installedIsRoot: Ye,
    installedRole: Zt,
    installedUsedBy: Ft,
    installedCanUpdate: $t,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: ut,
    installedMigrationSummary: Po,
    updateInfoForDep: cn,
    updateStatusLabel: Qe,
    updateStatusIcon: qt,
    updateStatusBusy: Wt,
    scanInstalledUpdates: ze,
    updateInstalledDependency: et,
    updateAllAvailable: Ct,
    installDialogOpen: _t,
    installTarget: xe,
    closeInstallDialog: Se,
    onInstallChanged: dt,
    uninstallDialogOpen: De,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: z,
    uninstallPreviewLoading: R,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: Le,
    uninstallBlockedReason: kt,
    uninstallActionBlockedReason: qe,
    uninstallPhase: at,
    uninstallElapsedSec: Ie,
    previewUninstall: wt,
    executionStepLabel: Yo,
    openDetail: st,
    closeDetail: Ce,
    detailInstall: Qt,
    detailUpdate: x,
    detailUninstall: g,
    refreshAll: N,
    saveHubToken: J,
    clearHubToken: f,
    openUpdateDialog: ke,
    openUninstallDialog: ge,
    installedUninstallDisabledReason: Yt,
    runUninstall: St
  };
}
const Wl = ["aria-label", "aria-busy"], Gl = /* @__PURE__ */ jt({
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
    const o = e, s = t, i = V(null);
    async function l() {
      await ln();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function p(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return nt(() => o.visible, l), Nn(l), fo(() => {
      i.value?.open && i.value.close();
    }), (h, v) => (a(), u("dialog", {
      ref_key: "dialog",
      ref: i,
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: p,
      onClose: v[1] || (v[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      r("header", {
        class: ie(e.headerClass)
      }, [
        re(h.$slots, "header"),
        m(n(le), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (k) => s("close"))
        }, {
          default: ee(() => [...v[2] || (v[2] = [
            O("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: ie(e.contentClass)
      }, [
        re(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: ie(e.footerClass)
      }, [
        re(h.$slots, "footer")
      ], 2)) : b("", !0)
    ], 40, Wl));
  }
}), Zl = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Yl = { class: "p-select-label" }, Xl = {
  key: 0,
  class: "kx-ps-val"
}, Jl = { class: "kx-ps-val-label" }, Ql = {
  key: 1,
  class: "kx-ps-ph"
}, er = { class: "p-select-dropdown" }, tr = { class: "p-select-overlay kx-ps-panel" }, nr = { class: "p-select-header" }, or = ["aria-label", "aria-controls", "aria-activedescendant"], ir = ["id", "aria-label"], sr = {
  class: "p-select-option-group",
  role: "presentation"
}, ar = ["id", "aria-selected", "onClick", "onMousemove"], lr = { class: "kx-ps-opt-body" }, rr = { class: "kx-ps-opt-title" }, ur = {
  key: 0,
  class: "kx-ps-opt-sub"
}, dr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, cr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, pr = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, fr = ["disabled"], Vo = /* @__PURE__ */ jt({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = V(null), l = V(null), p = V(!1), h = V(""), v = V(0), k = Fi(), C = K(() => {
      const A = h.value.trim().toLowerCase(), L = /* @__PURE__ */ new Map();
      for (const U of o.items) {
        if (!o.remote && A && ![U.title, U.subtitle, U.id, U.group].some((J) => J?.toLowerCase().includes(A))) continue;
        const P = U.group || "Other", d = L.get(P);
        d ? d.push(U) : L.set(P, [U]);
      }
      let F = 0;
      return [...L.entries()].sort((U, P) => U[0].localeCompare(P[0])).map(([U, P]) => ({ group: U, items: P.map((d) => ({ item: d, index: F++ })) }));
    }), _ = K(() => C.value.flatMap((A) => A.items)), S = K(() => o.items.find((A) => A.id === o.modelValue)), E = K(() => _.value[v.value] ? `${k}-${v.value}` : void 0);
    nt(h, () => {
      v.value = 0;
    }), nt([p, h], ([A, L]) => {
      A && o.remote && s("search", L);
    }), nt(() => o.disabled, (A) => {
      A && (p.value = !1);
    }), nt(p, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, _.value.findIndex(({ item: L }) => L.id === o.modelValue)), await ln(), l.value?.focus();
    });
    function T(A) {
      o.disabled || o.loading || (s("update:modelValue", A.id), p.value = !1);
    }
    async function j(A) {
      if (A.key === "Escape" && p.value) {
        A.preventDefault(), A.stopPropagation(), p.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(A.key)) return;
      if (A.preventDefault(), !p.value) {
        p.value = !0;
        return;
      }
      if (A.key === "Enter") {
        const U = _.value[v.value];
        U && T(U.item);
        return;
      }
      const L = _.value.length - 1;
      v.value = A.key === "Home" ? 0 : A.key === "End" ? L : Math.max(0, Math.min(L, v.value + (A.key === "ArrowDown" ? 1 : -1))), await ln(), i.value?.getRootNode()?.querySelector(`[id="${E.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (A, L) => (a(), u(Y, null, [
      r("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": p.value,
        "aria-controls": n(k),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: L[0] || (L[0] = (F) => p.value = !p.value),
        onKeydown: j
      }, [
        r("span", Yl, [
          S.value ? (a(), u("span", Xl, [
            m(n(w), {
              icon: S.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Jl, c(S.value.title), 1)
          ])) : (a(), u("span", Ql, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", er, [
          m(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Zl),
      m(fi, {
        open: p.value,
        "onUpdate:open": L[3] || (L[3] = (F) => p.value = F),
        anchor: i.value
      }, {
        default: ee(() => [
          r("div", tr, [
            r("div", nr, [
              Xe(r("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": L[1] || (L[1] = (F) => h.value = F),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                "aria-activedescendant": E.value,
                onKeydown: j
              }, null, 40, or), [
                [En, h.value]
              ])
            ]),
            r("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, ue(C.value, (F) => (a(), u(Y, {
                key: F.group
              }, [
                r("li", sr, c(F.group), 1),
                (a(!0), u(Y, null, ue(F.items, ({ item: U, index: P }) => (a(), u("li", {
                  id: `${n(k)}-${P}`,
                  key: U.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": U.id === e.modelValue, "p-focus": P === v.value }]),
                  role: "option",
                  "aria-selected": U.id === e.modelValue,
                  onClick: (d) => T(U),
                  onMousemove: (d) => v.value = P
                }, [
                  m(n(w), {
                    icon: U.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", lr, [
                    r("span", rr, c(U.title), 1),
                    U.subtitle ? (a(), u("span", ur, c(U.subtitle), 1)) : b("", !0)
                  ])
                ], 42, ar))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", dr, "Loading…")) : !_.value.length && !e.error ? (a(), u("li", cr, "No matches")) : b("", !0)
            ], 8, ir),
            e.error ? (a(), u("div", pr, c(e.error), 1)) : b("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: L[2] || (L[2] = (F) => s("more"))
            }, "Load more", 8, fr)) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Rn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function mr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const Bo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function br(e) {
  return e.severity !== "critical";
}
const hr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Fo(e) {
  return hr.includes(e) ? e : "clean";
}
function vr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function gr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, _ = v.outcome_code === "TIMEOUT";
    _ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = (_ ? [] : v.findings || []).map((E, T) => ({
      id: `${k}#${T}`,
      module: k,
      version: C,
      severity: vr(E.severity),
      title: String(E.title || "Issue"),
      detail: E.detail ? String(E.detail) : void 0,
      location: E.location ? String(E.location) : void 0
    }));
    for (const E of S) s.push(E);
    o.push({
      module: k,
      version: C,
      status: Fo(v.status),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, p = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Fo(t.overall_status) : mr(s);
  return {
    status: i && h !== "critical" ? "timed_out" : h,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: o,
    findings: s,
    scanned: p,
    total: l
  };
}
const yr = "existing_short";
function kr({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: p }) {
  const h = V([]), v = V({}), k = V({}), C = K(() => {
    const I = /* @__PURE__ */ new Map();
    for (const z of h.value) {
      const R = String(z.module || "");
      I.has(R) || I.set(R, []), I.get(R).push(z);
    }
    return Array.from(I.entries()).map(([z, R]) => ({ module: z, items: R, direct: !R.every((Q) => An(Q, e.component)) })).sort((z, R) => z.direct === R.direct ? z.module.localeCompare(R.module) : z.direct ? -1 : 1);
  }), _ = K(() => h.value.filter((I) => !An(I, e.component))), S = K(() => h.value.filter((I) => !X(I))), E = K(() => h.value.length - _.value.length), T = K(() => h.value.filter((I) => I.missing === !0).map(me).filter(Boolean)), j = K(() => h.value.filter((I) => !y(I.value)).length), A = K(() => Tt().length), L = V(!1), F = V(null);
  let U = null;
  const P = V(0), d = V({}), J = K(() => Object.keys(d.value).length);
  let f = 0;
  function y(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function $(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function ce(I) {
    if (I.expected_type) return I.expected_type;
    const z = [I.value, I.default, ...(I.suggestions || []).map((R) => R.value)];
    for (const R of z) {
      if (typeof R == "boolean" || typeof R == "number") return typeof R;
      if (Array.isArray(R)) return "array";
      if (R && typeof R == "object") return "object";
    }
    return "string";
  }
  function H(I, z) {
    if (typeof z != "string") return z;
    const R = z.trim(), Q = ce(I);
    if (Q === "boolean") return /^(true|false)$/.test(R) ? R === "true" : z;
    if (Q === "number" || Q === "integer") return R && Number.isFinite(Number(R)) ? Number(R) : z;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(R);
      } catch {
        return z;
      }
    return z;
  }
  function te(I, z) {
    const R = ce(I);
    return R === "array" ? Array.isArray(z) : R === "object" ? z !== null && typeof z == "object" && !Array.isArray(z) : R === "integer" ? typeof z == "number" && Number.isInteger(z) : typeof z === R && (R !== "number" || Number.isFinite(z));
  }
  function q(I) {
    const z = k.value[me(I)];
    return z !== void 0 && !y(z) && !te(I, H(I, z));
  }
  function G(I, z) {
    const R = me(I);
    if (!R || X(I)) return;
    const Q = $(z ?? ""), oe = H(I, z ?? ""), de = y(oe) || !te(I, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: An(I, e.component) };
    if (k.value[R] === Q && JSON.stringify(v.value[R]) === JSON.stringify(de)) return;
    k.value = { ...k.value, [R]: Q };
    const pe = { ...v.value };
    de ? pe[R] = de : delete pe[R], v.value = pe, i();
  }
  function ae(I) {
    return q(I);
  }
  function M(I) {
    const z = ce(I);
    return z === "boolean" ? "expects true or false" : `expects ${z === "integer" || z === "object" || z === "array" ? "an" : "a"} ${z}`;
  }
  const B = K(() => h.value.filter(q).map(me).filter(Boolean));
  function Z(I) {
    const z = k.value[me(I)];
    return z !== void 0 ? z : $(I.value);
  }
  function ne(I) {
    return I.missing === !0;
  }
  function X(I) {
    return An(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(me(I) in v.value) && !(me(I) in k.value);
  }
  function se() {
    const I = [], z = [];
    for (const [R, Q] of Object.entries(v.value))
      (Q.transitive ? z : I).push({ name: R, value: Q.value });
    return { parameters: I, requirement_bindings: z };
  }
  function ve(I) {
    const z = /* @__PURE__ */ new Set(), R = [];
    for (const Q of I.suggestions || []) {
      const oe = $(Q.value).trim();
      if (!oe || z.has(oe)) continue;
      z.add(oe);
      const de = String(Q.label || oe).trim(), pe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      R.push({ label: de && de !== oe ? `${de} (${oe})` : oe, value: oe, title: pe });
    }
    return R;
  }
  function he(I) {
    for (const z of t.value?.recommended_parameters || [])
      if (z.name === I && $(z.value).trim() !== "") return $(z.value);
    return "";
  }
  function Oe(I) {
    const z = new Set((I.suggestions || []).filter((R) => R.source === yr).map((R) => $(R.value).trim()).filter(Boolean));
    return z.size === 1 ? [...z][0] : "";
  }
  function $e(I) {
    const z = me(I);
    if (!z || X(I) || !y(Z(I))) return "";
    const R = Oe(I);
    if (R) return R;
    const Q = he(z).trim();
    if (Q) return Q;
    const oe = $(I.default).trim();
    if (oe) return oe;
    const de = ve(I).map((Le) => Le.value).filter(Boolean);
    if (de.length === 1) return de[0];
    const pe = Je(I);
    return pe.length && pe[0].score > 0 && (pe.length === 1 || pe[0].score > pe[1].score) ? pe[0].value : "";
  }
  function Je(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((z) => {
      const R = $(z.value).trim(), Q = String(z.label || "").toLowerCase(), oe = String(z.description || "").toLowerCase();
      let de = 0;
      return R || (de -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (de -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (de -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (de += 30), (Q === "user" || Q === "member") && (de += 20), { value: R, score: de };
    }).filter((z) => z.value).sort((z, R) => R.score - z.score || z.value.localeCompare(R.value));
  }
  function Tt() {
    const I = [];
    for (const z of S.value) {
      if (!ne(z)) continue;
      const R = me(z), Q = $e(z);
      R && Q && I.push({ name: R, value: Q });
    }
    return I;
  }
  function He(I) {
    return $e(I) !== "";
  }
  function Kt(I) {
    const z = me(I), R = $e(I);
    if (!z || !R) {
      s.value = "requirements", P.value++;
      return;
    }
    G(I, R);
  }
  function vt() {
    const I = Tt();
    if (!I.length) {
      s.value = "requirements", P.value++;
      return;
    }
    for (const z of I) {
      const R = h.value.find((Q) => me(Q) === z.name);
      R && G(R, String(z.value));
    }
  }
  function je() {
    return S.value.filter((I) => y(Z(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || ve(I).length)).map((I) => ({ name: I.full_id || me(I) }));
  }
  const ct = K(() => je().length);
  function ot(I, z) {
    return y(z) || !te(I, z) ? !1 : !I.expected_kind || !!I.suggestions?.some((R) => R.value === z);
  }
  function it(I) {
    const z = { ...d.value };
    for (const R of I) {
      const Q = z[R];
      Q?.value !== void 0 && (delete z[R], G(Q, Q.value));
    }
    return z;
  }
  async function Ke(I) {
    if (!p.value || L.value) return;
    const z = it(I), R = f;
    if (await l(), R !== f || !p.value) return;
    const Q = {};
    for (const oe of S.value) {
      const de = me(oe), pe = z[de];
      pe && y(Z(oe)) && oe.expected_type === pe.expected_type && oe.expected_kind === pe.expected_kind && ot(oe, pe.value) && (Q[de] = pe);
    }
    d.value = Q;
  }
  function st(I) {
    const z = { ...d.value };
    for (const R of I) delete z[R];
    d.value = z;
  }
  function Ce(I) {
    !p.value || L.value || it(I);
  }
  async function Ne(I) {
    const z = je();
    if (!p.value || !z.length || L.value) return;
    De();
    const R = f, Q = new AbortController();
    U = Q, L.value = !0, F.value = null, d.value = {}, await new Promise((oe) => {
      let de = !1, pe = !1;
      const Le = (kt) => {
        if (de) return;
        if (de = !0, clearTimeout(at), Q.signal.aborted || R !== f || U !== Q) {
          oe();
          return;
        }
        U = null;
        const qe = kt && typeof kt == "object" ? kt : {};
        if (qe.success === !0) {
          const ge = new Set(z.map((we) => we.name)), wt = {}, St = new Map((qe.requirements || []).map((we) => [we.full_id, we]));
          h.value = h.value.map((we) => ({
            ...we,
            resolution_error: St.get(we.full_id)?.resolution_error
          }));
          for (const we of qe.parameters || []) {
            const We = h.value.find((pt) => (pt.full_id || me(pt)) === we.name || me(pt) === we.name);
            if (!We || !ge.has(We.full_id || me(We)) || !ot(We, we.value) || typeof we.reason != "string" || !we.reason.trim()) {
              F.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            wt[me(We)] = { ...We, value: we.value, choice_reason: we.reason };
          }
          d.value = wt, Object.keys(wt).length ? F.value = { tone: "success", message: "Review AI suggestions before applying." } : F.value || (F.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          F.value = {
            tone: "warning",
            code: qe.code,
            kind: qe.kind,
            details: qe.details,
            message: qe.error || "AI could not resolve these settings. Choose a value manually."
          };
        L.value = !1, oe();
      }, at = setTimeout(() => {
        Le({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        de || (de = !0, clearTimeout(at), oe());
      }, { once: !0 });
      const Ie = o.value, yt = {
        component: Ie?.component || e.component,
        ...Ie?.version ? { version: Ie.version } : {},
        ...Ie?.id ? { current_id: Ie.id } : {},
        parameters: Ie?.parameters || [],
        requirement_bindings: Ie?.requirement_bindings || [],
        requirements: z,
        signal: Q.signal,
        accept: () => {
          de || (pe = !0);
        },
        respond: Le
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: yt, bubbles: !0, composed: !0 })), pe || Le({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function gt(I) {
    t.value = I, h.value = (I.requirements || []).filter((R) => R.name !== "required_setup" && R.short_name !== "required_setup");
    const z = new Set(h.value.map(me));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([R]) => z.has(R))), k.value = Object.fromEntries(Object.entries(k.value).filter(([R]) => {
      const Q = h.value.find((oe) => me(oe) === R);
      return Q !== void 0 && q(Q);
    }));
  }
  function De() {
    U?.abort(), U = null, L.value = !1, f++, d.value = {}, F.value = null;
  }
  function Pt() {
    De(), h.value = [], v.value = {}, k.value = {}, L.value = !1, F.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: J,
    acceptSuggestions: Ke,
    rejectSuggestions: st,
    editSuggestions: Ce,
    displayValue: $,
    requirements: h,
    requirementGroups: C,
    rootRequirements: _,
    editableRequirements: S,
    transitiveRequirementCount: E,
    missingRequirements: T,
    boundRequirementCount: j,
    autoFitCount: A,
    aiResolving: L,
    aiResolutionNotice: F,
    typeInvalidRequirements: B,
    highlightTick: P,
    aiResolvableCount: ct,
    setParameter: G,
    requirementTypeInvalid: ae,
    requirementTypeHint: M,
    requirementValue: Z,
    requirementMissing: ne,
    requirementReadOnly: X,
    requirementOptions: ve,
    intent: se,
    applyPlan: gt,
    recommendedValueFor: he,
    autoFitValue: $e,
    canAutoFitRequirement: He,
    autoFitRequirement: Kt,
    autoFitRequirements: vt,
    resolveRequirementsWithAI: Ne,
    abortAI: De,
    resetRequirements: Pt
  };
}
function Gn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function wr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = V(Rn()), l = V(/* @__PURE__ */ new Set()), p = V(!1);
  let h = 0, v = null;
  const k = K(() => i.value.findings.filter(br)), C = K(() => k.value.filter((L) => !l.value.has(L.id)));
  function _(L) {
    const F = new Set(l.value);
    F.add(L.id), l.value = F;
  }
  function S() {
    const L = new Set(l.value);
    for (const F of k.value) L.add(F.id);
    l.value = L;
  }
  function E(L) {
    const F = L ? Gn(L) : null;
    F !== v && (h++, v = F, i.value = { ...Rn(), total: L?.length || 0 }, l.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function T() {
    const L = o.value?.install_payload;
    if (!t || !e.component || !s.value || !L) return;
    const F = o.value?.graph || [], U = Gn(F), P = ++h;
    l.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: F.length };
    try {
      const d = await t.scan({ component: L.component, version: L.version });
      if (P !== h) return;
      const J = gr(d);
      if (Gn(J.modules) !== U)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = J;
    } catch (d) {
      if (P === h) {
        let J = "error", f = Ue(d, "The reviewer did not return a result.");
        d instanceof Mt && (d.code === "TIMEOUT" || d.status === 504 ? (J = "timed_out", d.code !== "TIMEOUT" && (f = "The reviewer did not respond before the deadline.")) : (d.code === "UNAVAILABLE" || d.code === "UNKNOWN" || d.code === "NETWORK" || d.status === 404 || d.status === 503) && (J = "unavailable")), i.value = { ...Rn(), status: J, total: F.length, error: f };
      }
    }
  }
  function j() {
    const L = o.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: L.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), p.value = !1;
  }
  function A() {
    h++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: p, softFindings: k, unacknowledgedSoft: C, acknowledge: _, acknowledgeAllSoft: S, resetScanForPlan: E, runScanNow: T, skipScan: j, cancelScan: A };
}
const Sr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Zn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Cr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function Ir(e, t) {
  const o = bo(qn), s = V("overview"), i = V(""), l = V("pin"), p = V([]), h = V(!1), v = K(() => [
    { label: "latest", value: "" },
    ...p.value.map((N) => String(N.version || "")).filter(Boolean).map((N) => ({ label: N, value: N }))
  ]), k = K(() => p.value.find((N) => N.version === i.value) || p.value[0]);
  function C() {
    const N = i.value.trim().replace(/^>=?/, "");
    if (N)
      return l.value === "track" ? `>=${N}` : N;
  }
  const _ = K(() => e.installedDep ? bt(e.installedDep) : ""), S = V(""), E = V(!1), T = V(null), j = V(null), A = V(!1), L = V(!1), F = V(null), U = V(null), P = V(null), d = K(() => (T.value?.graph || []).filter((N) => N.direct || N.module === e.component)), J = K(() => (T.value?.graph || []).filter((N) => !N.direct && N.module !== e.component)), f = K(() => Ji(T.value?.graph || [])), y = K(() => {
    const N = [], ye = (ke, Se) => {
      for (const dt of ke)
        N.push({ ...dt, level: Se }), ye(dt.children, Se + 1);
    };
    return ye(f.value, 0), N;
  }), $ = K(() => T.value?.module_count || T.value?.graph?.length || 0), ce = K(() => (T.value?.graph || []).reduce((N, ye) => N + (ye.size_bytes || 0), 0));
  function H(N) {
    return ts(N, { currentVersion: _.value, targetModule: e.component });
  }
  const te = kr({ props: e, plan: T, plannedRequest: j, activeSection: s, invalidatePlan: xt, refreshPlan: ut, planCurrent: L }), {
    pendingSuggestions: q,
    pendingCount: G,
    acceptSuggestions: ae,
    rejectSuggestions: M,
    editSuggestions: B,
    displayValue: Z,
    requirements: ne,
    requirementGroups: X,
    rootRequirements: se,
    transitiveRequirementCount: ve,
    editableRequirements: he,
    missingRequirements: Oe,
    boundRequirementCount: $e,
    autoFitCount: Je,
    aiResolvableCount: Tt,
    aiResolving: He,
    aiResolutionNotice: Kt,
    resolveRequirementsWithAI: vt,
    highlightTick: je,
    setParameter: ct,
    requirementValue: ot,
    requirementMissing: it,
    requirementReadOnly: Ke,
    requirementOptions: st,
    typeInvalidRequirements: Ce,
    requirementTypeInvalid: Ne,
    requirementTypeHint: gt,
    canAutoFitRequirement: De,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    intent: z,
    applyPlan: R,
    resetRequirements: Q,
    abortAI: oe
  } = te, de = V("up"), pe = V([]), Le = K(() => pe.value.length > 0), at = K({
    get: () => Le.value ? "up" : de.value,
    set: (N) => {
      de.value = N;
    }
  }), Ie = K(() => Le.value ? [Zn[0]] : Zn), yt = K(() => T.value?.migrations || []), kt = K(() => T.value?.dependency?.id || T.value?.install_payload?.id || ""), qe = wr({ props: e, hub: o, plan: T, planCurrent: L }), {
    scan: ge,
    acknowledged: wt,
    criticalConfirmed: St,
    softFindings: we,
    unacknowledgedSoft: We,
    acknowledge: pt,
    acknowledgeAllSoft: Nt,
    resetScanForPlan: Rt,
    runScanNow: cn,
    skipScan: Qe,
    cancelScan: qt
  } = qe, Wt = K(() => {
    const N = A.value || He.value ? { tone: "loading" } : G.value ? { tone: "warn", badge: String(G.value) } : Oe.value.length || Ce.value.length ? { tone: "danger", badge: String(Oe.value.length + Ce.value.length) } : ne.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[ge.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: A.value ? { tone: "loading" } : T.value ? { tone: "none", badge: String($.value) } : { tone: "none" },
      requirements: N,
      scan: { tone: ye, badge: ge.value.findings.length ? String(ge.value.findings.length) : void 0 },
      review: yt.value.length ? { tone: "none", badge: String(yt.value.length) } : { tone: "none" }
    };
  }), ze = V(!1), et = V(!1), Ct = V(null), It = V(null), Lt = V(null), _e = V(null), Gt = K(() => Yn(Ct.value || _e.value)), zt = V(""), Dt = V(0);
  let lt = null, rt = null, Te = 0, Pe = 0, Ge = 0;
  function xe() {
    zt.value = "", Dt.value = 0;
    const N = Date.now();
    lt = setInterval(() => {
      Dt.value = Math.floor((Date.now() - N) / 1e3);
    }, 250);
    try {
      const ye = os("keeper.hub", (ke) => {
        const Se = Sr[Cr(ke)];
        Se && (zt.value = Se);
      });
      rt = typeof ye == "function" ? ye : null;
    } catch {
      rt = null;
    }
  }
  function _t() {
    if (lt && (clearInterval(lt), lt = null), rt) {
      try {
        rt();
      } catch {
      }
      rt = null;
    }
  }
  function Ze() {
    const { parameters: N, requirement_bindings: ye } = z(), Se = [...(e.mode === "update" ? Fn(e.installedDep?.parameters) : []).filter((dt) => !N.some((D) => D.name === dt.name || !dt.name.includes(":") && D.name.split(":").pop() === dt.name)), ...N];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: at.value,
      parameters: Se.length ? Se : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Vt(N, ye) {
    const ke = Jo?.toast;
    typeof ke == "function" && ke({ severity: N === "ok" ? "success" : "error", summary: ye });
  }
  async function Bt(N) {
    const ye = T.value;
    if (!o || !e.component || !ye || !L.value || an(ye) || G.value || He.value) return;
    const ke = ++Ge, Se = () => ke === Ge && e.open;
    N ? et.value = !0 : ze.value = !0, Ct.value = null, Lt.value = null, It.value = null, _e.value = null, N || xe();
    let dt = !1;
    try {
      if (!N && e.mode === "update" && e.component === ro) {
        if (await uo(o)) throw new Error(vi);
        if (!Se()) return;
      }
      const D = await Un(o, ye, N);
      if (!Se() || (N || await ns(o, pe.value, {
        isCurrent: Se,
        onPhase: (fe) => {
          zt.value = fe;
        }
      }), !Se())) return;
      if (Ct.value = D, !N) {
        const fe = e.mode === "update" ? "updated" : "installed";
        Vt("ok", `Module ${fe}: ${D.dependency?.id || e.component}`), lo(), dt = !0;
      }
    } catch (D) {
      if (!Se()) return;
      ht("install:run", D), D instanceof Mt && (Lt.value = D.code, _e.value = D.details), It.value = Ue(D, N ? "preview failed" : "install failed"), Vt("error", It.value);
    } finally {
      ke === Ge && (N ? et.value = !1 : (ze.value = !1, _t()));
    }
    dt && t("changed");
  }
  const Ve = K(() => !T.value || F.value ? "modules" : G.value || He.value || Oe.value.length || Ce.value.length || !L.value || an(T.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !St.value || We.value.length ? "scan" : null), Ye = K(() => ze.value || et.value || A.value || !T.value || !!F.value || !L.value || G.value > 0 || He.value || ge.value.status === "scanning" || s.value === "scan" && ge.value.status === "idle"), Zt = K(() => {
    if (G.value) return `Review ${G.value} AI suggestion${G.value === 1 ? "" : "s"}`;
    if (He.value) return "Resolving settings…";
    if (!L.value) return "Validating settings…";
    const N = Oe.value.length;
    return N ? `${N} required setting${N === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Ft = K(() => ze.value || et.value || A.value || !T.value || !!F.value || !L.value || G.value > 0 || He.value), Yt = K(() => ze.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : Ve.value === "scan" && ge.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!Ve.value || Ve.value === "scan") ? Ve.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ve.value === "scan" && s.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function $t() {
    if (Ye.value) return;
    const N = Ve.value;
    if (N === "requirements") {
      s.value = "requirements", je.value++;
      return;
    }
    if (N === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !St.value || (Nt(), Ve.value)) return;
    }
    if (N === "modules") {
      s.value = "modules";
      return;
    }
    Bt(!1);
  }
  function Xt() {
    if (!T.value || !L.value || an(T.value) || G.value || He.value || Ce.value.length) {
      s.value = "requirements", je.value++;
      return;
    }
    s.value = "review", Bt(!0);
  }
  async function ut() {
    if (!o || !e.component) return;
    Ae && (clearTimeout(Ae), Ae = null);
    const N = ++Te;
    L.value = !1, A.value = !0, F.value = null, U.value = null, P.value = null;
    const ye = Ze();
    try {
      const ke = await o.planInstall(ye);
      if (N !== Te || !e.open) return;
      const Se = es(ke.requirements || []);
      if (pe.value = Se, N !== Te) return;
      j.value = ye, R(ke), L.value = Ce.value.length === 0, Rt(ke.graph || []);
    } catch (ke) {
      if (N !== Te || !e.open) return;
      ht("install:plan", ke), T.value = null, j.value = null, ge.value = Rn(), F.value = Ue(ke, "failed to plan install"), ke instanceof Mt && (U.value = ke.code, P.value = ke.details);
    } finally {
      N === Te && (A.value = !1);
    }
  }
  let Ae = null;
  function xt() {
    Te++, L.value = !1, oe(), Jt();
  }
  function Jt() {
    Ae && clearTimeout(Ae), Ae = setTimeout(() => {
      ut();
    }, 350);
  }
  async function Qt() {
    if (p.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const N = await o.listVersions(e.component);
        p.value = N.items || [];
      } catch (N) {
        ht("install:versions", N);
      } finally {
        h.value = !1;
      }
    }
  }
  async function x() {
    if (S.value = "", !(!o || !e.component)) {
      E.value = !0;
      try {
        const N = await o.getReadme(e.component);
        S.value = N.content || "";
      } catch {
      } finally {
        E.value = !1;
      }
    }
  }
  function g() {
    Te++, s.value = "overview", T.value = null, j.value = null, L.value = !1, A.value = !1, pe.value = [], ze.value = !1, et.value = !1, F.value = null, U.value = null, P.value = null, at.value = "up", Ct.value = null, It.value = null, Lt.value = null, _e.value = null, Q(), Rt(), S.value = "", p.value = [];
  }
  async function tt() {
    const N = ++Pe;
    g(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Qt(), x()]), !(!e.open || N !== Pe) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await ut());
  }
  nt(() => e.open, (N) => {
    if (N) {
      tt();
      return;
    }
    oe(), _t(), Ge++, ze.value = !1, et.value = !1, Pe++, Te++, qt(), Ae && (clearTimeout(Ae), Ae = null);
  }, { immediate: !0 }), nt([i, l], () => {
    e.open && o && xt();
  }, { flush: "sync" }), nt(at, () => {
    e.open && o && (T.value || A.value) && xt();
  }, { flush: "sync" }), mo(() => {
    Ge++, oe(), _t(), Pe++, Te++, qt(), Ae && clearTimeout(Ae);
  });
  function zn() {
    oe(), Ge++, ze.value = !1, et.value = !1, _t(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Wt,
    blockingSection: Ve,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: k,
    currentVersion: _,
    // overview
    readme: S,
    readmeLoading: E,
    // plan
    plan: T,
    planCurrent: L,
    planLoading: A,
    planError: F,
    planCode: U,
    planErrorDetails: P,
    directModules: d,
    transitiveModules: J,
    planTree: f,
    planRows: y,
    moduleCount: $,
    totalSize: ce,
    badgesForNode: H,
    // requirements
    requirements: ne,
    requirementGroups: X,
    rootRequirements: se,
    editableRequirements: he,
    transitiveRequirementCount: ve,
    missingRequirements: Oe,
    boundRequirementCount: $e,
    autoFitCount: Je,
    aiResolvableCount: Tt,
    aiResolving: He,
    aiResolutionNotice: Kt,
    resolveRequirementsWithAI: vt,
    pendingSuggestions: q,
    pendingCount: G,
    acceptSuggestions: ae,
    rejectSuggestions: M,
    editSuggestions: B,
    displayValue: Z,
    highlightTick: je,
    setParameter: ct,
    requirementValue: ot,
    requirementMissing: it,
    requirementReadOnly: Ke,
    requirementOptions: st,
    requirementConfiguredBy: Qi,
    typeInvalidRequirements: Ce,
    requirementTypeInvalid: Ne,
    requirementTypeHint: gt,
    canAutoFitRequirement: De,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    // review / options
    requiredSetup: Le,
    migrationPolicy: at,
    migrationOptions: Ie,
    migrations: yt,
    destinationId: kt,
    INSTALL_MIGRATION_OPTIONS: Zn,
    // scan
    scan: ge,
    acknowledged: wt,
    criticalConfirmed: St,
    softFindings: we,
    unacknowledgedSoft: We,
    acknowledge: pt,
    acknowledgeAllSoft: Nt,
    runScanNow: cn,
    skipScan: Qe,
    // execution
    running: ze,
    dryRunning: et,
    result: Ct,
    resultError: It,
    resultCode: Lt,
    resultErrorDetails: _e,
    resultExecution: Gt,
    executionStepLabel: Yo,
    progressPhase: zt,
    elapsedSec: Dt,
    requirementStatusMessage: Zt,
    primaryDisabled: Ye,
    previewDisabled: Ft,
    primaryLabel: Yt,
    primaryAction: $t,
    preview: Xt,
    refreshPlan: ut,
    close: zn
  };
}
const _r = { class: "km-2p-head-icon" }, $r = { class: "km-2p-head-text" }, xr = { class: "km-2p-head-title" }, Or = { class: "km-2p-head-sub" }, Lr = { class: "km-dim km-mono" }, zr = { class: "km-2p" }, Ar = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Mr = ["onClick"], Er = { class: "km-2p-navlabel" }, Tr = { class: "km-2p-navstatus" }, Pr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Rr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Dr = {
  key: 4,
  class: "km-navbadge"
}, Vr = { class: "km-sec" }, Br = { class: "km-ov-hero" }, Fr = { class: "km-ov-icon" }, Ur = { class: "km-grow km-min0" }, Hr = { class: "km-row-wrap" }, jr = { class: "km-ov-name" }, Kr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Nr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, qr = { class: "km-ov-org km-mono" }, Wr = {
  key: 0,
  class: "km-ov-desc"
}, Gr = {
  key: 1,
  class: "km-hint"
}, Zr = { class: "km-field" }, Yr = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Xr = ["aria-pressed"], Jr = ["aria-pressed"], Qr = { class: "km-hint" }, eu = { class: "km-ov-meta" }, tu = { class: "km-meta-row" }, nu = {
  key: 0,
  class: "km-meta-row"
}, ou = {
  key: 1,
  class: "km-meta-row"
}, iu = ["title"], su = {
  key: 2,
  class: "km-meta-row"
}, au = {
  key: 3,
  class: "km-meta-row"
}, lu = {
  key: 4,
  class: "km-meta-row"
}, ru = {
  key: 5,
  class: "km-meta-row"
}, uu = {
  key: 2,
  class: "km-loading"
}, du = {
  key: 3,
  class: "km-ov-readme"
}, cu = { class: "km-sec" }, pu = {
  key: 1,
  class: "km-msg km-msg-err"
}, fu = {
  key: 0,
  class: "km-code"
}, mu = { class: "km-sec-title" }, bu = {
  key: 0,
  class: "km-dim"
}, hu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, vu = { class: "km-mrow-badge kx-tag-caps" }, gu = { class: "km-mrow-name km-mono" }, yu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, ku = {
  key: 3,
  class: "km-dim km-mono"
}, wu = {
  key: 4,
  class: "km-dim"
}, Su = { class: "km-sec" }, Cu = {
  key: 1,
  class: "km-empty-inline"
}, Iu = { class: "km-sec-title" }, _u = { class: "km-dim" }, $u = { class: "km-req-toolbar" }, xu = {
  key: 0,
  class: "km-code"
}, Ou = {
  key: 1,
  class: "km-code"
}, Lu = {
  key: 2,
  class: "km-mono"
}, zu = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Au = { class: "km-grow" }, Mu = { class: "km-req-group-head" }, Eu = { class: "km-mono" }, Tu = {
  key: 0,
  class: "km-dim"
}, Pu = { class: "km-req-meta" }, Ru = { class: "km-mono km-req-name" }, Du = {
  key: 0,
  class: "km-req-flag"
}, Vu = {
  key: 1,
  class: "km-chip km-mono"
}, Bu = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Fu = ["id"], Uu = ["value", "title"], Hu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, ju = { class: "km-req-foot" }, Ku = {
  key: 0,
  class: "km-req-src"
}, Nu = {
  key: 1,
  class: "km-req-invalid"
}, qu = {
  key: 2,
  class: "km-req-invalid"
}, Wu = {
  key: 3,
  class: "km-req-info"
}, Gu = {
  key: 4,
  class: "km-req-info"
}, Zu = ["aria-label"], Yu = { class: "km-mono" }, Xu = { class: "km-row-gap" }, Ju = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Qu = { class: "km-code" }, ed = { key: 0 }, td = {
  key: 4,
  class: "km-req-desc"
}, nd = { class: "km-sec" }, od = { class: "km-sec-title" }, id = {
  key: 0,
  class: "km-scan-run"
}, sd = {
  key: 1,
  class: "km-msg km-msg-info"
}, ad = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, ld = { class: "km-grow" }, rd = {
  key: 3,
  class: "km-empty-inline"
}, ud = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, dd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, cd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, pd = {
  key: 1,
  class: "km-scan-overall"
}, fd = {
  key: 2,
  class: "km-msg km-msg-err"
}, md = { class: "km-scan-mod-head" }, bd = { class: "km-mono km-scan-mod-name" }, hd = { class: "km-chip" }, vd = {
  key: 0,
  class: "km-scan-mod-sum"
}, gd = { class: "km-grow km-min0" }, yd = { class: "km-finding-head" }, kd = { class: "km-finding-title" }, wd = {
  key: 0,
  class: "km-finding-detail"
}, Sd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Cd = ["onClick"], Id = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, _d = {
  key: 3,
  class: "km-check km-mt"
}, $d = { class: "km-sec" }, xd = { class: "km-sec-title" }, Od = { class: "km-review-grid" }, Ld = { class: "km-review-tile" }, zd = { class: "km-review-tile" }, Ad = { class: "km-review-tile" }, Md = { class: "km-review-tile" }, Ed = { class: "km-field" }, Td = {
  key: 0,
  class: "km-hint"
}, Pd = {
  key: 1,
  class: "km-mig-list"
}, Rd = { class: "km-mono km-trunc" }, Dd = { class: "km-chip" }, Vd = { class: "km-hint" }, Bd = { class: "km-adv" }, Fd = { class: "km-adv-body" }, Ud = { class: "km-meta-row" }, Hd = { class: "km-mono" }, jd = { class: "km-meta-row" }, Kd = { class: "km-mono" }, Nd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, qd = { class: "km-panel-title" }, Wd = {
  key: 0,
  class: "km-dim"
}, Gd = {
  key: 1,
  class: "km-dim"
}, Zd = {
  key: 0,
  class: "km-dim"
}, Yd = {
  key: 1,
  class: "km-ledger"
}, Xd = { class: "km-ledger-step" }, Jd = { class: "km-grow" }, Qd = { class: "km-chip" }, ec = {
  key: 0,
  class: "km-ledger-msg"
}, tc = {
  key: 2,
  class: "km-msg km-msg-err"
}, nc = {
  key: 0,
  class: "km-code"
}, oc = {
  key: 0,
  class: "km-running km-2p-progress"
}, ic = { class: "km-grow km-running-label" }, sc = { class: "km-dim" }, ac = {
  key: 0,
  class: "km-foot-note"
}, lc = /* @__PURE__ */ jt({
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
    const o = e, i = Ir(o, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = K(() => o.catalogItem || { full_name: o.component, component: o.component }), h = K(() => kn(p.value)), v = K(() => o.mode === "update" ? "Update module" : "Install module");
    function k(P) {
      const d = i.requirementOptions(P), J = i.requirementValue(P);
      return J && !d.some((f) => f.value === J) ? [{ label: `${J} (current)`, value: J }, ...d] : d;
    }
    function C(P) {
      return `km-req-options-${me(P).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function _(P) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(P.value_source || "")] || "";
    }
    const S = V(null), E = V(!1);
    let T;
    mo(() => clearTimeout(T)), nt(() => i.highlightTick.value, async (P, d, J) => {
      let f = !0;
      if (J(() => {
        f = !1;
      }), i.activeSection.value !== "requirements" || (await ln(), !f)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), E.value = !0, clearTimeout(T), T = setTimeout(() => {
        E.value = !1;
      }, 1200);
    });
    function j(P) {
      return Bo[P.severity].tone;
    }
    function A(P) {
      return P === "critical" || P === "error" ? "km-dot-danger" : P === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function L(P) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${P}`;
    }
    function F(P) {
      return P === "failed" || P === "rollback_failed" ? "km-ledger-bad" : P === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const U = K(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Nn(() => {
      Xo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (P, d) => {
      const J = Me("wc-render-markdown");
      return a(), be(Gl, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ht({ "--accent": h.value }),
        onClose: d[21] || (d[21] = (f) => n(i).close())
      }, {
        header: ee(() => [
          r("span", _r, [
            m(n(w), {
              icon: n(un)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", $r, [
            r("span", xr, c(v.value), 1),
            r("span", Or, [
              O(c(n(rn)(p.value)) + " ", 1),
              r("span", Lr, c(o.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), u("div", oc, [
            m(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", ic, c(U.value), 1),
            r("span", sc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", ac, [
              m(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : b("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), be(n(le), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[16] || (d[16] = (f) => n(i).autoFitRequirements())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[79] || (d[79] = O(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : b("", !0),
            d[83] || (d[83] = r("span", { class: "km-grow" }, null, -1)),
            m(n(le), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[17] || (d[17] = (f) => n(i).close())
            }, {
              default: ee(() => [...d[80] || (d[80] = [
                O("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), be(n(le), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[18] || (d[18] = (f) => n(i).skipScan())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[81] || (d[81] = O(" Skip scan ", -1))
              ]),
              _: 1
            })) : b("", !0),
            m(n(le), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[19] || (d[19] = (f) => n(i).preview())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ie(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[82] || (d[82] = O(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            m(n(le), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[20] || (d[20] = (f) => n(i).primaryAction())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: o.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                O(" " + c(n(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          r("div", zr, [
            r("nav", Ar, [
              (a(), u(Y, null, ue(l, (f) => r("button", {
                key: f.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === f.key }]),
                onClick: (y) => n(i).activeSection.value = f.key
              }, [
                m(n(w), {
                  icon: f.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", Er, c(f.label), 1),
                r("span", Tr, [
                  n(i).sectionStatus.value[f.key].tone === "loading" ? (a(), be(n(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[f.key].tone === "ok" ? (a(), be(n(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[f.key].tone === "danger" ? (a(), u("span", Pr)) : n(i).sectionStatus.value[f.key].tone === "warn" ? (a(), u("span", Rr)) : b("", !0),
                  n(i).sectionStatus.value[f.key].badge ? (a(), u("span", Dr, c(n(i).sectionStatus.value[f.key].badge), 1)) : b("", !0)
                ])
              ], 10, Mr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              Xe(r("section", Vr, [
                r("div", Br, [
                  r("span", Fr, [
                    m(n(w), {
                      icon: n(un)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Ur, [
                    r("div", Hr, [
                      r("span", jr, c(n(rn)(p.value)), 1),
                      n(hn)(p.value) ? (a(), u("span", Kr, "app")) : b("", !0),
                      p.value.deprecated ? (a(), u("span", Nr, "deprecated")) : b("", !0)
                    ]),
                    r("div", qr, c(o.component), 1)
                  ])
                ]),
                p.value.description ? (a(), u("p", Wr, c(p.value.description), 1)) : b("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", Gr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                r("div", Zr, [
                  d[23] || (d[23] = r("label", { class: "km-label" }, "Version", -1)),
                  m(Vo, {
                    modelValue: n(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (f) => n(i).version.value = f),
                    items: n(i).versionOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Yr, [
                    r("button", {
                      class: ie(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                      "aria-pressed": n(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (f) => n(i).versionMode.value = "pin")
                    }, [
                      m(n(w), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      O(" Pin " + c(n(i).version.value || "latest"), 1)
                    ], 10, Xr),
                    r("button", {
                      class: ie(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                      "aria-pressed": n(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (f) => n(i).versionMode.value = "track")
                    }, [
                      m(n(w), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      d[22] || (d[22] = O(" Track updates ", -1))
                    ], 10, Jr)
                  ]),
                  r("p", Qr, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", eu, [
                  r("div", tu, [
                    m(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(n(wn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (a(), u("div", nu, [
                    m(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : b("", !0),
                  p.value.license ? (a(), u("div", ou, [
                    m(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(n(jn)(p.value.license)), 9, iu)
                  ])) : b("", !0),
                  p.value.type ? (a(), u("div", su, [
                    m(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", au, [
                    m(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", lu, [
                    m(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = r("span", null, "Size", -1)),
                    r("b", null, c(n(vn)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  p.value.update_time ? (a(), u("div", ru, [
                    m(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(n(Kn)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", uu, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[31] || (d[31] = O(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", du, [
                  m(J, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [mn, n(i).activeSection.value === "overview"]
              ]),
              Xe(r("section", cu, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[32] || (d[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, ue(4, (f) => r("div", {
                    class: "km-skel km-skel-card",
                    key: f
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", pu, [
                  n(i).planCode.value ? (a(), u("span", fu, c(n(i).planCode.value), 1)) : b("", !0),
                  O(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  r("div", mu, [
                    m(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", bu, "· " + c(n(vn)(n(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[34] || (d[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(Y, null, ue(n(i).planRows.value, (f) => (a(), u("div", {
                    key: f.path || f.module,
                    class: ie(["km-mrow", { "km-mrow-direct": f.direct || f.module === o.component, "km-mrow-transitive": !(f.direct || f.module === o.component) }]),
                    style: Ht({ "--tree-level": f.level })
                  }, [
                    f.level > 0 ? (a(), be(n(w), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", hu)),
                    r("span", vu, c(f.direct || f.module === o.component ? "direct" : "transitive"), 1),
                    r("span", gu, c(f.module), 1),
                    f.version ? (a(), u("span", yu, c(f.version), 1)) : b("", !0),
                    f.constraint ? (a(), u("span", ku, c(f.constraint), 1)) : b("", !0),
                    d[33] || (d[33] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(Y, null, ue(n(i).badgesForNode(f), (y) => (a(), u("span", {
                      key: y.label,
                      class: ie(L(y.tone))
                    }, c(y.label), 3))), 128)),
                    f.size_bytes ? (a(), u("span", wu, c(n(vn)(f.size_bytes)), 1)) : b("", !0)
                  ], 6))), 128))
                ], 64)) : b("", !0)
              ], 512), [
                [mn, n(i).activeSection.value === "modules"]
              ]),
              Xe(r("section", Su, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[35] || (d[35] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(Y, null, ue(3, (f) => r("div", {
                    class: "km-skel km-skel-field",
                    key: f
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), u(Y, { key: 2 }, [
                  r("div", Iu, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[37] || (d[37] = O(" Configuration ", -1)),
                    r("span", _u, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", $u, [
                    d[39] || (d[39] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), be(n(le), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[3] || (d[3] = (f) => n(i).resolveRequirementsWithAI(S.value))
                    }, {
                      default: ee(() => [
                        m(n(w), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ie(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0),
                    n(i).missingRequirements.value.length ? (a(), be(n(le), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[4] || (d[4] = (f) => n(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        m(n(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[38] || (d[38] = O(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: ie(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", xu, c(n(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", Ou, c(n(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    O(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", Lu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  n(i).pendingCount.value ? (a(), u("div", zu, [
                    r("span", Au, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    m(n(le), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (f) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[40] || (d[40] = [
                        O("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    m(n(le), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (f) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[41] || (d[41] = [
                        O("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    m(n(le), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[7] || (d[7] = (f) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[42] || (d[42] = [
                        O("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : b("", !0),
                  (a(!0), u(Y, null, ue(n(i).requirementGroups.value, (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-req-group"
                  }, [
                    r("div", Mu, [
                      m(n(w), {
                        icon: f.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", Eu, c(f.module), 1),
                      f.direct ? b("", !0) : (a(), u("span", Tu, "dependency"))
                    ]),
                    (a(!0), u(Y, null, ue(f.items, (y) => (a(), u("div", {
                      key: n(me)(y),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(y), "is-invalid": n(i).requirementTypeInvalid(y), "is-flash": E.value && (n(i).requirementMissing(y) || n(i).requirementTypeInvalid(y)) }])
                    }, [
                      r("div", Pu, [
                        r("span", Ru, c(y.name || n(me)(y)), 1),
                        y.required || y.missing ? (a(), u("span", Du, "required")) : b("", !0),
                        y.expected_kind ? (a(), u("span", Vu, c(y.expected_kind), 1)) : b("", !0),
                        d[44] || (d[44] = r("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(y) && n(i).canAutoFitRequirement(y) ? (a(), be(n(le), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: ($) => n(i).autoFitRequirement(y)
                        }, {
                          default: ee(() => [
                            m(n(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[43] || (d[43] = O(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : b("", !0)
                      ]),
                      n(i).requirementReadOnly(y) ? (a(), u("div", Hu, c(n(i).requirementValue(y) || n(i).displayValue(y.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": y.name || n(me)(y),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(y),
                          list: k(y).length ? C(y) : void 0,
                          placeholder: n(i).displayValue(y.default) || (y.expected_kind ? `Enter ${y.expected_kind} id` : "Enter registry id or value"),
                          onInput: ($) => n(i).setParameter(y, $.target.value)
                        }, null, 40, Bu),
                        k(y).length ? (a(), u("datalist", {
                          key: 0,
                          id: C(y)
                        }, [
                          (a(!0), u(Y, null, ue(k(y), ($) => (a(), u("option", {
                            key: $.value,
                            value: $.value,
                            title: $.title
                          }, c($.label), 9, Uu))), 128))
                        ], 8, Fu)) : b("", !0)
                      ], 64)),
                      r("div", ju, [
                        _(y) ? (a(), u("span", Ku, [
                          m(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(_(y)), 1)
                        ])) : b("", !0),
                        n(i).requirementTypeInvalid(y) ? (a(), u("span", Nu, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(i).requirementTypeHint(y)), 1)
                        ])) : y.invalid ? (a(), u("span", qu, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        n(i).requirementMissing(y) && !n(i).canAutoFitRequirement(y) ? (a(), u("span", Wu, [
                          m(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[45] || (d[45] = O(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        n(i).requirementReadOnly(y) ? (a(), u("span", Gu, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(n(i).requirementConfiguredBy(y)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(me)(y)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${y.name || n(me)(y)}`
                      }, [
                        r("div", Yu, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(me)(y)].value)), 1),
                        r("p", null, c(n(i).pendingSuggestions.value[n(me)(y)].choice_reason), 1),
                        r("div", Xu, [
                          m(n(le), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: ($) => n(i).acceptSuggestions([n(me)(y)])
                          }, {
                            default: ee(() => [...d[46] || (d[46] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          m(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).rejectSuggestions([n(me)(y)])
                          }, {
                            default: ee(() => [...d[47] || (d[47] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          m(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).editSuggestions([n(me)(y)])
                          }, {
                            default: ee(() => [...d[48] || (d[48] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Zu)) : b("", !0),
                      y.resolution_error ? (a(), u("div", Ju, [
                        r("span", Qu, c(y.resolution_error.kind || y.resolution_error.code), 1),
                        O(" " + c(y.resolution_error.message) + " ", 1),
                        y.resolution_error.details ? (a(), u("pre", ed, c(JSON.stringify(y.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      y.description ? (a(), u("div", td, c(y.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", Cu, [
                  m(n(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[36] || (d[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [mn, n(i).activeSection.value === "requirements"]
              ]),
              Xe(r("section", nd, [
                r("div", od, [
                  m(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[49] || (d[49] = O(" Security scan", -1))
                ]),
                d[64] || (d[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", id, [
                  m(n(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  m(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[8] || (d[8] = (f) => n(i).skipScan())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[50] || (d[50] = O(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  m(n(le), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (f) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[51] || (d[51] = O(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", sd, [
                  m(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[54] || (d[54] = O(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  m(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (f) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = O(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", ad, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", ld, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", rd, [
                  m(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", ud, [
                  d[56] || (d[56] = r("strong", null, "Security scan failed.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
                  m(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (f) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", dd, [
                  m(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[58] || (d[58] = r("strong", null, "Security scan unavailable.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
                  m(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (f) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[57] || (d[57] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(Y, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", cd, [
                    m(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[60] || (d[60] = r("strong", null, "The security review timed out.", -1)),
                    O(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
                    m(n(le), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[13] || (d[13] = (f) => n(i).runScanNow())
                    }, {
                      default: ee(() => [
                        m(n(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[59] || (d[59] = O(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", pd, c(n(i).scan.value.summary), 1)) : b("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", fd, [
                    m(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[61] || (d[61] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : b("", !0),
                  (a(!0), u(Y, null, ue(n(i).scan.value.modules.filter((f) => f.outcomeCode !== "TIMEOUT"), (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", md, [
                      r("span", {
                        class: ie(["km-dot", A(f.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", bd, [
                        O(c(f.module), 1),
                        f.version ? (a(), u(Y, { key: 0 }, [
                          O("@" + c(f.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[62] || (d[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", hd, c(f.status), 1)
                    ]),
                    f.summary ? (a(), u("p", vd, c(f.summary), 1)) : b("", !0),
                    (a(!0), u(Y, null, ue(f.findings, (y) => (a(), u("div", {
                      key: y.id,
                      class: ie(["km-finding", `km-sev-${j(y)}`])
                    }, [
                      m(n(w), {
                        icon: n(Bo)[y.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", gd, [
                        r("div", yd, [
                          r("span", kd, c(y.title), 1)
                        ]),
                        y.detail ? (a(), u("div", wd, c(y.detail), 1)) : b("", !0),
                        y.location ? (a(), u("div", Sd, c(y.location), 1)) : b("", !0),
                        y.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(y.id) }]),
                          onClick: ($) => n(i).acknowledge(y)
                        }, [
                          m(n(w), {
                            icon: n(i).acknowledged.value.has(y.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(n(i).acknowledged.value.has(y.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Cd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    f.findings.length ? b("", !0) : (a(), u("p", Id, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", _d, [
                    Xe(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[14] || (d[14] = (f) => n(i).criticalConfirmed.value = f)
                    }, null, 512), [
                      [Ui, n(i).criticalConfirmed.value]
                    ]),
                    d[63] || (d[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64))
              ], 512), [
                [mn, n(i).activeSection.value === "scan"]
              ]),
              Xe(r("section", $d, [
                r("div", xd, [
                  m(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[65] || (d[65] = O(" Review & install", -1))
                ]),
                r("div", Od, [
                  r("div", Ld, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).moduleCount.value), 1),
                    d[66] || (d[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", zd, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[67] || (d[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", Ad, [
                    m(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).migrations.value.length), 1),
                    d[68] || (d[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", Md, [
                    m(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scan.value.findings.length), 1),
                    d[69] || (d[69] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", Ed, [
                  d[72] || (d[72] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  m(Vo, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[15] || (d[15] = (f) => n(i).migrationPolicy.value = f),
                    items: n(i).migrationOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Td, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  n(i).migrations.value.length ? (a(), u("div", Pd, [
                    (a(!0), u(Y, null, ue(n(i).migrations.value, (f) => (a(), u("div", {
                      key: f.id,
                      class: "km-mig-row"
                    }, [
                      m(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", Rd, c(f.id), 1),
                      d[70] || (d[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Dd, c(f.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  r("p", Vd, [
                    m(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[71] || (d[71] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Bd, [
                  d[75] || (d[75] = r("summary", null, "Advanced", -1)),
                  r("div", Fd, [
                    r("div", Ud, [
                      d[73] || (d[73] = r("span", null, "Installs as", -1)),
                      r("b", Hd, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", jd, [
                      d[74] || (d[74] = r("span", null, "Version", -1)),
                      r("b", Kd, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", Nd, [
                  r("div", qd, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[76] || (d[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", Wd, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", Gd, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[77] || (d[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", Zd, c(n(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", Yd, [
                  d[78] || (d[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, ue(n(i).resultExecution.value, (f, y) => (a(), u("div", {
                    key: `${f.step}-${y}`,
                    class: ie(["km-ledger-row", F(f.status)])
                  }, [
                    r("span", Xd, c(y + 1), 1),
                    r("span", Jd, c(n(i).executionStepLabel(f)), 1),
                    r("span", Qd, c(f.status), 1),
                    f.message ? (a(), u("span", ec, c(f.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                n(i).resultError.value ? (a(), u("div", tc, [
                  n(i).resultCode.value ? (a(), u("span", nc, c(n(i).resultCode.value), 1)) : b("", !0),
                  O(c(n(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [mn, n(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), rc = { class: "d-hero" }, uc = { class: "d-hero-icon" }, dc = { class: "km-grow km-min0" }, cc = { class: "km-row-wrap" }, pc = { class: "d-hero-name" }, fc = { class: "d-ver" }, mc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, bc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, hc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, vc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, gc = { class: "d-hero-org" }, yc = {
  key: 0,
  class: "d-hero-desc"
}, kc = { class: "d-hero-actions" }, wc = ["href"], Sc = ["href"], Cc = { class: "d-grid" }, Ic = { class: "d-side" }, _c = { class: "d-block" }, $c = { class: "d-row" }, xc = { class: "d-row-v" }, Oc = {
  key: 0,
  class: "d-row"
}, Lc = { class: "d-row-v" }, zc = {
  key: 1,
  class: "d-row"
}, Ac = ["title"], Mc = {
  key: 2,
  class: "d-row"
}, Ec = { class: "d-row-v" }, Tc = {
  key: 3,
  class: "d-row"
}, Pc = {
  key: 4,
  class: "d-row"
}, Rc = { class: "d-row-v" }, Dc = {
  key: 5,
  class: "d-row"
}, Vc = { class: "d-row-v" }, Bc = {
  key: 6,
  class: "d-row"
}, Fc = { class: "d-row-v" }, Uc = {
  key: 0,
  class: "d-block"
}, Hc = { class: "km-pills" }, jc = {
  key: 1,
  class: "d-block"
}, Kc = { class: "km-dep-list" }, Nc = { class: "km-trunc" }, qc = { class: "km-dim" }, Wc = {
  key: 2,
  class: "d-block"
}, Gc = { class: "km-pills" }, Zc = { class: "d-main" }, Yc = { class: "d-tabs" }, Xc = ["disabled"], Jc = {
  key: 0,
  class: "km-dim"
}, Qc = { class: "d-tab-body" }, ep = {
  key: 0,
  class: "km-loading"
}, tp = {
  key: 0,
  class: "d-empty"
}, np = {
  key: 1,
  class: "rm"
}, op = {
  key: 2,
  class: "km-stack-lg"
}, ip = { key: 0 }, sp = { class: "d-block-title d-accent" }, ap = { class: "km-dim" }, lp = { class: "km-2col" }, rp = { class: "d-field-i" }, up = { class: "km-grow km-min0" }, dp = { class: "d-cfg-name" }, cp = {
  key: 0,
  class: "d-cfg-desc"
}, pp = { key: 1 }, fp = { class: "d-block-title" }, mp = { class: "km-2col" }, bp = { class: "d-field-i d-field-i-req" }, hp = { class: "km-grow km-min0" }, vp = { class: "d-cfg-name" }, gp = {
  key: 0,
  class: "d-cfg-desc"
}, yp = { class: "d-field-i d-field-i-req" }, kp = { class: "km-grow km-min0" }, wp = { class: "d-cfg-name" }, Sp = {
  key: 0,
  class: "d-cfg-desc"
}, Cp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Ip = { class: "d-block-title" }, _p = { key: 0 }, $p = { class: "d-sub" }, xp = { class: "km-pills" }, Op = {
  key: 1,
  class: "km-muted"
}, Lp = {
  key: 1,
  class: "km-muted"
}, zp = {
  key: 2,
  class: "km-stack"
}, Ap = { class: "km-group-head" }, Mp = { class: "km-dim" }, Ep = { class: "km-2col" }, Tp = { class: "d-entry-name" }, Pp = { class: "d-entry-id" }, Rp = {
  key: 0,
  class: "km-muted"
}, Dp = {
  key: 1,
  class: "d-vers"
}, Vp = { class: "d-ver-tag" }, Bp = {
  key: 0,
  class: "km-dim"
}, Fp = {
  key: 1,
  class: "km-dim km-inline"
}, Up = {
  key: 2,
  class: "km-dim"
}, Hp = /* @__PURE__ */ jt({
  __name: "ModuleDetailView",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      selectedModule: o,
      selectedIsPrivate: s,
      selectedCanUpdate: i,
      selectedUpdateDisabledReason: l,
      selectedCanUninstall: p,
      selectedUninstallBlockedReason: h,
      detailUpdate: v,
      detailUninstall: k,
      detailInstall: C,
      closeDetail: _,
      versionMeta: S,
      detailTab: E,
      detailReadme: T,
      detailLoading: j,
      detailVersions: A,
      envVars: L,
      requirements: F,
      entryIcon: U,
      entryName: P,
      entryDesc: d,
      detailGroups: J
    } = t.page, f = K(() => t.page.selected.value);
    return (y, $) => {
      const ce = Me("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ht({ "--accent": n(o) ? n(kn)(n(o)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: $[0] || ($[0] = //@ts-ignore
          (...H) => n(_) && n(_)(...H))
        }, [
          m(n(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          $[4] || ($[4] = O(" Back to modules ", -1))
        ]),
        r("header", rc, [
          r("div", uc, [
            m(n(w), {
              icon: n(o) ? n(un)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", dc, [
            r("div", cc, [
              r("h2", pc, c(f.value.label), 1),
              r("span", fc, c(f.value.version || "—"), 1),
              n(hn)(n(o)) ? (a(), u("span", mc, "app")) : b("", !0),
              f.value.installed ? (a(), u("span", bc, "installed")) : b("", !0),
              n(s) ? (a(), u("span", hc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                $[5] || ($[5] = O(" private", -1))
              ])) : b("", !0),
              n(o)?.deprecated ? (a(), u("span", vc, "deprecated")) : b("", !0)
            ]),
            r("div", gc, c(f.value.component), 1),
            f.value.description ? (a(), u("p", yc, c(f.value.description), 1)) : b("", !0),
            r("div", kc, [
              f.value.installed ? (a(), u(Y, { key: 0 }, [
                n(i) ? (a(), be(n(le), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: n(v)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[6] || ($[6] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), be(n(le), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(l) || void 0
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[7] || ($[7] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(p) ? (a(), be(n(le), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: n(k)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[8] || ($[8] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(h) ? (a(), be(n(le), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(h)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[9] || ($[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : b("", !0)
              ], 64)) : (a(), be(n(le), {
                key: 1,
                size: "small",
                onClick: n(C)
              }, {
                default: ee(() => [
                  m(n(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  $[10] || ($[10] = O(" Install ", -1))
                ]),
                _: 1
              }, 8, ["onClick"])),
              n(o)?.repository ? (a(), u("a", {
                key: 2,
                href: String(n(o).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                m(n(w), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                $[11] || ($[11] = O(" Repository", -1))
              ], 8, wc)) : b("", !0),
              n(o)?.homepage ? (a(), u("a", {
                key: 3,
                href: String(n(o).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                m(n(w), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                $[12] || ($[12] = O(" Homepage", -1))
              ], 8, Sc)) : b("", !0)
            ])
          ])
        ]),
        r("div", Cc, [
          r("aside", Ic, [
            r("section", _c, [
              r("div", $c, [
                m(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[13] || ($[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", xc, c(n(wn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", Oc, [
                m(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[14] || ($[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", Lc, c(n(o).favorites_count), 1)
              ])) : b("", !0),
              n(o)?.license ? (a(), u("div", zc, [
                m(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[15] || ($[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(jn)(n(o).license)), 9, Ac)
              ])) : b("", !0),
              n(o)?.type ? (a(), u("div", Mc, [
                m(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[16] || ($[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", Ec, c(n(o).type), 1)
              ])) : b("", !0),
              n(s) ? (a(), u("div", Tc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[17] || ($[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                $[18] || ($[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : b("", !0),
              n(o)?.update_time ? (a(), u("div", Pc, [
                m(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", Rc, c(n(Kn)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : b("", !0),
              n(S)?.entry_count ? (a(), u("div", Dc, [
                m(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Vc, c(n(S).entry_count), 1)
              ])) : b("", !0),
              n(S)?.size_bytes ? (a(), u("div", Bc, [
                m(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Fc, c(n(vn)(n(S).size_bytes)), 1)
              ])) : b("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", Uc, [
              $[22] || ($[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Hc, [
                (a(!0), u(Y, null, ue(n(o).keywords, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", jc, [
              $[23] || ($[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Kc, [
                (a(!0), u(Y, null, ue(n(S).dependencies, (H, te) => (a(), u("div", {
                  key: te,
                  class: "km-dep"
                }, [
                  r("span", Nc, c(H.org) + "/" + c(H.name), 1),
                  r("span", qc, c(H.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", Wc, [
              $[24] || ($[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", Gc, [
                (a(!0), u(Y, null, ue(n(S).lua_modules, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0)
          ]),
          r("main", Zc, [
            r("div", Yc, [
              r("button", {
                class: ie(["d-tab", { active: n(E) === "readme" }]),
                disabled: !n(T) && !n(j),
                onClick: $[1] || ($[1] = (H) => E.value = "readme")
              }, "Readme", 10, Xc),
              r("button", {
                class: ie(["d-tab", { active: n(E) === "overview" }]),
                onClick: $[2] || ($[2] = (H) => E.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: ie(["d-tab", { active: n(E) === "versions" }]),
                onClick: $[3] || ($[3] = (H) => E.value = "versions")
              }, [
                $[25] || ($[25] = O("Versions ", -1)),
                n(A).length ? (a(), u("span", Jc, c(n(A).length), 1)) : b("", !0)
              ], 2)
            ]),
            r("div", Qc, [
              n(j) ? (a(), u("div", ep, [
                m(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                $[26] || ($[26] = O(" Loading… ", -1))
              ])) : n(E) === "readme" ? (a(), u(Y, { key: 1 }, [
                n(T) ? (a(), u("article", np, [
                  m(ce, { source: n(T) }, null, 8, ["source"])
                ])) : (a(), u("div", tp, [
                  m(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  $[27] || ($[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(E) === "overview" ? (a(), u("div", op, [
                n(L).length ? (a(), u("section", ip, [
                  r("div", sp, [
                    m(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[28] || ($[28] = O(" Environment ", -1)),
                    r("span", ap, c(n(L).length), 1)
                  ]),
                  $[29] || ($[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", lp, [
                    (a(!0), u(Y, null, ue(n(L), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", rp, [
                        m(n(w), {
                          icon: n(U)(H, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", up, [
                        r("span", dp, c(n(P)(H)), 1),
                        n(d)(H) ? (a(), u("span", cp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                n(F).length || (n(S)?.requirements || []).length ? (a(), u("section", pp, [
                  r("div", fp, [
                    m(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[30] || ($[30] = O(" Requires", -1))
                  ]),
                  $[31] || ($[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", mp, [
                    n(F).length ? (a(!0), u(Y, { key: 0 }, ue(n(F), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", bp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", hp, [
                        r("span", vp, c(n(P)(H)), 1),
                        n(d)(H) ? (a(), u("span", gp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, ue(n(S).requirements, (H, te) => (a(), u("div", {
                      key: te,
                      class: "d-field d-field-req"
                    }, [
                      r("span", yp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", kp, [
                        r("span", wp, c(H.name), 1),
                        H.description ? (a(), u("span", Sp, c(H.description), 1)) : b("", !0),
                        H.default ? (a(), u("span", Cp, "default: " + c(H.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                r("section", null, [
                  r("div", Ip, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    $[32] || ($[32] = O(" Provides", -1))
                  ]),
                  f.value.installed ? n(J).length ? (a(), u("div", zp, [
                    (a(!0), u(Y, null, ue(n(J), (H) => (a(), u("div", {
                      key: H.key
                    }, [
                      r("div", Ap, [
                        m(n(w), {
                          icon: H.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(H.label) + " ", 1),
                        r("span", Mp, c(H.items.length), 1)
                      ]),
                      r("div", Ep, [
                        (a(!0), u(Y, null, ue(H.items, (te) => (a(), u("div", {
                          key: te.id,
                          class: "d-entry"
                        }, [
                          r("div", Tp, c(te.meta && te.meta.title || n(P)(te)), 1),
                          r("div", Pp, c(te.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", Lp, "No registry entries.")) : (a(), u("div", _p, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      r("p", $p, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", xp, [
                        (a(!0), u(Y, null, ue(n(S).entry_kinds, (H) => (a(), u("span", {
                          key: H,
                          class: "provides-pill"
                        }, c(H), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", Op, [...$[33] || ($[33] = [
                      O("See the ", -1),
                      r("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                n(A).length ? (a(), u("div", Dp, [
                  (a(!0), u(Y, null, ue(n(A), (H) => (a(), u("div", {
                    key: H.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Vp, c(H.version), 1),
                    H.create_time ? (a(), u("span", Bp, c(n(Kn)(H.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    $[34] || ($[34] = r("span", { class: "km-grow" }, null, -1)),
                    H.download_count ? (a(), u("span", Fp, [
                      m(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(n(wn)(H.download_count)), 1)
                    ])) : b("", !0),
                    H.size_bytes ? (a(), u("span", Up, c(n(vn)(H.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Rp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), jp = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Kp = { class: "km-first-boot-title" }, Np = {
  key: 0,
  class: "km-first-boot-msg"
}, qp = { class: "km-first-boot-list" }, Wp = { class: "km-first-boot-name" }, Gp = { class: "km-first-boot-state" }, Zp = {
  key: 0,
  class: "km-first-boot-msg"
}, Yp = {
  key: 1,
  class: "km-first-boot-msg"
}, Xp = {
  key: 2,
  class: "km-first-boot-msg"
}, Jp = {
  key: 3,
  class: "km-first-boot-msg"
}, Uo = 3e3, Qp = /* @__PURE__ */ jt({
  __name: "FirstBootStatus",
  setup(e) {
    const t = bo(qn), o = V(null);
    let s, i = !1, l = !1, p = Uo;
    const h = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, v = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    async function k() {
      try {
        const C = await t.firstBootStatus();
        if (i) return;
        o.value = C;
        const _ = C.retryable === !1 && C.modules.length === 0;
        C.configured && C.status !== "completed" && !_ ? (l = !0, p = C.status === "failed" ? Math.min(3e4, p * 2) : Uo, s = setTimeout(k, p)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(k, p), p = Math.min(3e4, p * 2);
      }
    }
    return Nn(k), fo(() => {
      i = !0, s && clearTimeout(s);
    }), (C, _) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", jp, [
      r("p", Kp, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", Np, c(o.value.message), 1)) : b("", !0),
      r("ul", qp, [
        (a(!0), u(Y, null, ue(o.value.modules, (S) => (a(), u("li", {
          key: S.component,
          class: "km-first-boot-item"
        }, [
          m(n(w), {
            icon: h[S.status],
            class: ie(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", Wp, c(S.component), 1),
          r("span", Gp, c(v[S.status]), 1),
          S.message ? (a(), u("span", Zp, c(S.message), 1)) : b("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", Yp, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", Xp, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", Jp, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
    ])) : b("", !0);
  }
}), ef = { class: "km" }, tf = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, nf = {
  key: 2,
  class: "km-denied"
}, of = { class: "km-denied-box" }, sf = {
  key: 3,
  class: "km-scroll"
}, af = {
  key: 1,
  class: "km-list"
}, lf = { class: "km-sec-bar km-sec-bar-toolbar" }, rf = { class: "km-controls" }, uf = {
  key: 0,
  class: "km-btn-count"
}, df = { class: "km-hub-auth-panel" }, cf = { class: "km-hub-auth-row" }, pf = {
  key: 0,
  class: "km-hub-auth-meta"
}, ff = {
  key: 1,
  class: "km-hub-auth-meta"
}, mf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, bf = { class: "km-hub-auth-org-name" }, hf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, vf = { class: "km-hub-auth-hint" }, gf = ["href"], yf = { class: "km-hub-auth-actions" }, kf = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, wf = { key: 0 }, Sf = {
  key: 1,
  class: "km-msg km-msg-err"
}, Cf = {
  key: 2,
  class: "km-msg"
}, If = {
  key: 3,
  class: "km-msg km-msg-err"
}, _f = {
  key: 4,
  class: "km-loading km-center"
}, $f = { key: 0 }, xf = { class: "hub-section-head" }, Of = { class: "feat-grid" }, Lf = ["onClick"], zf = { class: "feat-icon" }, Af = { class: "feat-body" }, Mf = { class: "km-row-wrap" }, Ef = { class: "feat-name" }, Tf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Pf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Rf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Df = { class: "feat-org" }, Vf = {
  key: 0,
  class: "feat-desc"
}, Bf = { class: "feat-meta" }, Ff = { class: "meta-pill" }, Uf = { class: "meta-pill" }, Hf = ["title"], jf = { class: "hub-section-head" }, Kf = { class: "hub-section-title" }, Nf = { class: "hub-section-sub" }, qf = { class: "mod-grid" }, Wf = ["onClick"], Gf = { class: "mod-icon" }, Zf = { class: "mod-body" }, Yf = { class: "km-row-wrap" }, Xf = { class: "mod-name" }, Jf = { class: "mod-version" }, Qf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, em = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, tm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, nm = { class: "mod-org" }, om = {
  key: 0,
  class: "mod-desc"
}, im = { class: "mod-foot" }, sm = { class: "foot-stat" }, am = {
  key: 0,
  class: "foot-stat"
}, lm = ["title"], rm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, um = {
  key: 6,
  class: "km-empty"
}, dm = { class: "km-muted" }, cm = { class: "km-mono" }, pm = {
  key: 7,
  class: "km-empty"
}, fm = {
  key: 8,
  class: "km-empty"
}, mm = { class: "km-muted" }, bm = { class: "km-mono" }, hm = {
  key: 0,
  class: "km-installed"
}, vm = ["aria-expanded"], gm = { class: "km-sub" }, ym = {
  key: 0,
  class: "km-update-count"
}, km = {
  key: 1,
  class: "km-update-count"
}, wm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Sm = {
  key: 1,
  class: "inst-toolbar"
}, Cm = {
  key: 2,
  class: "inst-list"
}, Im = ["onClick"], _m = { class: "inst-icon" }, $m = { class: "km-grow km-min0" }, xm = { class: "km-row-tight" }, Om = { class: "inst-name" }, Lm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, zm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Am = {
  key: 2,
  class: "km-chip"
}, Mm = ["title"], Em = { class: "inst-id" }, Tm = {
  key: 0,
  class: "km-dim"
}, Pm = {
  key: 0,
  class: "inst-update-msg"
}, Rm = { class: "inst-ver" }, Dm = { class: "inst-migs" }, Vm = { class: "inst-actions" }, Bm = ["disabled", "aria-label", "onClick"], Fm = ["disabled", "aria-label", "onClick"], Um = ["title", "aria-label"], Hm = ["aria-label", "onClick"], jm = ["title", "aria-label"], Km = {
  key: 3,
  class: "km-empty inst-empty"
}, Nm = { class: "km-modal-body" }, qm = { class: "km-uninstall-target" }, Wm = { class: "km-mono" }, Gm = { class: "km-dim" }, Zm = {
  key: 0,
  class: "km-msg km-msg-err"
}, Ym = {
  key: 0,
  class: "km-code"
}, Xm = {
  key: 1,
  class: "km-mt"
}, Jm = {
  key: 1,
  class: "km-msg km-msg-info"
}, Qm = {
  key: 2,
  class: "km-running"
}, eb = {
  key: 3,
  class: "km-uninstall-preview"
}, tb = {
  key: 0,
  class: "km-msg"
}, nb = {
  key: 1,
  class: "km-preview-block"
}, ob = { class: "km-mono" }, ib = { class: "km-dim" }, sb = {
  key: 2,
  class: "km-preview-block"
}, ab = { class: "km-mono" }, lb = { class: "km-dim" }, rb = {
  key: 3,
  class: "km-preview-block"
}, ub = { class: "km-mono" }, db = { class: "km-dim" }, cb = {
  key: 4,
  class: "km-ledger"
}, pb = { class: "km-ledger-step" }, fb = { class: "km-grow" }, mb = { class: "km-chip" }, bb = {
  key: 0,
  class: "km-ledger-msg"
}, hb = {
  key: 5,
  class: "km-running"
}, vb = { class: "km-grow km-running-label" }, gb = { class: "km-dim" }, yb = /* @__PURE__ */ jt({
  __name: "modules",
  setup(e) {
    const t = ql(), {
      LABEL: o,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: l,
      accessDenied: p,
      statusBanner: h,
      hubConnected: v,
      hubStatus: k,
      hubToken: C,
      showTokenPanel: _,
      hubConnecting: S,
      hubError: E,
      hubOrgs: T,
      hubIdentity: j,
      hubTokenStored: A,
      hubTokenExpired: L,
      hubTokenIcon: F,
      hubTokenButtonLabel: U,
      hubExpiry: P,
      saveHubToken: d,
      clearHubToken: J,
      selected: f,
      selectedModule: y,
      detailReadme: $,
      detailLoading: ce,
      detailTab: H,
      detailVersions: te,
      envVars: q,
      requirements: G,
      detailGroups: ae,
      versionMeta: M,
      selectedCanUpdate: B,
      selectedUpdateDisabledReason: Z,
      selectedCanUninstall: ne,
      selectedIsPrivate: X,
      selectedUninstallBlockedReason: se,
      entryName: ve,
      entryDesc: he,
      entryIcon: Oe,
      openDetail: $e,
      closeDetail: Je,
      detailInstall: Tt,
      detailUpdate: He,
      detailUninstall: Kt,
      installed: vt,
      installedFilter: je,
      installedKindFilter: ct,
      installedTotal: ot,
      updateScanLoading: it,
      updateAllRunning: Ke,
      updateAllError: st,
      availableUpdates: Ce,
      installedLoading: Ne,
      installedError: gt,
      installedOpen: De,
      catalog: Pt,
      catalogLoading: I,
      catalogError: z,
      catalogInstalledTotal: R,
      visibleCatalogInstalled: Q,
      browseFilter: oe,
      sortBy: de,
      availableItems: pe,
      featured: Le,
      sortedItems: at,
      visibleInstalled: Ie,
      catalogItemFor: yt,
      installedAccent: kt,
      installedIcon: qe,
      installedIsRoot: ge,
      installedIsPrivate: wt,
      installedRole: St,
      installedUsedBy: we,
      installedCanUpdate: We,
      installedUpdateDisabledReason: pt,
      installedCanUninstall: Nt,
      installedUninstallDisabledReason: Rt,
      installedMigrationSummary: cn,
      updateInfoForDep: Qe,
      updateStatusLabel: qt,
      updateStatusIcon: Wt,
      updateStatusBusy: ze,
      scanInstalledUpdates: et,
      updateInstalledDependency: Ct,
      updateAllAvailable: It,
      refreshAll: Lt,
      installTarget: _e,
      closeInstallDialog: Gt,
      onInstallChanged: zt,
      openUpdateDialog: Dt,
      uninstallDialogOpen: lt,
      uninstallDep: rt,
      uninstallPolicy: Te,
      uninstallRunning: Pe,
      uninstallPreviewLoading: Ge,
      uninstallPreview: xe,
      uninstallExecution: _t,
      uninstallCode: Ze,
      uninstallError: Vt,
      uninstallRequiredBy: Bt,
      uninstallBlockedReason: Ve,
      uninstallActionBlockedReason: Ye,
      uninstallPhase: Zt,
      uninstallElapsedSec: Ft,
      openUninstallDialog: Yt,
      previewUninstall: $t,
      executionStepLabel: Xt,
      runUninstall: ut
    } = t, Ae = V(null), xt = Hi("keeperUpdateButtons");
    async function Jt() {
      Ie.value.some((Qt) => Qt.component === Ee) || (je.value = "", ct.value = "all"), De.value = !0, await ln(), xt.value?.[0]?.focus();
    }
    return (Qt, x) => (a(), u("div", ef, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: ie(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : b("", !0),
      n(l) ? (a(), u("div", tf, [
        m(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = O(" Loading modules… ", -1))
      ])) : n(p) ? (a(), u("div", nf, [
        r("div", of, [
          m(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", sf, [
        n(f) ? (a(), be(Hp, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", af, [
          m(Qp),
          r("section", null, [
            r("div", lf, [
              r("div", rf, [
                m(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Ne) || n(I),
                  onClick: n(Lt)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ne) || n(I) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(Ne) || n(I)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = O(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(it) || n(Ke) || n(Ne) || n(ot) === 0,
                  onClick: n(et)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(it) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(it) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(le), {
                  size: "small",
                  disabled: n(Ke) || n(it) || n(Ce).length === 0,
                  onClick: n(It)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ke) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Ke) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = O(" Update all ", -1)),
                    n(Ce).length ? (a(), u("span", uf, c(n(Ce).length), 1)) : b("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Xe(r("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (g) => At(oe) ? oe.value = g : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [En, n(oe)]
                ]),
                m(n(Tn), {
                  modelValue: n(de),
                  "onUpdate:modelValue": x[1] || (x[1] = (g) => At(de) ? de.value = g : null),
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
                r("div", {
                  ref_key: "anchorEl",
                  ref: Ae,
                  class: "km-hub-auth"
                }, [
                  m(n(le), {
                    size: "small",
                    severity: n(v) ? "secondary" : n(L) ? "warn" : void 0,
                    outlined: n(v) || n(L),
                    disabled: n(S),
                    onClick: x[2] || (x[2] = (g) => _.value = !n(_))
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: n(F),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      O(" " + c(n(U)) + " ", 1),
                      m(n(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  m(fi, {
                    open: n(_),
                    "onUpdate:open": x[5] || (x[5] = (g) => At(_) ? _.value = g : null),
                    anchor: Ae.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      r("div", df, [
                        x[21] || (x[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(A) ? (a(), u("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(L) && "is-expired"])
                        }, [
                          r("div", cf, [
                            m(n(w), {
                              icon: n(L) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ie(["km-i-sm", n(L) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              O(c(n(L) ? "Token expired" : "Token active"), 1),
                              n(j) ? (a(), u(Y, { key: 0 }, [
                                x[18] || (x[18] = O(" — ", -1)),
                                r("strong", null, c(n(j)), 1)
                              ], 64)) : b("", !0)
                            ])
                          ]),
                          n(k)?.registry ? (a(), u("div", pf, c(n(k).registry), 1)) : b("", !0),
                          n(P) ? (a(), u("div", ff, "Expires " + c(n(P)), 1)) : b("", !0),
                          n(T).length ? (a(), u("div", mf, [
                            x[19] || (x[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Y, null, ue(n(T), (g) => (a(), u("div", {
                              key: g.id || g.name,
                              class: "km-hub-auth-org"
                            }, [
                              m(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", bf, c(g.display_name || g.name), 1),
                              g.role ? (a(), u("span", hf, c(g.role), 1)) : b("", !0)
                            ]))), 128))
                          ])) : b("", !0)
                        ], 2)) : b("", !0),
                        r("p", vf, [
                          O(c(n(A) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(A) ? (a(), u(Y, { key: 0 }, [
                            O("create a new one")
                          ], 64)) : b("", !0),
                          r("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(A) ? "↗" : "Create one →"), 9, gf)
                        ]),
                        Xe(r("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (g) => At(C) ? C.value = g : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = ji(
                            //@ts-ignore
                            (...g) => n(d) && n(d)(...g),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [En, n(C)]
                        ]),
                        r("div", yf, [
                          m(n(le), {
                            size: "small",
                            disabled: n(S),
                            onClick: n(d)
                          }, {
                            default: ee(() => [
                              m(n(w), {
                                icon: n(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ie(["km-i", n(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              O(" " + c(n(S) ? "Saving…" : n(A) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(A) ? (a(), be(n(le), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(J)
                          }, {
                            default: ee(() => [
                              m(n(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              x[20] || (x[20] = O(" Clear ", -1))
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : b("", !0)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["open", "anchor"])
                ], 512)
              ])
            ]),
            n(st) ? (a(), u("div", kf, [
              O(c(n(st).message) + " ", 1),
              n(st).code ? (a(), u("code", wf, "(" + c(n(st).code) + ")", 1)) : b("", !0),
              n(st).keeperFirst && n(Ce).some((g) => g.component === n(Ee) && n(Qe)(g)?.status === "available") ? (a(), be(n(le), {
                key: 1,
                class: "km-mt",
                size: "small",
                severity: "secondary",
                outlined: "",
                disabled: n(Ke),
                onClick: Jt
              }, {
                default: ee(() => [...x[22] || (x[22] = [
                  O("Update Keeper first", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])) : b("", !0)
            ])) : b("", !0),
            n(E) ? (a(), u("div", Sf, c(n(E)), 1)) : b("", !0),
            !n(v) && n(L) ? (a(), u("div", Cf, "Your Wippy Hub token is expired.")) : b("", !0),
            n(z) ? (a(), u("div", If, c(n(z)), 1)) : b("", !0),
            n(I) || n(Ne) ? (a(), u("div", _f, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[23] || (x[23] = O(" Loading modules… ", -1))
            ])) : n(pe).length > 0 ? (a(), u(Y, { key: 5 }, [
              n(Le).length ? (a(), u("div", $f, [
                r("div", xf, [
                  m(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[24] || (x[24] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[25] || (x[25] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", Of, [
                  (a(!0), u(Y, null, ue(n(Le), (g) => (a(), u("button", {
                    key: "f" + n(Hn)(g),
                    class: "feat-card",
                    style: Ht({ "--accent": n(kn)(g) }),
                    onClick: (tt) => n($e)(g)
                  }, [
                    x[27] || (x[27] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", zf, [
                      m(n(w), {
                        icon: n(un)(g),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Af, [
                      r("span", Mf, [
                        r("span", Ef, c(n(rn)(g)), 1),
                        n(hn)(g) ? (a(), u("span", Tf, "app")) : b("", !0),
                        n(yn)(g) ? (a(), u("span", Pf, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[26] || (x[26] = O(" private", -1))
                        ])) : b("", !0),
                        g.deprecated ? (a(), u("span", Rf, "deprecated")) : b("", !0)
                      ]),
                      r("span", Df, c(n(Vn)(g)), 1),
                      g.description ? (a(), u("span", Vf, c(g.description), 1)) : b("", !0),
                      r("span", Bf, [
                        r("span", Ff, [
                          m(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.latest_version || "?"), 1)
                        ]),
                        r("span", Uf, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(wn)(g.total_downloads)), 1)
                        ]),
                        g.license ? (a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: g.license
                        }, [
                          m(n(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(jn)(g.license)), 1)
                        ], 8, Hf)) : b("", !0)
                      ])
                    ])
                  ], 12, Lf))), 128))
                ])
              ])) : b("", !0),
              r("div", {
                class: ie(n(Le).length ? "km-mt-sm" : "")
              }, [
                r("div", jf, [
                  m(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Kf, c(n(Le).length ? "All modules" : "Available"), 1),
                  r("span", Nf, c(n(pe).length) + " available", 1)
                ]),
                r("div", qf, [
                  (a(!0), u(Y, null, ue(n(at), (g) => (a(), u("button", {
                    key: n(Hn)(g),
                    class: "mod-card",
                    style: Ht({ "--accent": n(kn)(g) }),
                    onClick: (tt) => n($e)(g)
                  }, [
                    r("span", Gf, [
                      m(n(w), {
                        icon: n(un)(g),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Zf, [
                      r("span", Yf, [
                        r("span", Xf, c(n(rn)(g)), 1),
                        r("span", Jf, c(g.latest_version || "—"), 1),
                        n(hn)(g) ? (a(), u("span", Qf, "app")) : b("", !0),
                        n(yn)(g) ? (a(), u("span", em, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[28] || (x[28] = O(" private", -1))
                        ])) : b("", !0),
                        g.deprecated ? (a(), u("span", tm, "deprecated")) : b("", !0)
                      ]),
                      r("span", nm, c(n(Vn)(g)), 1),
                      g.description ? (a(), u("span", om, c(g.description), 1)) : b("", !0),
                      r("span", im, [
                        r("span", sm, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(wn)(g.total_downloads)), 1)
                        ]),
                        g.favorites_count ? (a(), u("span", am, [
                          m(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.favorites_count), 1)
                        ])) : b("", !0),
                        g.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: g.license
                        }, c(n(jn)(g.license)), 9, lm)) : b("", !0),
                        g.update_time ? (a(), u("span", rm, c(n(Kn)(g.update_time, { maxUnit: "year" })), 1)) : b("", !0)
                      ])
                    ])
                  ], 12, Wf))), 128))
                ])
              ], 2)
            ], 64)) : !n(z) && n(Pt).length === 0 ? (a(), u("div", um, [
              m(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", dm, [
                x[29] || (x[29] = O(" No modules tagged ", -1)),
                r("code", cm, c(n(o)), 1),
                x[30] || (x[30] = O(" are published yet. ", -1))
              ])
            ])) : !n(z) && n(oe) ? (a(), u("div", pm, [...x[31] || (x[31] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(z) ? b("", !0) : (a(), u("div", fm, [
              m(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", mm, [
                x[32] || (x[32] = O(" All ", -1)),
                r("code", bm, c(n(o)), 1),
                x[33] || (x[33] = O(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(vt).length > 0 || n(gt) ? (a(), u("section", hm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": n(De),
              onClick: x[6] || (x[6] = (g) => De.value = !n(De))
            }, [
              m(n(w), {
                icon: n(De) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[34] || (x[34] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", gm, [
                O(c(n(Ie).length), 1),
                n(Ie).length !== n(ot) ? (a(), u(Y, { key: 0 }, [
                  O(" of " + c(n(ot)), 1)
                ], 64)) : b("", !0),
                O(" module" + c(n(Ie).length === 1 ? "" : "s"), 1)
              ]),
              n(R) > 0 && n(R) !== n(ot) ? (a(), u("span", ym, c(n(Q)) + " of " + c(n(R)) + " hub module" + c(n(R) === 1 ? "" : "s"), 1)) : b("", !0),
              n(Ce).length ? (a(), u("span", km, c(n(Ce).length) + " update" + c(n(Ce).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, vm),
            n(De) ? (a(), u(Y, { key: 0 }, [
              n(gt) ? (a(), u("div", wm, c(n(gt)), 1)) : b("", !0),
              n(vt).length > 0 ? (a(), u("div", Sm, [
                Xe(r("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (g) => At(je) ? je.value = g : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [En, n(je)]
                ]),
                m(n(Tn), {
                  modelValue: n(ct),
                  "onUpdate:modelValue": x[8] || (x[8] = (g) => At(ct) ? ct.value = g : null),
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
              n(Ie).length > 0 ? (a(), u("div", Cm, [
                (a(!0), u(Y, null, ue(n(Ie), (g) => (a(), u("button", {
                  key: g.id,
                  class: "inst-row",
                  style: Ht({ "--accent": n(kt)(g) }),
                  onClick: (tt) => n($e)(g)
                }, [
                  x[36] || (x[36] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", _m, [
                    m(n(w), {
                      icon: n(qe)(g),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", $m, [
                    r("div", xm, [
                      r("span", Om, c(g.component), 1),
                      n(hn)(n(yt)(g.component)) ? (a(), u("span", Lm, "app")) : b("", !0),
                      r("span", {
                        class: ie(n(ge)(g) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(St)(g)), 3),
                      n(wt)(g) ? (a(), u("span", zm, [
                        m(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[35] || (x[35] = O(" private", -1))
                      ])) : b("", !0),
                      g.source ? (a(), u("span", Am, c(g.source), 1)) : b("", !0),
                      n(Qe)(g) && n(Qe)(g)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ie(["inst-update", n(Qe)(g)?.status]),
                        title: n(Qe)(g)?.message || ""
                      }, [
                        m(n(w), {
                          icon: n(Wt)(g),
                          class: ie(["km-i-xs", n(ze)(g) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(qt)(g)), 1)
                      ], 10, Mm)) : b("", !0)
                    ]),
                    r("div", Em, [
                      O(c(g.id) + " ", 1),
                      n(we)(g) ? (a(), u("span", Tm, " · " + c(n(we)(g)), 1)) : b("", !0)
                    ]),
                    n(Qe)(g)?.message ? (a(), u("div", Pm, c(n(Qe)(g)?.message), 1)) : b("", !0)
                  ]),
                  r("span", Rm, c(n(bt)(g)), 1),
                  r("span", Dm, c(n(cn)(g)), 1),
                  r("div", Vm, [
                    n(Qe)(g)?.status === "available" || n(ze)(g) ? (a(), u("button", {
                      key: 0,
                      ref_for: !0,
                      ref: g.component === n(Ee) ? "keeperUpdateButtons" : void 0,
                      class: "km-icon-btn",
                      disabled: n(ze)(g) || n(Ke),
                      "aria-label": `Update ${g.component}`,
                      onClick: Mn((tt) => n(Ct)(g), ["stop"])
                    }, [
                      m(n(w), {
                        icon: n(Wt)(g),
                        class: ie(["km-i", n(ze)(g) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Bm)) : n(We)(g) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Ke),
                      "aria-label": `Open update planner for ${g.component}`,
                      onClick: Mn((tt) => n(Dt)(g), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Fm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(pt)(g),
                      "aria-label": `Cannot update ${g.component}: ${n(pt)(g)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Um)),
                    n(Nt)(g) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${g.component}`,
                      onClick: Mn((tt) => n(Yt)(g), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Hm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Rt)(g),
                      "aria-label": `Cannot uninstall ${g.component}: ${n(Rt)(g)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, jm))
                  ]),
                  m(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Im))), 128))
              ])) : n(vt).length > 0 ? (a(), u("div", Km, [
                m(n(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                x[37] || (x[37] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : b("", !0)
            ], 64)) : b("", !0)
          ])) : b("", !0)
        ]))
      ])),
      n(_e) ? (a(), be(lc, {
        key: 4,
        open: !0,
        mode: n(_e).mode,
        component: n(_e).component,
        version: n(_e).version,
        "current-id": n(_e).currentId,
        "catalog-item": n(_e).catalogItem,
        "installed-dep": n(_e).installedDep,
        onClose: n(Gt),
        onChanged: n(zt)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      m(n(ni), {
        visible: n(lt),
        "onUpdate:visible": x[11] || (x[11] = (g) => At(lt) ? lt.value = g : null),
        modal: "",
        closable: !n(Pe),
        "dismissable-mask": !n(Pe),
        "close-on-escape": !n(Pe),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...x[38] || (x[38] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          m(n(le), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(Pe),
            onClick: x[10] || (x[10] = (g) => lt.value = !1)
          }, {
            default: ee(() => [...x[51] || (x[51] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          m(n(le), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(Pe) || n(Ge),
            onClick: n($t)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(Ge) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(Ge) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          m(n(le), {
            size: "small",
            severity: "danger",
            disabled: !!n(Ye),
            title: n(Ye) || void 0,
            onClick: n(ut)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(Pe) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(Pe) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[53] || (x[53] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          r("div", Nm, [
            r("p", qm, [
              x[39] || (x[39] = O(" Uninstall ", -1)),
              r("code", Wm, c(n(rt)?.component), 1),
              r("span", Gm, "(" + c(n(rt)?.id) + ")", 1)
            ]),
            r("div", null, [
              x[40] || (x[40] = r("label", { class: "km-label" }, "Migration policy", -1)),
              m(n(Tn), {
                modelValue: n(Te),
                "onUpdate:modelValue": x[9] || (x[9] = (g) => At(Te) ? Te.value = g : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              x[41] || (x[41] = r("p", { class: "km-req-desc" }, [
                O("Default "),
                r("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(Vt) ? (a(), u("div", Zm, [
              n(Ze) ? (a(), u("span", Ym, c(n(Ze)), 1)) : b("", !0),
              O(c(n(Vt)) + " ", 1),
              n(Bt).length ? (a(), u("div", Xm, "required by: " + c(n(Bt).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            n(Ve) ? (a(), u("div", Jm, [
              x[42] || (x[42] = r("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(n(Ve)), 1)
            ])) : b("", !0),
            n(Ge) ? (a(), u("div", Qm, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[43] || (x[43] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(xe) ? (a(), u("div", eb, [
              n(xe).warnings?.length ? (a(), u("div", tb, [
                (a(!0), u(Y, null, ue(n(xe).warnings, (g) => (a(), u("div", { key: g }, c(g), 1))), 128))
              ])) : b("", !0),
              n(xe).removed?.length ? (a(), u("div", nb, [
                x[45] || (x[45] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Y, null, ue(n(xe).removed, (g) => (a(), u("div", {
                  key: g.name || g.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", ob, c(g.name || g.component), 1),
                  x[44] || (x[44] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", ib, c(g.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n(xe).kept?.length ? (a(), u("div", sb, [
                x[47] || (x[47] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Y, null, ue(n(xe).kept, (g) => (a(), u("div", {
                  key: g.name || g.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ab, c(g.name || g.component), 1),
                  x[46] || (x[46] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", lb, c(g.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n(xe).kept_under_uncertainty?.length ? (a(), u("div", rb, [
                x[49] || (x[49] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Y, null, ue(n(xe).kept_under_uncertainty, (g) => (a(), u("div", {
                  key: g.name || g.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ub, c(g.name || g.component), 1),
                  x[48] || (x[48] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", db, c(g.reason || g.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            n(_t).length ? (a(), u("div", cb, [
              x[50] || (x[50] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, ue(n(_t), (g, tt) => (a(), u("div", {
                key: `${g.step}-${tt}`,
                class: ie(["km-ledger-row", g.status === "failed" || g.status === "rollback_failed" ? "km-ledger-bad" : g.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", pb, c(tt + 1), 1),
                r("span", fb, c(n(Xt)(g)), 1),
                r("span", mb, c(g.status), 1),
                g.message ? (a(), u("span", bb, c(g.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            n(Pe) ? (a(), u("div", hb, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", vb, c(n(Zt)), 1),
              r("span", gb, c(n(Ft)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), $b = {
  rootComponent: yb,
  plugins: [Di]
};
export {
  $b as mountConfig
};
//# sourceMappingURL=lazy-mount-BTr2QhBb.js.map
