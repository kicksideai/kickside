import { s as Mt, B as $t, a as Ho, b as tn, c as ln, f as pt, R as co, L as jo, d as Ee, v as en, e as gi, U as yi, I as go, g as ki, r as No, h as wi, i as Ko, j as qo, C as Si, k as Ci, S as Wo, _ as Ii, x as nn, m as _i, z as Go, n as Pn, o as un, T as dn, F as $i, M as yo, p as xi, q as Oi, Y as Li, t as zi, u as Ai, D as Mi, O as Ei, $ as Ti, J as Pi, w as Qt, y as Di, P as Ri } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as W, createElementVNode as r, renderSlot as re, createTextVNode as O, toDisplayString as c, resolveComponent as ze, resolveDirective as po, withDirectives as We, createBlock as be, resolveDynamicComponent as bn, withCtx as ee, createCommentVNode as b, normalizeClass as ie, computed as N, createVNode as m, Transition as Zo, Fragment as Y, renderList as ue, normalizeProps as Vi, createSlots as Bi, withModifiers as zn, defineComponent as Ht, ref as V, watch as Qe, nextTick as hn, onBeforeUnmount as fo, normalizeStyle as Ut, onUnmounted as mo, onMounted as jn, unref as n, useId as Fi, vModelText as An, vShow as cn, vModelCheckbox as Ui, isRef as zt, withKeys as Hi } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as ji, m as vn, r as ft, a as Dn, b as sn, c as Rn, K as At, d as ko, e as Te, f as Yn, p as Vn, g as on, i as Bn, h as wo, j as So, k as Ni, l as Fn, n as Ki, o as qi, q as Wi, t as Gi, u as Zi, v as Yo, w as an, x as gn, y as bo, z as Yi, A as Ln, B as me, C as Xi, D as Ji, E as Qi, F as es, G as ts, H as fn, I as yn, J as Un, L as mn } from "./requiredSetup-C_TW_Maw.js";
import { api as Nn, loadByTagName as Xo, host as Jo, on as ns } from "@wippy-fe/proxy";
var Kn = {
  name: "SpinnerIcon",
  extends: Mt
};
function os(e) {
  return ls(e) || as(e) || ss(e) || is();
}
function is() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ss(e, t) {
  if (e) {
    if (typeof e == "string") return Xn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Xn(e, t) : void 0;
  }
}
function as(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ls(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function rs(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), os(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Kn.render = rs;
var us = `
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
`, ds = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": tn(o.value) && String(o.value).length === 1,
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
}, cs = $t.extend({
  name: "badge",
  style: us,
  classes: ds
}), ps = {
  name: "BaseBadge",
  extends: ln,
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
  style: cs,
  provide: function() {
    return {
      $pcBadge: this,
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
function Co(e, t, o) {
  return (t = fs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function fs(e) {
  var t = ms(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function ms(e, t) {
  if (kn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Qo = {
  name: "Badge",
  extends: ps,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return pt(Co(Co({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, bs = ["data-p"];
function hs(e, t, o, s, i, l) {
  return a(), u("span", W({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [re(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, bs);
}
Qo.render = hs;
var vs = `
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
function wn(e) {
  "@babel/helpers - typeof";
  return wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wn(e);
}
function ct(e, t, o) {
  return (t = gs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function gs(e) {
  var t = ys(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function ys(e, t) {
  if (wn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ks = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", ct(ct(ct(ct(ct(ct(ct(ct(ct({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", ct({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, ws = $t.extend({
  name: "button",
  style: vs,
  classes: ks
}), Ss = {
  name: "BaseButton",
  extends: ln,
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
  style: ws,
  provide: function() {
    return {
      $pcButton: this,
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
function Re(e, t, o) {
  return (t = Cs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Cs(e) {
  var t = Is(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Is(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var le = {
  name: "Button",
  extends: Ss,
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
      return pt(Re(Re(Re(Re(Re(Re(Re(Re(Re(Re({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return pt(Re(Re({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return pt(Re(Re({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Kn,
    Badge: Qo
  },
  directives: {
    ripple: co
  }
}, _s = ["data-p"], $s = ["data-p"];
function xs(e, t, o, s, i, l) {
  var p = ze("SpinnerIcon"), h = ze("Badge"), v = po("ripple");
  return e.asChild ? re(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : We((a(), be(bn(e.as), W({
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
          }, e.ptm("icon")), null, 16, _s)) : b("", !0)];
        }), e.label ? (a(), u("span", W({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, $s)) : b("", !0), e.badge ? (a(), be(h, {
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
le.render = xs;
var ho = {
  name: "TimesIcon",
  extends: Mt
};
function Os(e) {
  return Ms(e) || As(e) || zs(e) || Ls();
}
function Ls() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function zs(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Jn(e, t) : void 0;
  }
}
function As(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ms(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Es(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Os(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ho.render = Es;
var ei = {
  name: "WindowMaximizeIcon",
  extends: Mt
};
function Ts(e) {
  return Vs(e) || Rs(e) || Ds(e) || Ps();
}
function Ps() {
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
function Rs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Vs(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Bs(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ts(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ei.render = Bs;
var ti = {
  name: "WindowMinimizeIcon",
  extends: Mt
};
function Fs(e) {
  return Ns(e) || js(e) || Hs(e) || Us();
}
function Us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Hs(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function js(e) {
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
function Ks(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Fs(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ti.render = Ks;
var qs = $t.extend({
  name: "focustrap-directive"
}), Ws = gi.extend({
  style: qs
});
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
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
      Gs(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Io(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Gs(e, t, o) {
  return (t = Zs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Zs(e) {
  var t = Ys(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Ys(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Xs = Ws.extend("focustrap", {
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
              var S = go(_) ? go(_, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? _ : en(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : en(_);
              return tn(S) ? S : _.nextSibling && k(_.nextSibling);
            };
            Ee(k(v.nextSibling));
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
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, p = s.firstFocusableSelector, h = p === void 0 ? "" : p, v = s.autoFocus, k = v === void 0 ? !1 : v, C = en(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !C && (C = en(t, this.getComputedSelector(h))), Ee(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? en(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ee(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? jo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ee(l);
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
      }, S = _(this.onFirstHiddenElementFocus), M = _(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = M, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), M.$_pfocustrap_firsthiddenfocusableelement = S, M.$_pfocustrap_focusableselector = C, M.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(M);
    }
  }
});
function $o() {
  wi({
    variableName: No("scrollbar.width").name
  });
}
function xo() {
  ki({
    variableName: No("scrollbar.width").name
  });
}
var Js = `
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
`, Qs = {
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
}, ea = {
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
}, ta = $t.extend({
  name: "dialog",
  style: Js,
  classes: ea,
  inlineStyles: Qs
}), na = {
  name: "BaseDialog",
  extends: ln,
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
  style: ta,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ni = {
  name: "Dialog",
  extends: na,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && nn.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && nn.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && _i(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ee(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && nn.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Ee(o, {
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
          var s = qo(t.container), i = Si(t.container), l = o.pageX - t.lastPageX, p = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + l, k = h.top + p, C = Ci(), _ = getComputedStyle(t.container), S = parseFloat(_.marginLeft), M = parseFloat(_.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < C.width && (t.lastPageX = o.pageX, t.container.style.left = v - S + "px"), k >= t.minY && k + i < C.height && (t.lastPageY = o.pageY, t.container.style.top = k - M + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - S + "px", t.lastPageY = o.pageY, t.container.style.top = k - M + "px");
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
      return pt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: co,
    focustrap: Xs
  },
  components: {
    Button: le,
    Portal: Ko,
    WindowMinimizeIcon: ti,
    WindowMaximizeIcon: ei,
    TimesIcon: ho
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
      oa(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Oo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function oa(e, t, o) {
  return (t = ia(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ia(e) {
  var t = sa(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function sa(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var aa = ["data-p"], la = ["aria-labelledby", "aria-modal", "data-p"], ra = ["id"], ua = ["data-p"];
function da(e, t, o, s, i, l) {
  var p = ze("Button"), h = ze("Portal"), v = po("focustrap");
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
          return [e.visible ? We((a(), u("div", W({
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
            }, e.ptm("title")), c(e.header), 17, ra)) : b("", !0)];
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
                  return [(a(), be(bn(l.maximizeIconComponent), W({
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
                  return [(a(), be(bn(e.closeIcon ? "span" : "TimesIcon"), W({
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
          }, Lo(Lo({}, e.contentProps), e.ptm("content"))), [re(e.$slots, "default")], 16, ua), e.footer || e.$slots.footer ? (a(), u("div", W({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [re(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, la)), [[v, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, aa)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ni.render = da;
var oi = {
  name: "BlankIcon",
  extends: Mt
};
function ca(e) {
  return ba(e) || ma(e) || fa(e) || pa();
}
function pa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fa(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function ma(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ba(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ha(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ca(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
oi.render = ha;
var ii = {
  name: "CheckIcon",
  extends: Mt
};
function va(e) {
  return wa(e) || ka(e) || ya(e) || ga();
}
function ga() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ya(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function ka(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function wa(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Sa(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), va(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = Sa;
var si = {
  name: "ChevronDownIcon",
  extends: Mt
};
function Ca(e) {
  return xa(e) || $a(e) || _a(e) || Ia();
}
function Ia() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _a(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function $a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xa(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Oa(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ca(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Oa;
var ai = {
  name: "SearchIcon",
  extends: Mt
};
function La(e) {
  return Ea(e) || Ma(e) || Aa(e) || za();
}
function za() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Aa(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
  }
}
function Ma(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ea(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ta(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), La(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ai.render = Ta;
var Pa = `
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
}, Ra = $t.extend({
  name: "iconfield",
  style: Pa,
  classes: Da
}), Va = {
  name: "BaseIconField",
  extends: ln,
  style: Ra,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, li = {
  name: "IconField",
  extends: Va,
  inheritAttrs: !1
};
function Ba(e, t, o, s, i, l) {
  return a(), u("div", W({
    class: e.cx("root")
  }, e.ptmi("root")), [re(e.$slots, "default")], 16);
}
li.render = Ba;
var Fa = {
  root: "p-inputicon"
}, Ua = $t.extend({
  name: "inputicon",
  classes: Fa
}), Ha = {
  name: "BaseInputIcon",
  extends: ln,
  style: Ua,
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
  extends: Ha,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function ja(e, t, o, s, i, l) {
  return a(), u("span", W({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [re(e.$slots, "default")], 16);
}
ri.render = ja;
var ui = {
  name: "BaseInput",
  extends: ji,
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
`, Ka = {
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
}, qa = $t.extend({
  name: "inputtext",
  style: Na,
  classes: Ka
}), Wa = {
  name: "BaseInputText",
  extends: ui,
  style: qa,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function Ga(e, t, o) {
  return (t = Za(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Za(e) {
  var t = Ya(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Ya(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var di = {
  name: "InputText",
  extends: Wa,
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
      return pt(Ga({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Xa = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ja(e, t, o, s, i, l) {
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
  }, l.attrs), null, 16, Xa);
}
di.render = Ja;
var Qa = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, el = `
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
`, zo = $t.extend({
  name: "virtualscroller",
  css: el,
  style: Qa
}), tl = {
  name: "BaseVirtualScroller",
  extends: ln,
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
function $n(e) {
  "@babel/helpers - typeof";
  return $n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $n(e);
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
function pn(e) {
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
  return (t = nl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function nl(e) {
  var t = ol(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function ol(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pi = {
  name: "VirtualScroller",
  extends: tl,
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
      Pn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = un(this.element), this.defaultHeight = dn(this.element), this.defaultContentWidth = un(this.content), this.defaultContentHeight = dn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, _ = v.scrollLeft, S = _ === void 0 ? 0 : _, M = this.calculateNumItems(), E = M.numToleratedItems, j = this.getContentPosition(), A = this.itemSize, L = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 ? arguments[1] : void 0;
          return g <= $ ? 0 : g;
        }, B = function(g, $, ce) {
          return g * $ + ce;
        }, U = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: $,
            behavior: s
          });
        }, P = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, J = !1;
        i ? (P = {
          rows: L(t[0], E[0]),
          cols: L(t[1], E[1])
        }, U(B(P.cols, A[1], j.left), B(P.rows, A[0], j.top)), J = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = P.rows !== h.rows || P.cols !== h.cols) : (P = L(t, E), l ? U(B(P, A, j.left), C) : U(S, B(P, A, j.top)), J = this.lastScrollPos !== (l ? S : C), d = P !== h), this.isRangeChanged = d, J && (this.first = P);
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
            var L = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: L,
              top: B,
              behavior: i
            });
          }, S = o === "to-start", M = o === "to-end";
          if (S) {
            if (l)
              C.first.rows - k.rows > t[0] ? _(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && _((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var E = (C.first - 1) * this.itemSize;
              p ? _(E, 0) : _(0, E);
            }
          } else if (M) {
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, M) {
        return Math.ceil(S / (M || S));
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
        var M = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + _ + (C < S ? 2 : 3) * S, M);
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
          var l = [un(t.element), dn(t.element)], p = l[0], h = l[1];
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
          return t.spacerStyle = pn(pn({}, t.spacerStyle), ci({}, "".concat(v), (k || []).length * C + _ + "px"));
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
          return o.contentStyle = pn(pn({}, o.contentStyle), {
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
      }, k = function(H, te, q, G, ae, T) {
        return H <= ae ? ae : T ? q - G - ae : te + ae - 1;
      }, C = function(H, te, q, G, ae, T, F, Z) {
        if (H <= T) return 0;
        var ne = Math.max(0, F ? H < te ? q : H - T : H > te ? q : H - 2 * T), X = o.getLast(ne, Z);
        return ne > X ? X - ae : ne;
      }, _ = function(H, te, q, G, ae, T) {
        var F = te + G + 2 * ae;
        return H >= ae && (F += ae + 1), o.getLast(F, T);
      }, S = h(s.scrollTop, p.top), M = h(s.scrollLeft, p.left), E = i ? {
        rows: 0,
        cols: 0
      } : 0, j = this.last, A = !1, L = this.lastScrollPos;
      if (i) {
        var B = this.lastScrollPos.top <= S, U = this.lastScrollPos.left <= M;
        if (!this.appendOnly || this.appendOnly && (B || U)) {
          var P = {
            rows: v(S, this.itemSize[0]),
            cols: v(M, this.itemSize[1])
          }, d = {
            rows: k(P.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], B),
            cols: k(P.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], U)
          };
          E = {
            rows: C(P.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], B),
            cols: C(P.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], U, !0)
          }, j = {
            rows: _(P.rows, E.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: _(P.cols, E.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, A = E.rows !== this.first.rows || j.rows !== this.last.rows || E.cols !== this.first.cols || j.cols !== this.last.cols || this.isRangeChanged, L = {
            top: S,
            left: M
          };
        }
      } else {
        var J = l ? M : S, f = this.lastScrollPos <= J;
        if (!this.appendOnly || this.appendOnly && f) {
          var g = v(J, this.itemSize), $ = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f);
          E = C(g, $, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f), j = _(g, E, this.last, this.numItemsInViewport, this.d_numToleratedItems), A = E !== this.first || j !== this.last || this.isRangeChanged, L = J;
        }
      }
      return {
        first: E,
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
        if (Pn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [un(t.element), dn(t.element)], p = l[0], h = l[1], v = p !== t.defaultWidth, k = h !== t.defaultHeight, C = o ? v || k : i ? v : s ? k : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = h, t.defaultContentWidth = un(t.content), t.defaultContentHeight = dn(t.content), t.init());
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
      return pn({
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
    SpinnerIcon: Kn
  }
}, il = ["tabindex"];
function sl(e, t, o, s, i, l) {
  var p = ze("SpinnerIcon");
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
  })], 16)) : b("", !0)], 16, il));
}
pi.render = sl;
var al = `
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
`, ll = {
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
}, rl = $t.extend({
  name: "select",
  style: al,
  classes: ll
}), ul = {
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
  style: rl,
  provide: function() {
    return {
      $pcSelect: this,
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
function dl(e) {
  return ml(e) || fl(e) || pl(e) || cl();
}
function cl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pl(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? so(e, t) : void 0;
  }
}
function fl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ml(e) {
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
      Ft(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Mo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Ft(e, t, o) {
  return (t = bl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function bl(e) {
  var t = hl(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function hl(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Mn = {
  name: "Select",
  extends: ul,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (nn.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Qt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Qt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? Qt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? Qt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Qt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Qt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var o = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return o.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ee(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Ee(o.$refs.focusInput);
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
            o.$refs.filterInput && Ee(o.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var o = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, o);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && tn(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? en(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? jo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(o);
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (Ee(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      nn.set("overlay", t, this.$primevue.config.zIndex.overlay), Wo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && Ee(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Ee(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      nn.clear(t);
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
        o && Pn(o) && (this.labelClickListener = function() {
          Ee(t.$refs.focusInput);
        }, o.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Pn(t) && t.removeEventListener("click", this.labelClickListener);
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
      return tn(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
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
      return tn(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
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
            v.length > 0 && l.push(Eo(Eo({}, p), {}, Ft({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", dl(v))));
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
      return tn(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return pt(Ft({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return pt(Ft(Ft({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return pt(Ft({}, this.size, this.size));
    },
    overlayDataP: function() {
      return pt(Ft({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: co
  },
  components: {
    InputText: di,
    VirtualScroller: pi,
    Portal: Ko,
    InputIcon: ri,
    IconField: li,
    TimesIcon: ho,
    ChevronDownIcon: si,
    SpinnerIcon: Kn,
    SearchIcon: ai,
    CheckIcon: ii,
    BlankIcon: oi
  }
}, vl = ["id", "data-p"], gl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], yl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], kl = ["data-p"], wl = ["id"], Sl = ["id"], Cl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Il(e, t, o, s, i, l) {
  var p = ze("SpinnerIcon"), h = ze("InputText"), v = ze("SearchIcon"), k = ze("InputIcon"), C = ze("IconField"), _ = ze("CheckIcon"), S = ze("BlankIcon"), M = ze("VirtualScroller"), E = ze("Portal"), j = po("ripple");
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
  }, e.ptm("label")), null, 16, gl)) : (a(), u("span", W({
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
  })], 16, yl)), l.isClearIconVisible ? re(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), be(bn(e.clearIcon ? "i" : "TimesIcon"), W({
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
    return [(a(), be(bn(e.dropdownIcon ? "span" : "ChevronDownIcon"), W({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), m(E, {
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
          }, e.ptm("listContainer")), [m(M, W({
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
              var L = A.styleClass, B = A.contentRef, U = A.items, P = A.getItemOptions, d = A.contentStyle, J = A.itemSize;
              return [r("ul", W({
                ref: function(g) {
                  return l.listRef(g, B);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), L],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, ue(U, function(f, g) {
                return a(), u(Y, {
                  key: l.getOptionRenderKey(f, l.getOptionIndex(g, P))
                }, [l.isOptionGroup(f) ? (a(), u("li", W({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(g, P),
                  style: {
                    height: J ? J + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [re(e.$slots, "optiongroup", {
                  option: f.optionGroup,
                  index: l.getOptionIndex(g, P)
                }, function() {
                  return [r("span", W({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(f.optionGroup)), 17)];
                })], 16, Sl)) : We((a(), u("li", W({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(g, P),
                  class: e.cx("option", {
                    option: f,
                    focusedOption: l.getOptionIndex(g, P)
                  }),
                  style: {
                    height: J ? J + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(f),
                  "aria-selected": l.isSelected(f),
                  "aria-disabled": l.isOptionDisabled(f),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(g, P)),
                  onMousedown: function(ce) {
                    return l.onOptionSelect(ce, f);
                  },
                  onMousemove: function(ce) {
                    return l.onOptionMouseMove(ce, l.getOptionIndex(g, P));
                  },
                  onClick: t[8] || (t[8] = zn(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(f),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(g, P),
                  "data-p-disabled": l.isOptionDisabled(f)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(f, P, g, "option")), [e.checkmark ? (a(), u(Y, {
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
                  index: l.getOptionIndex(g, P)
                }, function() {
                  return [r("span", W({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(f)), 17)];
                })], 16, Cl)), [[j]])], 64);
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
              })], 16)) : b("", !0)], 16, wl)];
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
          }), null, 16)], 16, kl)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, vl);
}
Mn.render = Il;
const _l = 2e3;
function To(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), l), h = e.align === "right" ? e.anchor.right - p : e.anchor.left, v = Math.max(t, Math.min(h, s - t - p)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), _ = k < e.requestedMaxHeight && C > k ? "above" : "below", S = _ === "above" ? C : k, M = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), E = Math.min(Math.max(0, e.panelHeight ?? M), M), j = _ === "above" ? e.anchor.top - o - E : e.anchor.bottom + o, A = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - A.left),
    width: Math.round(p),
    maxHeight: M,
    side: _,
    top: Math.round(j - A.top)
  };
}
const fi = /* @__PURE__ */ Ht({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: _l }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = V(null), l = V({ position: "fixed", visibility: "hidden" });
    function p() {
      const j = o.anchor, A = i.value;
      if (!j || !A) return;
      const L = j.getBoundingClientRect(), B = o.width === "anchor" ? Math.max(o.minWidth, L.width) : Math.max(o.minWidth, o.width), U = {
        anchor: L,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: B,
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
    Qe(() => o.open, async (j) => {
      _(), j && (l.value = { position: "fixed", visibility: "hidden" }, await hn(), p(), C());
    }, { immediate: !0 });
    function S(j) {
      if (!o.open) return;
      const A = j.composedPath();
      i.value && A.includes(i.value) || o.anchor && A.includes(o.anchor) || s("update:open", !1);
    }
    function M(j) {
      !o.open || j.key !== "Escape" || (j.preventDefault(), j.stopImmediatePropagation(), s("update:open", !1));
    }
    function E() {
      o.open && p();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", M, !0), window.addEventListener("resize", E), window.addEventListener("scroll", E, !0), fo(() => {
      _(), document.removeEventListener("click", S), document.removeEventListener("keydown", M, !0), window.removeEventListener("resize", E), window.removeEventListener("scroll", E, !0);
    }), (j, A) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ut(l.value)
    }, [
      re(j.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function $l(e) {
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
function Hn(e, t) {
  const o = $l(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", p = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, _ = 365 * k, S = s - o;
  if (p && S < 0) {
    const j = -S;
    return j < h ? "in <1m" : j < v ? `in ${Math.floor(j / h)}m` : j < k ? `in ${Math.floor(j / v)}h` : `in ${Math.floor(j / k)}d`;
  }
  const M = Math.max(0, S);
  if (M < h) return "just now";
  const E = i ? " ago" : "";
  return M < v ? `${Math.floor(M / h)}m${E}` : M < k ? `${Math.floor(M / v)}h${E}` : l === "year" ? M < C ? `${Math.floor(M / k)}d${E}` : M < _ ? `${Math.floor(M / C)}mo${E}` : `${Math.floor(M / _)}y${E}` : `${Math.floor(M / k)}d${E}`;
}
const ao = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function xl(e) {
  const t = e.meta?.type || "";
  return t && ao[t] ? t : e.kind;
}
function Ol(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Ll(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function zl(e, t) {
  return String(e.meta?.icon || t);
}
function mt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function lo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Al(e) {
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
function Ml({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: p, installedIsPrivate: h }) {
  const v = V(null), k = V(null), C = V(""), _ = V([]), S = V(!1), M = V("readme"), E = V([]), j = N(() => _.value.filter((q) => q.kind === "env.variable")), A = N(() => _.value.filter((q) => q.kind === "ns.requirement")), L = N(() => {
    const q = {};
    for (const G of _.value) {
      if (G.kind === "env.variable" || G.kind === "ns.requirement") continue;
      const ae = xl(G);
      (q[ae] ||= []).push(G);
    }
    return Object.entries(q).map(([G, ae]) => ({
      key: G,
      label: ao[G]?.label || G,
      icon: ao[G]?.icon || "tabler:point",
      items: ae
    })).sort((G, ae) => ae.items.length - G.items.length);
  }), B = N(() => E.value.find((q) => q.version === v.value?.version) || E.value[0]), U = N(() => v.value ? s(v.value.component) : void 0), P = N(() => !!(U.value && i(U.value))), d = N(() => U.value && !i(U.value) ? l(U.value) : ""), J = N(() => !!(U.value && p(U.value))), f = N(() => vn(k.value) || !!(U.value && h(U.value)));
  async function g(q) {
    try {
      const G = t.value.find((F) => F.component === q);
      return G?.entries ? G.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((F) => F.component === q)?.entries || [];
    } catch (G) {
      return mt("modules:entries", G), [];
    }
  }
  async function $(q, G) {
    if (G && G.full_name) return G;
    const ae = o.value.find((T) => Rn(T, q));
    if (ae) return ae;
    try {
      const T = q.split("/").pop() || q, Z = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((ne) => Rn(ne, q));
      if (Z) return Z;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function ce(q) {
    const G = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : Dn(q), ae = s(G), T = "full_name" in q ? q : void 0;
    v.value = {
      component: G,
      label: T ? sn(T) : G,
      description: T?.description || "",
      version: ae ? ft(ae) : String(T?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, k.value = T || null, C.value = "", _.value = [], E.value = [], M.value = "readme", S.value = !0;
    try {
      const [F, Z, ne, X] = await Promise.all([
        $(G, T),
        e.getReadme(G).then((se) => se.content || "").catch(() => ""),
        ae ? g(G) : Promise.resolve([]),
        e.listVersions(G).then((se) => se.items || []).catch(() => [])
      ]);
      k.value = F, C.value = Z, _.value = ne, E.value = X, v.value && (v.value = {
        ...v.value,
        label: sn(F),
        description: F.description || v.value.description,
        version: ae ? ft(ae) : String(F.latest_version || v.value.version)
      }), Z || (M.value = "overview");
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
      version: G ? ft(G) : v.value.version
    }, _.value = G ? await g(q) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: _,
    detailLoading: S,
    detailTab: M,
    detailVersions: E,
    envVars: j,
    requirements: A,
    detailGroups: L,
    versionMeta: B,
    selectedInstalledDep: U,
    selectedCanUpdate: P,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: J,
    selectedIsPrivate: f,
    loadEntriesFor: g,
    findModule: $,
    openDetail: ce,
    closeDetail: H,
    refreshSelectedDetail: te
  };
}
const El = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Tl(e, t) {
  const o = V(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Qe(e, (v) => {
    l(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), mo(l);
  const p = N(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = N(() => Math.floor(o.value / 1e3));
  return { phase: p, elapsedSec: h };
}
function Pl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: p, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = V(!1), _ = V(null), S = V("block"), M = V(!1), E = V(!1), j = V(null), A = V([]), L = V(null), B = V(null), U = V([]), { phase: P, elapsedSec: d } = Tl(M, El), J = N(() => {
    const te = o.value;
    return !t.value?.installed || !te || s(te) ? "" : i(te);
  }), f = N(() => _.value ? M.value ? "Uninstall is running." : E.value ? "Waiting for uninstall preview to finish." : U.value.length > 0 ? `Still required by: ${U.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : B.value && !j.value ? B.value : j.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), g = N(() => _.value ? M.value ? "Uninstall is running." : E.value ? "Waiting for uninstall preview to finish." : U.value.length > 0 ? `Still required by: ${U.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function $(te) {
    l(te) && (_.value = te, S.value = "block", L.value = null, B.value = null, U.value = [], j.value = null, A.value = [], C.value = !0, ce());
  }
  async function ce() {
    const te = _.value;
    if (te) {
      E.value = !0, L.value = null, B.value = null, U.value = [], j.value = null, A.value = [];
      try {
        const q = await e.uninstall({ id: te.id, component: te.component, dry_run: !0, migration_policy: S.value });
        j.value = q.preview || q.payload?.preview || null, j.value || (B.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (mt("modules:uninstall-preview", q), q instanceof At && (L.value = q.code, U.value = ko(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        B.value = Te(q, "uninstall preview failed");
      } finally {
        E.value = !1;
      }
    }
  }
  async function H() {
    const te = _.value;
    if (!(!te || g.value)) {
      M.value = !0, L.value = null, B.value = null, A.value = [];
      try {
        const q = await e.uninstall({ id: te.id, component: te.component, migration_policy: S.value });
        A.value = Yn(q), v("ok", `Module uninstalled: ${te.id}`), k(), await p(), await h();
      } catch (q) {
        if (mt("modules:uninstall", q), q instanceof At && (L.value = q.code, U.value = ko(q.details), A.value = Yn(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        B.value = Te(q, "uninstall failed");
      } finally {
        M.value = !1;
      }
    }
  }
  return Qe(S, () => {
    C.value && _.value && !M.value && ce();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: _,
    uninstallPolicy: S,
    uninstallRunning: M,
    uninstallPreviewLoading: E,
    uninstallPreview: j,
    uninstallExecution: A,
    uninstallCode: L,
    uninstallError: B,
    uninstallRequiredBy: U,
    uninstallPhase: P,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: J,
    uninstallBlockedReason: f,
    uninstallActionBlockedReason: g,
    openUninstallDialog: $,
    previewUninstall: ce,
    runUninstall: H
  };
}
const ro = "kickside/kickside", rt = "keeper/keeper", vo = "0.5.116", Dl = `>=${vo}`, mi = { includeEntries: !1, includeMigrations: !1 };
function bi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function En(e) {
  const t = bi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function hi(e) {
  return e.modules?.find((t) => t.name === rt && t.installed !== !1);
}
async function uo(e) {
  const t = await e.listDependencies(mi), o = hi(t);
  if (En(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === rt && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${vo} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Do(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Rl(e, t) {
  const o = Vn(e), s = Vn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const p = s.filter((h) => h.name === l.name || !l.name.includes(":") && h.name.split(":").at(-1) === l.name);
    if (p.length !== 1 || i.has(p[0].name) || Do(p[0].value) !== Do(l.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const vi = `Update Keeper to ${vo} or newer first, then retry the KickSide update.`;
async function Vl(e, t, o) {
  const s = t.root, i = En(o) ? `>=${bi(o)}` : Dl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: rt, version: i, parameters: Vn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = l.plans?.[0], h = p && on(p);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = l.install_payload?.dependencies, k = v?.[0], C = p?.graph?.find((S) => S.module === rt)?.version, _ = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || k?.component !== rt || k.id !== s.id || k.version !== i || !Rl(s.parameters, k.parameters) || !En(C) || p?.graph?.some((S) => S.module !== rt && _.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${vi}`);
  await Bn(e, l);
  for (let S = 0; S < 12; S++) {
    try {
      const M = await e.listDependencies(mi), E = hi(M), j = await e.securityProjectionStatus();
      if (E?.version && En(E.version) && j.current) return E.version;
    } catch {
    }
    S < 11 && await new Promise((M) => setTimeout(M, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Bl({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: p, refreshAll: h, refreshSelectedDetail: v }) {
  const k = V({}), C = V(!1), _ = V(!1), S = V(null);
  let M = !1;
  const E = N(() => t.value.filter((T) => {
    const F = P(T);
    return s(T) && i(T) && F && ["available", "failed", "blocked", "skipped"].includes(F.status) && B(F.latestVersion, ft(T));
  }));
  function j(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function A(T, F) {
    const Z = j(T), ne = j(F), X = Math.max(Z.length, ne.length);
    for (let se = 0; se < X; se++) {
      const he = Z[se] || 0, ve = ne[se] || 0;
      if (he !== ve) return he > ve ? 1 : -1;
    }
    return String(T || "").localeCompare(String(F || ""));
  }
  function L(T = []) {
    const F = T.find((Z) => Z.is_latest) || T[0];
    return String(F?.version || "");
  }
  function B(T, F) {
    return !!(T && F && T !== F && A(T, F) > 0);
  }
  function U(T) {
    const F = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return F ? `>=${F}` : ">=v0.0.0";
  }
  function P(T) {
    return T?.component && k.value[T.component] || null;
  }
  function d(T, F) {
    const Z = k.value[T];
    k.value = {
      ...k.value,
      [T]: {
        component: T,
        currentVersion: F.currentVersion ?? Z?.currentVersion ?? "",
        latestVersion: F.latestVersion ?? Z?.latestVersion ?? "",
        status: F.status ?? Z?.status ?? "current",
        message: F.message
      }
    };
  }
  function J(T) {
    const F = P(T);
    return F ? F.status === "available" ? `${F.currentVersion || "?"} → ${F.latestVersion || "?"}` : F.status === "queued" ? "queued" : F.status === "skipped" ? "skipped" : F.status === "planning" ? "planning" : F.status === "updating" ? "updating" : F.status === "updated" ? "updated" : F.status === "blocked" ? "blocked" : F.status === "failed" ? "failed" : "" : "";
  }
  function f(T) {
    const F = P(T)?.status;
    return F === "planning" || F === "updating" ? "tabler:loader-2" : F === "updated" ? "tabler:check" : F === "queued" ? "tabler:clock" : F === "skipped" ? "tabler:player-skip-forward" : F === "blocked" ? "tabler:lock" : F === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function g(T) {
    const F = P(T)?.status;
    return F === "planning" || F === "updating";
  }
  async function $() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const T = {};
    let F = 0, Z = 0;
    try {
      for (const ne of t.value) {
        if (!s(ne) || !i(ne)) continue;
        const X = ft(ne);
        try {
          const se = await e.listVersions(ne.component), he = L(se.items), ve = B(he, X) ? "available" : "current";
          ve === "available" && F++, T[ne.component] = { component: ne.component, currentVersion: X, latestVersion: he, status: ve }, k.value = { ...T };
        } catch (se) {
          Z++, T[ne.component] = {
            component: ne.component,
            currentVersion: X,
            latestVersion: "",
            status: "failed",
            message: Te(se, "version scan failed")
          }, k.value = { ...T };
        }
      }
      l("ok", `Found ${F} update${F === 1 ? "" : "s"}${Z ? `, ${Z} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function ce(T, F) {
    const Z = T.component;
    d(Z, { status: "planning", message: void 0 });
    try {
      const ne = await e.planInstall({ id: T.dependencyId, component: Z, version: F, migration_policy: "up" }), X = on(ne);
      return X ? (d(Z, { status: "blocked", message: X }), null) : ne;
    } catch (ne) {
      const X = Te(ne, "update plan failed");
      return d(Z, { status: "failed", message: X }), null;
    }
  }
  async function H(T) {
    const F = k.value[rt]?.latestVersion;
    d(rt, { currentVersion: T.active, status: "planning" });
    try {
      const Z = await Vl(e, T, F);
      d(rt, { status: "updated", currentVersion: Z, latestVersion: Z });
    } catch (Z) {
      throw d(rt, { status: "failed", message: Te(Z, "Keeper update failed") }), Z;
    }
  }
  async function te(T) {
    if (!e || !T.component || _.value || M) return !1;
    M = !0;
    let F = !1;
    try {
      let Z = P(T);
      if (!Z) {
        const he = ft(T), ve = await e.listVersions(T.component), Ve = L(ve.items);
        Z = {
          component: T.component,
          currentVersion: he,
          latestVersion: Ve,
          status: B(Ve, he) ? "available" : "current"
        }, d(T.component, Z);
      }
      if (!Z.latestVersion || !B(Z.latestVersion, ft(T))) return !0;
      const ne = U(Z.latestVersion), X = T.component === ro ? await uo(e) : null;
      let se = await ce(T, ne);
      if (!se) return !1;
      if (X && (await H(X), F = !0, se = await ce(T, ne), !se)) {
        const he = P(T)?.message || "KickSide update paused";
        return d(T.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(T.component, { status: "updating" }), await Bn(e, se), d(T.component, {
        status: "updated",
        currentVersion: Z.latestVersion,
        latestVersion: Z.latestVersion
      }), F || p(), !0;
    } catch (Z) {
      const ne = Te(Z, "update failed");
      return d(T.component, { status: "failed", message: F ? `Keeper was updated. ${ne}` : ne }), !1;
    } finally {
      try {
        F && (p(), await q());
      } finally {
        M = !1;
      }
    }
  }
  async function q() {
    try {
      await h(), await v();
    } catch (T) {
      l("error", `Module status could not be refreshed: ${Te(T, "refresh failed")}`);
    }
  }
  async function G(T, F) {
    for (const X of T) d(X.component, { status: "planning" });
    const Z = await e.planBatchInstall({
      dependencies: T.map((X) => ({
        id: X.dependencyId,
        component: X.component,
        version: U(P(X).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ne = /* @__PURE__ */ new Map();
    for (const X of Z.plans) {
      const se = on(X);
      se && ne.set(X.dependency?.component || "Unknown module", se);
    }
    if (!Z.applicable || ne.size) {
      for (const se of T) d(se.component, {
        status: ne.has(se.component) ? "blocked" : "skipped",
        message: ne.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const X = ne.size ? [...ne].map(([se, he]) => `${se}: ${he}`).join(". ") : F ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: F ? `Keeper was updated. ${X}` : X,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", S.value.message), null;
    }
    if (!Z.install_payload?.dependencies?.length)
      throw new At("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Z;
  }
  async function ae() {
    if (_.value || M || E.value.length === 0) return;
    _.value = !0, S.value = null;
    let T = [...E.value], F = !1, Z = !1, ne = "plan";
    try {
      const X = T.some((ve) => ve.component === ro) ? await uo(e) : null;
      let se = await G(T, !1);
      if (!se || X && (ne = "install", await H(X), F = !0, T = T.filter((ve) => ve.component !== rt), ne = "plan", se = await G(T, !0), !se))
        return;
      const he = T.length + (F ? 1 : 0);
      for (const ve of T) d(ve.component, { status: "updating" });
      ne = "install", await Bn(e, se), Z = !0;
      for (const ve of T) d(ve.component, { status: "updated" });
      l("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (X) {
      const se = Te(X, "update failed"), he = F ? `Keeper was updated. ${se}` : se;
      for (const ve of T) d(ve.component, { status: "failed", message: he });
      S.value = {
        message: `Could not ${ne} updates. ${he}`,
        code: X instanceof At ? X.code : void 0
      }, l("error", he);
    } finally {
      try {
        (F || Z) && p(), await q();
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
    availableUpdates: E,
    updateInfoForDep: P,
    updateStatusLabel: J,
    updateStatusIcon: f,
    updateStatusBusy: g,
    scanInstalledUpdates: $,
    updateInstalledDependency: te,
    updateAllAvailable: ae
  };
}
function Fl({ hub: e, loadCatalog: t }) {
  const o = V(!1), s = V(!1), i = V(!1), l = V(!1), p = V(null), h = V(""), v = V(!1), k = V(!1), C = V(null), _ = N(() => p.value?.orgs || []), S = N(() => p.value?.username || p.value?.user_id || ""), M = N(() => !!p.value?.authenticated), E = N(() => !!(p.value?.authenticated && p.value?.expired)), j = N(() => i.value ? "tabler:key" : E.value ? "tabler:alert-triangle" : "tabler:key-off"), A = N(() => i.value ? "Hub token set" : E.value ? "Hub token expired" : "Set Hub token"), L = N(() => {
    const f = p.value?.expires_at;
    if (!f) return "";
    const g = new Date(f);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function B(f) {
    p.value = f?.authenticated ? f : null;
    const g = wo(f);
    i.value = g, l.value = g;
  }
  async function U() {
    try {
      const { data: f } = await Nn.get("/api/v1/user/me");
      o.value = !!(f?.success && f?.security?.is_admin);
    } catch (f) {
      mt("modules:auth", f), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function P() {
    try {
      const f = await e.authStatus();
      B(f);
    } catch (f) {
      mt("modules:hub-auth", f);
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
      const g = await e.authenticate(f);
      B(g), wo(g) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (g) {
      C.value = Te(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function J() {
    C.value = null;
    try {
      await e.logout();
    } catch (f) {
      C.value = Te(f, "failed to clear Hub token");
      return;
    }
    B(null), await t();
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
    hubTokenStored: M,
    hubTokenExpired: E,
    hubTokenIcon: j,
    hubTokenButtonLabel: A,
    hubExpiry: L,
    applyHubAuthStatus: B,
    loadAuth: U,
    loadHubAuth: P,
    saveHubToken: d,
    clearHubToken: J
  };
}
const Ul = ["kickside", "kickside-plugin"], Ro = "kickside", Hl = "https://portal.wippy.ai/account/tokens", jl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Nl() {
  const e = bo(Nn), t = V(!0), o = V(null), s = Fl({ hub: e, loadCatalog: On }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: p,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: _,
    hubError: S,
    hubOrgs: M,
    hubIdentity: E,
    hubTokenStored: j,
    hubTokenExpired: A,
    hubTokenIcon: L,
    hubTokenButtonLabel: B,
    hubExpiry: U,
    loadAuth: P,
    loadHubAuth: d,
    saveHubToken: J,
    clearHubToken: f
  } = s, g = V([]), $ = V(""), ce = V("all"), H = V(!1), te = V(null), q = V(!0), G = V([]), ae = V(!1), T = V(null), F = V(""), Z = V("downloads"), ne = Ml({
    hub: e,
    installed: g,
    catalog: G,
    installedDepFor: Lt,
    installedCanUpdate: _t,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: at,
    installedIsPrivate: Pe
  }), {
    selected: X,
    selectedModule: se,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Ve,
    detailTab: Ge,
    detailVersions: jt,
    envVars: Et,
    requirements: Be,
    detailGroups: Nt,
    versionMeta: bt,
    selectedInstalledDep: Ze,
    selectedCanUpdate: ht,
    selectedUpdateDisabledReason: et,
    selectedCanUninstall: tt,
    selectedIsPrivate: Ye,
    openDetail: ut,
    closeDetail: Ie,
    refreshSelectedDetail: Fe
  } = ne, vt = Pl({
    hub: e,
    selected: X,
    selectedInstalledDep: Ze,
    installedIsRoot: qe,
    installedUninstallDisabledReason: Yt,
    installedCanUninstall: at,
    refreshAll: K,
    refreshSelectedDetail: Fe,
    showToast: x,
    notifyModulesChanged: lo
  }), {
    uninstallDialogOpen: Ue,
    uninstallDep: Tt,
    uninstallPolicy: I,
    uninstallRunning: z,
    uninstallPreviewLoading: D,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: xe,
    uninstallPhase: nt,
    uninstallElapsedSec: _e,
    selectedUninstallBlockedReason: gt,
    uninstallBlockedReason: yt,
    uninstallActionBlockedReason: He,
    openUninstallDialog: ge,
    previewUninstall: kt,
    runUninstall: wt
  } = vt, we = Bl({
    hub: e,
    installed: g,
    installedError: te,
    installedCanUpdate: _t,
    installedIsRoot: qe,
    showToast: x,
    notifyModulesChanged: lo,
    refreshAll: K,
    refreshSelectedDetail: Fe
  }), {
    updateScanLoading: je,
    updateAllRunning: dt,
    updateAllError: Kt,
    availableUpdates: Pt,
    updateInfoForDep: rn,
    updateStatusLabel: ot,
    updateStatusIcon: qt,
    updateStatusBusy: Wt,
    scanInstalledUpdates: Oe,
    updateInstalledDependency: Xe,
    updateAllAvailable: St
  } = we, Ct = N(() => {
    const R = /* @__PURE__ */ new Set();
    for (const fe of g.value)
      if (fe.installed !== !1)
        for (const Jt of So(fe)) R.add(Jt);
    return R;
  }), xt = N(() => Ni(G.value, F.value)), Ce = N(() => xt.value.filter((R) => !Le(R))), Gt = N(() => F.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((R, fe) => (fe.total_downloads || 0) - (R.total_downloads || 0)).slice(0, 6)), Ot = N(() => new Set(Gt.value.map(Fn))), Dt = N(() => Ki(Ce.value.filter((R) => !Ot.value.has(Fn(R))), Z.value)), it = N(() => g.value.filter((R) => R.installed !== !1).length), st = N(() => {
    const R = $.value.trim().toLowerCase(), fe = ce.value, Jt = g.value.filter((De) => De.installed === !1 || fe === "root" && !qe(De) || fe === "transitive" && qe(De) || fe === "local" && De.source !== "local" ? !1 : R ? [
      De.component,
      De.id,
      De.name,
      De.namespace,
      De.version,
      De.source,
      Zt(De),
      Bt(De),
      Po(De),
      ft(De)
    ].filter(Boolean).join(" ").toLowerCase().includes(R) : !0);
    return qi(Jt, Ke);
  }), Ae = N(() => g.value.filter((R) => R.installed !== !1 && !!Ke(R.component)).length), Me = N(() => st.value.filter((R) => !!Ke(R.component)).length), Ne = N(() => l.value && !i.value), $e = V(null), It = N(() => $e.value !== null);
  function Ke(R) {
    return G.value.find((fe) => Rn(fe, R));
  }
  function Rt(R) {
    return gn({ full_name: R.component });
  }
  function Vt(R) {
    const fe = Ke(R.component);
    return fe ? an(fe) : "tabler:package";
  }
  function Pe(R) {
    return vn(Ke(R.component)) || vn(R);
  }
  function qe(R) {
    return Wi(R || {});
  }
  function Zt(R) {
    return Gi(R);
  }
  function Bt(R) {
    return Zi(R);
  }
  function Yt(R) {
    if (qe(R)) return "";
    const fe = Bt(R);
    return fe ? `Installed as a dependency; ${fe}` : "Installed as a dependency of another module";
  }
  function _t(R) {
    return !!(R?.component && R.source !== "local");
  }
  function Xt(R) {
    return R.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function at(R) {
    return !!(R && qe(R));
  }
  function Le(R) {
    return So(R).some((fe) => Ct.value.has(fe));
  }
  function Lt(R) {
    return g.value.find((fe) => Rn(fe, R));
  }
  function x(R, fe) {
    const Jt = Jo?.toast;
    typeof Jt == "function" ? Jt({ severity: R === "ok" ? "success" : "error", summary: fe }) : (o.value = { kind: R, message: fe }, setTimeout(() => {
      o.value?.message === fe && (o.value = null);
    }, 5e3));
  }
  function y() {
    X.value && ye({
      full_name: X.value.component,
      latest_version: X.value.version,
      description: X.value.description
    });
  }
  function Je() {
    const R = X.value && Lt(X.value.component);
    R && _t(R) && ke(R);
  }
  function qn() {
    const R = X.value && Lt(X.value.component);
    R && at(R) && ge(R);
  }
  async function Wn() {
    H.value = !0, te.value = null;
    try {
      g.value = Al(await e.listDependencies());
    } catch (R) {
      g.value = [], mt("modules:listDependencies", R), te.value = Te(R, "dependency graph unavailable");
    }
    H.value = !1;
  }
  async function On() {
    ae.value = !0, T.value = null;
    try {
      G.value = (await e.fetchAllByKeyword(Ul, 100, !0)).filter(Yi);
    } catch (R) {
      mt("modules:catalog", R), R instanceof At && (R.code === "UNAUTHORIZED" || R.code === "FORBIDDEN") ? h.value = !1 : T.value = Te(R, `failed to load ${Ro} catalog`);
    } finally {
      ae.value = !1;
    }
  }
  async function K() {
    await Promise.all([Wn(), On()]);
  }
  function ye(R) {
    const fe = Dn(R);
    $e.value = {
      mode: "install",
      component: fe,
      version: R.latest_version ? String(R.latest_version) : "",
      currentId: null,
      catalogItem: Ke(fe) || R,
      installedDep: null
    };
  }
  function ke(R) {
    _t(R) && ($e.value = {
      mode: "update",
      component: R.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: R.dependencyId || null,
      catalogItem: Ke(R.component) || null,
      installedDep: R
    });
  }
  function Se() {
    $e.value = null;
  }
  async function lt() {
    await K(), await Fe(), Se();
  }
  return jn(() => {
    Xo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Di(async () => {
    try {
      if (await P(), !i.value) return;
      await d(), await K();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Ro,
    HUB_PORTAL: Hl,
    UNINSTALL_MIGRATION_OPTIONS: jl,
    initialLoading: t,
    accessDenied: Ne,
    statusBanner: o,
    hubConnected: p,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: _,
    hubError: S,
    hubOrgs: M,
    hubIdentity: E,
    hubTokenStored: j,
    hubTokenExpired: A,
    hubTokenIcon: L,
    hubTokenButtonLabel: B,
    hubExpiry: U,
    selected: X,
    selectedModule: se,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Ve,
    detailTab: Ge,
    detailVersions: jt,
    envVars: Et,
    requirements: Be,
    detailGroups: Nt,
    versionMeta: bt,
    selectedCanUpdate: ht,
    selectedUpdateDisabledReason: et,
    selectedCanUninstall: tt,
    selectedIsPrivate: Ye,
    selectedUninstallBlockedReason: gt,
    entryName: Ol,
    entryDesc: Ll,
    entryIcon: zl,
    installed: g,
    installedFilter: $,
    installedKindFilter: ce,
    installedTotal: it,
    updateScanLoading: je,
    updateAllRunning: dt,
    updateAllError: Kt,
    availableUpdates: Pt,
    installedLoading: H,
    installedError: te,
    installedOpen: q,
    catalog: G,
    catalogLoading: ae,
    catalogError: T,
    catalogInstalledTotal: Ae,
    visibleCatalogInstalled: Me,
    browseFilter: F,
    sortBy: Z,
    availableItems: Ce,
    featured: Gt,
    sortedItems: Dt,
    visibleInstalled: st,
    catalogItemFor: Ke,
    installedAccent: Rt,
    installedIcon: Vt,
    installedIsPrivate: Pe,
    installedIsRoot: qe,
    installedRole: Zt,
    installedUsedBy: Bt,
    installedCanUpdate: _t,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: at,
    installedMigrationSummary: Po,
    updateInfoForDep: rn,
    updateStatusLabel: ot,
    updateStatusIcon: qt,
    updateStatusBusy: Wt,
    scanInstalledUpdates: Oe,
    updateInstalledDependency: Xe,
    updateAllAvailable: St,
    installDialogOpen: It,
    installTarget: $e,
    closeInstallDialog: Se,
    onInstallChanged: lt,
    uninstallDialogOpen: Ue,
    uninstallDep: Tt,
    uninstallPolicy: I,
    uninstallRunning: z,
    uninstallPreviewLoading: D,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: xe,
    uninstallBlockedReason: yt,
    uninstallActionBlockedReason: He,
    uninstallPhase: nt,
    uninstallElapsedSec: _e,
    previewUninstall: kt,
    executionStepLabel: Yo,
    openDetail: ut,
    closeDetail: Ie,
    detailInstall: y,
    detailUpdate: Je,
    detailUninstall: qn,
    refreshAll: K,
    saveHubToken: J,
    clearHubToken: f,
    openUpdateDialog: ke,
    openUninstallDialog: ge,
    installedUninstallDisabledReason: Yt,
    runUninstall: wt
  };
}
const Kl = ["aria-label", "aria-busy"], ql = /* @__PURE__ */ Ht({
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
      await hn();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function p(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return Qe(() => o.visible, l), jn(l), fo(() => {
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
    ], 40, Kl));
  }
}), Wl = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Gl = { class: "p-select-label" }, Zl = {
  key: 0,
  class: "kx-ps-val"
}, Yl = { class: "kx-ps-val-label" }, Xl = {
  key: 1,
  class: "kx-ps-ph"
}, Jl = { class: "p-select-dropdown" }, Ql = { class: "p-select-overlay kx-ps-panel" }, er = { class: "p-select-header" }, tr = ["aria-label", "aria-controls", "aria-activedescendant"], nr = ["id", "aria-label"], or = {
  class: "p-select-option-group",
  role: "presentation"
}, ir = ["id", "aria-selected", "onClick", "onMousemove"], sr = { class: "kx-ps-opt-body" }, ar = { class: "kx-ps-opt-title" }, lr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, rr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, ur = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, dr = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, cr = ["disabled"], Vo = /* @__PURE__ */ Ht({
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
    const o = e, s = t, i = V(null), l = V(null), p = V(!1), h = V(""), v = V(0), k = Fi(), C = N(() => {
      const A = h.value.trim().toLowerCase(), L = /* @__PURE__ */ new Map();
      for (const U of o.items) {
        if (!o.remote && A && ![U.title, U.subtitle, U.id, U.group].some((J) => J?.toLowerCase().includes(A))) continue;
        const P = U.group || "Other", d = L.get(P);
        d ? d.push(U) : L.set(P, [U]);
      }
      let B = 0;
      return [...L.entries()].sort((U, P) => U[0].localeCompare(P[0])).map(([U, P]) => ({ group: U, items: P.map((d) => ({ item: d, index: B++ })) }));
    }), _ = N(() => C.value.flatMap((A) => A.items)), S = N(() => o.items.find((A) => A.id === o.modelValue)), M = N(() => _.value[v.value] ? `${k}-${v.value}` : void 0);
    Qe(h, () => {
      v.value = 0;
    }), Qe([p, h], ([A, L]) => {
      A && o.remote && s("search", L);
    }), Qe(() => o.disabled, (A) => {
      A && (p.value = !1);
    }), Qe(p, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, _.value.findIndex(({ item: L }) => L.id === o.modelValue)), await hn(), l.value?.focus();
    });
    function E(A) {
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
        U && E(U.item);
        return;
      }
      const L = _.value.length - 1;
      v.value = A.key === "Home" ? 0 : A.key === "End" ? L : Math.max(0, Math.min(L, v.value + (A.key === "ArrowDown" ? 1 : -1))), await hn(), i.value?.getRootNode()?.querySelector(`[id="${M.value}"]`)?.scrollIntoView({ block: "nearest" });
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
        onClick: L[0] || (L[0] = (B) => p.value = !p.value),
        onKeydown: j
      }, [
        r("span", Gl, [
          S.value ? (a(), u("span", Zl, [
            m(n(w), {
              icon: S.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Yl, c(S.value.title), 1)
          ])) : (a(), u("span", Xl, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", Jl, [
          m(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Wl),
      m(fi, {
        open: p.value,
        "onUpdate:open": L[3] || (L[3] = (B) => p.value = B),
        anchor: i.value
      }, {
        default: ee(() => [
          r("div", Ql, [
            r("div", er, [
              We(r("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": L[1] || (L[1] = (B) => h.value = B),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                "aria-activedescendant": M.value,
                onKeydown: j
              }, null, 40, tr), [
                [An, h.value]
              ])
            ]),
            r("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, ue(C.value, (B) => (a(), u(Y, {
                key: B.group
              }, [
                r("li", or, c(B.group), 1),
                (a(!0), u(Y, null, ue(B.items, ({ item: U, index: P }) => (a(), u("li", {
                  id: `${n(k)}-${P}`,
                  key: U.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": U.id === e.modelValue, "p-focus": P === v.value }]),
                  role: "option",
                  "aria-selected": U.id === e.modelValue,
                  onClick: (d) => E(U),
                  onMousemove: (d) => v.value = P
                }, [
                  m(n(w), {
                    icon: U.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", sr, [
                    r("span", ar, c(U.title), 1),
                    U.subtitle ? (a(), u("span", lr, c(U.subtitle), 1)) : b("", !0)
                  ])
                ], 42, ir))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", rr, "Loading…")) : !_.value.length && !e.error ? (a(), u("li", ur, "No matches")) : b("", !0)
            ], 8, nr),
            e.error ? (a(), u("div", dr, c(e.error), 1)) : b("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: L[2] || (L[2] = (B) => s("more"))
            }, "Load more", 8, cr)) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Tn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function pr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const Bo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function fr(e) {
  return e.severity !== "critical";
}
const mr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Fo(e) {
  return mr.includes(e) ? e : "clean";
}
function br(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function hr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, _ = v.outcome_code === "TIMEOUT";
    _ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = (_ ? [] : v.findings || []).map((M, E) => ({
      id: `${k}#${E}`,
      module: k,
      version: C,
      severity: br(M.severity),
      title: String(M.title || "Issue"),
      detail: M.detail ? String(M.detail) : void 0,
      location: M.location ? String(M.location) : void 0
    }));
    for (const M of S) s.push(M);
    o.push({
      module: k,
      version: C,
      status: Fo(v.status),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, p = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Fo(t.overall_status) : pr(s);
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
const vr = "existing_short";
function gr({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: p }) {
  const h = V([]), v = V({}), k = V({}), C = N(() => {
    const I = /* @__PURE__ */ new Map();
    for (const z of h.value) {
      const D = String(z.module || "");
      I.has(D) || I.set(D, []), I.get(D).push(z);
    }
    return Array.from(I.entries()).map(([z, D]) => ({ module: z, items: D, direct: !D.every((Q) => Ln(Q, e.component)) })).sort((z, D) => z.direct === D.direct ? z.module.localeCompare(D.module) : z.direct ? -1 : 1);
  }), _ = N(() => h.value.filter((I) => !Ln(I, e.component))), S = N(() => h.value.filter((I) => !X(I))), M = N(() => h.value.length - _.value.length), E = N(() => h.value.filter((I) => I.missing === !0).map(me).filter(Boolean)), j = N(() => h.value.filter((I) => !g(I.value)).length), A = N(() => Et().length), L = V(!1), B = V(null);
  let U = null;
  const P = V(0), d = V({}), J = N(() => Object.keys(d.value).length);
  let f = 0;
  function g(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function $(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function ce(I) {
    if (I.expected_type) return I.expected_type;
    const z = [I.value, I.default, ...(I.suggestions || []).map((D) => D.value)];
    for (const D of z) {
      if (typeof D == "boolean" || typeof D == "number") return typeof D;
      if (Array.isArray(D)) return "array";
      if (D && typeof D == "object") return "object";
    }
    return "string";
  }
  function H(I, z) {
    if (typeof z != "string") return z;
    const D = z.trim(), Q = ce(I);
    if (Q === "boolean") return /^(true|false)$/.test(D) ? D === "true" : z;
    if (Q === "number" || Q === "integer") return D && Number.isFinite(Number(D)) ? Number(D) : z;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(D);
      } catch {
        return z;
      }
    return z;
  }
  function te(I, z) {
    const D = ce(I);
    return D === "array" ? Array.isArray(z) : D === "object" ? z !== null && typeof z == "object" && !Array.isArray(z) : D === "integer" ? typeof z == "number" && Number.isInteger(z) : typeof z === D && (D !== "number" || Number.isFinite(z));
  }
  function q(I) {
    const z = k.value[me(I)];
    return z !== void 0 && !g(z) && !te(I, H(I, z));
  }
  function G(I, z) {
    const D = me(I);
    if (!D || X(I)) return;
    const Q = $(z ?? ""), oe = H(I, z ?? ""), de = g(oe) || !te(I, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: Ln(I, e.component) };
    if (k.value[D] === Q && JSON.stringify(v.value[D]) === JSON.stringify(de)) return;
    k.value = { ...k.value, [D]: Q };
    const pe = { ...v.value };
    de ? pe[D] = de : delete pe[D], v.value = pe, i();
  }
  function ae(I) {
    return q(I);
  }
  function T(I) {
    const z = ce(I);
    return z === "boolean" ? "expects true or false" : `expects ${z === "integer" || z === "object" || z === "array" ? "an" : "a"} ${z}`;
  }
  const F = N(() => h.value.filter(q).map(me).filter(Boolean));
  function Z(I) {
    const z = k.value[me(I)];
    return z !== void 0 ? z : $(I.value);
  }
  function ne(I) {
    return I.missing === !0;
  }
  function X(I) {
    return Ln(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(me(I) in v.value) && !(me(I) in k.value);
  }
  function se() {
    const I = [], z = [];
    for (const [D, Q] of Object.entries(v.value))
      (Q.transitive ? z : I).push({ name: D, value: Q.value });
    return { parameters: I, requirement_bindings: z };
  }
  function he(I) {
    const z = /* @__PURE__ */ new Set(), D = [];
    for (const Q of I.suggestions || []) {
      const oe = $(Q.value).trim();
      if (!oe || z.has(oe)) continue;
      z.add(oe);
      const de = String(Q.label || oe).trim(), pe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      D.push({ label: de && de !== oe ? `${de} (${oe})` : oe, value: oe, title: pe });
    }
    return D;
  }
  function ve(I) {
    for (const z of t.value?.recommended_parameters || [])
      if (z.name === I && $(z.value).trim() !== "") return $(z.value);
    return "";
  }
  function Ve(I) {
    const z = new Set((I.suggestions || []).filter((D) => D.source === vr).map((D) => $(D.value).trim()).filter(Boolean));
    return z.size === 1 ? [...z][0] : "";
  }
  function Ge(I) {
    const z = me(I);
    if (!z || X(I) || !g(Z(I))) return "";
    const D = Ve(I);
    if (D) return D;
    const Q = ve(z).trim();
    if (Q) return Q;
    const oe = $(I.default).trim();
    if (oe) return oe;
    const de = he(I).map((xe) => xe.value).filter(Boolean);
    if (de.length === 1) return de[0];
    const pe = jt(I);
    return pe.length && pe[0].score > 0 && (pe.length === 1 || pe[0].score > pe[1].score) ? pe[0].value : "";
  }
  function jt(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((z) => {
      const D = $(z.value).trim(), Q = String(z.label || "").toLowerCase(), oe = String(z.description || "").toLowerCase();
      let de = 0;
      return D || (de -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (de -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (de -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (de += 30), (Q === "user" || Q === "member") && (de += 20), { value: D, score: de };
    }).filter((z) => z.value).sort((z, D) => D.score - z.score || z.value.localeCompare(D.value));
  }
  function Et() {
    const I = [];
    for (const z of S.value) {
      if (!ne(z)) continue;
      const D = me(z), Q = Ge(z);
      D && Q && I.push({ name: D, value: Q });
    }
    return I;
  }
  function Be(I) {
    return Ge(I) !== "";
  }
  function Nt(I) {
    const z = me(I), D = Ge(I);
    if (!z || !D) {
      s.value = "requirements", P.value++;
      return;
    }
    G(I, D);
  }
  function bt() {
    const I = Et();
    if (!I.length) {
      s.value = "requirements", P.value++;
      return;
    }
    for (const z of I) {
      const D = h.value.find((Q) => me(Q) === z.name);
      D && G(D, String(z.value));
    }
  }
  function Ze() {
    return S.value.filter((I) => g(Z(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || he(I).length)).map((I) => ({ name: I.full_id || me(I) }));
  }
  const ht = N(() => Ze().length);
  function et(I, z) {
    return g(z) || !te(I, z) ? !1 : !I.expected_kind || !!I.suggestions?.some((D) => D.value === z);
  }
  function tt(I) {
    const z = { ...d.value };
    for (const D of I) {
      const Q = z[D];
      Q?.value !== void 0 && (delete z[D], G(Q, Q.value));
    }
    return z;
  }
  async function Ye(I) {
    if (!p.value || L.value) return;
    const z = tt(I), D = f;
    if (await l(), D !== f || !p.value) return;
    const Q = {};
    for (const oe of S.value) {
      const de = me(oe), pe = z[de];
      pe && g(Z(oe)) && oe.expected_type === pe.expected_type && oe.expected_kind === pe.expected_kind && et(oe, pe.value) && (Q[de] = pe);
    }
    d.value = Q;
  }
  function ut(I) {
    const z = { ...d.value };
    for (const D of I) delete z[D];
    d.value = z;
  }
  function Ie(I) {
    !p.value || L.value || tt(I);
  }
  async function Fe(I) {
    const z = Ze();
    if (!p.value || !z.length || L.value) return;
    Ue();
    const D = f, Q = new AbortController();
    U = Q, L.value = !0, B.value = null, d.value = {}, await new Promise((oe) => {
      let de = !1, pe = !1;
      const xe = (yt) => {
        if (de) return;
        if (de = !0, clearTimeout(nt), Q.signal.aborted || D !== f || U !== Q) {
          oe();
          return;
        }
        U = null;
        const He = yt && typeof yt == "object" ? yt : {};
        if (He.success === !0) {
          const ge = new Set(z.map((we) => we.name)), kt = {}, wt = new Map((He.requirements || []).map((we) => [we.full_id, we]));
          h.value = h.value.map((we) => ({
            ...we,
            resolution_error: wt.get(we.full_id)?.resolution_error
          }));
          for (const we of He.parameters || []) {
            const je = h.value.find((dt) => (dt.full_id || me(dt)) === we.name || me(dt) === we.name);
            if (!je || !ge.has(je.full_id || me(je)) || !et(je, we.value) || typeof we.reason != "string" || !we.reason.trim()) {
              B.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            kt[me(je)] = { ...je, value: we.value, choice_reason: we.reason };
          }
          d.value = kt, Object.keys(kt).length ? B.value = { tone: "success", message: "Review AI suggestions before applying." } : B.value || (B.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          B.value = {
            tone: "warning",
            code: He.code,
            kind: He.kind,
            details: He.details,
            message: He.error || "AI could not resolve these settings. Choose a value manually."
          };
        L.value = !1, oe();
      }, nt = setTimeout(() => {
        xe({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        de || (de = !0, clearTimeout(nt), oe());
      }, { once: !0 });
      const _e = o.value, gt = {
        component: _e?.component || e.component,
        ..._e?.version ? { version: _e.version } : {},
        ..._e?.id ? { current_id: _e.id } : {},
        parameters: _e?.parameters || [],
        requirement_bindings: _e?.requirement_bindings || [],
        requirements: z,
        signal: Q.signal,
        accept: () => {
          de || (pe = !0);
        },
        respond: xe
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: gt, bubbles: !0, composed: !0 })), pe || xe({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function vt(I) {
    t.value = I, h.value = (I.requirements || []).filter((D) => D.name !== "required_setup" && D.short_name !== "required_setup");
    const z = new Set(h.value.map(me));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([D]) => z.has(D))), k.value = Object.fromEntries(Object.entries(k.value).filter(([D]) => {
      const Q = h.value.find((oe) => me(oe) === D);
      return Q !== void 0 && q(Q);
    }));
  }
  function Ue() {
    U?.abort(), U = null, L.value = !1, f++, d.value = {}, B.value = null;
  }
  function Tt() {
    Ue(), h.value = [], v.value = {}, k.value = {}, L.value = !1, B.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: J,
    acceptSuggestions: Ye,
    rejectSuggestions: ut,
    editSuggestions: Ie,
    displayValue: $,
    requirements: h,
    requirementGroups: C,
    rootRequirements: _,
    editableRequirements: S,
    transitiveRequirementCount: M,
    missingRequirements: E,
    boundRequirementCount: j,
    autoFitCount: A,
    aiResolving: L,
    aiResolutionNotice: B,
    typeInvalidRequirements: F,
    highlightTick: P,
    aiResolvableCount: ht,
    setParameter: G,
    requirementTypeInvalid: ae,
    requirementTypeHint: T,
    requirementValue: Z,
    requirementMissing: ne,
    requirementReadOnly: X,
    requirementOptions: he,
    intent: se,
    applyPlan: vt,
    recommendedValueFor: ve,
    autoFitValue: Ge,
    canAutoFitRequirement: Be,
    autoFitRequirement: Nt,
    autoFitRequirements: bt,
    resolveRequirementsWithAI: Fe,
    abortAI: Ue,
    resetRequirements: Tt
  };
}
function Gn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function yr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = V(Tn()), l = V(/* @__PURE__ */ new Set()), p = V(!1);
  let h = 0, v = null;
  const k = N(() => i.value.findings.filter(fr)), C = N(() => k.value.filter((L) => !l.value.has(L.id)));
  function _(L) {
    const B = new Set(l.value);
    B.add(L.id), l.value = B;
  }
  function S() {
    const L = new Set(l.value);
    for (const B of k.value) L.add(B.id);
    l.value = L;
  }
  function M(L) {
    const B = L ? Gn(L) : null;
    B !== v && (h++, v = B, i.value = { ...Tn(), total: L?.length || 0 }, l.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function E() {
    const L = o.value?.install_payload;
    if (!t || !e.component || !s.value || !L) return;
    const B = o.value?.graph || [], U = Gn(B), P = ++h;
    l.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: B.length };
    try {
      const d = await t.scan({ component: L.component, version: L.version });
      if (P !== h) return;
      const J = hr(d);
      if (Gn(J.modules) !== U)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = J;
    } catch (d) {
      if (P === h) {
        let J = "error", f = Te(d, "The reviewer did not return a result.");
        d instanceof At && (d.code === "TIMEOUT" || d.status === 504 ? (J = "timed_out", d.code !== "TIMEOUT" && (f = "The reviewer did not respond before the deadline.")) : (d.code === "UNAVAILABLE" || d.code === "UNKNOWN" || d.code === "NETWORK" || d.status === 404 || d.status === 503) && (J = "unavailable")), i.value = { ...Tn(), status: J, total: B.length, error: f };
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
  return { scan: i, acknowledged: l, criticalConfirmed: p, softFindings: k, unacknowledgedSoft: C, acknowledge: _, acknowledgeAllSoft: S, resetScanForPlan: M, runScanNow: E, skipScan: j, cancelScan: A };
}
const kr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Zn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function wr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function Sr(e, t) {
  const o = bo(Nn), s = V("overview"), i = V(""), l = V("pin"), p = V([]), h = V(!1), v = N(() => [
    { label: "latest", value: "" },
    ...p.value.map((K) => String(K.version || "")).filter(Boolean).map((K) => ({ label: K, value: K }))
  ]), k = N(() => p.value.find((K) => K.version === i.value) || p.value[0]);
  function C() {
    const K = i.value.trim().replace(/^>=?/, "");
    if (K)
      return l.value === "track" ? `>=${K}` : K;
  }
  const _ = N(() => e.installedDep ? ft(e.installedDep) : ""), S = V(""), M = V(!1), E = V(null), j = V(null), A = V(!1), L = V(!1), B = V(null), U = V(null), P = V(null), d = N(() => (E.value?.graph || []).filter((K) => K.direct || K.module === e.component)), J = N(() => (E.value?.graph || []).filter((K) => !K.direct && K.module !== e.component)), f = N(() => Xi(E.value?.graph || [])), g = N(() => {
    const K = [], ye = (ke, Se) => {
      for (const lt of ke)
        K.push({ ...lt, level: Se }), ye(lt.children, Se + 1);
    };
    return ye(f.value, 0), K;
  }), $ = N(() => E.value?.module_count || E.value?.graph?.length || 0), ce = N(() => (E.value?.graph || []).reduce((K, ye) => K + (ye.size_bytes || 0), 0));
  function H(K) {
    return es(K, { currentVersion: _.value, targetModule: e.component });
  }
  const te = gr({ props: e, plan: E, plannedRequest: j, activeSection: s, invalidatePlan: Lt, refreshPlan: at, planCurrent: L }), {
    pendingSuggestions: q,
    pendingCount: G,
    acceptSuggestions: ae,
    rejectSuggestions: T,
    editSuggestions: F,
    displayValue: Z,
    requirements: ne,
    requirementGroups: X,
    rootRequirements: se,
    transitiveRequirementCount: he,
    editableRequirements: ve,
    missingRequirements: Ve,
    boundRequirementCount: Ge,
    autoFitCount: jt,
    aiResolvableCount: Et,
    aiResolving: Be,
    aiResolutionNotice: Nt,
    resolveRequirementsWithAI: bt,
    highlightTick: Ze,
    setParameter: ht,
    requirementValue: et,
    requirementMissing: tt,
    requirementReadOnly: Ye,
    requirementOptions: ut,
    typeInvalidRequirements: Ie,
    requirementTypeInvalid: Fe,
    requirementTypeHint: vt,
    canAutoFitRequirement: Ue,
    autoFitRequirement: Tt,
    autoFitRequirements: I,
    intent: z,
    applyPlan: D,
    resetRequirements: Q,
    abortAI: oe
  } = te, de = V("up"), pe = V([]), xe = N(() => pe.value.length > 0), nt = N({
    get: () => xe.value ? "up" : de.value,
    set: (K) => {
      de.value = K;
    }
  }), _e = N(() => xe.value ? [Zn[0]] : Zn), gt = N(() => E.value?.migrations || []), yt = N(() => E.value?.dependency?.id || E.value?.install_payload?.id || ""), He = yr({ props: e, hub: o, plan: E, planCurrent: L }), {
    scan: ge,
    acknowledged: kt,
    criticalConfirmed: wt,
    softFindings: we,
    unacknowledgedSoft: je,
    acknowledge: dt,
    acknowledgeAllSoft: Kt,
    resetScanForPlan: Pt,
    runScanNow: rn,
    skipScan: ot,
    cancelScan: qt
  } = He, Wt = N(() => {
    const K = A.value || Be.value ? { tone: "loading" } : G.value ? { tone: "warn", badge: String(G.value) } : Ve.value.length || Ie.value.length ? { tone: "danger", badge: String(Ve.value.length + Ie.value.length) } : ne.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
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
      modules: A.value ? { tone: "loading" } : E.value ? { tone: "none", badge: String($.value) } : { tone: "none" },
      requirements: K,
      scan: { tone: ye, badge: ge.value.findings.length ? String(ge.value.findings.length) : void 0 },
      review: gt.value.length ? { tone: "none", badge: String(gt.value.length) } : { tone: "none" }
    };
  }), Oe = V(!1), Xe = V(!1), St = V(null), Ct = V(null), xt = V(null), Ce = V(null), Gt = N(() => Yn(St.value || Ce.value)), Ot = V(""), Dt = V(0);
  let it = null, st = null, Ae = 0, Me = 0, Ne = 0;
  function $e() {
    Ot.value = "", Dt.value = 0;
    const K = Date.now();
    it = setInterval(() => {
      Dt.value = Math.floor((Date.now() - K) / 1e3);
    }, 250);
    try {
      const ye = ns("keeper.hub", (ke) => {
        const Se = kr[wr(ke)];
        Se && (Ot.value = Se);
      });
      st = typeof ye == "function" ? ye : null;
    } catch {
      st = null;
    }
  }
  function It() {
    if (it && (clearInterval(it), it = null), st) {
      try {
        st();
      } catch {
      }
      st = null;
    }
  }
  function Ke() {
    const { parameters: K, requirement_bindings: ye } = z(), Se = [...(e.mode === "update" ? Vn(e.installedDep?.parameters) : []).filter((lt) => !K.some((R) => R.name === lt.name || !lt.name.includes(":") && R.name.split(":").pop() === lt.name)), ...K];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: nt.value,
      parameters: Se.length ? Se : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Rt(K, ye) {
    const ke = Jo?.toast;
    typeof ke == "function" && ke({ severity: K === "ok" ? "success" : "error", summary: ye });
  }
  async function Vt(K) {
    const ye = E.value;
    if (!o || !e.component || !ye || !L.value || on(ye) || G.value || Be.value) return;
    const ke = ++Ne, Se = () => ke === Ne && e.open;
    K ? Xe.value = !0 : Oe.value = !0, St.value = null, xt.value = null, Ct.value = null, Ce.value = null, K || $e();
    let lt = !1;
    try {
      if (!K && e.mode === "update" && e.component === ro) {
        if (await uo(o)) throw new Error(vi);
        if (!Se()) return;
      }
      const R = await Bn(o, ye, K);
      if (!Se() || (K || await ts(o, pe.value, {
        isCurrent: Se,
        onPhase: (fe) => {
          Ot.value = fe;
        }
      }), !Se())) return;
      if (St.value = R, !K) {
        const fe = e.mode === "update" ? "updated" : "installed";
        Rt("ok", `Module ${fe}: ${R.dependency?.id || e.component}`), lo(), lt = !0;
      }
    } catch (R) {
      if (!Se()) return;
      mt("install:run", R), R instanceof At && (xt.value = R.code, Ce.value = R.details), Ct.value = Te(R, K ? "preview failed" : "install failed"), Rt("error", Ct.value);
    } finally {
      ke === Ne && (K ? Xe.value = !1 : (Oe.value = !1, It()));
    }
    lt && t("changed");
  }
  const Pe = N(() => !E.value || B.value ? "modules" : G.value || Be.value || Ve.value.length || Ie.value.length || !L.value || on(E.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !wt.value || je.value.length ? "scan" : null), qe = N(() => Oe.value || Xe.value || A.value || !E.value || !!B.value || !L.value || G.value > 0 || Be.value || ge.value.status === "scanning" || s.value === "scan" && ge.value.status === "idle"), Zt = N(() => {
    if (G.value) return `Review ${G.value} AI suggestion${G.value === 1 ? "" : "s"}`;
    if (Be.value) return "Resolving settings…";
    if (!L.value) return "Validating settings…";
    const K = Ve.value.length;
    return K ? `${K} required setting${K === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Bt = N(() => Oe.value || Xe.value || A.value || !E.value || !!B.value || !L.value || G.value > 0 || Be.value), Yt = N(() => Oe.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : Pe.value === "scan" && ge.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!Pe.value || Pe.value === "scan") ? Pe.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Pe.value === "scan" && s.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function _t() {
    if (qe.value) return;
    const K = Pe.value;
    if (K === "requirements") {
      s.value = "requirements", Ze.value++;
      return;
    }
    if (K === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !wt.value || (Kt(), Pe.value)) return;
    }
    if (K === "modules") {
      s.value = "modules";
      return;
    }
    Vt(!1);
  }
  function Xt() {
    if (!E.value || !L.value || on(E.value) || G.value || Be.value || Ie.value.length) {
      s.value = "requirements", Ze.value++;
      return;
    }
    s.value = "review", Vt(!0);
  }
  async function at() {
    if (!o || !e.component) return;
    Le && (clearTimeout(Le), Le = null);
    const K = ++Ae;
    L.value = !1, A.value = !0, B.value = null, U.value = null, P.value = null;
    const ye = Ke();
    try {
      const ke = await o.planInstall(ye);
      if (K !== Ae || !e.open) return;
      const Se = Qi(ke.requirements || []);
      if (pe.value = Se, K !== Ae) return;
      j.value = ye, D(ke), L.value = Ie.value.length === 0, Pt(ke.graph || []);
    } catch (ke) {
      if (K !== Ae || !e.open) return;
      mt("install:plan", ke), E.value = null, j.value = null, ge.value = Tn(), B.value = Te(ke, "failed to plan install"), ke instanceof At && (U.value = ke.code, P.value = ke.details);
    } finally {
      K === Ae && (A.value = !1);
    }
  }
  let Le = null;
  function Lt() {
    Ae++, L.value = !1, oe(), x();
  }
  function x() {
    Le && clearTimeout(Le), Le = setTimeout(() => {
      at();
    }, 350);
  }
  async function y() {
    if (p.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const K = await o.listVersions(e.component);
        p.value = K.items || [];
      } catch (K) {
        mt("install:versions", K);
      } finally {
        h.value = !1;
      }
    }
  }
  async function Je() {
    if (S.value = "", !(!o || !e.component)) {
      M.value = !0;
      try {
        const K = await o.getReadme(e.component);
        S.value = K.content || "";
      } catch {
      } finally {
        M.value = !1;
      }
    }
  }
  function qn() {
    Ae++, s.value = "overview", E.value = null, j.value = null, L.value = !1, A.value = !1, pe.value = [], Oe.value = !1, Xe.value = !1, B.value = null, U.value = null, P.value = null, nt.value = "up", St.value = null, Ct.value = null, xt.value = null, Ce.value = null, Q(), Pt(), S.value = "", p.value = [];
  }
  async function Wn() {
    const K = ++Me;
    qn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([y(), Je()]), !(!e.open || K !== Me) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await at());
  }
  Qe(() => e.open, (K) => {
    if (K) {
      Wn();
      return;
    }
    oe(), It(), Ne++, Oe.value = !1, Xe.value = !1, Me++, Ae++, qt(), Le && (clearTimeout(Le), Le = null);
  }, { immediate: !0 }), Qe([i, l], () => {
    e.open && o && Lt();
  }, { flush: "sync" }), Qe(nt, () => {
    e.open && o && (E.value || A.value) && Lt();
  }, { flush: "sync" }), mo(() => {
    Ne++, oe(), It(), Me++, Ae++, qt(), Le && clearTimeout(Le);
  });
  function On() {
    oe(), Ne++, Oe.value = !1, Xe.value = !1, It(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Wt,
    blockingSection: Pe,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: k,
    currentVersion: _,
    // overview
    readme: S,
    readmeLoading: M,
    // plan
    plan: E,
    planCurrent: L,
    planLoading: A,
    planError: B,
    planCode: U,
    planErrorDetails: P,
    directModules: d,
    transitiveModules: J,
    planTree: f,
    planRows: g,
    moduleCount: $,
    totalSize: ce,
    badgesForNode: H,
    // requirements
    requirements: ne,
    requirementGroups: X,
    rootRequirements: se,
    editableRequirements: ve,
    transitiveRequirementCount: he,
    missingRequirements: Ve,
    boundRequirementCount: Ge,
    autoFitCount: jt,
    aiResolvableCount: Et,
    aiResolving: Be,
    aiResolutionNotice: Nt,
    resolveRequirementsWithAI: bt,
    pendingSuggestions: q,
    pendingCount: G,
    acceptSuggestions: ae,
    rejectSuggestions: T,
    editSuggestions: F,
    displayValue: Z,
    highlightTick: Ze,
    setParameter: ht,
    requirementValue: et,
    requirementMissing: tt,
    requirementReadOnly: Ye,
    requirementOptions: ut,
    requirementConfiguredBy: Ji,
    typeInvalidRequirements: Ie,
    requirementTypeInvalid: Fe,
    requirementTypeHint: vt,
    canAutoFitRequirement: Ue,
    autoFitRequirement: Tt,
    autoFitRequirements: I,
    // review / options
    requiredSetup: xe,
    migrationPolicy: nt,
    migrationOptions: _e,
    migrations: gt,
    destinationId: yt,
    INSTALL_MIGRATION_OPTIONS: Zn,
    // scan
    scan: ge,
    acknowledged: kt,
    criticalConfirmed: wt,
    softFindings: we,
    unacknowledgedSoft: je,
    acknowledge: dt,
    acknowledgeAllSoft: Kt,
    runScanNow: rn,
    skipScan: ot,
    // execution
    running: Oe,
    dryRunning: Xe,
    result: St,
    resultError: Ct,
    resultCode: xt,
    resultErrorDetails: Ce,
    resultExecution: Gt,
    executionStepLabel: Yo,
    progressPhase: Ot,
    elapsedSec: Dt,
    requirementStatusMessage: Zt,
    primaryDisabled: qe,
    previewDisabled: Bt,
    primaryLabel: Yt,
    primaryAction: _t,
    preview: Xt,
    refreshPlan: at,
    close: On
  };
}
const Cr = { class: "km-2p-head-icon" }, Ir = { class: "km-2p-head-text" }, _r = { class: "km-2p-head-title" }, $r = { class: "km-2p-head-sub" }, xr = { class: "km-dim km-mono" }, Or = { class: "km-2p" }, Lr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, zr = ["onClick"], Ar = { class: "km-2p-navlabel" }, Mr = { class: "km-2p-navstatus" }, Er = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Tr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Pr = {
  key: 4,
  class: "km-navbadge"
}, Dr = { class: "km-sec" }, Rr = { class: "km-ov-hero" }, Vr = { class: "km-ov-icon" }, Br = { class: "km-grow km-min0" }, Fr = { class: "km-row-wrap" }, Ur = { class: "km-ov-name" }, Hr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, jr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Nr = { class: "km-ov-org km-mono" }, Kr = {
  key: 0,
  class: "km-ov-desc"
}, qr = {
  key: 1,
  class: "km-hint"
}, Wr = { class: "km-field" }, Gr = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Zr = ["aria-pressed"], Yr = ["aria-pressed"], Xr = { class: "km-hint" }, Jr = { class: "km-ov-meta" }, Qr = { class: "km-meta-row" }, eu = {
  key: 0,
  class: "km-meta-row"
}, tu = {
  key: 1,
  class: "km-meta-row"
}, nu = ["title"], ou = {
  key: 2,
  class: "km-meta-row"
}, iu = {
  key: 3,
  class: "km-meta-row"
}, su = {
  key: 4,
  class: "km-meta-row"
}, au = {
  key: 5,
  class: "km-meta-row"
}, lu = {
  key: 2,
  class: "km-loading"
}, ru = {
  key: 3,
  class: "km-ov-readme"
}, uu = { class: "km-sec" }, du = {
  key: 1,
  class: "km-msg km-msg-err"
}, cu = {
  key: 0,
  class: "km-code"
}, pu = { class: "km-sec-title" }, fu = {
  key: 0,
  class: "km-dim"
}, mu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, bu = { class: "km-mrow-badge kx-tag-caps" }, hu = { class: "km-mrow-name km-mono" }, vu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, gu = {
  key: 3,
  class: "km-dim km-mono"
}, yu = {
  key: 4,
  class: "km-dim"
}, ku = { class: "km-sec" }, wu = {
  key: 1,
  class: "km-empty-inline"
}, Su = { class: "km-sec-title" }, Cu = { class: "km-dim" }, Iu = { class: "km-req-toolbar" }, _u = {
  key: 0,
  class: "km-code"
}, $u = {
  key: 1,
  class: "km-code"
}, xu = {
  key: 2,
  class: "km-mono"
}, Ou = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Lu = { class: "km-grow" }, zu = { class: "km-req-group-head" }, Au = { class: "km-mono" }, Mu = {
  key: 0,
  class: "km-dim"
}, Eu = { class: "km-req-meta" }, Tu = { class: "km-mono km-req-name" }, Pu = {
  key: 0,
  class: "km-req-flag"
}, Du = {
  key: 1,
  class: "km-chip km-mono"
}, Ru = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Vu = ["id"], Bu = ["value", "title"], Fu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Uu = { class: "km-req-foot" }, Hu = {
  key: 0,
  class: "km-req-src"
}, ju = {
  key: 1,
  class: "km-req-invalid"
}, Nu = {
  key: 2,
  class: "km-req-invalid"
}, Ku = {
  key: 3,
  class: "km-req-info"
}, qu = {
  key: 4,
  class: "km-req-info"
}, Wu = ["aria-label"], Gu = { class: "km-mono" }, Zu = { class: "km-row-gap" }, Yu = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Xu = { class: "km-code" }, Ju = { key: 0 }, Qu = {
  key: 4,
  class: "km-req-desc"
}, ed = { class: "km-sec" }, td = { class: "km-sec-title" }, nd = {
  key: 0,
  class: "km-scan-run"
}, od = {
  key: 1,
  class: "km-msg km-msg-info"
}, id = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, sd = { class: "km-grow" }, ad = {
  key: 3,
  class: "km-empty-inline"
}, ld = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, rd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, ud = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, dd = {
  key: 1,
  class: "km-scan-overall"
}, cd = {
  key: 2,
  class: "km-msg km-msg-err"
}, pd = { class: "km-scan-mod-head" }, fd = { class: "km-mono km-scan-mod-name" }, md = { class: "km-chip" }, bd = {
  key: 0,
  class: "km-scan-mod-sum"
}, hd = { class: "km-grow km-min0" }, vd = { class: "km-finding-head" }, gd = { class: "km-finding-title" }, yd = {
  key: 0,
  class: "km-finding-detail"
}, kd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, wd = ["onClick"], Sd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Cd = {
  key: 3,
  class: "km-check km-mt"
}, Id = { class: "km-sec" }, _d = { class: "km-sec-title" }, $d = { class: "km-review-grid" }, xd = { class: "km-review-tile" }, Od = { class: "km-review-tile" }, Ld = { class: "km-review-tile" }, zd = { class: "km-review-tile" }, Ad = { class: "km-field" }, Md = {
  key: 0,
  class: "km-hint"
}, Ed = {
  key: 1,
  class: "km-mig-list"
}, Td = { class: "km-mono km-trunc" }, Pd = { class: "km-chip" }, Dd = { class: "km-hint" }, Rd = { class: "km-adv" }, Vd = { class: "km-adv-body" }, Bd = { class: "km-meta-row" }, Fd = { class: "km-mono" }, Ud = { class: "km-meta-row" }, Hd = { class: "km-mono" }, jd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Nd = { class: "km-panel-title" }, Kd = {
  key: 0,
  class: "km-dim"
}, qd = {
  key: 1,
  class: "km-dim"
}, Wd = {
  key: 0,
  class: "km-dim"
}, Gd = {
  key: 1,
  class: "km-ledger"
}, Zd = { class: "km-ledger-step" }, Yd = { class: "km-grow" }, Xd = { class: "km-chip" }, Jd = {
  key: 0,
  class: "km-ledger-msg"
}, Qd = {
  key: 2,
  class: "km-msg km-msg-err"
}, ec = {
  key: 0,
  class: "km-code"
}, tc = {
  key: 0,
  class: "km-running km-2p-progress"
}, nc = { class: "km-grow km-running-label" }, oc = { class: "km-dim" }, ic = {
  key: 0,
  class: "km-foot-note"
}, sc = /* @__PURE__ */ Ht({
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
    const o = e, i = Sr(o, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = N(() => o.catalogItem || { full_name: o.component, component: o.component }), h = N(() => gn(p.value)), v = N(() => o.mode === "update" ? "Update module" : "Install module");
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
    const S = V(null), M = V(!1);
    let E;
    mo(() => clearTimeout(E)), Qe(() => i.highlightTick.value, async (P, d, J) => {
      let f = !0;
      if (J(() => {
        f = !1;
      }), i.activeSection.value !== "requirements" || (await hn(), !f)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), M.value = !0, clearTimeout(E), E = setTimeout(() => {
        M.value = !1;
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
    function B(P) {
      return P === "failed" || P === "rollback_failed" ? "km-ledger-bad" : P === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const U = N(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return jn(() => {
      Xo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (P, d) => {
      const J = ze("wc-render-markdown");
      return a(), be(ql, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ut({ "--accent": h.value }),
        onClose: d[21] || (d[21] = (f) => n(i).close())
      }, {
        header: ee(() => [
          r("span", Cr, [
            m(n(w), {
              icon: n(an)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", Ir, [
            r("span", _r, c(v.value), 1),
            r("span", $r, [
              O(c(n(sn)(p.value)) + " ", 1),
              r("span", xr, c(o.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), u("div", tc, [
            m(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", nc, c(U.value), 1),
            r("span", oc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", ic, [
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
          r("div", Or, [
            r("nav", Lr, [
              (a(), u(Y, null, ue(l, (f) => r("button", {
                key: f.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === f.key }]),
                onClick: (g) => n(i).activeSection.value = f.key
              }, [
                m(n(w), {
                  icon: f.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", Ar, c(f.label), 1),
                r("span", Mr, [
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
                  })) : n(i).sectionStatus.value[f.key].tone === "danger" ? (a(), u("span", Er)) : n(i).sectionStatus.value[f.key].tone === "warn" ? (a(), u("span", Tr)) : b("", !0),
                  n(i).sectionStatus.value[f.key].badge ? (a(), u("span", Pr, c(n(i).sectionStatus.value[f.key].badge), 1)) : b("", !0)
                ])
              ], 10, zr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              We(r("section", Dr, [
                r("div", Rr, [
                  r("span", Vr, [
                    m(n(w), {
                      icon: n(an)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Br, [
                    r("div", Fr, [
                      r("span", Ur, c(n(sn)(p.value)), 1),
                      n(fn)(p.value) ? (a(), u("span", Hr, "app")) : b("", !0),
                      p.value.deprecated ? (a(), u("span", jr, "deprecated")) : b("", !0)
                    ]),
                    r("div", Nr, c(o.component), 1)
                  ])
                ]),
                p.value.description ? (a(), u("p", Kr, c(p.value.description), 1)) : b("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", qr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                r("div", Wr, [
                  d[23] || (d[23] = r("label", { class: "km-label" }, "Version", -1)),
                  m(Vo, {
                    modelValue: n(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (f) => n(i).version.value = f),
                    items: n(i).versionOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Gr, [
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
                    ], 10, Zr),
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
                    ], 10, Yr)
                  ]),
                  r("p", Xr, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", Jr, [
                  r("div", Qr, [
                    m(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(n(yn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (a(), u("div", eu, [
                    m(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : b("", !0),
                  p.value.license ? (a(), u("div", tu, [
                    m(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(n(Un)(p.value.license)), 9, nu)
                  ])) : b("", !0),
                  p.value.type ? (a(), u("div", ou, [
                    m(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", iu, [
                    m(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", su, [
                    m(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = r("span", null, "Size", -1)),
                    r("b", null, c(n(mn)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  p.value.update_time ? (a(), u("div", au, [
                    m(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(n(Hn)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", lu, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[31] || (d[31] = O(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", ru, [
                  m(J, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "overview"]
              ]),
              We(r("section", uu, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[32] || (d[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, ue(4, (f) => r("div", {
                    class: "km-skel km-skel-card",
                    key: f
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", du, [
                  n(i).planCode.value ? (a(), u("span", cu, c(n(i).planCode.value), 1)) : b("", !0),
                  O(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  r("div", pu, [
                    m(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", fu, "· " + c(n(mn)(n(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[34] || (d[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(Y, null, ue(n(i).planRows.value, (f) => (a(), u("div", {
                    key: f.path || f.module,
                    class: ie(["km-mrow", { "km-mrow-direct": f.direct || f.module === o.component, "km-mrow-transitive": !(f.direct || f.module === o.component) }]),
                    style: Ut({ "--tree-level": f.level })
                  }, [
                    f.level > 0 ? (a(), be(n(w), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", mu)),
                    r("span", bu, c(f.direct || f.module === o.component ? "direct" : "transitive"), 1),
                    r("span", hu, c(f.module), 1),
                    f.version ? (a(), u("span", vu, c(f.version), 1)) : b("", !0),
                    f.constraint ? (a(), u("span", gu, c(f.constraint), 1)) : b("", !0),
                    d[33] || (d[33] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(Y, null, ue(n(i).badgesForNode(f), (g) => (a(), u("span", {
                      key: g.label,
                      class: ie(L(g.tone))
                    }, c(g.label), 3))), 128)),
                    f.size_bytes ? (a(), u("span", yu, c(n(mn)(f.size_bytes)), 1)) : b("", !0)
                  ], 6))), 128))
                ], 64)) : b("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "modules"]
              ]),
              We(r("section", ku, [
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
                  r("div", Su, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[37] || (d[37] = O(" Configuration ", -1)),
                    r("span", Cu, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", Iu, [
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
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", _u, c(n(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", $u, c(n(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    O(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", xu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  n(i).pendingCount.value ? (a(), u("div", Ou, [
                    r("span", Lu, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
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
                    r("div", zu, [
                      m(n(w), {
                        icon: f.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", Au, c(f.module), 1),
                      f.direct ? b("", !0) : (a(), u("span", Mu, "dependency"))
                    ]),
                    (a(!0), u(Y, null, ue(f.items, (g) => (a(), u("div", {
                      key: n(me)(g),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": M.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      r("div", Eu, [
                        r("span", Tu, c(g.name || n(me)(g)), 1),
                        g.required || g.missing ? (a(), u("span", Pu, "required")) : b("", !0),
                        g.expected_kind ? (a(), u("span", Du, c(g.expected_kind), 1)) : b("", !0),
                        d[44] || (d[44] = r("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(g) && n(i).canAutoFitRequirement(g) ? (a(), be(n(le), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: ($) => n(i).autoFitRequirement(g)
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
                      n(i).requirementReadOnly(g) ? (a(), u("div", Fu, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || n(me)(g),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(g),
                          list: k(g).length ? C(g) : void 0,
                          placeholder: n(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: ($) => n(i).setParameter(g, $.target.value)
                        }, null, 40, Ru),
                        k(g).length ? (a(), u("datalist", {
                          key: 0,
                          id: C(g)
                        }, [
                          (a(!0), u(Y, null, ue(k(g), ($) => (a(), u("option", {
                            key: $.value,
                            value: $.value,
                            title: $.title
                          }, c($.label), 9, Bu))), 128))
                        ], 8, Vu)) : b("", !0)
                      ], 64)),
                      r("div", Uu, [
                        _(g) ? (a(), u("span", Hu, [
                          m(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(_(g)), 1)
                        ])) : b("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), u("span", ju, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", Nu, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), u("span", Ku, [
                          m(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[45] || (d[45] = O(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        n(i).requirementReadOnly(g) ? (a(), u("span", qu, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(me)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(me)(g)}`
                      }, [
                        r("div", Gu, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(me)(g)].value)), 1),
                        r("p", null, c(n(i).pendingSuggestions.value[n(me)(g)].choice_reason), 1),
                        r("div", Zu, [
                          m(n(le), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: ($) => n(i).acceptSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[46] || (d[46] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          m(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).rejectSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[47] || (d[47] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          m(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).editSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[48] || (d[48] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Wu)) : b("", !0),
                      g.resolution_error ? (a(), u("div", Yu, [
                        r("span", Xu, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        O(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", Ju, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      g.description ? (a(), u("div", Qu, c(g.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", wu, [
                  m(n(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[36] || (d[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [cn, n(i).activeSection.value === "requirements"]
              ]),
              We(r("section", ed, [
                r("div", td, [
                  m(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[49] || (d[49] = O(" Security scan", -1))
                ]),
                d[64] || (d[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", nd, [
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
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", od, [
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
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", id, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", sd, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", ad, [
                  m(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", ld, [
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
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", rd, [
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
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", ud, [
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
                  ])) : n(i).scan.value.summary ? (a(), u("p", dd, c(n(i).scan.value.summary), 1)) : b("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", cd, [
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
                    r("div", pd, [
                      r("span", {
                        class: ie(["km-dot", A(f.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", fd, [
                        O(c(f.module), 1),
                        f.version ? (a(), u(Y, { key: 0 }, [
                          O("@" + c(f.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[62] || (d[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", md, c(f.status), 1)
                    ]),
                    f.summary ? (a(), u("p", bd, c(f.summary), 1)) : b("", !0),
                    (a(!0), u(Y, null, ue(f.findings, (g) => (a(), u("div", {
                      key: g.id,
                      class: ie(["km-finding", `km-sev-${j(g)}`])
                    }, [
                      m(n(w), {
                        icon: n(Bo)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", hd, [
                        r("div", vd, [
                          r("span", gd, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", yd, c(g.detail), 1)) : b("", !0),
                        g.location ? (a(), u("div", kd, c(g.location), 1)) : b("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: ($) => n(i).acknowledge(g)
                        }, [
                          m(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, wd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    f.findings.length ? b("", !0) : (a(), u("p", Sd, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Cd, [
                    We(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[14] || (d[14] = (f) => n(i).criticalConfirmed.value = f)
                    }, null, 512), [
                      [Ui, n(i).criticalConfirmed.value]
                    ]),
                    d[63] || (d[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64))
              ], 512), [
                [cn, n(i).activeSection.value === "scan"]
              ]),
              We(r("section", Id, [
                r("div", _d, [
                  m(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[65] || (d[65] = O(" Review & install", -1))
                ]),
                r("div", $d, [
                  r("div", xd, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).moduleCount.value), 1),
                    d[66] || (d[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", Od, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[67] || (d[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", Ld, [
                    m(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).migrations.value.length), 1),
                    d[68] || (d[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", zd, [
                    m(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scan.value.findings.length), 1),
                    d[69] || (d[69] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", Ad, [
                  d[72] || (d[72] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  m(Vo, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[15] || (d[15] = (f) => n(i).migrationPolicy.value = f),
                    items: n(i).migrationOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Md, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  n(i).migrations.value.length ? (a(), u("div", Ed, [
                    (a(!0), u(Y, null, ue(n(i).migrations.value, (f) => (a(), u("div", {
                      key: f.id,
                      class: "km-mig-row"
                    }, [
                      m(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", Td, c(f.id), 1),
                      d[70] || (d[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Pd, c(f.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  r("p", Dd, [
                    m(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[71] || (d[71] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Rd, [
                  d[75] || (d[75] = r("summary", null, "Advanced", -1)),
                  r("div", Vd, [
                    r("div", Bd, [
                      d[73] || (d[73] = r("span", null, "Installs as", -1)),
                      r("b", Fd, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", Ud, [
                      d[74] || (d[74] = r("span", null, "Version", -1)),
                      r("b", Hd, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", jd, [
                  r("div", Nd, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[76] || (d[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", Kd, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", qd, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[77] || (d[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", Wd, c(n(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", Gd, [
                  d[78] || (d[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, ue(n(i).resultExecution.value, (f, g) => (a(), u("div", {
                    key: `${f.step}-${g}`,
                    class: ie(["km-ledger-row", B(f.status)])
                  }, [
                    r("span", Zd, c(g + 1), 1),
                    r("span", Yd, c(n(i).executionStepLabel(f)), 1),
                    r("span", Xd, c(f.status), 1),
                    f.message ? (a(), u("span", Jd, c(f.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                n(i).resultError.value ? (a(), u("div", Qd, [
                  n(i).resultCode.value ? (a(), u("span", ec, c(n(i).resultCode.value), 1)) : b("", !0),
                  O(c(n(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), ac = { class: "d-hero" }, lc = { class: "d-hero-icon" }, rc = { class: "km-grow km-min0" }, uc = { class: "km-row-wrap" }, dc = { class: "d-hero-name" }, cc = { class: "d-ver" }, pc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, fc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, mc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, bc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, hc = { class: "d-hero-org" }, vc = {
  key: 0,
  class: "d-hero-desc"
}, gc = { class: "d-hero-actions" }, yc = ["href"], kc = ["href"], wc = { class: "d-grid" }, Sc = { class: "d-side" }, Cc = { class: "d-block" }, Ic = { class: "d-row" }, _c = { class: "d-row-v" }, $c = {
  key: 0,
  class: "d-row"
}, xc = { class: "d-row-v" }, Oc = {
  key: 1,
  class: "d-row"
}, Lc = ["title"], zc = {
  key: 2,
  class: "d-row"
}, Ac = { class: "d-row-v" }, Mc = {
  key: 3,
  class: "d-row"
}, Ec = {
  key: 4,
  class: "d-row"
}, Tc = { class: "d-row-v" }, Pc = {
  key: 5,
  class: "d-row"
}, Dc = { class: "d-row-v" }, Rc = {
  key: 6,
  class: "d-row"
}, Vc = { class: "d-row-v" }, Bc = {
  key: 0,
  class: "d-block"
}, Fc = { class: "km-pills" }, Uc = {
  key: 1,
  class: "d-block"
}, Hc = { class: "km-dep-list" }, jc = { class: "km-trunc" }, Nc = { class: "km-dim" }, Kc = {
  key: 2,
  class: "d-block"
}, qc = { class: "km-pills" }, Wc = { class: "d-main" }, Gc = { class: "d-tabs" }, Zc = ["disabled"], Yc = {
  key: 0,
  class: "km-dim"
}, Xc = { class: "d-tab-body" }, Jc = {
  key: 0,
  class: "km-loading"
}, Qc = {
  key: 0,
  class: "d-empty"
}, ep = {
  key: 1,
  class: "rm"
}, tp = {
  key: 2,
  class: "km-stack-lg"
}, np = { key: 0 }, op = { class: "d-block-title d-accent" }, ip = { class: "km-dim" }, sp = { class: "km-2col" }, ap = { class: "d-field-i" }, lp = { class: "km-grow km-min0" }, rp = { class: "d-cfg-name" }, up = {
  key: 0,
  class: "d-cfg-desc"
}, dp = { key: 1 }, cp = { class: "d-block-title" }, pp = { class: "km-2col" }, fp = { class: "d-field-i d-field-i-req" }, mp = { class: "km-grow km-min0" }, bp = { class: "d-cfg-name" }, hp = {
  key: 0,
  class: "d-cfg-desc"
}, vp = { class: "d-field-i d-field-i-req" }, gp = { class: "km-grow km-min0" }, yp = { class: "d-cfg-name" }, kp = {
  key: 0,
  class: "d-cfg-desc"
}, wp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Sp = { class: "d-block-title" }, Cp = { key: 0 }, Ip = { class: "d-sub" }, _p = { class: "km-pills" }, $p = {
  key: 1,
  class: "km-muted"
}, xp = {
  key: 1,
  class: "km-muted"
}, Op = {
  key: 2,
  class: "km-stack"
}, Lp = { class: "km-group-head" }, zp = { class: "km-dim" }, Ap = { class: "km-2col" }, Mp = { class: "d-entry-name" }, Ep = { class: "d-entry-id" }, Tp = {
  key: 0,
  class: "km-muted"
}, Pp = {
  key: 1,
  class: "d-vers"
}, Dp = { class: "d-ver-tag" }, Rp = {
  key: 0,
  class: "km-dim"
}, Vp = {
  key: 1,
  class: "km-dim km-inline"
}, Bp = {
  key: 2,
  class: "km-dim"
}, Fp = /* @__PURE__ */ Ht({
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
      detailTab: M,
      detailReadme: E,
      detailLoading: j,
      detailVersions: A,
      envVars: L,
      requirements: B,
      entryIcon: U,
      entryName: P,
      entryDesc: d,
      detailGroups: J
    } = t.page, f = N(() => t.page.selected.value);
    return (g, $) => {
      const ce = ze("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ut({ "--accent": n(o) ? n(gn)(n(o)) : "var(--p-primary-color)" })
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
        r("header", ac, [
          r("div", lc, [
            m(n(w), {
              icon: n(o) ? n(an)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", rc, [
            r("div", uc, [
              r("h2", dc, c(f.value.label), 1),
              r("span", cc, c(f.value.version || "—"), 1),
              n(fn)(n(o)) ? (a(), u("span", pc, "app")) : b("", !0),
              f.value.installed ? (a(), u("span", fc, "installed")) : b("", !0),
              n(s) ? (a(), u("span", mc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                $[5] || ($[5] = O(" private", -1))
              ])) : b("", !0),
              n(o)?.deprecated ? (a(), u("span", bc, "deprecated")) : b("", !0)
            ]),
            r("div", hc, c(f.value.component), 1),
            f.value.description ? (a(), u("p", vc, c(f.value.description), 1)) : b("", !0),
            r("div", gc, [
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
              ], 8, yc)) : b("", !0),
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
              ], 8, kc)) : b("", !0)
            ])
          ])
        ]),
        r("div", wc, [
          r("aside", Sc, [
            r("section", Cc, [
              r("div", Ic, [
                m(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[13] || ($[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", _c, c(n(yn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", $c, [
                m(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[14] || ($[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", xc, c(n(o).favorites_count), 1)
              ])) : b("", !0),
              n(o)?.license ? (a(), u("div", Oc, [
                m(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[15] || ($[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Un)(n(o).license)), 9, Lc)
              ])) : b("", !0),
              n(o)?.type ? (a(), u("div", zc, [
                m(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[16] || ($[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", Ac, c(n(o).type), 1)
              ])) : b("", !0),
              n(s) ? (a(), u("div", Mc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[17] || ($[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                $[18] || ($[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : b("", !0),
              n(o)?.update_time ? (a(), u("div", Ec, [
                m(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", Tc, c(n(Hn)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : b("", !0),
              n(S)?.entry_count ? (a(), u("div", Pc, [
                m(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Dc, c(n(S).entry_count), 1)
              ])) : b("", !0),
              n(S)?.size_bytes ? (a(), u("div", Rc, [
                m(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Vc, c(n(mn)(n(S).size_bytes)), 1)
              ])) : b("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", Bc, [
              $[22] || ($[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Fc, [
                (a(!0), u(Y, null, ue(n(o).keywords, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", Uc, [
              $[23] || ($[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Hc, [
                (a(!0), u(Y, null, ue(n(S).dependencies, (H, te) => (a(), u("div", {
                  key: te,
                  class: "km-dep"
                }, [
                  r("span", jc, c(H.org) + "/" + c(H.name), 1),
                  r("span", Nc, c(H.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", Kc, [
              $[24] || ($[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", qc, [
                (a(!0), u(Y, null, ue(n(S).lua_modules, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0)
          ]),
          r("main", Wc, [
            r("div", Gc, [
              r("button", {
                class: ie(["d-tab", { active: n(M) === "readme" }]),
                disabled: !n(E) && !n(j),
                onClick: $[1] || ($[1] = (H) => M.value = "readme")
              }, "Readme", 10, Zc),
              r("button", {
                class: ie(["d-tab", { active: n(M) === "overview" }]),
                onClick: $[2] || ($[2] = (H) => M.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: ie(["d-tab", { active: n(M) === "versions" }]),
                onClick: $[3] || ($[3] = (H) => M.value = "versions")
              }, [
                $[25] || ($[25] = O("Versions ", -1)),
                n(A).length ? (a(), u("span", Yc, c(n(A).length), 1)) : b("", !0)
              ], 2)
            ]),
            r("div", Xc, [
              n(j) ? (a(), u("div", Jc, [
                m(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                $[26] || ($[26] = O(" Loading… ", -1))
              ])) : n(M) === "readme" ? (a(), u(Y, { key: 1 }, [
                n(E) ? (a(), u("article", ep, [
                  m(ce, { source: n(E) }, null, 8, ["source"])
                ])) : (a(), u("div", Qc, [
                  m(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  $[27] || ($[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(M) === "overview" ? (a(), u("div", tp, [
                n(L).length ? (a(), u("section", np, [
                  r("div", op, [
                    m(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[28] || ($[28] = O(" Environment ", -1)),
                    r("span", ip, c(n(L).length), 1)
                  ]),
                  $[29] || ($[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", sp, [
                    (a(!0), u(Y, null, ue(n(L), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", ap, [
                        m(n(w), {
                          icon: n(U)(H, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", lp, [
                        r("span", rp, c(n(P)(H)), 1),
                        n(d)(H) ? (a(), u("span", up, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                n(B).length || (n(S)?.requirements || []).length ? (a(), u("section", dp, [
                  r("div", cp, [
                    m(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[30] || ($[30] = O(" Requires", -1))
                  ]),
                  $[31] || ($[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", pp, [
                    n(B).length ? (a(!0), u(Y, { key: 0 }, ue(n(B), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", fp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", mp, [
                        r("span", bp, c(n(P)(H)), 1),
                        n(d)(H) ? (a(), u("span", hp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, ue(n(S).requirements, (H, te) => (a(), u("div", {
                      key: te,
                      class: "d-field d-field-req"
                    }, [
                      r("span", vp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", gp, [
                        r("span", yp, c(H.name), 1),
                        H.description ? (a(), u("span", kp, c(H.description), 1)) : b("", !0),
                        H.default ? (a(), u("span", wp, "default: " + c(H.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                r("section", null, [
                  r("div", Sp, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    $[32] || ($[32] = O(" Provides", -1))
                  ]),
                  f.value.installed ? n(J).length ? (a(), u("div", Op, [
                    (a(!0), u(Y, null, ue(n(J), (H) => (a(), u("div", {
                      key: H.key
                    }, [
                      r("div", Lp, [
                        m(n(w), {
                          icon: H.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(H.label) + " ", 1),
                        r("span", zp, c(H.items.length), 1)
                      ]),
                      r("div", Ap, [
                        (a(!0), u(Y, null, ue(H.items, (te) => (a(), u("div", {
                          key: te.id,
                          class: "d-entry"
                        }, [
                          r("div", Mp, c(te.meta && te.meta.title || n(P)(te)), 1),
                          r("div", Ep, c(te.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", xp, "No registry entries.")) : (a(), u("div", Cp, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      r("p", Ip, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", _p, [
                        (a(!0), u(Y, null, ue(n(S).entry_kinds, (H) => (a(), u("span", {
                          key: H,
                          class: "provides-pill"
                        }, c(H), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", $p, [...$[33] || ($[33] = [
                      O("See the ", -1),
                      r("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                n(A).length ? (a(), u("div", Pp, [
                  (a(!0), u(Y, null, ue(n(A), (H) => (a(), u("div", {
                    key: H.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Dp, c(H.version), 1),
                    H.create_time ? (a(), u("span", Rp, c(n(Hn)(H.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    $[34] || ($[34] = r("span", { class: "km-grow" }, null, -1)),
                    H.download_count ? (a(), u("span", Vp, [
                      m(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(n(yn)(H.download_count)), 1)
                    ])) : b("", !0),
                    H.size_bytes ? (a(), u("span", Bp, c(n(mn)(H.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Tp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Up = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Hp = { class: "km-first-boot-title" }, jp = {
  key: 0,
  class: "km-first-boot-msg"
}, Np = { class: "km-first-boot-list" }, Kp = { class: "km-first-boot-name" }, qp = { class: "km-first-boot-state" }, Wp = {
  key: 0,
  class: "km-first-boot-msg"
}, Gp = {
  key: 1,
  class: "km-first-boot-msg"
}, Zp = {
  key: 2,
  class: "km-first-boot-msg"
}, Yp = {
  key: 3,
  class: "km-first-boot-msg"
}, Uo = 3e3, Xp = /* @__PURE__ */ Ht({
  __name: "FirstBootStatus",
  setup(e) {
    const t = bo(Nn), o = V(null);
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
    return jn(k), fo(() => {
      i = !0, s && clearTimeout(s);
    }), (C, _) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", Up, [
      r("p", Hp, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", jp, c(o.value.message), 1)) : b("", !0),
      r("ul", Np, [
        (a(!0), u(Y, null, ue(o.value.modules, (S) => (a(), u("li", {
          key: S.component,
          class: "km-first-boot-item"
        }, [
          m(n(w), {
            icon: h[S.status],
            class: ie(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", Kp, c(S.component), 1),
          r("span", qp, c(v[S.status]), 1),
          S.message ? (a(), u("span", Wp, c(S.message), 1)) : b("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", Gp, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", Zp, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", Yp, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
    ])) : b("", !0);
  }
}), Jp = { class: "km" }, Qp = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, ef = {
  key: 2,
  class: "km-denied"
}, tf = { class: "km-denied-box" }, nf = {
  key: 3,
  class: "km-scroll"
}, of = {
  key: 1,
  class: "km-list"
}, sf = { class: "km-sec-bar km-sec-bar-toolbar" }, af = { class: "km-controls" }, lf = {
  key: 0,
  class: "km-btn-count"
}, rf = { class: "km-hub-auth-panel" }, uf = { class: "km-hub-auth-row" }, df = {
  key: 0,
  class: "km-hub-auth-meta"
}, cf = {
  key: 1,
  class: "km-hub-auth-meta"
}, pf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, ff = { class: "km-hub-auth-org-name" }, mf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, bf = { class: "km-hub-auth-hint" }, hf = ["href"], vf = { class: "km-hub-auth-actions" }, gf = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, yf = { key: 0 }, kf = {
  key: 1,
  class: "km-msg km-msg-err"
}, wf = {
  key: 2,
  class: "km-msg"
}, Sf = {
  key: 3,
  class: "km-msg km-msg-err"
}, Cf = {
  key: 4,
  class: "km-loading km-center"
}, If = { key: 0 }, _f = { class: "hub-section-head" }, $f = { class: "feat-grid" }, xf = ["onClick"], Of = { class: "feat-icon" }, Lf = { class: "feat-body" }, zf = { class: "km-row-wrap" }, Af = { class: "feat-name" }, Mf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Ef = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Tf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Pf = { class: "feat-org" }, Df = {
  key: 0,
  class: "feat-desc"
}, Rf = { class: "feat-meta" }, Vf = { class: "meta-pill" }, Bf = { class: "meta-pill" }, Ff = ["title"], Uf = { class: "hub-section-head" }, Hf = { class: "hub-section-title" }, jf = { class: "hub-section-sub" }, Nf = { class: "mod-grid" }, Kf = ["onClick"], qf = { class: "mod-icon" }, Wf = { class: "mod-body" }, Gf = { class: "km-row-wrap" }, Zf = { class: "mod-name" }, Yf = { class: "mod-version" }, Xf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Jf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Qf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, em = { class: "mod-org" }, tm = {
  key: 0,
  class: "mod-desc"
}, nm = { class: "mod-foot" }, om = { class: "foot-stat" }, im = {
  key: 0,
  class: "foot-stat"
}, sm = ["title"], am = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, lm = {
  key: 6,
  class: "km-empty"
}, rm = { class: "km-muted" }, um = { class: "km-mono" }, dm = {
  key: 7,
  class: "km-empty"
}, cm = {
  key: 8,
  class: "km-empty"
}, pm = { class: "km-muted" }, fm = { class: "km-mono" }, mm = {
  key: 0,
  class: "km-installed"
}, bm = ["aria-expanded"], hm = { class: "km-sub" }, vm = {
  key: 0,
  class: "km-update-count"
}, gm = {
  key: 1,
  class: "km-update-count"
}, ym = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, km = {
  key: 1,
  class: "inst-toolbar"
}, wm = {
  key: 2,
  class: "inst-list"
}, Sm = ["onClick"], Cm = { class: "inst-icon" }, Im = { class: "km-grow km-min0" }, _m = { class: "km-row-tight" }, $m = { class: "inst-name" }, xm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Om = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Lm = {
  key: 2,
  class: "km-chip"
}, zm = ["title"], Am = { class: "inst-id" }, Mm = {
  key: 0,
  class: "km-dim"
}, Em = {
  key: 0,
  class: "inst-update-msg"
}, Tm = { class: "inst-ver" }, Pm = { class: "inst-migs" }, Dm = { class: "inst-actions" }, Rm = ["disabled", "aria-label", "onClick"], Vm = ["disabled", "aria-label", "onClick"], Bm = ["title", "aria-label"], Fm = ["aria-label", "onClick"], Um = ["title", "aria-label"], Hm = {
  key: 3,
  class: "km-empty inst-empty"
}, jm = { class: "km-modal-body" }, Nm = { class: "km-uninstall-target" }, Km = { class: "km-mono" }, qm = { class: "km-dim" }, Wm = {
  key: 0,
  class: "km-msg km-msg-err"
}, Gm = {
  key: 0,
  class: "km-code"
}, Zm = {
  key: 1,
  class: "km-mt"
}, Ym = {
  key: 1,
  class: "km-msg km-msg-info"
}, Xm = {
  key: 2,
  class: "km-running"
}, Jm = {
  key: 3,
  class: "km-uninstall-preview"
}, Qm = {
  key: 0,
  class: "km-msg"
}, eb = {
  key: 1,
  class: "km-preview-block"
}, tb = { class: "km-mono" }, nb = { class: "km-dim" }, ob = {
  key: 2,
  class: "km-preview-block"
}, ib = { class: "km-mono" }, sb = { class: "km-dim" }, ab = {
  key: 3,
  class: "km-preview-block"
}, lb = { class: "km-mono" }, rb = { class: "km-dim" }, ub = {
  key: 4,
  class: "km-ledger"
}, db = { class: "km-ledger-step" }, cb = { class: "km-grow" }, pb = { class: "km-chip" }, fb = {
  key: 0,
  class: "km-ledger-msg"
}, mb = {
  key: 5,
  class: "km-running"
}, bb = { class: "km-grow km-running-label" }, hb = { class: "km-dim" }, vb = /* @__PURE__ */ Ht({
  __name: "modules",
  setup(e) {
    const t = Nl(), {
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
      hubError: M,
      hubOrgs: E,
      hubIdentity: j,
      hubTokenStored: A,
      hubTokenExpired: L,
      hubTokenIcon: B,
      hubTokenButtonLabel: U,
      hubExpiry: P,
      saveHubToken: d,
      clearHubToken: J,
      selected: f,
      selectedModule: g,
      detailReadme: $,
      detailLoading: ce,
      detailTab: H,
      detailVersions: te,
      envVars: q,
      requirements: G,
      detailGroups: ae,
      versionMeta: T,
      selectedCanUpdate: F,
      selectedUpdateDisabledReason: Z,
      selectedCanUninstall: ne,
      selectedIsPrivate: X,
      selectedUninstallBlockedReason: se,
      entryName: he,
      entryDesc: ve,
      entryIcon: Ve,
      openDetail: Ge,
      closeDetail: jt,
      detailInstall: Et,
      detailUpdate: Be,
      detailUninstall: Nt,
      installed: bt,
      installedFilter: Ze,
      installedKindFilter: ht,
      installedTotal: et,
      updateScanLoading: tt,
      updateAllRunning: Ye,
      updateAllError: ut,
      availableUpdates: Ie,
      installedLoading: Fe,
      installedError: vt,
      installedOpen: Ue,
      catalog: Tt,
      catalogLoading: I,
      catalogError: z,
      catalogInstalledTotal: D,
      visibleCatalogInstalled: Q,
      browseFilter: oe,
      sortBy: de,
      availableItems: pe,
      featured: xe,
      sortedItems: nt,
      visibleInstalled: _e,
      catalogItemFor: gt,
      installedAccent: yt,
      installedIcon: He,
      installedIsRoot: ge,
      installedIsPrivate: kt,
      installedRole: wt,
      installedUsedBy: we,
      installedCanUpdate: je,
      installedUpdateDisabledReason: dt,
      installedCanUninstall: Kt,
      installedUninstallDisabledReason: Pt,
      installedMigrationSummary: rn,
      updateInfoForDep: ot,
      updateStatusLabel: qt,
      updateStatusIcon: Wt,
      updateStatusBusy: Oe,
      scanInstalledUpdates: Xe,
      updateInstalledDependency: St,
      updateAllAvailable: Ct,
      refreshAll: xt,
      installTarget: Ce,
      closeInstallDialog: Gt,
      onInstallChanged: Ot,
      openUpdateDialog: Dt,
      uninstallDialogOpen: it,
      uninstallDep: st,
      uninstallPolicy: Ae,
      uninstallRunning: Me,
      uninstallPreviewLoading: Ne,
      uninstallPreview: $e,
      uninstallExecution: It,
      uninstallCode: Ke,
      uninstallError: Rt,
      uninstallRequiredBy: Vt,
      uninstallBlockedReason: Pe,
      uninstallActionBlockedReason: qe,
      uninstallPhase: Zt,
      uninstallElapsedSec: Bt,
      openUninstallDialog: Yt,
      previewUninstall: _t,
      executionStepLabel: Xt,
      runUninstall: at
    } = t, Le = V(null);
    return (Lt, x) => (a(), u("div", Jp, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: ie(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : b("", !0),
      n(l) ? (a(), u("div", Qp, [
        m(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = O(" Loading modules… ", -1))
      ])) : n(p) ? (a(), u("div", ef, [
        r("div", tf, [
          m(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", nf, [
        n(f) ? (a(), be(Fp, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", of, [
          m(Xp),
          r("section", null, [
            r("div", sf, [
              r("div", af, [
                m(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Fe) || n(I),
                  onClick: n(xt)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Fe) || n(I) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(Fe) || n(I)) && "spin"]),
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
                  disabled: n(tt) || n(Ye) || n(Fe) || n(et) === 0,
                  onClick: n(Xe)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(tt) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(tt) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(le), {
                  size: "small",
                  disabled: n(Ye) || n(tt) || n(Ie).length === 0,
                  onClick: n(Ct)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ye) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Ye) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = O(" Update all ", -1)),
                    n(Ie).length ? (a(), u("span", lf, c(n(Ie).length), 1)) : b("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                We(r("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (y) => zt(oe) ? oe.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [An, n(oe)]
                ]),
                m(n(Mn), {
                  modelValue: n(de),
                  "onUpdate:modelValue": x[1] || (x[1] = (y) => zt(de) ? de.value = y : null),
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
                  ref: Le,
                  class: "km-hub-auth"
                }, [
                  m(n(le), {
                    size: "small",
                    severity: n(v) ? "secondary" : n(L) ? "warn" : void 0,
                    outlined: n(v) || n(L),
                    disabled: n(S),
                    onClick: x[2] || (x[2] = (y) => _.value = !n(_))
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: n(B),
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
                    "onUpdate:open": x[5] || (x[5] = (y) => zt(_) ? _.value = y : null),
                    anchor: Le.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      r("div", rf, [
                        x[21] || (x[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(A) ? (a(), u("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(L) && "is-expired"])
                        }, [
                          r("div", uf, [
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
                          n(k)?.registry ? (a(), u("div", df, c(n(k).registry), 1)) : b("", !0),
                          n(P) ? (a(), u("div", cf, "Expires " + c(n(P)), 1)) : b("", !0),
                          n(E).length ? (a(), u("div", pf, [
                            x[19] || (x[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Y, null, ue(n(E), (y) => (a(), u("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              m(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", ff, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", mf, c(y.role), 1)) : b("", !0)
                            ]))), 128))
                          ])) : b("", !0)
                        ], 2)) : b("", !0),
                        r("p", bf, [
                          O(c(n(A) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(A) ? (a(), u(Y, { key: 0 }, [
                            O("create a new one")
                          ], 64)) : b("", !0),
                          r("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(A) ? "↗" : "Create one →"), 9, hf)
                        ]),
                        We(r("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (y) => zt(C) ? C.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Hi(
                            //@ts-ignore
                            (...y) => n(d) && n(d)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [An, n(C)]
                        ]),
                        r("div", vf, [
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
            n(ut) ? (a(), u("div", gf, [
              O(c(n(ut).message) + " ", 1),
              n(ut).code ? (a(), u("code", yf, "(" + c(n(ut).code) + ")", 1)) : b("", !0)
            ])) : b("", !0),
            n(M) ? (a(), u("div", kf, c(n(M)), 1)) : b("", !0),
            !n(v) && n(L) ? (a(), u("div", wf, "Your Wippy Hub token is expired.")) : b("", !0),
            n(z) ? (a(), u("div", Sf, c(n(z)), 1)) : b("", !0),
            n(I) || n(Fe) ? (a(), u("div", Cf, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[22] || (x[22] = O(" Loading modules… ", -1))
            ])) : n(pe).length > 0 ? (a(), u(Y, { key: 5 }, [
              n(xe).length ? (a(), u("div", If, [
                r("div", _f, [
                  m(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[23] || (x[23] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[24] || (x[24] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", $f, [
                  (a(!0), u(Y, null, ue(n(xe), (y) => (a(), u("button", {
                    key: "f" + n(Fn)(y),
                    class: "feat-card",
                    style: Ut({ "--accent": n(gn)(y) }),
                    onClick: (Je) => n(Ge)(y)
                  }, [
                    x[26] || (x[26] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", Of, [
                      m(n(w), {
                        icon: n(an)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Lf, [
                      r("span", zf, [
                        r("span", Af, c(n(sn)(y)), 1),
                        n(fn)(y) ? (a(), u("span", Mf, "app")) : b("", !0),
                        n(vn)(y) ? (a(), u("span", Ef, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[25] || (x[25] = O(" private", -1))
                        ])) : b("", !0),
                        y.deprecated ? (a(), u("span", Tf, "deprecated")) : b("", !0)
                      ]),
                      r("span", Pf, c(n(Dn)(y)), 1),
                      y.description ? (a(), u("span", Df, c(y.description), 1)) : b("", !0),
                      r("span", Rf, [
                        r("span", Vf, [
                          m(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.latest_version || "?"), 1)
                        ]),
                        r("span", Bf, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(yn)(y.total_downloads)), 1)
                        ]),
                        y.license ? (a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: y.license
                        }, [
                          m(n(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(Un)(y.license)), 1)
                        ], 8, Ff)) : b("", !0)
                      ])
                    ])
                  ], 12, xf))), 128))
                ])
              ])) : b("", !0),
              r("div", {
                class: ie(n(xe).length ? "km-mt-sm" : "")
              }, [
                r("div", Uf, [
                  m(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Hf, c(n(xe).length ? "All modules" : "Available"), 1),
                  r("span", jf, c(n(pe).length) + " available", 1)
                ]),
                r("div", Nf, [
                  (a(!0), u(Y, null, ue(n(nt), (y) => (a(), u("button", {
                    key: n(Fn)(y),
                    class: "mod-card",
                    style: Ut({ "--accent": n(gn)(y) }),
                    onClick: (Je) => n(Ge)(y)
                  }, [
                    r("span", qf, [
                      m(n(w), {
                        icon: n(an)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Wf, [
                      r("span", Gf, [
                        r("span", Zf, c(n(sn)(y)), 1),
                        r("span", Yf, c(y.latest_version || "—"), 1),
                        n(fn)(y) ? (a(), u("span", Xf, "app")) : b("", !0),
                        n(vn)(y) ? (a(), u("span", Jf, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[27] || (x[27] = O(" private", -1))
                        ])) : b("", !0),
                        y.deprecated ? (a(), u("span", Qf, "deprecated")) : b("", !0)
                      ]),
                      r("span", em, c(n(Dn)(y)), 1),
                      y.description ? (a(), u("span", tm, c(y.description), 1)) : b("", !0),
                      r("span", nm, [
                        r("span", om, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(yn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", im, [
                          m(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.favorites_count), 1)
                        ])) : b("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(n(Un)(y.license)), 9, sm)) : b("", !0),
                        y.update_time ? (a(), u("span", am, c(n(Hn)(y.update_time, { maxUnit: "year" })), 1)) : b("", !0)
                      ])
                    ])
                  ], 12, Kf))), 128))
                ])
              ], 2)
            ], 64)) : !n(z) && n(Tt).length === 0 ? (a(), u("div", lm, [
              m(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", rm, [
                x[28] || (x[28] = O(" No modules tagged ", -1)),
                r("code", um, c(n(o)), 1),
                x[29] || (x[29] = O(" are published yet. ", -1))
              ])
            ])) : !n(z) && n(oe) ? (a(), u("div", dm, [...x[30] || (x[30] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(z) ? b("", !0) : (a(), u("div", cm, [
              m(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", pm, [
                x[31] || (x[31] = O(" All ", -1)),
                r("code", fm, c(n(o)), 1),
                x[32] || (x[32] = O(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(bt).length > 0 || n(vt) ? (a(), u("section", mm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": n(Ue),
              onClick: x[6] || (x[6] = (y) => Ue.value = !n(Ue))
            }, [
              m(n(w), {
                icon: n(Ue) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[33] || (x[33] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", hm, [
                O(c(n(_e).length), 1),
                n(_e).length !== n(et) ? (a(), u(Y, { key: 0 }, [
                  O(" of " + c(n(et)), 1)
                ], 64)) : b("", !0),
                O(" module" + c(n(_e).length === 1 ? "" : "s"), 1)
              ]),
              n(D) > 0 && n(D) !== n(et) ? (a(), u("span", vm, c(n(Q)) + " of " + c(n(D)) + " hub module" + c(n(D) === 1 ? "" : "s"), 1)) : b("", !0),
              n(Ie).length ? (a(), u("span", gm, c(n(Ie).length) + " update" + c(n(Ie).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, bm),
            n(Ue) ? (a(), u(Y, { key: 0 }, [
              n(vt) ? (a(), u("div", ym, c(n(vt)), 1)) : b("", !0),
              n(bt).length > 0 ? (a(), u("div", km, [
                We(r("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (y) => zt(Ze) ? Ze.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [An, n(Ze)]
                ]),
                m(n(Mn), {
                  modelValue: n(ht),
                  "onUpdate:modelValue": x[8] || (x[8] = (y) => zt(ht) ? ht.value = y : null),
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
              n(_e).length > 0 ? (a(), u("div", wm, [
                (a(!0), u(Y, null, ue(n(_e), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Ut({ "--accent": n(yt)(y) }),
                  onClick: (Je) => n(Ge)(y)
                }, [
                  x[35] || (x[35] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", Cm, [
                    m(n(w), {
                      icon: n(He)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Im, [
                    r("div", _m, [
                      r("span", $m, c(y.component), 1),
                      n(fn)(n(gt)(y.component)) ? (a(), u("span", xm, "app")) : b("", !0),
                      r("span", {
                        class: ie(n(ge)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(wt)(y)), 3),
                      n(kt)(y) ? (a(), u("span", Om, [
                        m(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[34] || (x[34] = O(" private", -1))
                      ])) : b("", !0),
                      y.source ? (a(), u("span", Lm, c(y.source), 1)) : b("", !0),
                      n(ot)(y) && n(ot)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ie(["inst-update", n(ot)(y)?.status]),
                        title: n(ot)(y)?.message || ""
                      }, [
                        m(n(w), {
                          icon: n(Wt)(y),
                          class: ie(["km-i-xs", n(Oe)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(qt)(y)), 1)
                      ], 10, zm)) : b("", !0)
                    ]),
                    r("div", Am, [
                      O(c(y.id) + " ", 1),
                      n(we)(y) ? (a(), u("span", Mm, " · " + c(n(we)(y)), 1)) : b("", !0)
                    ]),
                    n(ot)(y)?.message ? (a(), u("div", Em, c(n(ot)(y)?.message), 1)) : b("", !0)
                  ]),
                  r("span", Tm, c(n(ft)(y)), 1),
                  r("span", Pm, c(n(rn)(y)), 1),
                  r("div", Dm, [
                    n(ot)(y)?.status === "available" || n(Oe)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: n(Oe)(y) || n(Ye),
                      "aria-label": `Update ${y.component}`,
                      onClick: zn((Je) => n(St)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: n(Wt)(y),
                        class: ie(["km-i", n(Oe)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Rm)) : n(je)(y) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Ye),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: zn((Je) => n(Dt)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Vm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(dt)(y),
                      "aria-label": `Cannot update ${y.component}: ${n(dt)(y)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Bm)),
                    n(Kt)(y) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: zn((Je) => n(Yt)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Fm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Pt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${n(Pt)(y)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Um))
                  ]),
                  m(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Sm))), 128))
              ])) : n(bt).length > 0 ? (a(), u("div", Hm, [
                m(n(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                x[36] || (x[36] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : b("", !0)
            ], 64)) : b("", !0)
          ])) : b("", !0)
        ]))
      ])),
      n(Ce) ? (a(), be(sc, {
        key: 4,
        open: !0,
        mode: n(Ce).mode,
        component: n(Ce).component,
        version: n(Ce).version,
        "current-id": n(Ce).currentId,
        "catalog-item": n(Ce).catalogItem,
        "installed-dep": n(Ce).installedDep,
        onClose: n(Gt),
        onChanged: n(Ot)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      m(n(ni), {
        visible: n(it),
        "onUpdate:visible": x[11] || (x[11] = (y) => zt(it) ? it.value = y : null),
        modal: "",
        closable: !n(Me),
        "dismissable-mask": !n(Me),
        "close-on-escape": !n(Me),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...x[37] || (x[37] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          m(n(le), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(Me),
            onClick: x[10] || (x[10] = (y) => it.value = !1)
          }, {
            default: ee(() => [...x[50] || (x[50] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          m(n(le), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(Me) || n(Ne),
            onClick: n(_t)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(Ne) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(Ne) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[51] || (x[51] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          m(n(le), {
            size: "small",
            severity: "danger",
            disabled: !!n(qe),
            title: n(qe) || void 0,
            onClick: n(at)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(Me) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(Me) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          r("div", jm, [
            r("p", Nm, [
              x[38] || (x[38] = O(" Uninstall ", -1)),
              r("code", Km, c(n(st)?.component), 1),
              r("span", qm, "(" + c(n(st)?.id) + ")", 1)
            ]),
            r("div", null, [
              x[39] || (x[39] = r("label", { class: "km-label" }, "Migration policy", -1)),
              m(n(Mn), {
                modelValue: n(Ae),
                "onUpdate:modelValue": x[9] || (x[9] = (y) => zt(Ae) ? Ae.value = y : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              x[40] || (x[40] = r("p", { class: "km-req-desc" }, [
                O("Default "),
                r("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(Rt) ? (a(), u("div", Wm, [
              n(Ke) ? (a(), u("span", Gm, c(n(Ke)), 1)) : b("", !0),
              O(c(n(Rt)) + " ", 1),
              n(Vt).length ? (a(), u("div", Zm, "required by: " + c(n(Vt).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            n(Pe) ? (a(), u("div", Ym, [
              x[41] || (x[41] = r("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(n(Pe)), 1)
            ])) : b("", !0),
            n(Ne) ? (a(), u("div", Xm, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[42] || (x[42] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n($e) ? (a(), u("div", Jm, [
              n($e).warnings?.length ? (a(), u("div", Qm, [
                (a(!0), u(Y, null, ue(n($e).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : b("", !0),
              n($e).removed?.length ? (a(), u("div", eb, [
                x[44] || (x[44] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Y, null, ue(n($e).removed, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", tb, c(y.name || y.component), 1),
                  x[43] || (x[43] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", nb, c(y.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n($e).kept?.length ? (a(), u("div", ob, [
                x[46] || (x[46] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Y, null, ue(n($e).kept, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ib, c(y.name || y.component), 1),
                  x[45] || (x[45] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", sb, c(y.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n($e).kept_under_uncertainty?.length ? (a(), u("div", ab, [
                x[48] || (x[48] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Y, null, ue(n($e).kept_under_uncertainty, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", lb, c(y.name || y.component), 1),
                  x[47] || (x[47] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", rb, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            n(It).length ? (a(), u("div", ub, [
              x[49] || (x[49] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, ue(n(It), (y, Je) => (a(), u("div", {
                key: `${y.step}-${Je}`,
                class: ie(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", db, c(Je + 1), 1),
                r("span", cb, c(n(Xt)(y)), 1),
                r("span", pb, c(y.status), 1),
                y.message ? (a(), u("span", fb, c(y.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            n(Me) ? (a(), u("div", mb, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", bb, c(n(Zt)), 1),
              r("span", hb, c(n(Bt)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Ib = {
  rootComponent: vb,
  plugins: [Ri]
};
export {
  Ib as mountConfig
};
//# sourceMappingURL=lazy-mount-DnPeJweq.js.map
