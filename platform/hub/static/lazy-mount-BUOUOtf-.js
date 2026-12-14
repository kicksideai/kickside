import { s as Bt, B as At, a as Bo, b as Qt, c as an, f as yt, R as ro, L as Fo, d as Ve, v as Jt, e as bi, U as hi, I as ho, g as vi, r as Uo, h as gi, i as Ho, j as jo, C as yi, k as ki, S as Ko, _ as wi, x as en, m as Si, z as No, n as Tn, o as dn, T as cn, F as Ci, M as vo, p as Ii, q as _i, Y as $i, t as xi, u as Oi, D as Li, O as zi, $ as Ai, J as Mi, w as Xt, y as Ei, P as Ti } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as Z, createElementVNode as r, renderSlot as ue, createTextVNode as O, toDisplayString as c, resolveComponent as Ee, resolveDirective as uo, withDirectives as Qe, createBlock as he, resolveDynamicComponent as hn, withCtx as Q, createCommentVNode as m, normalizeClass as ie, computed as N, createVNode as f, Transition as qo, Fragment as X, renderList as de, normalizeProps as Pi, createSlots as Ri, withModifiers as Ln, defineComponent as qt, ref as D, watch as lt, nextTick as nn, onBeforeUnmount as co, normalizeStyle as Nt, onUnmounted as po, onMounted as Hn, unref as n, useId as Di, vModelText as zn, vShow as pn, vModelCheckbox as Vi, useTemplateRef as Bi, isRef as Dt, withKeys as Fi } from "vue";
import { Icon as k } from "@iconify/vue";
import { s as Ui, m as vn, r as at, a as Pn, b as on, c as Rn, K as Vt, d as go, e as Ke, f as Gn, p as Dn, g as tn, i as Vn, h as Hi, j as yo, k as ji, l as Bn, n as Ki, o as Ni, q as qi, t as Wi, u as Gi, v as Wo, w as sn, x as gn, y as fo, z as Zi, A as On, B as be, C as Yi, D as Xi, E as Ji, F as Qi, G as es, H as mn, I as yn, J as Fn, L as bn } from "./requiredSetup-DbKf9gJ3.js";
import { api as jn, loadByTagName as Go, host as Zo, on as ts } from "@wippy-fe/proxy";
var Kn = {
  name: "SpinnerIcon",
  extends: Bt
};
function ns(e) {
  return as(e) || ss(e) || is(e) || os();
}
function os() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function is(e, t) {
  if (e) {
    if (typeof e == "string") return Zn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Zn(e, t) : void 0;
  }
}
function ss(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function as(e) {
  if (Array.isArray(e)) return Zn(e);
}
function Zn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ls(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ns(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Kn.render = ls;
var rs = `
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
`, us = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Qt(o.value) && String(o.value).length === 1,
      "p-badge-dot": Bo(o.value) && !s.$slots.default,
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
}, ds = At.extend({
  name: "badge",
  style: rs,
  classes: us
}), cs = {
  name: "BaseBadge",
  extends: an,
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
  style: ds,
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
function ko(e, t, o) {
  return (t = ps(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ps(e) {
  var t = fs(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function fs(e, t) {
  if (kn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Yo = {
  name: "Badge",
  extends: cs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return yt(ko(ko({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ms = ["data-p"];
function bs(e, t, o, s, i, l) {
  return a(), u("span", Z({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [ue(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, ms);
}
Yo.render = bs;
var hs = `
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
function gt(e, t, o) {
  return (t = vs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function vs(e) {
  var t = gs(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function gs(e, t) {
  if (wn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ys = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", gt(gt(gt(gt(gt(gt(gt(gt(gt({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", gt({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, ks = At.extend({
  name: "button",
  style: hs,
  classes: ys
}), ws = {
  name: "BaseButton",
  extends: an,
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
  style: ks,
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
function je(e, t, o) {
  return (t = Ss(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ss(e) {
  var t = Cs(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Cs(e, t) {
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
  extends: ws,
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
      return Z(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Bo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return yt(je(je(je(je(je(je(je(je(je(je({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return yt(je(je({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return yt(je(je({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Kn,
    Badge: Yo
  },
  directives: {
    ripple: ro
  }
}, Is = ["data-p"], _s = ["data-p"];
function $s(e, t, o, s, i, l) {
  var p = Ee("SpinnerIcon"), h = Ee("Badge"), v = uo("ripple");
  return e.asChild ? ue(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : Qe((a(), he(hn(e.as), Z({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: Q(function() {
      return [ue(e.$slots, "default", {}, function() {
        return [e.loading ? ue(e.$slots, "loadingicon", Z({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", Z({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), he(p, Z({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ue(e.$slots, "icon", Z({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", Z({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Is)) : m("", !0)];
        }), e.label ? (a(), u("span", Z({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, _s)) : m("", !0), e.badge ? (a(), he(h, {
          key: 3,
          value: e.badge,
          class: ie(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
le.render = $s;
var mo = {
  name: "TimesIcon",
  extends: Bt
};
function xs(e) {
  return As(e) || zs(e) || Ls(e) || Os();
}
function Os() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ls(e, t) {
  if (e) {
    if (typeof e == "string") return Yn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Yn(e, t) : void 0;
  }
}
function zs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function As(e) {
  if (Array.isArray(e)) return Yn(e);
}
function Yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ms(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), xs(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mo.render = Ms;
var Xo = {
  name: "WindowMaximizeIcon",
  extends: Bt
};
function Es(e) {
  return Ds(e) || Rs(e) || Ps(e) || Ts();
}
function Ts() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ps(e, t) {
  if (e) {
    if (typeof e == "string") return Xn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Xn(e, t) : void 0;
  }
}
function Rs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ds(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Vs(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Es(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xo.render = Vs;
var Jo = {
  name: "WindowMinimizeIcon",
  extends: Bt
};
function Bs(e) {
  return js(e) || Hs(e) || Us(e) || Fs();
}
function Fs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Us(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Jn(e, t) : void 0;
  }
}
function Hs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function js(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ks(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Bs(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Jo.render = Ks;
var Ns = At.extend({
  name: "focustrap-directive"
}), qs = bi.extend({
  style: Ns
});
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function wo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function So(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? wo(Object(o), !0).forEach(function(s) {
      Ws(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : wo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Ws(e, t, o) {
  return (t = Gs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Gs(e) {
  var t = Zs(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Zs(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ys = qs.extend("focustrap", {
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
            var y = function(_) {
              var w = ho(_) ? ho(_, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? _ : Jt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Jt(_);
              return Qt(w) ? w : _.nextSibling && y(_.nextSibling);
            };
            Ve(y(v.nextSibling));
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
        value: So(So({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, p = s.firstFocusableSelector, h = p === void 0 ? "" : p, v = s.autoFocus, y = v === void 0 ? !1 : v, I = Jt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      y && !I && (I = Jt(t, this.getComputedSelector(h))), Ve(I);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Jt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ve(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Fo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ve(l);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, l = i.tabIndex, p = l === void 0 ? 0 : l, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, y = i.lastFocusableSelector, I = y === void 0 ? "" : y, _ = function(H) {
        return hi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: H?.bind(s)
        });
      }, w = _(this.onFirstHiddenElementFocus), L = _(this.onLastHiddenElementFocus);
      w.$_pfocustrap_lasthiddenfocusableelement = L, w.$_pfocustrap_focusableselector = v, w.setAttribute("data-pc-section", "firstfocusableelement"), L.$_pfocustrap_firsthiddenfocusableelement = w, L.$_pfocustrap_focusableselector = I, L.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(w), t.append(L);
    }
  }
});
function Co() {
  gi({
    variableName: Uo("scrollbar.width").name
  });
}
function Io() {
  vi({
    variableName: Uo("scrollbar.width").name
  });
}
var Xs = `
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
`, Js = {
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
}, Qs = {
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
}, ea = At.extend({
  name: "dialog",
  style: Xs,
  classes: Qs,
  inlineStyles: Js
}), ta = {
  name: "BaseDialog",
  extends: an,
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
  style: ea,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, Qo = {
  name: "Dialog",
  extends: ta,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && en.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && en.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Si(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ve(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && en.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Ve(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Co() : Io());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Co();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Io();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", wi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Ko(document.body, {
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
          var s = jo(t.container), i = yi(t.container), l = o.pageX - t.lastPageX, p = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + l, y = h.top + p, I = ki(), _ = getComputedStyle(t.container), w = parseFloat(_.marginLeft), L = parseFloat(_.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < I.width && (t.lastPageX = o.pageX, t.container.style.left = v - w + "px"), y >= t.minY && y + i < I.height && (t.lastPageY = o.pageY, t.container.style.top = y - L + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - w + "px", t.lastPageY = o.pageY, t.container.style.top = y - L + "px");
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
      return yt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: ro,
    focustrap: Ys
  },
  components: {
    Button: le,
    Portal: Ho,
    WindowMinimizeIcon: Jo,
    WindowMaximizeIcon: Xo,
    TimesIcon: mo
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
function _o(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function $o(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _o(Object(o), !0).forEach(function(s) {
      na(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : _o(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function na(e, t, o) {
  return (t = oa(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function oa(e) {
  var t = ia(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function ia(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var sa = ["data-p"], aa = ["aria-labelledby", "aria-modal", "data-p"], la = ["id"], ra = ["data-p"];
function ua(e, t, o, s, i, l) {
  var p = Ee("Button"), h = Ee("Portal"), v = uo("focustrap");
  return a(), he(h, {
    appendTo: e.appendTo
  }, {
    default: Q(function() {
      return [i.containerVisible ? (a(), u("div", Z({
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
      }, e.ptm("mask")), [f(qo, Z({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: Q(function() {
          return [e.visible ? Qe((a(), u("div", Z({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? ue(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(I) {
              return l.maximize(I);
            },
            initDragCallback: l.initDrag
          }) : (a(), u(X, {
            key: 1
          }, [e.showHeader ? (a(), u("div", Z({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [ue(e.$slots, "header", {
            class: ie(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", Z({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, la)) : m("", !0)];
          }), r("div", Z({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ue(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(I) {
              return l.maximize(I);
            }
          }, function() {
            return [f(p, Z({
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
              icon: Q(function(y) {
                return [ue(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), he(hn(l.maximizeIconComponent), Z({
                    class: [y.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? ue(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [f(p, Z({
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
              icon: Q(function(y) {
                return [ue(e.$slots, "closeicon", {}, function() {
                  return [(a(), he(hn(e.closeIcon ? "span" : "TimesIcon"), Z({
                    class: [e.closeIcon, y.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : m("", !0)], 16)], 16)) : m("", !0), r("div", Z({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, $o($o({}, e.contentProps), e.ptm("content"))), [ue(e.$slots, "default")], 16, ra), e.footer || e.$slots.footer ? (a(), u("div", Z({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ue(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, aa)), [[v, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, sa)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Qo.render = ua;
var ei = {
  name: "BlankIcon",
  extends: Bt
};
function da(e) {
  return ma(e) || fa(e) || pa(e) || ca();
}
function ca() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pa(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Qn(e, t) : void 0;
  }
}
function fa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ma(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ba(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), da(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ei.render = ba;
var ti = {
  name: "CheckIcon",
  extends: Bt
};
function ha(e) {
  return ka(e) || ya(e) || ga(e) || va();
}
function va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ga(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function ya(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ka(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function wa(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ha(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ti.render = wa;
var ni = {
  name: "ChevronDownIcon",
  extends: Bt
};
function Sa(e) {
  return $a(e) || _a(e) || Ia(e) || Ca();
}
function Ca() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ia(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function _a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $a(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function xa(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Sa(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ni.render = xa;
var oi = {
  name: "SearchIcon",
  extends: Bt
};
function Oa(e) {
  return Ma(e) || Aa(e) || za(e) || La();
}
function La() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function za(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function Aa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ma(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ea(e, t, o, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Oa(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
oi.render = Ea;
var Ta = `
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
`, Pa = {
  root: "p-iconfield"
}, Ra = At.extend({
  name: "iconfield",
  style: Ta,
  classes: Pa
}), Da = {
  name: "BaseIconField",
  extends: an,
  style: Ra,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ii = {
  name: "IconField",
  extends: Da,
  inheritAttrs: !1
};
function Va(e, t, o, s, i, l) {
  return a(), u("div", Z({
    class: e.cx("root")
  }, e.ptmi("root")), [ue(e.$slots, "default")], 16);
}
ii.render = Va;
var Ba = {
  root: "p-inputicon"
}, Fa = At.extend({
  name: "inputicon",
  classes: Ba
}), Ua = {
  name: "BaseInputIcon",
  extends: an,
  style: Fa,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, si = {
  name: "InputIcon",
  extends: Ua,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ha(e, t, o, s, i, l) {
  return a(), u("span", Z({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ue(e.$slots, "default")], 16);
}
si.render = Ha;
var ai = {
  name: "BaseInput",
  extends: Ui,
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
}, ja = `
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
}, Na = At.extend({
  name: "inputtext",
  style: ja,
  classes: Ka
}), qa = {
  name: "BaseInputText",
  extends: ai,
  style: Na,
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
function Wa(e, t, o) {
  return (t = Ga(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ga(e) {
  var t = Za(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Za(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var li = {
  name: "InputText",
  extends: qa,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return Z(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return yt(Wa({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ya = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Xa(e, t, o, s, i, l) {
  return a(), u("input", Z({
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
  }, l.attrs), null, 16, Ya);
}
li.render = Xa;
var Ja = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Qa = `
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
`, xo = At.extend({
  name: "virtualscroller",
  css: Qa,
  style: Ja
}), el = {
  name: "BaseVirtualScroller",
  extends: an,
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
  style: xo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    xo.loadCSS({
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
function fn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Oo(Object(o), !0).forEach(function(s) {
      ri(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Oo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function ri(e, t, o) {
  return (t = tl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function tl(e) {
  var t = nl(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function nl(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ui = {
  name: "VirtualScroller",
  extends: el,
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
      Tn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = dn(this.element), this.defaultHeight = cn(this.element), this.defaultContentWidth = dn(this.content), this.defaultContentHeight = cn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var o = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), l = this.isHorizontal(), p = i ? t.every(function(b) {
        return b > -1;
      }) : t > -1;
      if (p) {
        var h = this.first, v = this.element, y = v.scrollTop, I = y === void 0 ? 0 : y, _ = v.scrollLeft, w = _ === void 0 ? 0 : _, L = this.calculateNumItems(), T = L.numToleratedItems, H = this.getContentPosition(), E = this.itemSize, z = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 ? arguments[1] : void 0;
          return S <= $ ? 0 : S;
        }, U = function(S, $, pe) {
          return S * $ + pe;
        }, F = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: S,
            top: $,
            behavior: s
          });
        }, P = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, j = !1;
        i ? (P = {
          rows: z(t[0], T[0]),
          cols: z(t[1], T[1])
        }, F(U(P.cols, E[1], H.left), U(P.rows, E[0], H.top)), j = this.lastScrollPos.top !== I || this.lastScrollPos.left !== w, d = P.rows !== h.rows || P.cols !== h.cols) : (P = z(t, T), l ? F(U(P, E, H.left), I) : F(w, U(P, E, H.top)), j = this.lastScrollPos !== (l ? w : I), d = P !== h), this.isRangeChanged = d, j && (this.first = P);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var l = this.isBoth(), p = this.isHorizontal(), h = l ? t.every(function(E) {
          return E > -1;
        }) : t > -1;
        if (h) {
          var v = this.getRenderedRange(), y = v.first, I = v.viewport, _ = function() {
            var z = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, U = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: z,
              top: U,
              behavior: i
            });
          }, w = o === "to-start", L = o === "to-end";
          if (w) {
            if (l)
              I.first.rows - y.rows > t[0] ? _(I.first.cols * this.itemSize[1], (I.first.rows - 1) * this.itemSize[0]) : I.first.cols - y.cols > t[1] && _((I.first.cols - 1) * this.itemSize[1], I.first.rows * this.itemSize[0]);
            else if (I.first - y > t) {
              var T = (I.first - 1) * this.itemSize;
              p ? _(T, 0) : _(0, T);
            }
          } else if (L) {
            if (l)
              I.last.rows - y.rows <= t[0] + 1 ? _(I.first.cols * this.itemSize[1], (I.first.rows + 1) * this.itemSize[0]) : I.last.cols - y.cols <= t[1] + 1 && _((I.first.cols + 1) * this.itemSize[1], I.first.rows * this.itemSize[0]);
            else if (I.last - y <= t + 1) {
              var H = (I.first + 1) * this.itemSize;
              p ? _(H, 0) : _(0, H);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(_, w) {
        return Math.floor(_ / (w || _));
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
          var y = l ? v : h;
          o = t(y, this.itemSize), s = o + this.numItemsInViewport;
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, h = function(w, L) {
        return Math.ceil(w / (L || w));
      }, v = function(w) {
        return Math.ceil(w / 2);
      }, y = t ? {
        rows: h(p, s[0]),
        cols: h(l, s[1])
      } : h(o ? l : p, s), I = this.d_numToleratedItems || (t ? [v(y.rows), v(y.cols)] : v(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: I
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, p = i.numToleratedItems, h = function(I, _, w) {
        var L = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(I + _ + (I < w ? 2 : 3) * w, L);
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
        var y;
        t.lazyLoadState = {
          first: t.step ? o ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : v, ((y = t.items) === null || y === void 0 ? void 0 : y.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var o = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [dn(t.element), cn(t.element)], p = l[0], h = l[1];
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), p = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), h = function(y, I) {
          return t.element.style[y] = I;
        };
        o || s ? (h("height", p), h("width", l)) : h("height", p);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), p = function(v, y, I) {
          var _ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = fn(fn({}, t.spacerStyle), ri({}, "".concat(v), (y || []).length * I + _ + "px"));
        };
        s ? (p("height", o, this.itemSize[0], l.y), p("width", this.columns || o[1], this.itemSize[1], l.x)) : i ? p("width", this.columns || o, this.itemSize, l.x) : p("height", o, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, p = function(I, _) {
          return I * _;
        }, h = function() {
          var I = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = fn(fn({}, o.contentStyle), {
            transform: "translate3d(".concat(I, "px, ").concat(_, "px, 0)")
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
      var o = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), p = this.getContentPosition(), h = function(K, ee) {
        return K ? K > ee ? K - ee : K : 0;
      }, v = function(K, ee) {
        return Math.floor(K / (ee || K));
      }, y = function(K, ee, q, Y, ae, A) {
        return K <= ae ? ae : A ? q - Y - ae : ee + ae - 1;
      }, I = function(K, ee, q, Y, ae, A, V, G) {
        if (K <= A) return 0;
        var te = Math.max(0, V ? K < ee ? q : K - A : K > ee ? q : K - 2 * A), ne = o.getLast(te, G);
        return te > ne ? ne - ae : te;
      }, _ = function(K, ee, q, Y, ae, A) {
        var V = ee + Y + 2 * ae;
        return K >= ae && (V += ae + 1), o.getLast(V, A);
      }, w = h(s.scrollTop, p.top), L = h(s.scrollLeft, p.left), T = i ? {
        rows: 0,
        cols: 0
      } : 0, H = this.last, E = !1, z = this.lastScrollPos;
      if (i) {
        var U = this.lastScrollPos.top <= w, F = this.lastScrollPos.left <= L;
        if (!this.appendOnly || this.appendOnly && (U || F)) {
          var P = {
            rows: v(w, this.itemSize[0]),
            cols: v(L, this.itemSize[1])
          }, d = {
            rows: y(P.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], U),
            cols: y(P.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], F)
          };
          T = {
            rows: I(P.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], U),
            cols: I(P.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], F, !0)
          }, H = {
            rows: _(P.rows, T.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: _(P.cols, T.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, E = T.rows !== this.first.rows || H.rows !== this.last.rows || T.cols !== this.first.cols || H.cols !== this.last.cols || this.isRangeChanged, z = {
            top: w,
            left: L
          };
        }
      } else {
        var j = l ? L : w, b = this.lastScrollPos <= j;
        if (!this.appendOnly || this.appendOnly && b) {
          var S = v(j, this.itemSize), $ = y(S, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, b);
          T = I(S, $, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, b), H = _(S, T, this.last, this.numItemsInViewport, this.d_numToleratedItems), E = T !== this.first || H !== this.last || this.isRangeChanged, z = j;
        }
      }
      return {
        first: T,
        last: H,
        isRangeChanged: E,
        scrollPos: z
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
          var v, y, I = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0)
          }, _ = this.lazyLoadState.first !== I.first || this.lazyLoadState.last !== I.last;
          _ && this.$emit("lazy-load", I), this.lazyLoadState = I;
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
        if (Tn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [dn(t.element), cn(t.element)], p = l[0], h = l[1], v = p !== t.defaultWidth, y = h !== t.defaultHeight, I = o ? v || y : i ? v : s ? y : !1;
          I && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = h, t.defaultContentWidth = dn(t.content), t.defaultContentHeight = cn(t.content), t.init());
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
      return fn({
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
      this.content = t || this.content || No(this.element, '[data-pc-section="content"]');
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
}, ol = ["tabindex"];
function il(e, t, o, s, i, l) {
  var p = Ee("SpinnerIcon");
  return e.disabled ? (a(), u(X, {
    key: 1
  }, [ue(e.$slots, "default"), ue(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), u("div", Z({
    key: 0,
    ref: l.elementRef,
    class: l.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return l.onScroll && l.onScroll.apply(l, arguments);
    })
  }, e.ptmi("root")), [ue(e.$slots, "content", {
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
    return [r("div", Z({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), u(X, null, de(l.loadedItems, function(h, v) {
      return ue(e.$slots, "item", {
        key: v,
        item: h,
        options: l.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", Z({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", Z({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(X, {
    key: 0
  }, de(i.loaderArr, function(h, v) {
    return ue(e.$slots, "loader", {
      key: v,
      options: l.getLoaderOptions(v, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), ue(e.$slots, "loadingicon", {}, function() {
    return [f(p, Z({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, ol));
}
ui.render = il;
var sl = `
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
`, al = {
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
}, ll = At.extend({
  name: "select",
  style: sl,
  classes: al
}), rl = {
  name: "BaseSelect",
  extends: ai,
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
  style: ll,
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
function ul(e) {
  return fl(e) || pl(e) || cl(e) || dl();
}
function dl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function cl(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function pl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function fl(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Lo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function zo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Lo(Object(o), !0).forEach(function(s) {
      Kt(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Lo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Kt(e, t, o) {
  return (t = ml(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ml(e) {
  var t = bl(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function bl(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var An = {
  name: "Select",
  extends: rl,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (en.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Xt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Xt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? Xt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? Xt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Xt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Xt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var o = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return o.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ve(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Ve(o.$refs.focusInput);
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
      if (Ai())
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
          !s && Mi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            o.$refs.filterInput && Ve(o.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var o = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, o);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && Qt(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Jt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ve(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Fo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ve(o);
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
      zi.emit("overlay-click", {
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (Ve(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      en.set("overlay", t, this.$primevue.config.zIndex.overlay), Ko(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && Ve(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Ve(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      en.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Oi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = jo(this.$el) + "px", Li(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new xi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !$i() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var o = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        o && Tn(o) && (this.labelClickListener = function() {
          Ve(t.$refs.focusInput);
        }, o.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Tn(t) && t.removeEventListener("click", this.labelClickListener);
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
      return _i(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Qt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Ii(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return vo(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? vo(this.visibleOptions.slice(0, t), function(i) {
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
      return Qt(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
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
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = No(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = Ci.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(p) {
            var h = t.getOptionGroupChildren(p), v = h.filter(function(y) {
              return s.includes(y);
            });
            v.length > 0 && l.push(zo(zo({}, p), {}, Kt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", ul(v))));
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
      return Qt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return yt(Kt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return yt(Kt(Kt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return yt(Kt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return yt(Kt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: ro
  },
  components: {
    InputText: li,
    VirtualScroller: ui,
    Portal: Ho,
    InputIcon: si,
    IconField: ii,
    TimesIcon: mo,
    ChevronDownIcon: ni,
    SpinnerIcon: Kn,
    SearchIcon: oi,
    CheckIcon: ti,
    BlankIcon: ei
  }
}, hl = ["id", "data-p"], vl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], gl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], yl = ["data-p"], kl = ["id"], wl = ["id"], Sl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Cl(e, t, o, s, i, l) {
  var p = Ee("SpinnerIcon"), h = Ee("InputText"), v = Ee("SearchIcon"), y = Ee("InputIcon"), I = Ee("IconField"), _ = Ee("CheckIcon"), w = Ee("BlankIcon"), L = Ee("VirtualScroller"), T = Ee("Portal"), H = uo("ripple");
  return a(), u("div", Z({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", Z({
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
  }, e.ptm("label")), null, 16, vl)) : (a(), u("span", Z({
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
  }, e.ptm("label")), [ue(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var E;
    return [O(c(l.label === "p-emptylabel" ? " " : (E = l.label) !== null && E !== void 0 ? E : "empty"), 1)];
  })], 16, gl)), l.isClearIconVisible ? ue(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), he(hn(e.clearIcon ? "i" : "TimesIcon"), Z({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), r("div", Z({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ue(e.$slots, "loadingicon", {
    key: 0,
    class: ie(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", Z({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), he(p, Z({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ue(e.$slots, "dropdownicon", {
    key: 1,
    class: ie(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), he(hn(e.dropdownIcon ? "span" : "ChevronDownIcon"), Z({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), f(T, {
    appendTo: e.appendTo
  }, {
    default: Q(function() {
      return [f(qo, Z({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: Q(function() {
          return [i.overlayVisible ? (a(), u("div", Z({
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
          }, e.ptm("overlay")), [r("span", Z({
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
          }), null, 16), ue(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), u("div", Z({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [f(I, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: Q(function() {
              return [f(h, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), f(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: Q(function() {
                  return [ue(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", Z({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), he(v, Pi(Z({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), r("span", Z({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : m("", !0), r("div", Z({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [f(L, Z({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Ri({
            content: Q(function(E) {
              var z = E.styleClass, U = E.contentRef, F = E.items, P = E.getItemOptions, d = E.contentStyle, j = E.itemSize;
              return [r("ul", Z({
                ref: function(S) {
                  return l.listRef(S, U);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), z],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(X, null, de(F, function(b, S) {
                return a(), u(X, {
                  key: l.getOptionRenderKey(b, l.getOptionIndex(S, P))
                }, [l.isOptionGroup(b) ? (a(), u("li", Z({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(S, P),
                  style: {
                    height: j ? j + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ue(e.$slots, "optiongroup", {
                  option: b.optionGroup,
                  index: l.getOptionIndex(S, P)
                }, function() {
                  return [r("span", Z({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(b.optionGroup)), 17)];
                })], 16, wl)) : Qe((a(), u("li", Z({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(S, P),
                  class: e.cx("option", {
                    option: b,
                    focusedOption: l.getOptionIndex(S, P)
                  }),
                  style: {
                    height: j ? j + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(b),
                  "aria-selected": l.isSelected(b),
                  "aria-disabled": l.isOptionDisabled(b),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(S, P)),
                  onMousedown: function(pe) {
                    return l.onOptionSelect(pe, b);
                  },
                  onMousemove: function(pe) {
                    return l.onOptionMouseMove(pe, l.getOptionIndex(S, P));
                  },
                  onClick: t[8] || (t[8] = Ln(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(b),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(S, P),
                  "data-p-disabled": l.isOptionDisabled(b)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(b, P, S, "option")), [e.checkmark ? (a(), u(X, {
                  key: 0
                }, [l.isSelected(b) ? (a(), he(_, Z({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), he(w, Z({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ue(e.$slots, "option", {
                  option: b,
                  selected: l.isSelected(b),
                  index: l.getOptionIndex(S, P)
                }, function() {
                  return [r("span", Z({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(b)), 17)];
                })], 16, Sl)), [[H]])], 64);
              }), 128)), i.filterValue && (!F || F && F.length === 0) ? (a(), u("li", Z({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ue(e.$slots, "emptyfilter", {}, function() {
                return [O(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", Z({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ue(e.$slots, "empty", {}, function() {
                return [O(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, kl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: Q(function(E) {
              var z = E.options;
              return [ue(e.$slots, "loader", {
                options: z
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ue(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", Z({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : m("", !0), r("span", Z({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), r("span", Z({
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
          }), null, 16)], 16, yl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, hl);
}
An.render = Cl;
const Il = 2e3;
function Ao(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), l), h = e.align === "right" ? e.anchor.right - p : e.anchor.left, v = Math.max(t, Math.min(h, s - t - p)), y = Math.max(0, i - e.anchor.bottom - o - t), I = Math.max(0, e.anchor.top - o - t), _ = y < e.requestedMaxHeight && I > y ? "above" : "below", w = _ === "above" ? I : y, L = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), w)), T = Math.min(Math.max(0, e.panelHeight ?? L), L), H = _ === "above" ? e.anchor.top - o - T : e.anchor.bottom + o, E = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - E.left),
    width: Math.round(p),
    maxHeight: L,
    side: _,
    top: Math.round(H - E.top)
  };
}
const di = /* @__PURE__ */ qt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Il }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = D(null), l = D({ position: "fixed", visibility: "hidden" });
    function p() {
      const H = o.anchor, E = i.value;
      if (!H || !E) return;
      const z = H.getBoundingClientRect(), U = o.width === "anchor" ? Math.max(o.minWidth, z.width) : Math.max(o.minWidth, o.width), F = {
        anchor: z,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: U,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, P = Ao(F);
      Object.assign(E.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${P.width}px`,
        maxHeight: `${P.maxHeight}px`,
        visibility: "hidden"
      });
      const d = E.getBoundingClientRect(), j = Ao({
        ...F,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), b = {
        position: "fixed",
        left: `${j.left}px`,
        top: `${j.top}px`,
        width: `${j.width}px`,
        maxHeight: `${j.maxHeight}px`,
        "--anchored-panel-available-height": `${j.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      l.value = b;
    }
    let h = null, v = !1;
    function y() {
      v || !o.open || (v = !0, requestAnimationFrame(() => {
        v = !1, o.open && p();
      }));
    }
    function I() {
      typeof ResizeObserver > "u" || (h = new ResizeObserver(y), i.value && h.observe(i.value), o.anchor && h.observe(o.anchor));
    }
    function _() {
      h?.disconnect(), h = null, v = !1;
    }
    lt(() => o.open, async (H) => {
      _(), H && (l.value = { position: "fixed", visibility: "hidden" }, await nn(), p(), I());
    }, { immediate: !0 });
    function w(H) {
      if (!o.open) return;
      const E = H.composedPath();
      i.value && E.includes(i.value) || o.anchor && E.includes(o.anchor) || s("update:open", !1);
    }
    function L(H) {
      !o.open || H.key !== "Escape" || (H.preventDefault(), H.stopImmediatePropagation(), s("update:open", !1));
    }
    function T() {
      o.open && p();
    }
    return document.addEventListener("click", w), document.addEventListener("keydown", L, !0), window.addEventListener("resize", T), window.addEventListener("scroll", T, !0), co(() => {
      _(), document.removeEventListener("click", w), document.removeEventListener("keydown", L, !0), window.removeEventListener("resize", T), window.removeEventListener("scroll", T, !0);
    }), (H, E) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Nt(l.value)
    }, [
      ue(H.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function _l(e) {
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
function Un(e, t) {
  const o = _l(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", p = t?.future ?? !1, h = 6e4, v = 60 * h, y = 24 * v, I = 30 * y, _ = 365 * y, w = s - o;
  if (p && w < 0) {
    const H = -w;
    return H < h ? "in <1m" : H < v ? `in ${Math.floor(H / h)}m` : H < y ? `in ${Math.floor(H / v)}h` : `in ${Math.floor(H / y)}d`;
  }
  const L = Math.max(0, w);
  if (L < h) return "just now";
  const T = i ? " ago" : "";
  return L < v ? `${Math.floor(L / h)}m${T}` : L < y ? `${Math.floor(L / v)}h${T}` : l === "year" ? L < I ? `${Math.floor(L / y)}d${T}` : L < _ ? `${Math.floor(L / I)}mo${T}` : `${Math.floor(L / _)}y${T}` : `${Math.floor(L / y)}d${T}`;
}
const io = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function $l(e) {
  const t = e.meta?.type || "";
  return t && io[t] ? t : e.kind;
}
function xl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Ol(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Ll(e, t) {
  return String(e.meta?.icon || t);
}
function kt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function so() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function zl(e) {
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
        installedVersion: o.installed === !1 ? void 0 : o.version,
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
function Mo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Al({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: p, installedIsPrivate: h }) {
  const v = D(null), y = D(null), I = D(""), _ = D([]), w = D(!1), L = D("readme"), T = D([]), H = N(() => _.value.filter((q) => q.kind === "env.variable")), E = N(() => _.value.filter((q) => q.kind === "ns.requirement")), z = N(() => {
    const q = {};
    for (const Y of _.value) {
      if (Y.kind === "env.variable" || Y.kind === "ns.requirement") continue;
      const ae = $l(Y);
      (q[ae] ||= []).push(Y);
    }
    return Object.entries(q).map(([Y, ae]) => ({
      key: Y,
      label: io[Y]?.label || Y,
      icon: io[Y]?.icon || "tabler:point",
      items: ae
    })).sort((Y, ae) => ae.items.length - Y.items.length);
  }), U = N(() => T.value.find((q) => q.version === v.value?.version) || T.value[0]), F = N(() => v.value ? s(v.value.component) : void 0), P = N(() => !!(F.value && i(F.value))), d = N(() => F.value && !i(F.value) ? l(F.value) : ""), j = N(() => !!(F.value && p(F.value))), b = N(() => vn(y.value) || !!(F.value && h(F.value)));
  async function S(q) {
    try {
      const Y = t.value.find((V) => V.component === q);
      return Y?.entries ? Y.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((V) => V.component === q)?.entries || [];
    } catch (Y) {
      return kt("modules:entries", Y), [];
    }
  }
  async function $(q, Y) {
    if (Y && Y.full_name) return Y;
    const ae = o.value.find((A) => Rn(A, q));
    if (ae) return ae;
    try {
      const A = q.split("/").pop() || q, G = ((await e.browseModules({ query: A, pageSize: 50 })).items || []).find((te) => Rn(te, q));
      if (G) return G;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function pe(q) {
    const Y = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : Pn(q), ae = s(Y), A = "full_name" in q ? q : void 0;
    v.value = {
      component: Y,
      label: A ? on(A) : Y,
      description: A?.description || "",
      version: ae ? at(ae) : String(A?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, y.value = A || null, I.value = "", _.value = [], T.value = [], L.value = "readme", w.value = !0;
    try {
      const [V, G, te, ne] = await Promise.all([
        $(Y, A),
        e.getReadme(Y).then((se) => se.content || "").catch(() => ""),
        ae ? S(Y) : Promise.resolve([]),
        e.listVersions(Y).then((se) => se.items || []).catch(() => [])
      ]);
      y.value = V, I.value = G, _.value = te, T.value = ne, v.value && (v.value = {
        ...v.value,
        label: on(V),
        description: V.description || v.value.description,
        version: ae ? at(ae) : String(V.latest_version || v.value.version)
      }), G || (L.value = "overview");
    } finally {
      w.value = !1;
    }
  }
  function K() {
    v.value = null;
  }
  async function ee() {
    if (!v.value) return;
    const q = v.value.component, Y = s(q);
    v.value = {
      ...v.value,
      installed: !!Y,
      installedId: Y?.id,
      version: Y ? at(Y) : v.value.version
    }, _.value = Y ? await S(q) : [];
  }
  return {
    selected: v,
    selectedModule: y,
    detailReadme: I,
    detailEntries: _,
    detailLoading: w,
    detailTab: L,
    detailVersions: T,
    envVars: H,
    requirements: E,
    detailGroups: z,
    versionMeta: U,
    selectedInstalledDep: F,
    selectedCanUpdate: P,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: j,
    selectedIsPrivate: b,
    loadEntriesFor: S,
    findModule: $,
    openDetail: pe,
    closeDetail: K,
    refreshSelectedDetail: ee
  };
}
const Ml = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function El(e, t) {
  const o = D(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  lt(e, (v) => {
    l(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), po(l);
  const p = N(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = N(() => Math.floor(o.value / 1e3));
  return { phase: p, elapsedSec: h };
}
function Tl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: p, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: y }) {
  const I = D(!1), _ = D(null), w = D("block"), L = D(!1), T = D(!1), H = D(null), E = D([]), z = D(null), U = D(null), F = D([]), { phase: P, elapsedSec: d } = El(L, Ml), j = N(() => {
    const ee = o.value;
    return !t.value?.installed || !ee || s(ee) ? "" : i(ee);
  }), b = N(() => _.value ? L.value ? "Uninstall is running." : T.value ? "Waiting for uninstall preview to finish." : F.value.length > 0 ? `Still required by: ${F.value.join(", ")}. Uninstall those root modules first.` : z.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : U.value && !H.value ? U.value : H.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), S = N(() => _.value ? L.value ? "Uninstall is running." : T.value ? "Waiting for uninstall preview to finish." : F.value.length > 0 ? `Still required by: ${F.value.join(", ")}. Uninstall those root modules first.` : z.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function $(ee) {
    l(ee) && (_.value = ee, w.value = "block", z.value = null, U.value = null, F.value = [], H.value = null, E.value = [], I.value = !0, pe());
  }
  async function pe() {
    const ee = _.value;
    if (ee) {
      T.value = !0, z.value = null, U.value = null, F.value = [], H.value = null, E.value = [];
      try {
        const q = await e.uninstall({ id: ee.id, component: ee.component, dry_run: !0, migration_policy: w.value });
        H.value = q.preview || q.payload?.preview || null, H.value || (U.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (kt("modules:uninstall-preview", q), q instanceof Vt && (z.value = q.code, F.value = go(q.details), q.code === "NOT_FOUND")) {
          I.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        U.value = Ke(q, "uninstall preview failed");
      } finally {
        T.value = !1;
      }
    }
  }
  async function K() {
    const ee = _.value;
    if (!(!ee || S.value)) {
      L.value = !0, z.value = null, U.value = null, E.value = [];
      try {
        const q = await e.uninstall({ id: ee.id, component: ee.component, migration_policy: w.value });
        E.value = Gn(q), v("ok", `Module uninstalled: ${ee.id}`), y(), await p(), await h();
      } catch (q) {
        if (kt("modules:uninstall", q), q instanceof Vt && (z.value = q.code, F.value = go(q.details), E.value = Gn(q.details), q.code === "NOT_FOUND")) {
          I.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        U.value = Ke(q, "uninstall failed");
      } finally {
        L.value = !1;
      }
    }
  }
  return lt(w, () => {
    I.value && _.value && !L.value && pe();
  }), {
    uninstallDialogOpen: I,
    uninstallDep: _,
    uninstallPolicy: w,
    uninstallRunning: L,
    uninstallPreviewLoading: T,
    uninstallPreview: H,
    uninstallExecution: E,
    uninstallCode: z,
    uninstallError: U,
    uninstallRequiredBy: F,
    uninstallPhase: P,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: j,
    uninstallBlockedReason: b,
    uninstallActionBlockedReason: S,
    openUninstallDialog: $,
    previewUninstall: pe,
    runUninstall: K
  };
}
function Pl(e, t) {
  if (e && typeof e == "object") {
    const o = e, s = o.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof o.message == "string" && o.message) return o.message;
  }
  return t;
}
const ao = "kickside/kickside", Te = "keeper/keeper", bo = "0.5.116", Rl = `>=${bo}`, ci = { includeEntries: !1, includeMigrations: !1 };
function pi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Mn(e) {
  const t = pi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function fi(e) {
  return e.modules?.find((t) => t.name === Te && t.installed !== !1);
}
async function lo(e) {
  const t = await e.listDependencies(ci), o = fi(t);
  if (Mn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === Te && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${bo} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Eo(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Dl(e, t) {
  const o = Dn(e), s = Dn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const p = s.filter((h) => h.name === l.name || !l.name.includes(":") && h.name.split(":").at(-1) === l.name);
    if (p.length !== 1 || i.has(p[0].name) || Eo(p[0].value) !== Eo(l.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const mi = `Update Keeper to ${bo} or newer first, then retry the KickSide update.`;
async function Vl(e, t, o) {
  const s = t.root, i = Mn(o) ? `>=${pi(o)}` : Rl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: Te, version: i, parameters: Dn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = l.plans?.[0], h = p && tn(p);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = l.install_payload?.dependencies, y = v?.[0], I = p?.graph?.find((w) => w.module === Te)?.version, _ = new Map(t.state.modules?.map((w) => [w.name, w.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || y?.component !== Te || y.id !== s.id || y.version !== i || !Dl(s.parameters, y.parameters) || !Mn(I) || p?.graph?.some((w) => w.module !== Te && _.get(w.module) !== w.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${mi}`);
  await Vn(e, l);
  for (let w = 0; w < 12; w++) {
    try {
      const L = await e.listDependencies(ci), T = fi(L), H = await e.securityProjectionStatus();
      if (T?.version && Mn(T.version) && H.current) return T.version;
    } catch {
    }
    w < 11 && await new Promise((L) => setTimeout(L, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Bl({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: p, refreshAll: h, refreshSelectedDetail: v }) {
  const y = D({}), I = D(!1), _ = D(!1), w = D(null);
  let L = !1;
  const T = N(() => t.value.filter((A) => {
    const V = P(A);
    return s(A) && i(A) && V && ["available", "failed", "blocked", "skipped"].includes(V.status) && U(V.latestVersion, at(A));
  }));
  function H(A) {
    return (String(A || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function E(A, V) {
    const G = H(A), te = H(V), ne = Math.max(G.length, te.length);
    for (let se = 0; se < ne; se++) {
      const ye = G[se] || 0, fe = te[se] || 0;
      if (ye !== fe) return ye > fe ? 1 : -1;
    }
    return String(A || "").localeCompare(String(V || ""));
  }
  function z(A = []) {
    const V = A.find((G) => G.is_latest) || A[0];
    return String(V?.version || "");
  }
  function U(A, V) {
    return !!(A && V && A !== V && E(A, V) > 0);
  }
  function F(A) {
    const V = String(A || "").trim().replace(/^[>=<~^]+v?/, "");
    return V ? `>=${V}` : ">=v0.0.0";
  }
  function P(A) {
    return A?.component && y.value[A.component] || null;
  }
  function d(A, V) {
    const G = y.value[A];
    y.value = {
      ...y.value,
      [A]: {
        component: A,
        currentVersion: V.currentVersion ?? G?.currentVersion ?? "",
        latestVersion: V.latestVersion ?? G?.latestVersion ?? "",
        status: V.status ?? G?.status ?? "current",
        message: V.message
      }
    };
  }
  function j(A) {
    const V = P(A);
    return V ? V.status === "available" ? `${V.currentVersion || "?"} → ${V.latestVersion || "?"}` : V.status === "queued" ? "queued" : V.status === "skipped" ? "skipped" : V.status === "planning" ? "planning" : V.status === "updating" ? "updating" : V.status === "updated" ? "updated" : V.status === "blocked" ? "blocked" : V.status === "failed" ? "failed" : "" : "";
  }
  function b(A) {
    const V = P(A)?.status;
    return V === "planning" || V === "updating" ? "tabler:loader-2" : V === "updated" ? "tabler:check" : V === "queued" ? "tabler:clock" : V === "skipped" ? "tabler:player-skip-forward" : V === "blocked" ? "tabler:lock" : V === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function S(A) {
    const V = P(A)?.status;
    return V === "planning" || V === "updating";
  }
  async function $() {
    if (!e || I.value) return;
    I.value = !0, o.value = null;
    const A = {};
    let V = 0, G = 0;
    try {
      for (const te of t.value) {
        if (!s(te) || !i(te)) continue;
        const ne = at(te);
        try {
          const se = await e.listVersions(te.component), ye = z(se.items), fe = U(ye, ne) ? "available" : "current";
          fe === "available" && V++, A[te.component] = { component: te.component, currentVersion: ne, latestVersion: ye, status: fe }, y.value = { ...A };
        } catch (se) {
          G++, A[te.component] = {
            component: te.component,
            currentVersion: ne,
            latestVersion: "",
            status: "failed",
            message: Ke(se, "version scan failed")
          }, y.value = { ...A };
        }
      }
      l("ok", `Found ${V} update${V === 1 ? "" : "s"}${G ? `, ${G} failed` : ""}`);
    } finally {
      I.value = !1;
    }
  }
  async function pe(A, V) {
    const G = A.component;
    d(G, { status: "planning", message: void 0 });
    try {
      const te = await e.planInstall({ id: A.dependencyId, component: G, version: V, migration_policy: "up" }), ne = tn(te);
      return ne ? (d(G, { status: "blocked", message: ne }), null) : te;
    } catch (te) {
      const ne = Ke(te, "update plan failed");
      return d(G, { status: "failed", message: ne }), null;
    }
  }
  async function K(A) {
    const V = y.value[Te]?.latestVersion;
    d(Te, { currentVersion: A.active, status: "planning" });
    try {
      const G = await Vl(e, A, V);
      d(Te, { status: "updated", currentVersion: G, latestVersion: G });
    } catch (G) {
      throw d(Te, { status: "failed", message: Ke(G, "Keeper update failed") }), G;
    }
  }
  async function ee(A) {
    if (!e || !A.component || _.value || L) return !1;
    L = !0;
    let V = !1;
    try {
      let G = P(A);
      if (!G) {
        const Oe = at(A), Le = await e.listVersions(A.component), et = z(Le.items);
        G = {
          component: A.component,
          currentVersion: Oe,
          latestVersion: et,
          status: U(et, Oe) ? "available" : "current"
        }, d(A.component, G);
      }
      if (!G.latestVersion || !U(G.latestVersion, at(A))) return !0;
      const te = F(G.latestVersion), ne = A.component === ao ? await lo(e) : null;
      let se = await pe(A, te);
      if (!se) return !1;
      if (ne && (await K(ne), V = !0, se = await pe(A, te), !se)) {
        const Oe = P(A)?.message || "KickSide update paused";
        return d(A.component, { message: `Keeper was updated. ${Oe}` }), !1;
      }
      d(A.component, { status: "updating" });
      const fe = (await Vn(e, se)).dependency, Se = fe && at({
        ...fe,
        // A tracking constraint only states the lower bound of the install.
        version: /^[>=<~^*]/.test(fe.version || "") ? "" : fe.version
      });
      if (Se) {
        const Oe = t.value.find((Le) => Le.component === A.component);
        Oe && (Oe.installedVersion = Se);
      } else V || await q();
      const xe = t.value.find((Oe) => Oe.component === A.component), Be = xe ? at(xe) : "";
      return d(A.component, {
        status: "updated",
        currentVersion: Be,
        latestVersion: Se || G.latestVersion
      }), V || p(), !0;
    } catch (G) {
      const te = Ke(G, "update failed");
      return d(A.component, { status: "failed", message: V ? `Keeper was updated. ${te}` : te }), !1;
    } finally {
      try {
        V && (p(), await q());
      } finally {
        L = !1;
      }
    }
  }
  async function q() {
    try {
      await h(), await v();
    } catch (A) {
      l("error", `Module status could not be refreshed: ${Ke(A, "refresh failed")}`);
    }
  }
  async function Y(A, V) {
    for (const ne of A) d(ne.component, { status: "planning" });
    const G = await e.planBatchInstall({
      dependencies: A.map((ne) => ({
        id: ne.dependencyId,
        component: ne.component,
        version: F(P(ne).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), te = /* @__PURE__ */ new Map();
    for (const ne of G.plans) {
      const se = tn(ne);
      se && te.set(ne.dependency?.component || "Unknown module", se);
    }
    if (!G.applicable || te.size) {
      for (const se of A) d(se.component, {
        status: te.has(se.component) ? "blocked" : "skipped",
        message: te.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const ne = te.size ? [...te].map(([se, ye]) => `${se}: ${ye}`).join(". ") : V ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return w.value = {
        message: V ? `Keeper was updated. ${ne}` : ne,
        code: "PLAN_NOT_APPLICABLE"
      }, null;
    }
    if (!G.install_payload?.dependencies?.length)
      throw new Vt("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return G;
  }
  async function ae() {
    if (_.value || L || T.value.length === 0) return;
    _.value = !0, w.value = null;
    let A = [...T.value], V = !1, G = !1, te = "plan";
    try {
      const ne = A.some((fe) => fe.component === ao) ? await lo(e) : null;
      let se = await Y(A, !1);
      if (!se || ne && (te = "install", await K(ne), V = !0, A = A.filter((fe) => fe.component !== Te), te = "plan", se = await Y(A, !0), !se))
        return;
      const ye = A.length + (V ? 1 : 0);
      for (const fe of A) d(fe.component, { status: "updating" });
      te = "install", await Vn(e, se), G = !0;
      for (const fe of A) d(fe.component, { status: "updated" });
      l("ok", `Updated ${ye} module${ye === 1 ? "" : "s"}`);
    } catch (ne) {
      const se = ne instanceof Vt ? ne : void 0, ye = se?.details, fe = te === "plan" && ye?.reason === "materialized_declaration_mismatch" && !V && A.some((Be) => Be.component === Te), Se = fe ? "Keeper needs an update before the other modules can update. Update Keeper first, then run Update all." : Pl(ne, "update failed"), xe = V ? `Keeper was updated. ${Se}` : Se;
      for (const Be of A)
        fe && Be.component === Te ? d(Be.component, { status: "available" }) : d(Be.component, { status: "failed", message: fe ? void 0 : xe });
      w.value = {
        message: fe ? xe : `Could not ${te} updates. ${xe}`,
        code: fe ? void 0 : se?.code,
        keeperFirst: fe
      }, te === "install" && l("error", xe);
    } finally {
      try {
        (V || G) && p(), await q();
      } finally {
        _.value = !1;
      }
    }
  }
  return {
    updateScan: y,
    updateScanLoading: I,
    updateAllRunning: _,
    updateAllError: w,
    availableUpdates: T,
    updateInfoForDep: P,
    updateStatusLabel: j,
    updateStatusIcon: b,
    updateStatusBusy: S,
    scanInstalledUpdates: $,
    updateInstalledDependency: ee,
    updateAllAvailable: ae
  };
}
function Fl({ hub: e, loadCatalog: t }) {
  const o = D(!1), s = D(!1), i = D(!1), l = D(null), p = D(""), h = D(!1), v = D(!1), y = D(null), I = N(() => l.value?.orgs || []), _ = N(() => l.value?.username || l.value?.user_id || ""), w = N(() => !!l.value?.authenticated), L = N(() => !!(l.value?.authenticated && l.value?.expired)), T = N(() => L.value ? "tabler:alert-triangle" : w.value || !i.value ? "tabler:key" : "tabler:key-off"), H = N(() => L.value ? "Hub token expired" : w.value ? "Hub token set" : i.value ? "Set Hub token" : "Hub token"), E = N(() => {
    const j = l.value?.expires_at;
    if (!j) return "";
    const b = new Date(j);
    return isNaN(b.getTime()) ? "" : b.toLocaleDateString();
  });
  function z(j) {
    j?.auth_error || (i.value = !0, l.value = j?.authenticated ? j : null);
  }
  async function U() {
    try {
      const { data: j } = await jn.get("/api/v1/user/me");
      o.value = !!(j?.success && j?.security?.is_admin);
    } catch (j) {
      kt("modules:auth", j), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function F() {
    try {
      const j = await e.authStatus();
      z(j);
    } catch (j) {
      kt("modules:hub-auth", j);
    }
  }
  async function P() {
    const j = p.value.trim();
    if (!j) {
      y.value = "Paste a Hub token first.";
      return;
    }
    y.value = null, v.value = !0;
    try {
      const b = await e.authenticate(j);
      z(b), Hi(b) ? (p.value = "", h.value = !1, await t()) : y.value = "That token is invalid or expired.";
    } catch (b) {
      y.value = Ke(b, "failed to save Hub token");
    } finally {
      v.value = !1;
    }
  }
  async function d() {
    y.value = null;
    try {
      await e.logout();
    } catch (j) {
      y.value = Ke(j, "failed to clear Hub token");
      return;
    }
    z(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubStatus: l,
    hubToken: p,
    showTokenPanel: h,
    hubConnecting: v,
    hubError: y,
    hubOrgs: I,
    hubIdentity: _,
    hubTokenStored: w,
    hubTokenExpired: L,
    hubTokenIcon: T,
    hubTokenButtonLabel: H,
    hubExpiry: E,
    applyHubAuthStatus: z,
    loadAuth: U,
    loadHubAuth: F,
    saveHubToken: P,
    clearHubToken: d
  };
}
const Ul = ["kickside", "kickside-plugin"], To = "kickside", Hl = "https://portal.wippy.ai/account/tokens", jl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Kl() {
  const e = fo(jn), t = D(!0), o = D(null), s = Fl({ hub: e, loadCatalog: Je }), {
    isAdmin: i,
    authLoaded: l,
    hubStatus: p,
    hubToken: h,
    showTokenPanel: v,
    hubConnecting: y,
    hubError: I,
    hubOrgs: _,
    hubIdentity: w,
    hubTokenStored: L,
    hubTokenExpired: T,
    hubTokenIcon: H,
    hubTokenButtonLabel: E,
    hubExpiry: z,
    loadAuth: U,
    loadHubAuth: F,
    saveHubToken: P,
    clearHubToken: d
  } = s, j = D([]), b = D(""), S = D("all"), $ = D(!1), pe = D(null), K = D(!0), ee = D([]), q = D(!1), Y = D(null), ae = D(""), A = D("downloads"), V = Al({
    hub: e,
    installed: j,
    catalog: ee,
    installedDepFor: ct,
    installedCanUpdate: zt,
    installedUpdateDisabledReason: Yt,
    installedCanUninstall: Rt,
    installedIsPrivate: Tt
  }), {
    selected: G,
    selectedModule: te,
    detailReadme: ne,
    detailEntries: se,
    detailLoading: ye,
    detailTab: fe,
    detailVersions: Se,
    envVars: xe,
    requirements: Be,
    detailGroups: Oe,
    versionMeta: Le,
    selectedInstalledDep: et,
    selectedCanUpdate: ft,
    selectedUpdateDisabledReason: Ne,
    selectedCanUninstall: mt,
    selectedIsPrivate: rt,
    openDetail: Fe,
    closeDetail: tt,
    refreshSelectedDetail: Pe
  } = V, ze = Tl({
    hub: e,
    selected: G,
    selectedInstalledDep: et,
    installedIsRoot: Xe,
    installedUninstallDisabledReason: Zt,
    installedCanUninstall: Rt,
    refreshAll: jt,
    refreshSelectedDetail: Pe,
    showToast: Me,
    notifyModulesChanged: so
  }), {
    uninstallDialogOpen: wt,
    uninstallDep: nt,
    uninstallPolicy: St,
    uninstallRunning: bt,
    uninstallPreviewLoading: C,
    uninstallPreview: M,
    uninstallExecution: B,
    uninstallCode: J,
    uninstallError: oe,
    uninstallRequiredBy: ce,
    uninstallPhase: me,
    uninstallElapsedSec: qe,
    selectedUninstallBlockedReason: Ae,
    uninstallBlockedReason: We,
    uninstallActionBlockedReason: Ct,
    openUninstallDialog: ht,
    previewUninstall: Ge,
    runUninstall: ve
  } = ze, It = Bl({
    hub: e,
    installed: j,
    installedError: pe,
    installedCanUpdate: zt,
    installedIsRoot: Xe,
    showToast: Me,
    notifyModulesChanged: so,
    refreshAll: jt,
    refreshSelectedDetail: Pe
  }), {
    updateScanLoading: vt,
    updateAllRunning: we,
    updateAllError: Ue,
    availableUpdates: _t,
    updateInfoForDep: Ft,
    updateStatusLabel: Wt,
    updateStatusIcon: ot,
    updateStatusBusy: ln,
    scanInstalledUpdates: Ut,
    updateInstalledDependency: Mt,
    updateAllAvailable: Ze
  } = It, it = N(() => {
    const R = /* @__PURE__ */ new Set();
    for (const re of j.value)
      if (re.installed !== !1)
        for (const _e of yo(re)) R.add(_e);
    return R;
  }), $t = N(() => ji(ee.value, ae.value)), st = N(() => $t.value.filter((R) => !un(R))), Re = N(() => ae.value.trim() || st.value.length < 7 ? [] : [...st.value].sort((R, re) => (re.total_downloads || 0) - (R.total_downloads || 0)).slice(0, 6)), xt = N(() => new Set(Re.value.map(Bn))), rn = N(() => Ki(st.value.filter((R) => !xt.value.has(Bn(R))), A.value)), Et = N(() => j.value.filter((R) => R.installed !== !1).length), ut = N(() => {
    const R = b.value.trim().toLowerCase(), re = S.value, _e = j.value.filter(($e) => $e.installed === !1 || re === "root" && !Xe($e) || re === "transitive" && Xe($e) || re === "local" && $e.source !== "local" ? !1 : R ? [
      $e.component,
      $e.id,
      $e.name,
      $e.namespace,
      $e.version,
      $e.source,
      He($e),
      Pt($e),
      Mo($e),
      at($e)
    ].filter(Boolean).join(" ").toLowerCase().includes(R) : !0);
    return Ni(_e, Ye);
  }), Ot = N(() => j.value.filter((R) => R.installed !== !1 && !!Ye(R.component)).length), dt = N(() => ut.value.filter((R) => !!Ye(R.component)).length), Ce = N(() => l.value && !i.value), De = D(null), Ie = N(() => De.value !== null);
  function Ye(R) {
    return ee.value.find((re) => Rn(re, R));
  }
  function Lt(R) {
    return gn({ full_name: R.component });
  }
  function Gt(R) {
    const re = Ye(R.component);
    return re ? sn(re) : "tabler:package";
  }
  function Tt(R) {
    return vn(Ye(R.component)) || vn(R);
  }
  function Xe(R) {
    return qi(R || {});
  }
  function He(R) {
    return Wi(R);
  }
  function Pt(R) {
    return Gi(R);
  }
  function Zt(R) {
    if (Xe(R)) return "";
    const re = Pt(R);
    return re ? `Installed as a dependency; ${re}` : "Installed as a dependency of another module";
  }
  function zt(R) {
    return !!(R?.component && R.source !== "local");
  }
  function Yt(R) {
    return R.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Rt(R) {
    return !!(R && Xe(R));
  }
  function un(R) {
    return yo(R).some((re) => it.value.has(re));
  }
  function ct(R) {
    return j.value.find((re) => Rn(re, R));
  }
  function Me(R, re) {
    const _e = Zo?.toast;
    typeof _e == "function" ? _e({ severity: R === "ok" ? "success" : "error", summary: re }) : (o.value = { kind: R, message: re }, setTimeout(() => {
      o.value?.message === re && (o.value = null);
    }, 5e3));
  }
  function Ht() {
    G.value && Nn({
      full_name: G.value.component,
      latest_version: G.value.version,
      description: G.value.description
    });
  }
  function pt() {
    const R = G.value && ct(G.value.component);
    R && zt(R) && W(R);
  }
  function x() {
    const R = G.value && ct(G.value.component);
    R && Rt(R) && ht(R);
  }
  async function g() {
    $.value = !0, pe.value = null;
    try {
      j.value = zl(await e.listDependencies());
    } catch (R) {
      j.value = [], kt("modules:listDependencies", R), pe.value = Ke(R, "dependency graph unavailable");
    }
    $.value = !1;
  }
  async function Je() {
    q.value = !0, Y.value = null;
    try {
      ee.value = (await e.fetchAllByKeyword(Ul, 100, !0)).filter(Zi);
    } catch (R) {
      if (kt("modules:catalog", R), R instanceof Vt && (R.code === "UNAUTHORIZED" || R.code === "FORBIDDEN")) return;
      Y.value = Ke(R, `failed to load ${To} catalog`);
    } finally {
      q.value = !1;
    }
  }
  async function jt() {
    await Promise.all([g(), Je()]);
  }
  function Nn(R) {
    const re = Pn(R);
    De.value = {
      mode: "install",
      component: re,
      version: R.latest_version ? String(R.latest_version) : "",
      currentId: null,
      catalogItem: Ye(re) || R,
      installedDep: null
    };
  }
  function W(R) {
    zt(R) && (De.value = {
      mode: "update",
      component: R.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: R.dependencyId || null,
      catalogItem: Ye(R.component) || null,
      installedDep: R
    });
  }
  function ge() {
    De.value = null;
  }
  async function ke() {
    await jt(), await Pe(), ge();
  }
  return Hn(() => {
    Go("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ei(async () => {
    try {
      if (await U(), !i.value) return;
      await F(), await jt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: To,
    HUB_PORTAL: Hl,
    UNINSTALL_MIGRATION_OPTIONS: jl,
    initialLoading: t,
    accessDenied: Ce,
    statusBanner: o,
    hubStatus: p,
    hubToken: h,
    showTokenPanel: v,
    hubConnecting: y,
    hubError: I,
    hubOrgs: _,
    hubIdentity: w,
    hubTokenStored: L,
    hubTokenExpired: T,
    hubTokenIcon: H,
    hubTokenButtonLabel: E,
    hubExpiry: z,
    selected: G,
    selectedModule: te,
    detailReadme: ne,
    detailEntries: se,
    detailLoading: ye,
    detailTab: fe,
    detailVersions: Se,
    envVars: xe,
    requirements: Be,
    detailGroups: Oe,
    versionMeta: Le,
    selectedCanUpdate: ft,
    selectedUpdateDisabledReason: Ne,
    selectedCanUninstall: mt,
    selectedIsPrivate: rt,
    selectedUninstallBlockedReason: Ae,
    entryName: xl,
    entryDesc: Ol,
    entryIcon: Ll,
    installed: j,
    installedFilter: b,
    installedKindFilter: S,
    installedTotal: Et,
    updateScanLoading: vt,
    updateAllRunning: we,
    updateAllError: Ue,
    availableUpdates: _t,
    installedLoading: $,
    installedError: pe,
    installedOpen: K,
    catalog: ee,
    catalogLoading: q,
    catalogError: Y,
    catalogInstalledTotal: Ot,
    visibleCatalogInstalled: dt,
    browseFilter: ae,
    sortBy: A,
    availableItems: st,
    featured: Re,
    sortedItems: rn,
    visibleInstalled: ut,
    catalogItemFor: Ye,
    installedAccent: Lt,
    installedIcon: Gt,
    installedIsPrivate: Tt,
    installedIsRoot: Xe,
    installedRole: He,
    installedUsedBy: Pt,
    installedCanUpdate: zt,
    installedUpdateDisabledReason: Yt,
    installedCanUninstall: Rt,
    installedMigrationSummary: Mo,
    updateInfoForDep: Ft,
    updateStatusLabel: Wt,
    updateStatusIcon: ot,
    updateStatusBusy: ln,
    scanInstalledUpdates: Ut,
    updateInstalledDependency: Mt,
    updateAllAvailable: Ze,
    installDialogOpen: Ie,
    installTarget: De,
    closeInstallDialog: ge,
    onInstallChanged: ke,
    uninstallDialogOpen: wt,
    uninstallDep: nt,
    uninstallPolicy: St,
    uninstallRunning: bt,
    uninstallPreviewLoading: C,
    uninstallPreview: M,
    uninstallExecution: B,
    uninstallCode: J,
    uninstallError: oe,
    uninstallRequiredBy: ce,
    uninstallBlockedReason: We,
    uninstallActionBlockedReason: Ct,
    uninstallPhase: me,
    uninstallElapsedSec: qe,
    previewUninstall: Ge,
    executionStepLabel: Wo,
    openDetail: Fe,
    closeDetail: tt,
    detailInstall: Ht,
    detailUpdate: pt,
    detailUninstall: x,
    refreshAll: jt,
    saveHubToken: P,
    clearHubToken: d,
    openUpdateDialog: W,
    openUninstallDialog: ht,
    installedUninstallDisabledReason: Zt,
    runUninstall: ve
  };
}
const Nl = ["aria-label", "aria-busy"], ql = /* @__PURE__ */ qt({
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
    const o = e, s = t, i = D(null);
    async function l() {
      await nn();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function p(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return lt(() => o.visible, l), Hn(l), co(() => {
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
        ue(h.$slots, "header"),
        f(n(le), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (y) => s("close"))
        }, {
          default: Q(() => [...v[2] || (v[2] = [
            O("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: ie(e.contentClass)
      }, [
        ue(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: ie(e.footerClass)
      }, [
        ue(h.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, Nl));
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
}, cr = ["disabled"], Po = /* @__PURE__ */ qt({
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
    const o = e, s = t, i = D(null), l = D(null), p = D(!1), h = D(""), v = D(0), y = Di(), I = N(() => {
      const E = h.value.trim().toLowerCase(), z = /* @__PURE__ */ new Map();
      for (const F of o.items) {
        if (!o.remote && E && ![F.title, F.subtitle, F.id, F.group].some((j) => j?.toLowerCase().includes(E))) continue;
        const P = F.group || "Other", d = z.get(P);
        d ? d.push(F) : z.set(P, [F]);
      }
      let U = 0;
      return [...z.entries()].sort((F, P) => F[0].localeCompare(P[0])).map(([F, P]) => ({ group: F, items: P.map((d) => ({ item: d, index: U++ })) }));
    }), _ = N(() => I.value.flatMap((E) => E.items)), w = N(() => o.items.find((E) => E.id === o.modelValue)), L = N(() => _.value[v.value] ? `${y}-${v.value}` : void 0);
    lt(h, () => {
      v.value = 0;
    }), lt([p, h], ([E, z]) => {
      E && o.remote && s("search", z);
    }), lt(() => o.disabled, (E) => {
      E && (p.value = !1);
    }), lt(p, async (E) => {
      if (!E) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, _.value.findIndex(({ item: z }) => z.id === o.modelValue)), await nn(), l.value?.focus();
    });
    function T(E) {
      o.disabled || o.loading || (s("update:modelValue", E.id), p.value = !1);
    }
    async function H(E) {
      if (E.key === "Escape" && p.value) {
        E.preventDefault(), E.stopPropagation(), p.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(E.key)) return;
      if (E.preventDefault(), !p.value) {
        p.value = !0;
        return;
      }
      if (E.key === "Enter") {
        const F = _.value[v.value];
        F && T(F.item);
        return;
      }
      const z = _.value.length - 1;
      v.value = E.key === "Home" ? 0 : E.key === "End" ? z : Math.max(0, Math.min(z, v.value + (E.key === "ArrowDown" ? 1 : -1))), await nn(), i.value?.getRootNode()?.querySelector(`[id="${L.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (E, z) => (a(), u(X, null, [
      r("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": p.value,
        "aria-controls": n(y),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: z[0] || (z[0] = (U) => p.value = !p.value),
        onKeydown: H
      }, [
        r("span", Gl, [
          w.value ? (a(), u("span", Zl, [
            f(n(k), {
              icon: w.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Yl, c(w.value.title), 1)
          ])) : (a(), u("span", Xl, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", Jl, [
          f(n(k), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Wl),
      f(di, {
        open: p.value,
        "onUpdate:open": z[3] || (z[3] = (U) => p.value = U),
        anchor: i.value
      }, {
        default: Q(() => [
          r("div", Ql, [
            r("div", er, [
              Qe(r("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": z[1] || (z[1] = (U) => h.value = U),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(y),
                "aria-activedescendant": L.value,
                onKeydown: H
              }, null, 40, tr), [
                [zn, h.value]
              ])
            ]),
            r("ul", {
              id: n(y),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(X, null, de(I.value, (U) => (a(), u(X, {
                key: U.group
              }, [
                r("li", or, c(U.group), 1),
                (a(!0), u(X, null, de(U.items, ({ item: F, index: P }) => (a(), u("li", {
                  id: `${n(y)}-${P}`,
                  key: F.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": F.id === e.modelValue, "p-focus": P === v.value }]),
                  role: "option",
                  "aria-selected": F.id === e.modelValue,
                  onClick: (d) => T(F),
                  onMousemove: (d) => v.value = P
                }, [
                  f(n(k), {
                    icon: F.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", sr, [
                    r("span", ar, c(F.title), 1),
                    F.subtitle ? (a(), u("span", lr, c(F.subtitle), 1)) : m("", !0)
                  ])
                ], 42, ir))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", rr, "Loading…")) : !_.value.length && !e.error ? (a(), u("li", ur, "No matches")) : m("", !0)
            ], 8, nr),
            e.error ? (a(), u("div", dr, c(e.error), 1)) : m("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: z[2] || (z[2] = (U) => s("more"))
            }, "Load more", 8, cr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function En() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function pr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const Ro = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function fr(e) {
  return e.severity !== "critical";
}
const mr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Do(e) {
  return mr.includes(e) ? e : "clean";
}
function br(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function hr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const y = String(v.module || ""), I = v.version ? String(v.version) : void 0, _ = v.outcome_code === "TIMEOUT";
    _ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const w = (_ ? [] : v.findings || []).map((L, T) => ({
      id: `${y}#${T}`,
      module: y,
      version: I,
      severity: br(L.severity),
      title: String(L.title || "Issue"),
      detail: L.detail ? String(L.detail) : void 0,
      location: L.location ? String(L.location) : void 0
    }));
    for (const L of w) s.push(L);
    o.push({
      module: y,
      version: I,
      status: Do(v.status),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: w
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, p = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Do(t.overall_status) : pr(s);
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
  const h = D([]), v = D({}), y = D({}), I = N(() => {
    const C = /* @__PURE__ */ new Map();
    for (const M of h.value) {
      const B = String(M.module || "");
      C.has(B) || C.set(B, []), C.get(B).push(M);
    }
    return Array.from(C.entries()).map(([M, B]) => ({ module: M, items: B, direct: !B.every((J) => On(J, e.component)) })).sort((M, B) => M.direct === B.direct ? M.module.localeCompare(B.module) : M.direct ? -1 : 1);
  }), _ = N(() => h.value.filter((C) => !On(C, e.component))), w = N(() => h.value.filter((C) => !ne(C))), L = N(() => h.value.length - _.value.length), T = N(() => h.value.filter((C) => C.missing === !0).map(be).filter(Boolean)), H = N(() => h.value.filter((C) => !S(C.value)).length), E = N(() => Oe().length), z = D(!1), U = D(null);
  let F = null;
  const P = D(0), d = D({}), j = N(() => Object.keys(d.value).length);
  let b = 0;
  function S(C) {
    return C == null || typeof C == "string" && !C.trim();
  }
  function $(C) {
    return C == null ? "" : typeof C == "object" ? JSON.stringify(C) : String(C);
  }
  function pe(C) {
    if (C.expected_type) return C.expected_type;
    const M = [C.value, C.default, ...(C.suggestions || []).map((B) => B.value)];
    for (const B of M) {
      if (typeof B == "boolean" || typeof B == "number") return typeof B;
      if (Array.isArray(B)) return "array";
      if (B && typeof B == "object") return "object";
    }
    return "string";
  }
  function K(C, M) {
    if (typeof M != "string") return M;
    const B = M.trim(), J = pe(C);
    if (J === "boolean") return /^(true|false)$/.test(B) ? B === "true" : M;
    if (J === "number" || J === "integer") return B && Number.isFinite(Number(B)) ? Number(B) : M;
    if (J === "array" || J === "object")
      try {
        return JSON.parse(B);
      } catch {
        return M;
      }
    return M;
  }
  function ee(C, M) {
    const B = pe(C);
    return B === "array" ? Array.isArray(M) : B === "object" ? M !== null && typeof M == "object" && !Array.isArray(M) : B === "integer" ? typeof M == "number" && Number.isInteger(M) : typeof M === B && (B !== "number" || Number.isFinite(M));
  }
  function q(C) {
    const M = y.value[be(C)];
    return M !== void 0 && !S(M) && !ee(C, K(C, M));
  }
  function Y(C, M) {
    const B = be(C);
    if (!B || ne(C)) return;
    const J = $(M ?? ""), oe = K(C, M ?? ""), ce = S(oe) || !ee(C, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: On(C, e.component) };
    if (y.value[B] === J && JSON.stringify(v.value[B]) === JSON.stringify(ce)) return;
    y.value = { ...y.value, [B]: J };
    const me = { ...v.value };
    ce ? me[B] = ce : delete me[B], v.value = me, i();
  }
  function ae(C) {
    return q(C);
  }
  function A(C) {
    const M = pe(C);
    return M === "boolean" ? "expects true or false" : `expects ${M === "integer" || M === "object" || M === "array" ? "an" : "a"} ${M}`;
  }
  const V = N(() => h.value.filter(q).map(be).filter(Boolean));
  function G(C) {
    const M = y.value[be(C)];
    return M !== void 0 ? M : $(C.value);
  }
  function te(C) {
    return C.missing === !0;
  }
  function ne(C) {
    return On(C, e.component) && C.missing !== !0 && C.value_source !== "provided" && C.value_source !== "provided_bare" && !(be(C) in v.value) && !(be(C) in y.value);
  }
  function se() {
    const C = [], M = [];
    for (const [B, J] of Object.entries(v.value))
      (J.transitive ? M : C).push({ name: B, value: J.value });
    return { parameters: C, requirement_bindings: M };
  }
  function ye(C) {
    const M = /* @__PURE__ */ new Set(), B = [];
    for (const J of C.suggestions || []) {
      const oe = $(J.value).trim();
      if (!oe || M.has(oe)) continue;
      M.add(oe);
      const ce = String(J.label || oe).trim(), me = [J.kind, J.source, J.description].filter(Boolean).map(String).join(" | ");
      B.push({ label: ce && ce !== oe ? `${ce} (${oe})` : oe, value: oe, title: me });
    }
    return B;
  }
  function fe(C) {
    for (const M of t.value?.recommended_parameters || [])
      if (M.name === C && $(M.value).trim() !== "") return $(M.value);
    return "";
  }
  function Se(C) {
    const M = new Set((C.suggestions || []).filter((B) => B.source === vr).map((B) => $(B.value).trim()).filter(Boolean));
    return M.size === 1 ? [...M][0] : "";
  }
  function xe(C) {
    const M = be(C);
    if (!M || ne(C) || !S(G(C))) return "";
    const B = Se(C);
    if (B) return B;
    const J = fe(M).trim();
    if (J) return J;
    const oe = $(C.default).trim();
    if (oe) return oe;
    const ce = ye(C).map((qe) => qe.value).filter(Boolean);
    if (ce.length === 1) return ce[0];
    const me = Be(C);
    return me.length && me[0].score > 0 && (me.length === 1 || me[0].score > me[1].score) ? me[0].value : "";
  }
  function Be(C) {
    return String(C.expected_kind || "").trim() !== "security.scope" ? [] : (C.suggestions || []).map((M) => {
      const B = $(M.value).trim(), J = String(M.label || "").toLowerCase(), oe = String(M.description || "").toLowerCase();
      let ce = 0;
      return B || (ce -= 1e3), (J.includes("system") || oe.includes("system") || oe.includes("internal")) && (ce -= 50), (J.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (ce -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (ce += 30), (J === "user" || J === "member") && (ce += 20), { value: B, score: ce };
    }).filter((M) => M.value).sort((M, B) => B.score - M.score || M.value.localeCompare(B.value));
  }
  function Oe() {
    const C = [];
    for (const M of w.value) {
      if (!te(M)) continue;
      const B = be(M), J = xe(M);
      B && J && C.push({ name: B, value: J });
    }
    return C;
  }
  function Le(C) {
    return xe(C) !== "";
  }
  function et(C) {
    const M = be(C), B = xe(C);
    if (!M || !B) {
      s.value = "requirements", P.value++;
      return;
    }
    Y(C, B);
  }
  function ft() {
    const C = Oe();
    if (!C.length) {
      s.value = "requirements", P.value++;
      return;
    }
    for (const M of C) {
      const B = h.value.find((J) => be(J) === M.name);
      B && Y(B, String(M.value));
    }
  }
  function Ne() {
    return w.value.filter((C) => S(G(C)) && (C.missing || C.value_source === "conflict" || C.expected_type || ye(C).length)).map((C) => ({ name: C.full_id || be(C) }));
  }
  const mt = N(() => Ne().length);
  function rt(C, M) {
    return S(M) || !ee(C, M) ? !1 : !C.expected_kind || !!C.suggestions?.some((B) => B.value === M);
  }
  function Fe(C) {
    const M = { ...d.value };
    for (const B of C) {
      const J = M[B];
      J?.value !== void 0 && (delete M[B], Y(J, J.value));
    }
    return M;
  }
  async function tt(C) {
    if (!p.value || z.value) return;
    const M = Fe(C), B = b;
    if (await l(), B !== b || !p.value) return;
    const J = {};
    for (const oe of w.value) {
      const ce = be(oe), me = M[ce];
      me && S(G(oe)) && oe.expected_type === me.expected_type && oe.expected_kind === me.expected_kind && rt(oe, me.value) && (J[ce] = me);
    }
    d.value = J;
  }
  function Pe(C) {
    const M = { ...d.value };
    for (const B of C) delete M[B];
    d.value = M;
  }
  function ze(C) {
    !p.value || z.value || Fe(C);
  }
  async function wt(C) {
    const M = Ne();
    if (!p.value || !M.length || z.value) return;
    St();
    const B = b, J = new AbortController();
    F = J, z.value = !0, U.value = null, d.value = {}, await new Promise((oe) => {
      let ce = !1, me = !1;
      const qe = (ht) => {
        if (ce) return;
        if (ce = !0, clearTimeout(Ae), J.signal.aborted || B !== b || F !== J) {
          oe();
          return;
        }
        F = null;
        const Ge = ht && typeof ht == "object" ? ht : {};
        if (Ge.success === !0) {
          const ve = new Set(M.map((we) => we.name)), It = {}, vt = new Map((Ge.requirements || []).map((we) => [we.full_id, we]));
          h.value = h.value.map((we) => ({
            ...we,
            resolution_error: vt.get(we.full_id)?.resolution_error
          }));
          for (const we of Ge.parameters || []) {
            const Ue = h.value.find((_t) => (_t.full_id || be(_t)) === we.name || be(_t) === we.name);
            if (!Ue || !ve.has(Ue.full_id || be(Ue)) || !rt(Ue, we.value) || typeof we.reason != "string" || !we.reason.trim()) {
              U.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            It[be(Ue)] = { ...Ue, value: we.value, choice_reason: we.reason };
          }
          d.value = It, Object.keys(It).length ? U.value = { tone: "success", message: "Review AI suggestions before applying." } : U.value || (U.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          U.value = {
            tone: "warning",
            code: Ge.code,
            kind: Ge.kind,
            details: Ge.details,
            message: Ge.error || "AI could not resolve these settings. Choose a value manually."
          };
        z.value = !1, oe();
      }, Ae = setTimeout(() => {
        qe({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), J.abort();
      }, 2e4);
      J.signal.addEventListener("abort", () => {
        ce || (ce = !0, clearTimeout(Ae), oe());
      }, { once: !0 });
      const We = o.value, Ct = {
        component: We?.component || e.component,
        ...We?.version ? { version: We.version } : {},
        ...We?.id ? { current_id: We.id } : {},
        parameters: We?.parameters || [],
        requirement_bindings: We?.requirement_bindings || [],
        requirements: M,
        signal: J.signal,
        accept: () => {
          ce || (me = !0);
        },
        respond: qe
      };
      C?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: Ct, bubbles: !0, composed: !0 })), me || qe({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function nt(C) {
    t.value = C, h.value = (C.requirements || []).filter((B) => B.name !== "required_setup" && B.short_name !== "required_setup");
    const M = new Set(h.value.map(be));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([B]) => M.has(B))), y.value = Object.fromEntries(Object.entries(y.value).filter(([B]) => {
      const J = h.value.find((oe) => be(oe) === B);
      return J !== void 0 && q(J);
    }));
  }
  function St() {
    F?.abort(), F = null, z.value = !1, b++, d.value = {}, U.value = null;
  }
  function bt() {
    St(), h.value = [], v.value = {}, y.value = {}, z.value = !1, U.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: j,
    acceptSuggestions: tt,
    rejectSuggestions: Pe,
    editSuggestions: ze,
    displayValue: $,
    requirements: h,
    requirementGroups: I,
    rootRequirements: _,
    editableRequirements: w,
    transitiveRequirementCount: L,
    missingRequirements: T,
    boundRequirementCount: H,
    autoFitCount: E,
    aiResolving: z,
    aiResolutionNotice: U,
    typeInvalidRequirements: V,
    highlightTick: P,
    aiResolvableCount: mt,
    setParameter: Y,
    requirementTypeInvalid: ae,
    requirementTypeHint: A,
    requirementValue: G,
    requirementMissing: te,
    requirementReadOnly: ne,
    requirementOptions: ye,
    intent: se,
    applyPlan: nt,
    recommendedValueFor: fe,
    autoFitValue: xe,
    canAutoFitRequirement: Le,
    autoFitRequirement: et,
    autoFitRequirements: ft,
    resolveRequirementsWithAI: wt,
    abortAI: St,
    resetRequirements: bt
  };
}
function qn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function yr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = D(En()), l = D(/* @__PURE__ */ new Set()), p = D(!1);
  let h = 0, v = null;
  const y = N(() => i.value.findings.filter(fr)), I = N(() => y.value.filter((z) => !l.value.has(z.id)));
  function _(z) {
    const U = new Set(l.value);
    U.add(z.id), l.value = U;
  }
  function w() {
    const z = new Set(l.value);
    for (const U of y.value) z.add(U.id);
    l.value = z;
  }
  function L(z) {
    const U = z ? qn(z) : null;
    U !== v && (h++, v = U, i.value = { ...En(), total: z?.length || 0 }, l.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function T() {
    const z = o.value?.install_payload;
    if (!t || !e.component || !s.value || !z) return;
    const U = o.value?.graph || [], F = qn(U), P = ++h;
    l.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: U.length };
    try {
      const d = await t.scan({ component: z.component, version: z.version });
      if (P !== h) return;
      const j = hr(d);
      if (qn(j.modules) !== F)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = j;
    } catch (d) {
      if (P === h) {
        let j = "error", b = Ke(d, "The reviewer did not return a result.");
        d instanceof Vt && (d.code === "TIMEOUT" || d.status === 504 ? (j = "timed_out", d.code !== "TIMEOUT" && (b = "The reviewer did not respond before the deadline.")) : (d.code === "UNAVAILABLE" || d.code === "UNKNOWN" || d.code === "NETWORK" || d.status === 404 || d.status === 503) && (j = "unavailable")), i.value = { ...En(), status: j, total: U.length, error: b };
      }
    }
  }
  function H() {
    const z = o.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: z.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), p.value = !1;
  }
  function E() {
    h++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: p, softFindings: y, unacknowledgedSoft: I, acknowledge: _, acknowledgeAllSoft: w, resetScanForPlan: L, runScanNow: T, skipScan: H, cancelScan: E };
}
const kr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Wn = [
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
  const o = fo(jn), s = D("overview"), i = D(""), l = D("pin"), p = D([]), h = D(!1), v = N(() => [
    { label: "latest", value: "" },
    ...p.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), y = N(() => p.value.find((W) => W.version === i.value) || p.value[0]);
  function I() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const _ = N(() => e.installedDep ? at(e.installedDep) : ""), w = D(""), L = D(!1), T = D(null), H = D(null), E = D(!1), z = D(!1), U = D(null), F = D(null), P = D(null), d = N(() => (T.value?.graph || []).filter((W) => W.direct || W.module === e.component)), j = N(() => (T.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), b = N(() => Yi(T.value?.graph || [])), S = N(() => {
    const W = [], ge = (ke, R) => {
      for (const re of ke)
        W.push({ ...re, level: R }), ge(re.children, R + 1);
    };
    return ge(b.value, 0), W;
  }), $ = N(() => T.value?.module_count || T.value?.graph?.length || 0), pe = N(() => (T.value?.graph || []).reduce((W, ge) => W + (ge.size_bytes || 0), 0));
  function K(W) {
    return Qi(W, { currentVersion: _.value, targetModule: e.component });
  }
  const ee = gr({ props: e, plan: T, plannedRequest: H, activeSection: s, invalidatePlan: Ht, refreshPlan: ct, planCurrent: z }), {
    pendingSuggestions: q,
    pendingCount: Y,
    acceptSuggestions: ae,
    rejectSuggestions: A,
    editSuggestions: V,
    displayValue: G,
    requirements: te,
    requirementGroups: ne,
    rootRequirements: se,
    transitiveRequirementCount: ye,
    editableRequirements: fe,
    missingRequirements: Se,
    boundRequirementCount: xe,
    autoFitCount: Be,
    aiResolvableCount: Oe,
    aiResolving: Le,
    aiResolutionNotice: et,
    resolveRequirementsWithAI: ft,
    highlightTick: Ne,
    setParameter: mt,
    requirementValue: rt,
    requirementMissing: Fe,
    requirementReadOnly: tt,
    requirementOptions: Pe,
    typeInvalidRequirements: ze,
    requirementTypeInvalid: wt,
    requirementTypeHint: nt,
    canAutoFitRequirement: St,
    autoFitRequirement: bt,
    autoFitRequirements: C,
    intent: M,
    applyPlan: B,
    resetRequirements: J,
    abortAI: oe
  } = ee, ce = D("up"), me = D([]), qe = N(() => me.value.length > 0), Ae = N({
    get: () => qe.value ? "up" : ce.value,
    set: (W) => {
      ce.value = W;
    }
  }), We = N(() => qe.value ? [Wn[0]] : Wn), Ct = N(() => T.value?.migrations || []), ht = N(() => T.value?.dependency?.id || T.value?.install_payload?.id || ""), Ge = yr({ props: e, hub: o, plan: T, planCurrent: z }), {
    scan: ve,
    acknowledged: It,
    criticalConfirmed: vt,
    softFindings: we,
    unacknowledgedSoft: Ue,
    acknowledge: _t,
    acknowledgeAllSoft: Ft,
    resetScanForPlan: Wt,
    runScanNow: ot,
    skipScan: ln,
    cancelScan: Ut
  } = Ge, Mt = N(() => {
    const W = E.value || Le.value ? { tone: "loading" } : Y.value ? { tone: "warn", badge: String(Y.value) } : Se.value.length || ze.value.length ? { tone: "danger", badge: String(Se.value.length + ze.value.length) } : te.value.length ? { tone: "ok" } : { tone: "none" }, ge = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[ve.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: E.value ? { tone: "loading" } : T.value ? { tone: "none", badge: String($.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: ge, badge: ve.value.findings.length ? String(ve.value.findings.length) : void 0 },
      review: Ct.value.length ? { tone: "none", badge: String(Ct.value.length) } : { tone: "none" }
    };
  }), Ze = D(!1), it = D(!1), $t = D(null), st = D(null), Re = D(null), xt = D(null), rn = N(() => Gn($t.value || xt.value)), Et = D(""), ut = D(0);
  let Ot = null, dt = null, Ce = 0, De = 0, Ie = 0;
  function Ye() {
    Et.value = "", ut.value = 0;
    const W = Date.now();
    Ot = setInterval(() => {
      ut.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ge = ts("keeper.hub", (ke) => {
        const R = kr[wr(ke)];
        R && (Et.value = R);
      });
      dt = typeof ge == "function" ? ge : null;
    } catch {
      dt = null;
    }
  }
  function Lt() {
    if (Ot && (clearInterval(Ot), Ot = null), dt) {
      try {
        dt();
      } catch {
      }
      dt = null;
    }
  }
  function Gt() {
    const { parameters: W, requirement_bindings: ge } = M(), R = [...(e.mode === "update" ? Dn(e.installedDep?.parameters) : []).filter((re) => !W.some((_e) => _e.name === re.name || !re.name.includes(":") && _e.name.split(":").pop() === re.name)), ...W];
    return {
      component: e.component,
      version: I(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Ae.value,
      parameters: R.length ? R : void 0,
      requirement_bindings: ge.length ? ge : void 0
    };
  }
  function Tt(W, ge) {
    const ke = Zo?.toast;
    typeof ke == "function" && ke({ severity: W === "ok" ? "success" : "error", summary: ge });
  }
  async function Xe(W) {
    const ge = T.value;
    if (!o || !e.component || !ge || !z.value || tn(ge) || Y.value || Le.value) return;
    const ke = ++Ie, R = () => ke === Ie && e.open;
    W ? it.value = !0 : Ze.value = !0, $t.value = null, Re.value = null, st.value = null, xt.value = null, W || Ye();
    let re = !1;
    try {
      if (!W && e.mode === "update" && e.component === ao) {
        if (await lo(o)) throw new Error(mi);
        if (!R()) return;
      }
      const _e = await Vn(o, ge, W);
      if (!R() || (W || await es(o, me.value, {
        isCurrent: R,
        onPhase: ($e) => {
          Et.value = $e;
        }
      }), !R())) return;
      if ($t.value = _e, !W) {
        const $e = e.mode === "update" ? "updated" : "installed";
        Tt("ok", `Module ${$e}: ${_e.dependency?.id || e.component}`), so(), re = !0;
      }
    } catch (_e) {
      if (!R()) return;
      kt("install:run", _e), _e instanceof Vt && (Re.value = _e.code, xt.value = _e.details), st.value = Ke(_e, W ? "preview failed" : "install failed"), Tt("error", st.value);
    } finally {
      ke === Ie && (W ? it.value = !1 : (Ze.value = !1, Lt()));
    }
    re && t("changed");
  }
  const He = N(() => !T.value || U.value ? "modules" : Y.value || Le.value || Se.value.length || ze.value.length || !z.value || tn(T.value) ? "requirements" : ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !vt.value || Ue.value.length ? "scan" : null), Pt = N(() => Ze.value || it.value || E.value || !T.value || !!U.value || !z.value || Y.value > 0 || Le.value || ve.value.status === "scanning" || s.value === "scan" && ve.value.status === "idle"), Zt = N(() => {
    if (Y.value) return `Review ${Y.value} AI suggestion${Y.value === 1 ? "" : "s"}`;
    if (Le.value) return "Resolving settings…";
    if (!z.value) return "Validating settings…";
    const W = Se.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), zt = N(() => Ze.value || it.value || E.value || !T.value || !!U.value || !z.value || Y.value > 0 || Le.value), Yt = N(() => Ze.value ? e.mode === "update" ? "Updating…" : "Installing…" : ve.value.status === "scanning" ? "Waiting for security scan…" : He.value === "scan" && ve.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ve.value.status === "timed_out" && (!He.value || He.value === "scan") ? He.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : He.value === "scan" && s.value === "scan" && (ve.value.status === "warnings" || ve.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Rt() {
    if (Pt.value) return;
    const W = He.value;
    if (W === "requirements") {
      s.value = "requirements", Ne.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !vt.value || (Ft(), He.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    Xe(!1);
  }
  function un() {
    if (!T.value || !z.value || tn(T.value) || Y.value || Le.value || ze.value.length) {
      s.value = "requirements", Ne.value++;
      return;
    }
    s.value = "review", Xe(!0);
  }
  async function ct() {
    if (!o || !e.component) return;
    Me && (clearTimeout(Me), Me = null);
    const W = ++Ce;
    z.value = !1, E.value = !0, U.value = null, F.value = null, P.value = null;
    const ge = Gt();
    try {
      const ke = await o.planInstall(ge);
      if (W !== Ce || !e.open) return;
      const R = Ji(ke.requirements || []);
      if (me.value = R, W !== Ce) return;
      H.value = ge, B(ke), z.value = ze.value.length === 0, Wt(ke.graph || []);
    } catch (ke) {
      if (W !== Ce || !e.open) return;
      kt("install:plan", ke), T.value = null, H.value = null, ve.value = En(), U.value = Ke(ke, "failed to plan install"), ke instanceof Vt && (F.value = ke.code, P.value = ke.details);
    } finally {
      W === Ce && (E.value = !1);
    }
  }
  let Me = null;
  function Ht() {
    Ce++, z.value = !1, oe(), pt();
  }
  function pt() {
    Me && clearTimeout(Me), Me = setTimeout(() => {
      ct();
    }, 350);
  }
  async function x() {
    if (p.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const W = await o.listVersions(e.component);
        p.value = W.items || [];
      } catch (W) {
        kt("install:versions", W);
      } finally {
        h.value = !1;
      }
    }
  }
  async function g() {
    if (w.value = "", !(!o || !e.component)) {
      L.value = !0;
      try {
        const W = await o.getReadme(e.component);
        w.value = W.content || "";
      } catch {
      } finally {
        L.value = !1;
      }
    }
  }
  function Je() {
    Ce++, s.value = "overview", T.value = null, H.value = null, z.value = !1, E.value = !1, me.value = [], Ze.value = !1, it.value = !1, U.value = null, F.value = null, P.value = null, Ae.value = "up", $t.value = null, st.value = null, Re.value = null, xt.value = null, J(), Wt(), w.value = "", p.value = [];
  }
  async function jt() {
    const W = ++De;
    Je(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([x(), g()]), !(!e.open || W !== De) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await ct());
  }
  lt(() => e.open, (W) => {
    if (W) {
      jt();
      return;
    }
    oe(), Lt(), Ie++, Ze.value = !1, it.value = !1, De++, Ce++, Ut(), Me && (clearTimeout(Me), Me = null);
  }, { immediate: !0 }), lt([i, l], () => {
    e.open && o && Ht();
  }, { flush: "sync" }), lt(Ae, () => {
    e.open && o && (T.value || E.value) && Ht();
  }, { flush: "sync" }), po(() => {
    Ie++, oe(), Lt(), De++, Ce++, Ut(), Me && clearTimeout(Me);
  });
  function Nn() {
    oe(), Ie++, Ze.value = !1, it.value = !1, Lt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Mt,
    blockingSection: He,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: y,
    currentVersion: _,
    // overview
    readme: w,
    readmeLoading: L,
    // plan
    plan: T,
    planCurrent: z,
    planLoading: E,
    planError: U,
    planCode: F,
    planErrorDetails: P,
    directModules: d,
    transitiveModules: j,
    planTree: b,
    planRows: S,
    moduleCount: $,
    totalSize: pe,
    badgesForNode: K,
    // requirements
    requirements: te,
    requirementGroups: ne,
    rootRequirements: se,
    editableRequirements: fe,
    transitiveRequirementCount: ye,
    missingRequirements: Se,
    boundRequirementCount: xe,
    autoFitCount: Be,
    aiResolvableCount: Oe,
    aiResolving: Le,
    aiResolutionNotice: et,
    resolveRequirementsWithAI: ft,
    pendingSuggestions: q,
    pendingCount: Y,
    acceptSuggestions: ae,
    rejectSuggestions: A,
    editSuggestions: V,
    displayValue: G,
    highlightTick: Ne,
    setParameter: mt,
    requirementValue: rt,
    requirementMissing: Fe,
    requirementReadOnly: tt,
    requirementOptions: Pe,
    requirementConfiguredBy: Xi,
    typeInvalidRequirements: ze,
    requirementTypeInvalid: wt,
    requirementTypeHint: nt,
    canAutoFitRequirement: St,
    autoFitRequirement: bt,
    autoFitRequirements: C,
    // review / options
    requiredSetup: qe,
    migrationPolicy: Ae,
    migrationOptions: We,
    migrations: Ct,
    destinationId: ht,
    INSTALL_MIGRATION_OPTIONS: Wn,
    // scan
    scan: ve,
    acknowledged: It,
    criticalConfirmed: vt,
    softFindings: we,
    unacknowledgedSoft: Ue,
    acknowledge: _t,
    acknowledgeAllSoft: Ft,
    runScanNow: ot,
    skipScan: ln,
    // execution
    running: Ze,
    dryRunning: it,
    result: $t,
    resultError: st,
    resultCode: Re,
    resultErrorDetails: xt,
    resultExecution: rn,
    executionStepLabel: Wo,
    progressPhase: Et,
    elapsedSec: ut,
    requirementStatusMessage: Zt,
    primaryDisabled: Pt,
    previewDisabled: zt,
    primaryLabel: Yt,
    primaryAction: Rt,
    preview: un,
    refreshPlan: ct,
    close: Nn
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
}, Rr = { class: "km-sec" }, Dr = { class: "km-ov-hero" }, Vr = { class: "km-ov-icon" }, Br = { class: "km-grow km-min0" }, Fr = { class: "km-row-wrap" }, Ur = { class: "km-ov-name" }, Hr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, jr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Kr = { class: "km-ov-org km-mono" }, Nr = {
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
}, Ru = {
  key: 1,
  class: "km-chip km-mono"
}, Du = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Vu = ["id"], Bu = ["value", "title"], Fu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Uu = { class: "km-req-foot" }, Hu = {
  key: 0,
  class: "km-req-src"
}, ju = {
  key: 1,
  class: "km-req-invalid"
}, Ku = {
  key: 2,
  class: "km-req-invalid"
}, Nu = {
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
}, Td = { class: "km-mono km-trunc" }, Pd = { class: "km-chip" }, Rd = { class: "km-hint" }, Dd = { class: "km-adv" }, Vd = { class: "km-adv-body" }, Bd = { class: "km-meta-row" }, Fd = { class: "km-mono" }, Ud = { class: "km-meta-row" }, Hd = { class: "km-mono" }, jd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Kd = { class: "km-panel-title" }, Nd = {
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
}, sc = /* @__PURE__ */ qt({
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
    function y(P) {
      const d = i.requirementOptions(P), j = i.requirementValue(P);
      return j && !d.some((b) => b.value === j) ? [{ label: `${j} (current)`, value: j }, ...d] : d;
    }
    function I(P) {
      return `km-req-options-${be(P).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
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
    const w = D(null), L = D(!1);
    let T;
    po(() => clearTimeout(T)), lt(() => i.highlightTick.value, async (P, d, j) => {
      let b = !0;
      if (j(() => {
        b = !1;
      }), i.activeSection.value !== "requirements" || (await nn(), !b)) return;
      w.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), L.value = !0, clearTimeout(T), T = setTimeout(() => {
        L.value = !1;
      }, 1200);
    });
    function H(P) {
      return Ro[P.severity].tone;
    }
    function E(P) {
      return P === "critical" || P === "error" ? "km-dot-danger" : P === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function z(P) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${P}`;
    }
    function U(P) {
      return P === "failed" || P === "rollback_failed" ? "km-ledger-bad" : P === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const F = N(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Hn(() => {
      Go("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (P, d) => {
      const j = Ee("wc-render-markdown");
      return a(), he(ql, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Nt({ "--accent": h.value }),
        onClose: d[21] || (d[21] = (b) => n(i).close())
      }, {
        header: Q(() => [
          r("span", Cr, [
            f(n(k), {
              icon: n(sn)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", Ir, [
            r("span", _r, c(v.value), 1),
            r("span", $r, [
              O(c(n(on)(p.value)) + " ", 1),
              r("span", xr, c(o.component), 1)
            ])
          ])
        ]),
        footer: Q(() => [
          n(i).running.value ? (a(), u("div", tc, [
            f(n(k), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", nc, c(F.value), 1),
            r("span", oc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(X, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", ic, [
              f(n(k), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), he(n(le), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[16] || (d[16] = (b) => n(i).autoFitRequirements())
            }, {
              default: Q(() => [
                f(n(k), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[79] || (d[79] = O(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[83] || (d[83] = r("span", { class: "km-grow" }, null, -1)),
            f(n(le), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[17] || (d[17] = (b) => n(i).close())
            }, {
              default: Q(() => [...d[80] || (d[80] = [
                O("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), he(n(le), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[18] || (d[18] = (b) => n(i).skipScan())
            }, {
              default: Q(() => [
                f(n(k), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[81] || (d[81] = O(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            f(n(le), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[19] || (d[19] = (b) => n(i).preview())
            }, {
              default: Q(() => [
                f(n(k), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ie(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[82] || (d[82] = O(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            f(n(le), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[20] || (d[20] = (b) => n(i).primaryAction())
            }, {
              default: Q(() => [
                f(n(k), {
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
        default: Q(() => [
          r("div", Or, [
            r("nav", Lr, [
              (a(), u(X, null, de(l, (b) => r("button", {
                key: b.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === b.key }]),
                onClick: (S) => n(i).activeSection.value = b.key
              }, [
                f(n(k), {
                  icon: b.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", Ar, c(b.label), 1),
                r("span", Mr, [
                  n(i).sectionStatus.value[b.key].tone === "loading" ? (a(), he(n(k), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[b.key].tone === "ok" ? (a(), he(n(k), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[b.key].tone === "danger" ? (a(), u("span", Er)) : n(i).sectionStatus.value[b.key].tone === "warn" ? (a(), u("span", Tr)) : m("", !0),
                  n(i).sectionStatus.value[b.key].badge ? (a(), u("span", Pr, c(n(i).sectionStatus.value[b.key].badge), 1)) : m("", !0)
                ])
              ], 10, zr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: w,
              class: "km-2p-main"
            }, [
              Qe(r("section", Rr, [
                r("div", Dr, [
                  r("span", Vr, [
                    f(n(k), {
                      icon: n(sn)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Br, [
                    r("div", Fr, [
                      r("span", Ur, c(n(on)(p.value)), 1),
                      n(mn)(p.value) ? (a(), u("span", Hr, "app")) : m("", !0),
                      p.value.deprecated ? (a(), u("span", jr, "deprecated")) : m("", !0)
                    ]),
                    r("div", Kr, c(o.component), 1)
                  ])
                ]),
                p.value.description ? (a(), u("p", Nr, c(p.value.description), 1)) : m("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", qr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                r("div", Wr, [
                  d[23] || (d[23] = r("label", { class: "km-label" }, "Version", -1)),
                  f(Po, {
                    modelValue: n(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (b) => n(i).version.value = b),
                    items: n(i).versionOptions.value.map((b) => ({ id: b.value, title: b.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Gr, [
                    r("button", {
                      class: ie(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                      "aria-pressed": n(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (b) => n(i).versionMode.value = "pin")
                    }, [
                      f(n(k), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      O(" Pin " + c(n(i).version.value || "latest"), 1)
                    ], 10, Zr),
                    r("button", {
                      class: ie(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                      "aria-pressed": n(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (b) => n(i).versionMode.value = "track")
                    }, [
                      f(n(k), {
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
                    f(n(k), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(n(yn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (a(), u("div", eu, [
                    f(n(k), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : m("", !0),
                  p.value.license ? (a(), u("div", tu, [
                    f(n(k), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(n(Fn)(p.value.license)), 9, nu)
                  ])) : m("", !0),
                  p.value.type ? (a(), u("div", ou, [
                    f(n(k), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", iu, [
                    f(n(k), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", su, [
                    f(n(k), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = r("span", null, "Size", -1)),
                    r("b", null, c(n(bn)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  p.value.update_time ? (a(), u("div", au, [
                    f(n(k), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(n(Un)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", lu, [
                  f(n(k), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[31] || (d[31] = O(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", ru, [
                  f(j, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [pn, n(i).activeSection.value === "overview"]
              ]),
              Qe(r("section", uu, [
                n(i).planLoading.value ? (a(), u(X, { key: 0 }, [
                  d[32] || (d[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(X, null, de(4, (b) => r("div", {
                    class: "km-skel km-skel-card",
                    key: b
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", du, [
                  n(i).planCode.value ? (a(), u("span", cu, c(n(i).planCode.value), 1)) : m("", !0),
                  O(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(X, { key: 2 }, [
                  r("div", pu, [
                    f(n(k), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", fu, "· " + c(n(bn)(n(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[34] || (d[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(X, null, de(n(i).planRows.value, (b) => (a(), u("div", {
                    key: b.path || b.module,
                    class: ie(["km-mrow", { "km-mrow-direct": b.direct || b.module === o.component, "km-mrow-transitive": !(b.direct || b.module === o.component) }]),
                    style: Nt({ "--tree-level": b.level })
                  }, [
                    b.level > 0 ? (a(), he(n(k), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", mu)),
                    r("span", bu, c(b.direct || b.module === o.component ? "direct" : "transitive"), 1),
                    r("span", hu, c(b.module), 1),
                    b.version ? (a(), u("span", vu, c(b.version), 1)) : m("", !0),
                    b.constraint ? (a(), u("span", gu, c(b.constraint), 1)) : m("", !0),
                    d[33] || (d[33] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(X, null, de(n(i).badgesForNode(b), (S) => (a(), u("span", {
                      key: S.label,
                      class: ie(z(S.tone))
                    }, c(S.label), 3))), 128)),
                    b.size_bytes ? (a(), u("span", yu, c(n(bn)(b.size_bytes)), 1)) : m("", !0)
                  ], 6))), 128))
                ], 64)) : m("", !0)
              ], 512), [
                [pn, n(i).activeSection.value === "modules"]
              ]),
              Qe(r("section", ku, [
                n(i).planLoading.value ? (a(), u(X, { key: 0 }, [
                  d[35] || (d[35] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(X, null, de(3, (b) => r("div", {
                    class: "km-skel km-skel-field",
                    key: b
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), u(X, { key: 2 }, [
                  r("div", Su, [
                    f(n(k), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[37] || (d[37] = O(" Configuration ", -1)),
                    r("span", Cu, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", Iu, [
                    d[39] || (d[39] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), he(n(le), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[3] || (d[3] = (b) => n(i).resolveRequirementsWithAI(w.value))
                    }, {
                      default: Q(() => [
                        f(n(k), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ie(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    n(i).missingRequirements.value.length ? (a(), he(n(le), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[4] || (d[4] = (b) => n(i).autoFitRequirements())
                    }, {
                      default: Q(() => [
                        f(n(k), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[38] || (d[38] = O(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: ie(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", _u, c(n(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", $u, c(n(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    O(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", xu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  n(i).pendingCount.value ? (a(), u("div", Ou, [
                    r("span", Lu, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    f(n(le), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (b) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: Q(() => [...d[40] || (d[40] = [
                        O("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    f(n(le), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (b) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: Q(() => [...d[41] || (d[41] = [
                        O("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    f(n(le), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[7] || (d[7] = (b) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: Q(() => [...d[42] || (d[42] = [
                        O("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), u(X, null, de(n(i).requirementGroups.value, (b) => (a(), u("div", {
                    key: b.module,
                    class: "km-req-group"
                  }, [
                    r("div", zu, [
                      f(n(k), {
                        icon: b.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", Au, c(b.module), 1),
                      b.direct ? m("", !0) : (a(), u("span", Mu, "dependency"))
                    ]),
                    (a(!0), u(X, null, de(b.items, (S) => (a(), u("div", {
                      key: n(be)(S),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(S), "is-invalid": n(i).requirementTypeInvalid(S), "is-flash": L.value && (n(i).requirementMissing(S) || n(i).requirementTypeInvalid(S)) }])
                    }, [
                      r("div", Eu, [
                        r("span", Tu, c(S.name || n(be)(S)), 1),
                        S.required || S.missing ? (a(), u("span", Pu, "required")) : m("", !0),
                        S.expected_kind ? (a(), u("span", Ru, c(S.expected_kind), 1)) : m("", !0),
                        d[44] || (d[44] = r("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(S) && n(i).canAutoFitRequirement(S) ? (a(), he(n(le), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: ($) => n(i).autoFitRequirement(S)
                        }, {
                          default: Q(() => [
                            f(n(k), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[43] || (d[43] = O(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      n(i).requirementReadOnly(S) ? (a(), u("div", Fu, c(n(i).requirementValue(S) || n(i).displayValue(S.default) || "not set"), 1)) : (a(), u(X, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": S.name || n(be)(S),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(S),
                          list: y(S).length ? I(S) : void 0,
                          placeholder: n(i).displayValue(S.default) || (S.expected_kind ? `Enter ${S.expected_kind} id` : "Enter registry id or value"),
                          onInput: ($) => n(i).setParameter(S, $.target.value)
                        }, null, 40, Du),
                        y(S).length ? (a(), u("datalist", {
                          key: 0,
                          id: I(S)
                        }, [
                          (a(!0), u(X, null, de(y(S), ($) => (a(), u("option", {
                            key: $.value,
                            value: $.value,
                            title: $.title
                          }, c($.label), 9, Bu))), 128))
                        ], 8, Vu)) : m("", !0)
                      ], 64)),
                      r("div", Uu, [
                        _(S) ? (a(), u("span", Hu, [
                          f(n(k), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(_(S)), 1)
                        ])) : m("", !0),
                        n(i).requirementTypeInvalid(S) ? (a(), u("span", ju, [
                          f(n(k), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(i).requirementTypeHint(S)), 1)
                        ])) : S.invalid ? (a(), u("span", Ku, [
                          f(n(k), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(S.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        n(i).requirementMissing(S) && !n(i).canAutoFitRequirement(S) ? (a(), u("span", Nu, [
                          f(n(k), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[45] || (d[45] = O(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        n(i).requirementReadOnly(S) ? (a(), u("span", qu, [
                          f(n(k), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(n(i).requirementConfiguredBy(S)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(be)(S)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${S.name || n(be)(S)}`
                      }, [
                        r("div", Gu, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(be)(S)].value)), 1),
                        r("p", null, c(n(i).pendingSuggestions.value[n(be)(S)].choice_reason), 1),
                        r("div", Zu, [
                          f(n(le), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: ($) => n(i).acceptSuggestions([n(be)(S)])
                          }, {
                            default: Q(() => [...d[46] || (d[46] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          f(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).rejectSuggestions([n(be)(S)])
                          }, {
                            default: Q(() => [...d[47] || (d[47] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          f(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).editSuggestions([n(be)(S)])
                          }, {
                            default: Q(() => [...d[48] || (d[48] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Wu)) : m("", !0),
                      S.resolution_error ? (a(), u("div", Yu, [
                        r("span", Xu, c(S.resolution_error.kind || S.resolution_error.code), 1),
                        O(" " + c(S.resolution_error.message) + " ", 1),
                        S.resolution_error.details ? (a(), u("pre", Ju, c(JSON.stringify(S.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      S.description ? (a(), u("div", Qu, c(S.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", wu, [
                  f(n(k), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[36] || (d[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [pn, n(i).activeSection.value === "requirements"]
              ]),
              Qe(r("section", ed, [
                r("div", td, [
                  f(n(k), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[49] || (d[49] = O(" Security scan", -1))
                ]),
                d[64] || (d[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", nd, [
                  f(n(k), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  f(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[8] || (d[8] = (b) => n(i).skipScan())
                  }, {
                    default: Q(() => [
                      f(n(k), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[50] || (d[50] = O(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  f(n(le), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (b) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      f(n(k), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[51] || (d[51] = O(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", od, [
                  f(n(k), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[54] || (d[54] = O(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  f(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (b) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      f(n(k), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = O(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", id, [
                  f(n(k), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", sd, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", ad, [
                  f(n(k), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", ld, [
                  d[56] || (d[56] = r("strong", null, "Security scan failed.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
                  f(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (b) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      f(n(k), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", rd, [
                  f(n(k), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[58] || (d[58] = r("strong", null, "Security scan unavailable.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
                  f(n(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (b) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      f(n(k), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[57] || (d[57] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(X, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", ud, [
                    f(n(k), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[60] || (d[60] = r("strong", null, "The security review timed out.", -1)),
                    O(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
                    f(n(le), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[13] || (d[13] = (b) => n(i).runScanNow())
                    }, {
                      default: Q(() => [
                        f(n(k), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[59] || (d[59] = O(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", dd, c(n(i).scan.value.summary), 1)) : m("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", cd, [
                    f(n(k), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[61] || (d[61] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), u(X, null, de(n(i).scan.value.modules.filter((b) => b.outcomeCode !== "TIMEOUT"), (b) => (a(), u("div", {
                    key: b.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", pd, [
                      r("span", {
                        class: ie(["km-dot", E(b.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", fd, [
                        O(c(b.module), 1),
                        b.version ? (a(), u(X, { key: 0 }, [
                          O("@" + c(b.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[62] || (d[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", md, c(b.status), 1)
                    ]),
                    b.summary ? (a(), u("p", bd, c(b.summary), 1)) : m("", !0),
                    (a(!0), u(X, null, de(b.findings, (S) => (a(), u("div", {
                      key: S.id,
                      class: ie(["km-finding", `km-sev-${H(S)}`])
                    }, [
                      f(n(k), {
                        icon: n(Ro)[S.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", hd, [
                        r("div", vd, [
                          r("span", gd, c(S.title), 1)
                        ]),
                        S.detail ? (a(), u("div", yd, c(S.detail), 1)) : m("", !0),
                        S.location ? (a(), u("div", kd, c(S.location), 1)) : m("", !0),
                        S.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(S.id) }]),
                          onClick: ($) => n(i).acknowledge(S)
                        }, [
                          f(n(k), {
                            icon: n(i).acknowledged.value.has(S.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(n(i).acknowledged.value.has(S.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, wd)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    b.findings.length ? m("", !0) : (a(), u("p", Sd, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Cd, [
                    Qe(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[14] || (d[14] = (b) => n(i).criticalConfirmed.value = b)
                    }, null, 512), [
                      [Vi, n(i).criticalConfirmed.value]
                    ]),
                    d[63] || (d[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64))
              ], 512), [
                [pn, n(i).activeSection.value === "scan"]
              ]),
              Qe(r("section", Id, [
                r("div", _d, [
                  f(n(k), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[65] || (d[65] = O(" Review & install", -1))
                ]),
                r("div", $d, [
                  r("div", xd, [
                    f(n(k), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).moduleCount.value), 1),
                    d[66] || (d[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", Od, [
                    f(n(k), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[67] || (d[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", Ld, [
                    f(n(k), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).migrations.value.length), 1),
                    d[68] || (d[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", zd, [
                    f(n(k), {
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
                  f(Po, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[15] || (d[15] = (b) => n(i).migrationPolicy.value = b),
                    items: n(i).migrationOptions.value.map((b) => ({ id: b.value, title: b.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Md, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  n(i).migrations.value.length ? (a(), u("div", Ed, [
                    (a(!0), u(X, null, de(n(i).migrations.value, (b) => (a(), u("div", {
                      key: b.id,
                      class: "km-mig-row"
                    }, [
                      f(n(k), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", Td, c(b.id), 1),
                      d[70] || (d[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Pd, c(b.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  r("p", Rd, [
                    f(n(k), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[71] || (d[71] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Dd, [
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
                  r("div", Kd, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(X, { key: 0 }, [
                    d[76] || (d[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", Nd, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", qd, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(X, { key: 1 }, [
                    d[77] || (d[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", Wd, c(n(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", Gd, [
                  d[78] || (d[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(X, null, de(n(i).resultExecution.value, (b, S) => (a(), u("div", {
                    key: `${b.step}-${S}`,
                    class: ie(["km-ledger-row", U(b.status)])
                  }, [
                    r("span", Zd, c(S + 1), 1),
                    r("span", Yd, c(n(i).executionStepLabel(b)), 1),
                    r("span", Xd, c(b.status), 1),
                    b.message ? (a(), u("span", Jd, c(b.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                n(i).resultError.value ? (a(), u("div", Qd, [
                  n(i).resultCode.value ? (a(), u("span", ec, c(n(i).resultCode.value), 1)) : m("", !0),
                  O(c(n(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [pn, n(i).activeSection.value === "review"]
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
}, Rc = { class: "d-row-v" }, Dc = {
  key: 6,
  class: "d-row"
}, Vc = { class: "d-row-v" }, Bc = {
  key: 0,
  class: "d-block"
}, Fc = { class: "km-pills" }, Uc = {
  key: 1,
  class: "d-block"
}, Hc = { class: "km-dep-list" }, jc = { class: "km-trunc" }, Kc = { class: "km-dim" }, Nc = {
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
}, Rp = { class: "d-ver-tag" }, Dp = {
  key: 0,
  class: "km-dim"
}, Vp = {
  key: 1,
  class: "km-dim km-inline"
}, Bp = {
  key: 2,
  class: "km-dim"
}, Fp = /* @__PURE__ */ qt({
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
      detailUninstall: y,
      detailInstall: I,
      closeDetail: _,
      versionMeta: w,
      detailTab: L,
      detailReadme: T,
      detailLoading: H,
      detailVersions: E,
      envVars: z,
      requirements: U,
      entryIcon: F,
      entryName: P,
      entryDesc: d,
      detailGroups: j
    } = t.page, b = N(() => t.page.selected.value);
    return (S, $) => {
      const pe = Ee("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Nt({ "--accent": n(o) ? n(gn)(n(o)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: $[0] || ($[0] = //@ts-ignore
          (...K) => n(_) && n(_)(...K))
        }, [
          f(n(k), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          $[4] || ($[4] = O(" Back to modules ", -1))
        ]),
        r("header", ac, [
          r("div", lc, [
            f(n(k), {
              icon: n(o) ? n(sn)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", rc, [
            r("div", uc, [
              r("h2", dc, c(b.value.label), 1),
              r("span", cc, c(b.value.version || "—"), 1),
              n(mn)(n(o)) ? (a(), u("span", pc, "app")) : m("", !0),
              b.value.installed ? (a(), u("span", fc, "installed")) : m("", !0),
              n(s) ? (a(), u("span", mc, [
                f(n(k), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                $[5] || ($[5] = O(" private", -1))
              ])) : m("", !0),
              n(o)?.deprecated ? (a(), u("span", bc, "deprecated")) : m("", !0)
            ]),
            r("div", hc, c(b.value.component), 1),
            b.value.description ? (a(), u("p", vc, c(b.value.description), 1)) : m("", !0),
            r("div", gc, [
              b.value.installed ? (a(), u(X, { key: 0 }, [
                n(i) ? (a(), he(n(le), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: n(v)
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[6] || ($[6] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), he(n(le), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(l) || void 0
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[7] || ($[7] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(p) ? (a(), he(n(le), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: n(y)
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[8] || ($[8] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(h) ? (a(), he(n(le), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(h)
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[9] || ($[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), he(n(le), {
                key: 1,
                size: "small",
                onClick: n(I)
              }, {
                default: Q(() => [
                  f(n(k), {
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
                f(n(k), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                $[11] || ($[11] = O(" Repository", -1))
              ], 8, yc)) : m("", !0),
              n(o)?.homepage ? (a(), u("a", {
                key: 3,
                href: String(n(o).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                f(n(k), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                $[12] || ($[12] = O(" Homepage", -1))
              ], 8, kc)) : m("", !0)
            ])
          ])
        ]),
        r("div", wc, [
          r("aside", Sc, [
            r("section", Cc, [
              r("div", Ic, [
                f(n(k), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[13] || ($[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", _c, c(n(yn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", $c, [
                f(n(k), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[14] || ($[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", xc, c(n(o).favorites_count), 1)
              ])) : m("", !0),
              n(o)?.license ? (a(), u("div", Oc, [
                f(n(k), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[15] || ($[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Fn)(n(o).license)), 9, Lc)
              ])) : m("", !0),
              n(o)?.type ? (a(), u("div", zc, [
                f(n(k), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[16] || ($[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", Ac, c(n(o).type), 1)
              ])) : m("", !0),
              n(s) ? (a(), u("div", Mc, [
                f(n(k), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[17] || ($[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                $[18] || ($[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : m("", !0),
              n(o)?.update_time ? (a(), u("div", Ec, [
                f(n(k), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", Tc, c(n(Un)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : m("", !0),
              n(w)?.entry_count ? (a(), u("div", Pc, [
                f(n(k), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Rc, c(n(w).entry_count), 1)
              ])) : m("", !0),
              n(w)?.size_bytes ? (a(), u("div", Dc, [
                f(n(k), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Vc, c(n(bn)(n(w).size_bytes)), 1)
              ])) : m("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", Bc, [
              $[22] || ($[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Fc, [
                (a(!0), u(X, null, de(n(o).keywords, (K) => (a(), u("span", {
                  key: K,
                  class: "provides-pill"
                }, c(K), 1))), 128))
              ])
            ])) : m("", !0),
            (n(w)?.dependencies || []).length ? (a(), u("section", Uc, [
              $[23] || ($[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Hc, [
                (a(!0), u(X, null, de(n(w).dependencies, (K, ee) => (a(), u("div", {
                  key: ee,
                  class: "km-dep"
                }, [
                  r("span", jc, c(K.org) + "/" + c(K.name), 1),
                  r("span", Kc, c(K.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (n(w)?.lua_modules || []).length ? (a(), u("section", Nc, [
              $[24] || ($[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", qc, [
                (a(!0), u(X, null, de(n(w).lua_modules, (K) => (a(), u("span", {
                  key: K,
                  class: "provides-pill"
                }, c(K), 1))), 128))
              ])
            ])) : m("", !0)
          ]),
          r("main", Wc, [
            r("div", Gc, [
              r("button", {
                class: ie(["d-tab", { active: n(L) === "readme" }]),
                disabled: !n(T) && !n(H),
                onClick: $[1] || ($[1] = (K) => L.value = "readme")
              }, "Readme", 10, Zc),
              r("button", {
                class: ie(["d-tab", { active: n(L) === "overview" }]),
                onClick: $[2] || ($[2] = (K) => L.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: ie(["d-tab", { active: n(L) === "versions" }]),
                onClick: $[3] || ($[3] = (K) => L.value = "versions")
              }, [
                $[25] || ($[25] = O("Versions ", -1)),
                n(E).length ? (a(), u("span", Yc, c(n(E).length), 1)) : m("", !0)
              ], 2)
            ]),
            r("div", Xc, [
              n(H) ? (a(), u("div", Jc, [
                f(n(k), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                $[26] || ($[26] = O(" Loading… ", -1))
              ])) : n(L) === "readme" ? (a(), u(X, { key: 1 }, [
                n(T) ? (a(), u("article", ep, [
                  f(pe, { source: n(T) }, null, 8, ["source"])
                ])) : (a(), u("div", Qc, [
                  f(n(k), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  $[27] || ($[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(L) === "overview" ? (a(), u("div", tp, [
                n(z).length ? (a(), u("section", np, [
                  r("div", op, [
                    f(n(k), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[28] || ($[28] = O(" Environment ", -1)),
                    r("span", ip, c(n(z).length), 1)
                  ]),
                  $[29] || ($[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", sp, [
                    (a(!0), u(X, null, de(n(z), (K) => (a(), u("div", {
                      key: K.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", ap, [
                        f(n(k), {
                          icon: n(F)(K, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", lp, [
                        r("span", rp, c(n(P)(K)), 1),
                        n(d)(K) ? (a(), u("span", up, c(n(d)(K)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                n(U).length || (n(w)?.requirements || []).length ? (a(), u("section", dp, [
                  r("div", cp, [
                    f(n(k), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[30] || ($[30] = O(" Requires", -1))
                  ]),
                  $[31] || ($[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", pp, [
                    n(U).length ? (a(!0), u(X, { key: 0 }, de(n(U), (K) => (a(), u("div", {
                      key: K.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", fp, [
                        f(n(k), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", mp, [
                        r("span", bp, c(n(P)(K)), 1),
                        n(d)(K) ? (a(), u("span", hp, c(n(d)(K)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(X, { key: 1 }, de(n(w).requirements, (K, ee) => (a(), u("div", {
                      key: ee,
                      class: "d-field d-field-req"
                    }, [
                      r("span", vp, [
                        f(n(k), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", gp, [
                        r("span", yp, c(K.name), 1),
                        K.description ? (a(), u("span", kp, c(K.description), 1)) : m("", !0),
                        K.default ? (a(), u("span", wp, "default: " + c(K.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                r("section", null, [
                  r("div", Sp, [
                    f(n(k), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    $[32] || ($[32] = O(" Provides", -1))
                  ]),
                  b.value.installed ? n(j).length ? (a(), u("div", Op, [
                    (a(!0), u(X, null, de(n(j), (K) => (a(), u("div", {
                      key: K.key
                    }, [
                      r("div", Lp, [
                        f(n(k), {
                          icon: K.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(K.label) + " ", 1),
                        r("span", zp, c(K.items.length), 1)
                      ]),
                      r("div", Ap, [
                        (a(!0), u(X, null, de(K.items, (ee) => (a(), u("div", {
                          key: ee.id,
                          class: "d-entry"
                        }, [
                          r("div", Mp, c(ee.meta && ee.meta.title || n(P)(ee)), 1),
                          r("div", Ep, c(ee.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", xp, "No registry entries.")) : (a(), u("div", Cp, [
                    (n(w)?.entry_kinds || []).length ? (a(), u(X, { key: 0 }, [
                      r("p", Ip, "Publishes " + c(n(w).entry_count || n(w).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", _p, [
                        (a(!0), u(X, null, de(n(w).entry_kinds, (K) => (a(), u("span", {
                          key: K,
                          class: "provides-pill"
                        }, c(K), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", $p, [...$[33] || ($[33] = [
                      O("See the ", -1),
                      r("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(X, { key: 3 }, [
                n(E).length ? (a(), u("div", Pp, [
                  (a(!0), u(X, null, de(n(E), (K) => (a(), u("div", {
                    key: K.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Rp, c(K.version), 1),
                    K.create_time ? (a(), u("span", Dp, c(n(Un)(K.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    $[34] || ($[34] = r("span", { class: "km-grow" }, null, -1)),
                    K.download_count ? (a(), u("span", Vp, [
                      f(n(k), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(n(yn)(K.download_count)), 1)
                    ])) : m("", !0),
                    K.size_bytes ? (a(), u("span", Bp, c(n(bn)(K.size_bytes)), 1)) : m("", !0)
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
}, Kp = { class: "km-first-boot-list" }, Np = { class: "km-first-boot-name" }, qp = { class: "km-first-boot-state" }, Wp = {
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
}, Vo = 3e3, Xp = /* @__PURE__ */ qt({
  __name: "FirstBootStatus",
  setup(e) {
    const t = fo(jn), o = D(null);
    let s, i = !1, l = !1, p = Vo;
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
    async function y() {
      try {
        const I = await t.firstBootStatus();
        if (i) return;
        o.value = I;
        const _ = I.retryable === !1 && I.modules.length === 0;
        I.configured && I.status !== "completed" && !_ ? (l = !0, p = I.status === "failed" ? Math.min(3e4, p * 2) : Vo, s = setTimeout(y, p)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(y, p), p = Math.min(3e4, p * 2);
      }
    }
    return Hn(y), co(() => {
      i = !0, s && clearTimeout(s);
    }), (I, _) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", Up, [
      r("p", Hp, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", jp, c(o.value.message), 1)) : m("", !0),
      r("ul", Kp, [
        (a(!0), u(X, null, de(o.value.modules, (w) => (a(), u("li", {
          key: w.component,
          class: "km-first-boot-item"
        }, [
          f(n(k), {
            icon: h[w.status],
            class: ie(["km-i", w.status === "installing" && "spin", `km-first-boot-${w.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", Np, c(w.component), 1),
          r("span", qp, c(v[w.status]), 1),
          w.message ? (a(), u("span", Wp, c(w.message), 1)) : m("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", Gp, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", Zp, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", Yp, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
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
  class: "km-msg km-msg-err",
  role: "alert"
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
}, Pf = { class: "feat-org" }, Rf = {
  key: 0,
  class: "feat-desc"
}, Df = { class: "feat-meta" }, Vf = { class: "meta-pill" }, Bf = { class: "meta-pill" }, Ff = ["title"], Uf = { class: "hub-section-head" }, Hf = { class: "hub-section-title" }, jf = { class: "hub-section-sub" }, Kf = { class: "mod-grid" }, Nf = ["onClick"], qf = { class: "mod-icon" }, Wf = { class: "mod-body" }, Gf = { class: "km-row-wrap" }, Zf = { class: "mod-name" }, Yf = { class: "mod-version" }, Xf = {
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
}, Sm = ["aria-label", "onClick"], Cm = { class: "inst-icon" }, Im = { class: "km-grow km-min0" }, _m = { class: "km-row-tight" }, $m = { class: "inst-name" }, xm = {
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
}, Tm = { class: "inst-ver" }, Pm = { class: "inst-migs" }, Rm = { class: "inst-actions" }, Dm = ["disabled", "aria-label", "onClick"], Vm = ["disabled", "aria-label", "onClick"], Bm = ["title", "aria-label"], Fm = ["aria-label", "onClick"], Um = ["title", "aria-label"], Hm = {
  key: 3,
  class: "km-empty inst-empty"
}, jm = { class: "km-modal-body" }, Km = { class: "km-uninstall-target" }, Nm = { class: "km-mono" }, qm = { class: "km-dim" }, Wm = {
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
}, bb = { class: "km-grow km-running-label" }, hb = { class: "km-dim" }, vb = /* @__PURE__ */ qt({
  __name: "modules",
  setup(e) {
    const t = Kl(), {
      LABEL: o,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: l,
      accessDenied: p,
      statusBanner: h,
      hubStatus: v,
      hubToken: y,
      showTokenPanel: I,
      hubConnecting: _,
      hubError: w,
      hubOrgs: L,
      hubIdentity: T,
      hubTokenStored: H,
      hubTokenExpired: E,
      hubTokenIcon: z,
      hubTokenButtonLabel: U,
      hubExpiry: F,
      saveHubToken: P,
      clearHubToken: d,
      selected: j,
      selectedModule: b,
      detailReadme: S,
      detailLoading: $,
      detailTab: pe,
      detailVersions: K,
      envVars: ee,
      requirements: q,
      detailGroups: Y,
      versionMeta: ae,
      selectedCanUpdate: A,
      selectedUpdateDisabledReason: V,
      selectedCanUninstall: G,
      selectedIsPrivate: te,
      selectedUninstallBlockedReason: ne,
      entryName: se,
      entryDesc: ye,
      entryIcon: fe,
      openDetail: Se,
      closeDetail: xe,
      detailInstall: Be,
      detailUpdate: Oe,
      detailUninstall: Le,
      installed: et,
      installedFilter: ft,
      installedKindFilter: Ne,
      installedTotal: mt,
      updateScanLoading: rt,
      updateAllRunning: Fe,
      updateAllError: tt,
      availableUpdates: Pe,
      installedLoading: ze,
      installedError: wt,
      installedOpen: nt,
      catalog: St,
      catalogLoading: bt,
      catalogError: C,
      catalogInstalledTotal: M,
      visibleCatalogInstalled: B,
      browseFilter: J,
      sortBy: oe,
      availableItems: ce,
      featured: me,
      sortedItems: qe,
      visibleInstalled: Ae,
      catalogItemFor: We,
      installedAccent: Ct,
      installedIcon: ht,
      installedIsRoot: Ge,
      installedIsPrivate: ve,
      installedRole: It,
      installedUsedBy: vt,
      installedCanUpdate: we,
      installedUpdateDisabledReason: Ue,
      installedCanUninstall: _t,
      installedUninstallDisabledReason: Ft,
      installedMigrationSummary: Wt,
      updateInfoForDep: ot,
      updateStatusLabel: ln,
      updateStatusIcon: Ut,
      updateStatusBusy: Mt,
      scanInstalledUpdates: Ze,
      updateInstalledDependency: it,
      updateAllAvailable: $t,
      refreshAll: st,
      installTarget: Re,
      closeInstallDialog: xt,
      onInstallChanged: rn,
      openUpdateDialog: Et,
      uninstallDialogOpen: ut,
      uninstallDep: Ot,
      uninstallPolicy: dt,
      uninstallRunning: Ce,
      uninstallPreviewLoading: De,
      uninstallPreview: Ie,
      uninstallExecution: Ye,
      uninstallCode: Lt,
      uninstallError: Gt,
      uninstallRequiredBy: Tt,
      uninstallBlockedReason: Xe,
      uninstallActionBlockedReason: He,
      uninstallPhase: Pt,
      uninstallElapsedSec: Zt,
      openUninstallDialog: zt,
      previewUninstall: Yt,
      executionStepLabel: Rt,
      runUninstall: un
    } = t, ct = D(null), Me = Bi("keeperUpdateButtons");
    async function Ht() {
      Ae.value.some((x) => x.component === Te) || (ft.value = "", Ne.value = "all"), nt.value = !0, await nn();
      const pt = Me.value?.[0];
      pt && (pt.scrollIntoView({ block: "center", inline: "nearest" }), pt.setAttribute("data-reveal-focus", ""), pt.focus({ preventScroll: !0 }), pt.addEventListener("blur", () => pt.removeAttribute("data-reveal-focus"), { once: !0 }));
    }
    return (pt, x) => (a(), u("div", Jp, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: ie(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : m("", !0),
      n(l) ? (a(), u("div", Qp, [
        f(n(k), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = O(" Loading modules… ", -1))
      ])) : n(p) ? (a(), u("div", ef, [
        r("div", tf, [
          f(n(k), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", nf, [
        n(j) ? (a(), he(Fp, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", of, [
          f(Xp),
          r("section", null, [
            r("div", sf, [
              r("div", af, [
                f(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(ze) || n(bt),
                  onClick: n(st)
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: n(ze) || n(bt) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(ze) || n(bt)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = O(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                f(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(rt) || n(Fe) || n(ze) || n(mt) === 0,
                  onClick: n(Ze)
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: n(rt) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(rt) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                f(n(le), {
                  size: "small",
                  disabled: n(Fe) || n(rt) || n(Pe).length === 0,
                  onClick: n($t)
                }, {
                  default: Q(() => [
                    f(n(k), {
                      icon: n(Fe) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Fe) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = O(" Update all ", -1)),
                    n(Pe).length ? (a(), u("span", lf, c(n(Pe).length), 1)) : m("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Qe(r("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (g) => Dt(J) ? J.value = g : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [zn, n(J)]
                ]),
                f(n(An), {
                  modelValue: n(oe),
                  "onUpdate:modelValue": x[1] || (x[1] = (g) => Dt(oe) ? oe.value = g : null),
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
                  ref: ct,
                  class: "km-hub-auth"
                }, [
                  f(n(le), {
                    size: "small",
                    severity: n(E) ? "warn" : "secondary",
                    outlined: "",
                    disabled: n(_),
                    onClick: x[2] || (x[2] = (g) => I.value = !n(I))
                  }, {
                    default: Q(() => [
                      f(n(k), {
                        icon: n(z),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      O(" " + c(n(U)) + " ", 1),
                      f(n(k), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "disabled"]),
                  f(di, {
                    open: n(I),
                    "onUpdate:open": x[5] || (x[5] = (g) => Dt(I) ? I.value = g : null),
                    anchor: ct.value,
                    align: "right",
                    width: 300
                  }, {
                    default: Q(() => [
                      r("div", rf, [
                        x[21] || (x[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(H) ? (a(), u("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(E) && "is-expired"])
                        }, [
                          r("div", uf, [
                            f(n(k), {
                              icon: n(E) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ie(["km-i-sm", n(E) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              O(c(n(E) ? "Token expired" : "Token active"), 1),
                              n(T) ? (a(), u(X, { key: 0 }, [
                                x[18] || (x[18] = O(" — ", -1)),
                                r("strong", null, c(n(T)), 1)
                              ], 64)) : m("", !0)
                            ])
                          ]),
                          n(v)?.registry ? (a(), u("div", df, c(n(v).registry), 1)) : m("", !0),
                          n(F) ? (a(), u("div", cf, "Expires " + c(n(F)), 1)) : m("", !0),
                          n(L).length ? (a(), u("div", pf, [
                            x[19] || (x[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(X, null, de(n(L), (g) => (a(), u("div", {
                              key: g.id || g.name,
                              class: "km-hub-auth-org"
                            }, [
                              f(n(k), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", ff, c(g.display_name || g.name), 1),
                              g.role ? (a(), u("span", mf, c(g.role), 1)) : m("", !0)
                            ]))), 128))
                          ])) : m("", !0)
                        ], 2)) : m("", !0),
                        r("p", bf, [
                          O(c(n(H) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(H) ? (a(), u(X, { key: 0 }, [
                            O("create a new one")
                          ], 64)) : m("", !0),
                          r("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(H) ? "↗" : "Create one →"), 9, hf)
                        ]),
                        Qe(r("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (g) => Dt(y) ? y.value = g : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Fi(
                            //@ts-ignore
                            (...g) => n(P) && n(P)(...g),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [zn, n(y)]
                        ]),
                        r("div", vf, [
                          f(n(le), {
                            size: "small",
                            disabled: n(_),
                            onClick: n(P)
                          }, {
                            default: Q(() => [
                              f(n(k), {
                                icon: n(_) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ie(["km-i", n(_) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              O(" " + c(n(_) ? "Saving…" : n(H) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(H) ? (a(), he(n(le), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(d)
                          }, {
                            default: Q(() => [
                              f(n(k), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              x[20] || (x[20] = O(" Clear ", -1))
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : m("", !0)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["open", "anchor"])
                ], 512)
              ])
            ]),
            n(tt) ? (a(), u("div", gf, [
              O(c(n(tt).message) + " ", 1),
              n(tt).code ? (a(), u("code", yf, "(" + c(n(tt).code) + ")", 1)) : m("", !0),
              n(tt).keeperFirst && n(Pe).some((g) => g.component === n(Te) && n(ot)(g)?.status === "available") ? (a(), he(n(le), {
                key: 1,
                class: "km-mt",
                size: "small",
                severity: "secondary",
                outlined: "",
                disabled: n(Fe),
                onClick: Ht
              }, {
                default: Q(() => [...x[22] || (x[22] = [
                  O("Update Keeper first", -1)
                ])]),
                _: 1
              }, 8, ["disabled"])) : m("", !0)
            ])) : m("", !0),
            n(w) ? (a(), u("div", kf, c(n(w)), 1)) : m("", !0),
            n(E) ? (a(), u("div", wf, "Your Wippy Hub token is expired.")) : m("", !0),
            n(C) && !n(tt)?.message.includes(n(C)) ? (a(), u("div", Sf, c(n(C)), 1)) : m("", !0),
            n(bt) || n(ze) ? (a(), u("div", Cf, [
              f(n(k), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[23] || (x[23] = O(" Loading modules… ", -1))
            ])) : n(ce).length > 0 ? (a(), u(X, { key: 5 }, [
              n(me).length ? (a(), u("div", If, [
                r("div", _f, [
                  f(n(k), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[24] || (x[24] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[25] || (x[25] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", $f, [
                  (a(!0), u(X, null, de(n(me), (g) => (a(), u("button", {
                    key: "f" + n(Bn)(g),
                    class: "feat-card",
                    style: Nt({ "--accent": n(gn)(g) }),
                    onClick: (Je) => n(Se)(g)
                  }, [
                    x[27] || (x[27] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", Of, [
                      f(n(k), {
                        icon: n(sn)(g),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Lf, [
                      r("span", zf, [
                        r("span", Af, c(n(on)(g)), 1),
                        n(mn)(g) ? (a(), u("span", Mf, "app")) : m("", !0),
                        n(vn)(g) ? (a(), u("span", Ef, [
                          f(n(k), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[26] || (x[26] = O(" private", -1))
                        ])) : m("", !0),
                        g.deprecated ? (a(), u("span", Tf, "deprecated")) : m("", !0)
                      ]),
                      r("span", Pf, c(n(Pn)(g)), 1),
                      g.description ? (a(), u("span", Rf, c(g.description), 1)) : m("", !0),
                      r("span", Df, [
                        r("span", Vf, [
                          f(n(k), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.latest_version || "?"), 1)
                        ]),
                        r("span", Bf, [
                          f(n(k), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(yn)(g.total_downloads)), 1)
                        ]),
                        g.license ? (a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: g.license
                        }, [
                          f(n(k), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(Fn)(g.license)), 1)
                        ], 8, Ff)) : m("", !0)
                      ])
                    ])
                  ], 12, xf))), 128))
                ])
              ])) : m("", !0),
              r("div", {
                class: ie(n(me).length ? "km-mt-sm" : "")
              }, [
                r("div", Uf, [
                  f(n(k), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Hf, c(n(me).length ? "All modules" : "Available"), 1),
                  r("span", jf, c(n(ce).length) + " available", 1)
                ]),
                r("div", Kf, [
                  (a(!0), u(X, null, de(n(qe), (g) => (a(), u("button", {
                    key: n(Bn)(g),
                    class: "mod-card",
                    style: Nt({ "--accent": n(gn)(g) }),
                    onClick: (Je) => n(Se)(g)
                  }, [
                    r("span", qf, [
                      f(n(k), {
                        icon: n(sn)(g),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Wf, [
                      r("span", Gf, [
                        r("span", Zf, c(n(on)(g)), 1),
                        r("span", Yf, c(g.latest_version || "—"), 1),
                        n(mn)(g) ? (a(), u("span", Xf, "app")) : m("", !0),
                        n(vn)(g) ? (a(), u("span", Jf, [
                          f(n(k), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[28] || (x[28] = O(" private", -1))
                        ])) : m("", !0),
                        g.deprecated ? (a(), u("span", Qf, "deprecated")) : m("", !0)
                      ]),
                      r("span", em, c(n(Pn)(g)), 1),
                      g.description ? (a(), u("span", tm, c(g.description), 1)) : m("", !0),
                      r("span", nm, [
                        r("span", om, [
                          f(n(k), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(yn)(g.total_downloads)), 1)
                        ]),
                        g.favorites_count ? (a(), u("span", im, [
                          f(n(k), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.favorites_count), 1)
                        ])) : m("", !0),
                        g.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: g.license
                        }, c(n(Fn)(g.license)), 9, sm)) : m("", !0),
                        g.update_time ? (a(), u("span", am, c(n(Un)(g.update_time, { maxUnit: "year" })), 1)) : m("", !0)
                      ])
                    ])
                  ], 12, Nf))), 128))
                ])
              ], 2)
            ], 64)) : !n(C) && n(St).length === 0 ? (a(), u("div", lm, [
              f(n(k), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", rm, [
                x[29] || (x[29] = O(" No modules tagged ", -1)),
                r("code", um, c(n(o)), 1),
                x[30] || (x[30] = O(" are published yet. ", -1))
              ])
            ])) : !n(C) && n(J) ? (a(), u("div", dm, [...x[31] || (x[31] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(C) ? m("", !0) : (a(), u("div", cm, [
              f(n(k), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", pm, [
                x[32] || (x[32] = O(" All ", -1)),
                r("code", fm, c(n(o)), 1),
                x[33] || (x[33] = O(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(et).length > 0 || n(wt) ? (a(), u("section", mm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": n(nt),
              onClick: x[6] || (x[6] = (g) => nt.value = !n(nt))
            }, [
              f(n(k), {
                icon: n(nt) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[34] || (x[34] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", hm, [
                O(c(n(Ae).length), 1),
                n(Ae).length !== n(mt) ? (a(), u(X, { key: 0 }, [
                  O(" of " + c(n(mt)), 1)
                ], 64)) : m("", !0),
                O(" module" + c(n(Ae).length === 1 ? "" : "s"), 1)
              ]),
              n(M) > 0 && n(M) !== n(mt) ? (a(), u("span", vm, c(n(B)) + " of " + c(n(M)) + " hub module" + c(n(M) === 1 ? "" : "s"), 1)) : m("", !0),
              n(Pe).length ? (a(), u("span", gm, c(n(Pe).length) + " update" + c(n(Pe).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, bm),
            n(nt) ? (a(), u(X, { key: 0 }, [
              n(wt) ? (a(), u("div", ym, c(n(wt)), 1)) : m("", !0),
              n(et).length > 0 ? (a(), u("div", km, [
                Qe(r("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (g) => Dt(ft) ? ft.value = g : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [zn, n(ft)]
                ]),
                f(n(An), {
                  modelValue: n(Ne),
                  "onUpdate:modelValue": x[8] || (x[8] = (g) => Dt(Ne) ? Ne.value = g : null),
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
              ])) : m("", !0),
              n(Ae).length > 0 ? (a(), u("div", wm, [
                (a(!0), u(X, null, de(n(Ae), (g) => (a(), u("button", {
                  key: g.id,
                  class: "inst-row",
                  style: Nt({ "--accent": n(Ct)(g) }),
                  "aria-label": `Open details for ${g.component}`,
                  onClick: (Je) => n(Se)(g)
                }, [
                  x[36] || (x[36] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", Cm, [
                    f(n(k), {
                      icon: n(ht)(g),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Im, [
                    r("div", _m, [
                      r("span", $m, c(g.component), 1),
                      n(mn)(n(We)(g.component)) ? (a(), u("span", xm, "app")) : m("", !0),
                      r("span", {
                        class: ie(n(Ge)(g) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(It)(g)), 3),
                      n(ve)(g) ? (a(), u("span", Om, [
                        f(n(k), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[35] || (x[35] = O(" private", -1))
                      ])) : m("", !0),
                      g.source ? (a(), u("span", Lm, c(g.source), 1)) : m("", !0),
                      n(ot)(g) && n(ot)(g)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ie(["inst-update", n(ot)(g)?.status]),
                        title: n(ot)(g)?.message || ""
                      }, [
                        f(n(k), {
                          icon: n(Ut)(g),
                          class: ie(["km-i-xs", n(Mt)(g) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(ln)(g)), 1)
                      ], 10, zm)) : m("", !0)
                    ]),
                    r("div", Am, [
                      O(c(g.id) + " ", 1),
                      n(vt)(g) ? (a(), u("span", Mm, " · " + c(n(vt)(g)), 1)) : m("", !0)
                    ]),
                    n(ot)(g)?.message ? (a(), u("div", Em, c(n(ot)(g)?.message), 1)) : m("", !0)
                  ]),
                  r("span", Tm, c(n(at)(g)), 1),
                  r("span", Pm, c(n(Wt)(g)), 1),
                  r("div", Rm, [
                    n(ot)(g)?.status === "available" || n(Mt)(g) ? (a(), u("button", {
                      key: 0,
                      ref_for: !0,
                      ref: g.component === n(Te) ? "keeperUpdateButtons" : void 0,
                      class: "km-icon-btn kx-focus-halo",
                      disabled: n(Mt)(g) || n(Fe),
                      "aria-label": `Update ${g.component}`,
                      onClick: Ln((Je) => n(it)(g), ["stop"])
                    }, [
                      f(n(k), {
                        icon: n(Ut)(g),
                        class: ie(["km-i", n(Mt)(g) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Dm)) : n(we)(g) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Fe),
                      "aria-label": `Open update planner for ${g.component}`,
                      onClick: Ln((Je) => n(Et)(g), ["stop"])
                    }, [
                      f(n(k), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Vm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Ue)(g),
                      "aria-label": `Cannot update ${g.component}: ${n(Ue)(g)}`
                    }, [
                      f(n(k), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Bm)),
                    n(_t)(g) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${g.component}`,
                      onClick: Ln((Je) => n(zt)(g), ["stop"])
                    }, [
                      f(n(k), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Fm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Ft)(g),
                      "aria-label": `Cannot uninstall ${g.component}: ${n(Ft)(g)}`
                    }, [
                      f(n(k), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Um))
                  ]),
                  f(n(k), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Sm))), 128))
              ])) : n(et).length > 0 ? (a(), u("div", Hm, [
                f(n(k), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                x[37] || (x[37] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      n(Re) ? (a(), he(sc, {
        key: 4,
        open: !0,
        mode: n(Re).mode,
        component: n(Re).component,
        version: n(Re).version,
        "current-id": n(Re).currentId,
        "catalog-item": n(Re).catalogItem,
        "installed-dep": n(Re).installedDep,
        onClose: n(xt),
        onChanged: n(rn)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      f(n(Qo), {
        visible: n(ut),
        "onUpdate:visible": x[11] || (x[11] = (g) => Dt(ut) ? ut.value = g : null),
        modal: "",
        closable: !n(Ce),
        "dismissable-mask": !n(Ce),
        "close-on-escape": !n(Ce),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: Q(() => [...x[38] || (x[38] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: Q(() => [
          f(n(le), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(Ce),
            onClick: x[10] || (x[10] = (g) => ut.value = !1)
          }, {
            default: Q(() => [...x[51] || (x[51] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          f(n(le), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(Ce) || n(De),
            onClick: n(Yt)
          }, {
            default: Q(() => [
              f(n(k), {
                icon: n(De) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(De) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          f(n(le), {
            size: "small",
            severity: "danger",
            disabled: !!n(He),
            title: n(He) || void 0,
            onClick: n(un)
          }, {
            default: Q(() => [
              f(n(k), {
                icon: n(Ce) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(Ce) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[53] || (x[53] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: Q(() => [
          r("div", jm, [
            r("p", Km, [
              x[39] || (x[39] = O(" Uninstall ", -1)),
              r("code", Nm, c(n(Ot)?.component), 1),
              r("span", qm, "(" + c(n(Ot)?.id) + ")", 1)
            ]),
            r("div", null, [
              x[40] || (x[40] = r("label", { class: "km-label" }, "Migration policy", -1)),
              f(n(An), {
                modelValue: n(dt),
                "onUpdate:modelValue": x[9] || (x[9] = (g) => Dt(dt) ? dt.value = g : null),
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
            n(Gt) ? (a(), u("div", Wm, [
              n(Lt) ? (a(), u("span", Gm, c(n(Lt)), 1)) : m("", !0),
              O(c(n(Gt)) + " ", 1),
              n(Tt).length ? (a(), u("div", Zm, "required by: " + c(n(Tt).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            n(Xe) ? (a(), u("div", Ym, [
              x[42] || (x[42] = r("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(n(Xe)), 1)
            ])) : m("", !0),
            n(De) ? (a(), u("div", Xm, [
              f(n(k), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[43] || (x[43] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(Ie) ? (a(), u("div", Jm, [
              n(Ie).warnings?.length ? (a(), u("div", Qm, [
                (a(!0), u(X, null, de(n(Ie).warnings, (g) => (a(), u("div", { key: g }, c(g), 1))), 128))
              ])) : m("", !0),
              n(Ie).removed?.length ? (a(), u("div", eb, [
                x[45] || (x[45] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(X, null, de(n(Ie).removed, (g) => (a(), u("div", {
                  key: g.name || g.component,
                  class: "km-preview-row"
                }, [
                  f(n(k), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", tb, c(g.name || g.component), 1),
                  x[44] || (x[44] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", nb, c(g.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Ie).kept?.length ? (a(), u("div", ob, [
                x[47] || (x[47] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(X, null, de(n(Ie).kept, (g) => (a(), u("div", {
                  key: g.name || g.component,
                  class: "km-preview-row"
                }, [
                  f(n(k), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ib, c(g.name || g.component), 1),
                  x[46] || (x[46] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", sb, c(g.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Ie).kept_under_uncertainty?.length ? (a(), u("div", ab, [
                x[49] || (x[49] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(X, null, de(n(Ie).kept_under_uncertainty, (g) => (a(), u("div", {
                  key: g.name || g.component,
                  class: "km-preview-row"
                }, [
                  f(n(k), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", lb, c(g.name || g.component), 1),
                  x[48] || (x[48] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", rb, c(g.reason || g.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            n(Ye).length ? (a(), u("div", ub, [
              x[50] || (x[50] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(X, null, de(n(Ye), (g, Je) => (a(), u("div", {
                key: `${g.step}-${Je}`,
                class: ie(["km-ledger-row", g.status === "failed" || g.status === "rollback_failed" ? "km-ledger-bad" : g.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", db, c(Je + 1), 1),
                r("span", cb, c(n(Rt)(g)), 1),
                r("span", pb, c(g.status), 1),
                g.message ? (a(), u("span", fb, c(g.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            n(Ce) ? (a(), u("div", mb, [
              f(n(k), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", bb, c(n(Pt)), 1),
              r("span", hb, c(n(Zt)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Ib = {
  rootComponent: vb,
  plugins: [Ti]
};
export {
  Ib as mountConfig
};
//# sourceMappingURL=lazy-mount-BUOUOtf-.js.map
