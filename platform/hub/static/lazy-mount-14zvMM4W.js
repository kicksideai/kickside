import { s as Mt, B as $t, a as Uo, b as Jt, c as sn, f as pt, R as uo, L as Ho, d as Ae, v as Xt, e as vi, U as gi, I as vo, g as yi, r as jo, h as ki, i as Ko, j as No, C as wi, k as Si, S as qo, _ as Ci, x as Qt, m as Ii, z as Wo, n as Tn, o as rn, T as un, F as _i, M as go, p as $i, q as xi, Y as Oi, t as Li, u as zi, D as Ai, O as Mi, $ as Ei, J as Ti, w as Yt, y as Pi, P as Ri } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as G, createElementVNode as r, renderSlot as re, createTextVNode as z, toDisplayString as c, resolveComponent as Le, resolveDirective as co, withDirectives as Ue, createBlock as be, resolveDynamicComponent as mn, withCtx as ee, createCommentVNode as b, normalizeClass as se, computed as K, createVNode as m, Transition as Go, Fragment as Y, renderList as ue, normalizeProps as Di, createSlots as Vi, withModifiers as Ln, defineComponent as Ht, ref as V, watch as Ge, nextTick as bn, onBeforeUnmount as po, normalizeStyle as Ut, onUnmounted as fo, onMounted as Hn, unref as n, useId as Bi, vModelText as zn, vShow as dn, vModelCheckbox as Fi, isRef as At, withKeys as Ui } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Hi, m as hn, r as ft, a as Pn, b as tn, c as Rn, K as nn, d as yo, e as Me, f as Zn, p as Dn, g as en, i as Vn, h as ko, j as wo, k as ji, l as Bn, n as Ki, o as Ni, q as qi, t as Wi, u as Gi, v as Zo, w as on, x as vn, y as mo, z as Zi, A as On, B as me, C as Yi, D as Xi, E as Ji, F as Qi, G as es, H as pn, I as gn, J as Fn, L as fn } from "./requiredSetup-C_TW_Maw.js";
import { api as jn, loadByTagName as Yo, host as Xo, on as ts } from "@wippy-fe/proxy";
var Kn = {
  name: "SpinnerIcon",
  extends: Mt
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
    if (typeof e == "string") return Yn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Yn(e, t) : void 0;
  }
}
function ss(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function as(e) {
  if (Array.isArray(e)) return Yn(e);
}
function Yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ls(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
      "p-badge-circle": Jt(o.value) && String(o.value).length === 1,
      "p-badge-dot": Uo(o.value) && !s.$slots.default,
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
}, ds = $t.extend({
  name: "badge",
  style: rs,
  classes: us
}), cs = {
  name: "BaseBadge",
  extends: sn,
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
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
}
function So(e, t, o) {
  return (t = ps(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ps(e) {
  var t = fs(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function fs(e, t) {
  if (yn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Jo = {
  name: "Badge",
  extends: cs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return pt(So(So({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ms = ["data-p"];
function bs(e, t, o, s, i, l) {
  return a(), u("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [re(e.$slots, "default", {}, function() {
    return [z(c(e.value), 1)];
  })], 16, ms);
}
Jo.render = bs;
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
function kn(e) {
  "@babel/helpers - typeof";
  return kn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, kn(e);
}
function ct(e, t, o) {
  return (t = vs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function vs(e) {
  var t = gs(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function gs(e, t) {
  if (kn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ys = {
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
}, ks = $t.extend({
  name: "button",
  style: hs,
  classes: ys
}), ws = {
  name: "BaseButton",
  extends: sn,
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
function wn(e) {
  "@babel/helpers - typeof";
  return wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wn(e);
}
function Pe(e, t, o) {
  return (t = Ss(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ss(e) {
  var t = Cs(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function Cs(e, t) {
  if (wn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (wn(s) != "object") return s;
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
      return Uo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return pt(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return pt(Pe(Pe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return pt(Pe(Pe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Kn,
    Badge: Jo
  },
  directives: {
    ripple: uo
  }
}, Is = ["data-p"], _s = ["data-p"];
function $s(e, t, o, s, i, l) {
  var p = Le("SpinnerIcon"), h = Le("Badge"), v = co("ripple");
  return e.asChild ? re(e.$slots, "default", {
    key: 1,
    class: se(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : Ue((a(), be(mn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [re(e.$slots, "default", {}, function() {
        return [e.loading ? re(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), be(p, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : re(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Is)) : b("", !0)];
        }), e.label ? (a(), u("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, _s)) : b("", !0), e.badge ? (a(), be(h, {
          key: 3,
          value: e.badge,
          class: se(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : b("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
le.render = $s;
var bo = {
  name: "TimesIcon",
  extends: Mt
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
    if (typeof e == "string") return Xn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Xn(e, t) : void 0;
  }
}
function zs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function As(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ms(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
bo.render = Ms;
var Qo = {
  name: "WindowMaximizeIcon",
  extends: Mt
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
    if (typeof e == "string") return Jn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Jn(e, t) : void 0;
  }
}
function Rs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ds(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Vs(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
Qo.render = Vs;
var ei = {
  name: "WindowMinimizeIcon",
  extends: Mt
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
    if (typeof e == "string") return Qn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Qn(e, t) : void 0;
  }
}
function Hs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function js(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ks(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
ei.render = Ks;
var Ns = $t.extend({
  name: "focustrap-directive"
}), qs = vi.extend({
  style: Ns
});
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
}
function Co(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Io(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Co(Object(o), !0).forEach(function(s) {
      Ws(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Co(Object(o)).forEach(function(s) {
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
  return Sn(t) == "symbol" ? t : t + "";
}
function Zs(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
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
            var k = function(_) {
              var S = vo(_) ? vo(_, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? _ : Xt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Xt(_);
              return Jt(S) ? S : _.nextSibling && k(_.nextSibling);
            };
            Ae(k(v.nextSibling));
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
        value: Io(Io({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, p = s.firstFocusableSelector, h = p === void 0 ? "" : p, v = s.autoFocus, k = v === void 0 ? !1 : v, C = Xt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !C && (C = Xt(t, this.getComputedSelector(h))), Ae(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Xt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ae(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Ho(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ae(l);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, l = i.tabIndex, p = l === void 0 ? 0 : l, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, k = i.lastFocusableSelector, C = k === void 0 ? "" : k, _ = function(j) {
        return gi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: j?.bind(s)
        });
      }, S = _(this.onFirstHiddenElementFocus), T = _(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = T, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), T.$_pfocustrap_firsthiddenfocusableelement = S, T.$_pfocustrap_focusableselector = C, T.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(T);
    }
  }
});
function _o() {
  ki({
    variableName: jo("scrollbar.width").name
  });
}
function $o() {
  yi({
    variableName: jo("scrollbar.width").name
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
}, ea = $t.extend({
  name: "dialog",
  style: Xs,
  classes: Qs,
  inlineStyles: Js
}), ta = {
  name: "BaseDialog",
  extends: sn,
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
}, ti = {
  name: "Dialog",
  extends: ta,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Qt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Qt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Ii(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ae(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Qt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Ae(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? _o() : $o());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && _o();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && $o();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Ci(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && qo(document.body, {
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
          var s = No(t.container), i = wi(t.container), l = o.pageX - t.lastPageX, p = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + l, k = h.top + p, C = Si(), _ = getComputedStyle(t.container), S = parseFloat(_.marginLeft), T = parseFloat(_.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < C.width && (t.lastPageX = o.pageX, t.container.style.left = v - S + "px"), k >= t.minY && k + i < C.height && (t.lastPageY = o.pageY, t.container.style.top = k - T + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - S + "px", t.lastPageY = o.pageY, t.container.style.top = k - T + "px");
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
    ripple: uo,
    focustrap: Ys
  },
  components: {
    Button: le,
    Portal: Ko,
    WindowMinimizeIcon: ei,
    WindowMaximizeIcon: Qo,
    TimesIcon: bo
  }
};
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function xo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Oo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xo(Object(o), !0).forEach(function(s) {
      na(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : xo(Object(o)).forEach(function(s) {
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
  return Cn(t) == "symbol" ? t : t + "";
}
function ia(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var sa = ["data-p"], aa = ["aria-labelledby", "aria-modal", "data-p"], la = ["id"], ra = ["data-p"];
function ua(e, t, o, s, i, l) {
  var p = Le("Button"), h = Le("Portal"), v = co("focustrap");
  return a(), be(h, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [i.containerVisible ? (a(), u("div", G({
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
      }, e.ptm("mask")), [m(Go, G({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? Ue((a(), u("div", G({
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
          }, [e.showHeader ? (a(), u("div", G({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [re(e.$slots, "header", {
            class: se(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", G({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, la)) : b("", !0)];
          }), r("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? re(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(C) {
              return l.maximize(C);
            }
          }, function() {
            return [m(p, G({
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
                  return [(a(), be(mn(l.maximizeIconComponent), G({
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
            return [m(p, G({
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
                  return [(a(), be(mn(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : b("", !0)], 16)], 16)) : b("", !0), r("div", G({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Oo(Oo({}, e.contentProps), e.ptm("content"))), [re(e.$slots, "default")], 16, ra), e.footer || e.$slots.footer ? (a(), u("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [re(e.$slots, "footer", {}, function() {
            return [z(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, aa)), [[v, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, sa)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ti.render = ua;
var ni = {
  name: "BlankIcon",
  extends: Mt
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
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function fa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ma(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ba(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
ni.render = ba;
var oi = {
  name: "CheckIcon",
  extends: Mt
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
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function ya(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ka(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function wa(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
oi.render = wa;
var ii = {
  name: "ChevronDownIcon",
  extends: Mt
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
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function _a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $a(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function xa(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
ii.render = xa;
var si = {
  name: "SearchIcon",
  extends: Mt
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
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function Aa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ma(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ea(e, t, o, s, i, l) {
  return a(), u("svg", G({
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
si.render = Ea;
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
}, Ra = $t.extend({
  name: "iconfield",
  style: Ta,
  classes: Pa
}), Da = {
  name: "BaseIconField",
  extends: sn,
  style: Ra,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ai = {
  name: "IconField",
  extends: Da,
  inheritAttrs: !1
};
function Va(e, t, o, s, i, l) {
  return a(), u("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [re(e.$slots, "default")], 16);
}
ai.render = Va;
var Ba = {
  root: "p-inputicon"
}, Fa = $t.extend({
  name: "inputicon",
  classes: Ba
}), Ua = {
  name: "BaseInputIcon",
  extends: sn,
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
}, li = {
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
  return a(), u("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [re(e.$slots, "default")], 16);
}
li.render = Ha;
var ri = {
  name: "BaseInput",
  extends: Hi,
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
}, Na = $t.extend({
  name: "inputtext",
  style: ja,
  classes: Ka
}), qa = {
  name: "BaseInputText",
  extends: ri,
  style: Na,
  provide: function() {
    return {
      $pcInputText: this,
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
function Wa(e, t, o) {
  return (t = Ga(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ga(e) {
  var t = Za(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Za(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ui = {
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
      return G(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return pt(Wa({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ya = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Xa(e, t, o, s, i, l) {
  return a(), u("input", G({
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
ui.render = Xa;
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
`, Lo = $t.extend({
  name: "virtualscroller",
  css: Qa,
  style: Ja
}), el = {
  name: "BaseVirtualScroller",
  extends: sn,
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
  style: Lo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Lo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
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
function zo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function cn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zo(Object(o), !0).forEach(function(s) {
      di(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : zo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function di(e, t, o) {
  return (t = tl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function tl(e) {
  var t = nl(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function nl(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ci = {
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
      Tn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = rn(this.element), this.defaultHeight = un(this.element), this.defaultContentWidth = rn(this.content), this.defaultContentHeight = un(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, _ = v.scrollLeft, S = _ === void 0 ? 0 : _, T = this.calculateNumItems(), P = T.numToleratedItems, j = this.getContentPosition(), M = this.itemSize, L = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 ? arguments[1] : void 0;
          return g <= $ ? 0 : g;
        }, U = function(g, $, fe) {
          return g * $ + fe;
        }, D = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: $,
            behavior: s
          });
        }, A = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, J = !1;
        i ? (A = {
          rows: L(t[0], P[0]),
          cols: L(t[1], P[1])
        }, D(U(A.cols, M[1], j.left), U(A.rows, M[0], j.top)), J = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = A.rows !== h.rows || A.cols !== h.cols) : (A = L(t, P), l ? D(U(A, M, j.left), C) : D(S, U(A, M, j.top)), J = this.lastScrollPos !== (l ? S : C), d = A !== h), this.isRangeChanged = d, J && (this.first = A);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var l = this.isBoth(), p = this.isHorizontal(), h = l ? t.every(function(M) {
          return M > -1;
        }) : t > -1;
        if (h) {
          var v = this.getRenderedRange(), k = v.first, C = v.viewport, _ = function() {
            var L = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, U = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: L,
              top: U,
              behavior: i
            });
          }, S = o === "to-start", T = o === "to-end";
          if (S) {
            if (l)
              C.first.rows - k.rows > t[0] ? _(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && _((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var P = (C.first - 1) * this.itemSize;
              p ? _(P, 0) : _(0, P);
            }
          } else if (T) {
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, T) {
        return Math.ceil(S / (T || S));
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
        var T = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + _ + (C < S ? 2 : 3) * S, T);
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
          var l = [rn(t.element), un(t.element)], p = l[0], h = l[1];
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
          return t.spacerStyle = cn(cn({}, t.spacerStyle), di({}, "".concat(v), (k || []).length * C + _ + "px"));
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
          return o.contentStyle = cn(cn({}, o.contentStyle), {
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
      var o = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), p = this.getContentPosition(), h = function(H, Q) {
        return H ? H > Q ? H - Q : H : 0;
      }, v = function(H, Q) {
        return Math.floor(H / (Q || H));
      }, k = function(H, Q, q, Z, O, R) {
        return H <= O ? O : R ? q - Z - O : Q + O - 1;
      }, C = function(H, Q, q, Z, O, R, W, te) {
        if (H <= R) return 0;
        var oe = Math.max(0, W ? H < Q ? q : H - R : H > Q ? q : H - 2 * R), ne = o.getLast(oe, te);
        return oe > ne ? ne - O : oe;
      }, _ = function(H, Q, q, Z, O, R) {
        var W = Q + Z + 2 * O;
        return H >= O && (W += O + 1), o.getLast(W, R);
      }, S = h(s.scrollTop, p.top), T = h(s.scrollLeft, p.left), P = i ? {
        rows: 0,
        cols: 0
      } : 0, j = this.last, M = !1, L = this.lastScrollPos;
      if (i) {
        var U = this.lastScrollPos.top <= S, D = this.lastScrollPos.left <= T;
        if (!this.appendOnly || this.appendOnly && (U || D)) {
          var A = {
            rows: v(S, this.itemSize[0]),
            cols: v(T, this.itemSize[1])
          }, d = {
            rows: k(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], U),
            cols: k(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D)
          };
          P = {
            rows: C(A.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], U),
            cols: C(A.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D, !0)
          }, j = {
            rows: _(A.rows, P.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: _(A.cols, P.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, M = P.rows !== this.first.rows || j.rows !== this.last.rows || P.cols !== this.first.cols || j.cols !== this.last.cols || this.isRangeChanged, L = {
            top: S,
            left: T
          };
        }
      } else {
        var J = l ? T : S, f = this.lastScrollPos <= J;
        if (!this.appendOnly || this.appendOnly && f) {
          var g = v(J, this.itemSize), $ = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f);
          P = C(g, $, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f), j = _(g, P, this.last, this.numItemsInViewport, this.d_numToleratedItems), M = P !== this.first || j !== this.last || this.isRangeChanged, L = J;
        }
      }
      return {
        first: P,
        last: j,
        isRangeChanged: M,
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
        if (Tn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [rn(t.element), un(t.element)], p = l[0], h = l[1], v = p !== t.defaultWidth, k = h !== t.defaultHeight, C = o ? v || k : i ? v : s ? k : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = h, t.defaultContentWidth = rn(t.content), t.defaultContentHeight = un(t.content), t.init());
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
      return cn({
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
      this.content = t || this.content || Wo(this.element, '[data-pc-section="content"]');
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
  var p = Le("SpinnerIcon");
  return e.disabled ? (a(), u(Y, {
    key: 1
  }, [re(e.$slots, "default"), re(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), u("div", G({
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
    return [r("div", G({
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
  }), e.showSpacer ? (a(), u("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : b("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", G({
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
    return [m(p, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : b("", !0)], 16, ol));
}
ci.render = il;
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
}, ll = $t.extend({
  name: "select",
  style: sl,
  classes: al
}), rl = {
  name: "BaseSelect",
  extends: ri,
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
function $n(e) {
  "@babel/helpers - typeof";
  return $n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $n(e);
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
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
  }
}
function pl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function fl(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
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
function Mo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ao(Object(o), !0).forEach(function(s) {
      Ft(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Ao(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Ft(e, t, o) {
  return (t = ml(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ml(e) {
  var t = bl(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function bl(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Qt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Yt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Yt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? Yt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? Yt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Yt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Yt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var o = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return o.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ae(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Ae(o.$refs.focusInput);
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
      if (Ei())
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
          !s && Ti(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            o.$refs.filterInput && Ae(o.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var o = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, o);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && Jt(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Xt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ae(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Ho(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ae(o);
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
      Mi.emit("overlay-click", {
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (Ae(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      Qt.set("overlay", t, this.$primevue.config.zIndex.overlay), qo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && Ae(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Ae(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Qt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? zi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = No(this.$el) + "px", Ai(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Li(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Oi() && t.hide();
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
          Ae(t.$refs.focusInput);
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
      return xi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Jt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return $i(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return go(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? go(this.visibleOptions.slice(0, t), function(i) {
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
      return Jt(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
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
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = Wo(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = _i.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(p) {
            var h = t.getOptionGroupChildren(p), v = h.filter(function(k) {
              return s.includes(k);
            });
            v.length > 0 && l.push(Mo(Mo({}, p), {}, Ft({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", ul(v))));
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
      return Jt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
    ripple: uo
  },
  components: {
    InputText: ui,
    VirtualScroller: ci,
    Portal: Ko,
    InputIcon: li,
    IconField: ai,
    TimesIcon: bo,
    ChevronDownIcon: ii,
    SpinnerIcon: Kn,
    SearchIcon: si,
    CheckIcon: oi,
    BlankIcon: ni
  }
}, hl = ["id", "data-p"], vl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], gl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], yl = ["data-p"], kl = ["id"], wl = ["id"], Sl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Cl(e, t, o, s, i, l) {
  var p = Le("SpinnerIcon"), h = Le("InputText"), v = Le("SearchIcon"), k = Le("InputIcon"), C = Le("IconField"), _ = Le("CheckIcon"), S = Le("BlankIcon"), T = Le("VirtualScroller"), P = Le("Portal"), j = co("ripple");
  return a(), u("div", G({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", G({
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
  }, e.ptm("label")), null, 16, vl)) : (a(), u("span", G({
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
    var M;
    return [z(c(l.label === "p-emptylabel" ? " " : (M = l.label) !== null && M !== void 0 ? M : "empty"), 1)];
  })], 16, gl)), l.isClearIconVisible ? re(e.$slots, "clearicon", {
    key: 2,
    class: se(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), be(mn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : b("", !0), r("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? re(e.$slots, "loadingicon", {
    key: 0,
    class: se(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), be(p, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : re(e.$slots, "dropdownicon", {
    key: 1,
    class: se(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), be(mn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), m(P, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [m(Go, G({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
          return [i.overlayVisible ? (a(), u("div", G({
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
          }, e.ptm("overlay")), [r("span", G({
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
          }), e.filter ? (a(), u("div", G({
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
                class: se(e.cx("pcFilter")),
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
                    return [e.filterIcon ? (a(), u("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), be(v, Di(G({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), r("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : b("", !0), r("div", G({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [m(T, G({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Vi({
            content: ee(function(M) {
              var L = M.styleClass, U = M.contentRef, D = M.items, A = M.getItemOptions, d = M.contentStyle, J = M.itemSize;
              return [r("ul", G({
                ref: function(g) {
                  return l.listRef(g, U);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), L],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, ue(D, function(f, g) {
                return a(), u(Y, {
                  key: l.getOptionRenderKey(f, l.getOptionIndex(g, A))
                }, [l.isOptionGroup(f) ? (a(), u("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(g, A),
                  style: {
                    height: J ? J + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [re(e.$slots, "optiongroup", {
                  option: f.optionGroup,
                  index: l.getOptionIndex(g, A)
                }, function() {
                  return [r("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(f.optionGroup)), 17)];
                })], 16, wl)) : Ue((a(), u("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(g, A),
                  class: e.cx("option", {
                    option: f,
                    focusedOption: l.getOptionIndex(g, A)
                  }),
                  style: {
                    height: J ? J + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(f),
                  "aria-selected": l.isSelected(f),
                  "aria-disabled": l.isOptionDisabled(f),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(g, A)),
                  onMousedown: function(fe) {
                    return l.onOptionSelect(fe, f);
                  },
                  onMousemove: function(fe) {
                    return l.onOptionMouseMove(fe, l.getOptionIndex(g, A));
                  },
                  onClick: t[8] || (t[8] = Ln(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(f),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(g, A),
                  "data-p-disabled": l.isOptionDisabled(f)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(f, A, g, "option")), [e.checkmark ? (a(), u(Y, {
                  key: 0
                }, [l.isSelected(f) ? (a(), be(_, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), be(S, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : b("", !0), re(e.$slots, "option", {
                  option: f,
                  selected: l.isSelected(f),
                  index: l.getOptionIndex(g, A)
                }, function() {
                  return [r("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(f)), 17)];
                })], 16, Sl)), [[j]])], 64);
              }), 128)), i.filterValue && (!D || D && D.length === 0) ? (a(), u("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [re(e.$slots, "emptyfilter", {}, function() {
                return [z(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [re(e.$slots, "empty", {}, function() {
                return [z(c(l.emptyMessageText), 1)];
              })], 16)) : b("", !0)], 16, kl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(M) {
              var L = M.options;
              return [re(e.$slots, "loader", {
                options: L
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), re(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", G({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : b("", !0), r("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), r("span", G({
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
          }), null, 16)], 16, yl)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, hl);
}
An.render = Cl;
const Il = 2e3;
function Eo(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), l), h = e.align === "right" ? e.anchor.right - p : e.anchor.left, v = Math.max(t, Math.min(h, s - t - p)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), _ = k < e.requestedMaxHeight && C > k ? "above" : "below", S = _ === "above" ? C : k, T = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), P = Math.min(Math.max(0, e.panelHeight ?? T), T), j = _ === "above" ? e.anchor.top - o - P : e.anchor.bottom + o, M = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - M.left),
    width: Math.round(p),
    maxHeight: T,
    side: _,
    top: Math.round(j - M.top)
  };
}
const pi = /* @__PURE__ */ Ht({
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
    const o = e, s = t, i = V(null), l = V({ position: "fixed", visibility: "hidden" });
    function p() {
      const j = o.anchor, M = i.value;
      if (!j || !M) return;
      const L = j.getBoundingClientRect(), U = o.width === "anchor" ? Math.max(o.minWidth, L.width) : Math.max(o.minWidth, o.width), D = {
        anchor: L,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: U,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, A = Eo(D);
      Object.assign(M.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${A.width}px`,
        maxHeight: `${A.maxHeight}px`,
        visibility: "hidden"
      });
      const d = M.getBoundingClientRect(), J = Eo({
        ...D,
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
    Ge(() => o.open, async (j) => {
      _(), j && (l.value = { position: "fixed", visibility: "hidden" }, await bn(), p(), C());
    }, { immediate: !0 });
    function S(j) {
      if (!o.open) return;
      const M = j.composedPath();
      i.value && M.includes(i.value) || o.anchor && M.includes(o.anchor) || s("update:open", !1);
    }
    function T(j) {
      !o.open || j.key !== "Escape" || (j.preventDefault(), j.stopImmediatePropagation(), s("update:open", !1));
    }
    function P() {
      o.open && p();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", T, !0), window.addEventListener("resize", P), window.addEventListener("scroll", P, !0), po(() => {
      _(), document.removeEventListener("click", S), document.removeEventListener("keydown", T, !0), window.removeEventListener("resize", P), window.removeEventListener("scroll", P, !0);
    }), (j, M) => e.open ? (a(), u("div", {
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
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", p = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, _ = 365 * k, S = s - o;
  if (p && S < 0) {
    const j = -S;
    return j < h ? "in <1m" : j < v ? `in ${Math.floor(j / h)}m` : j < k ? `in ${Math.floor(j / v)}h` : `in ${Math.floor(j / k)}d`;
  }
  const T = Math.max(0, S);
  if (T < h) return "just now";
  const P = i ? " ago" : "";
  return T < v ? `${Math.floor(T / h)}m${P}` : T < k ? `${Math.floor(T / v)}h${P}` : l === "year" ? T < C ? `${Math.floor(T / k)}d${P}` : T < _ ? `${Math.floor(T / C)}mo${P}` : `${Math.floor(T / _)}y${P}` : `${Math.floor(T / k)}d${P}`;
}
const so = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function $l(e) {
  const t = e.meta?.type || "";
  return t && so[t] ? t : e.kind;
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
function mt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function ao() {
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
function To(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Al({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: p, installedIsPrivate: h }) {
  const v = V(null), k = V(null), C = V(""), _ = V([]), S = V(!1), T = V("readme"), P = V([]), j = K(() => _.value.filter((q) => q.kind === "env.variable")), M = K(() => _.value.filter((q) => q.kind === "ns.requirement")), L = K(() => {
    const q = {};
    for (const Z of _.value) {
      if (Z.kind === "env.variable" || Z.kind === "ns.requirement") continue;
      const O = $l(Z);
      (q[O] ||= []).push(Z);
    }
    return Object.entries(q).map(([Z, O]) => ({
      key: Z,
      label: so[Z]?.label || Z,
      icon: so[Z]?.icon || "tabler:point",
      items: O
    })).sort((Z, O) => O.items.length - Z.items.length);
  }), U = K(() => P.value.find((q) => q.version === v.value?.version) || P.value[0]), D = K(() => v.value ? s(v.value.component) : void 0), A = K(() => !!(D.value && i(D.value))), d = K(() => D.value && !i(D.value) ? l(D.value) : ""), J = K(() => !!(D.value && p(D.value))), f = K(() => hn(k.value) || !!(D.value && h(D.value)));
  async function g(q) {
    try {
      const Z = t.value.find((W) => W.component === q);
      return Z?.entries ? Z.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((W) => W.component === q)?.entries || [];
    } catch (Z) {
      return mt("modules:entries", Z), [];
    }
  }
  async function $(q, Z) {
    if (Z && Z.full_name) return Z;
    const O = o.value.find((R) => Rn(R, q));
    if (O) return O;
    try {
      const R = q.split("/").pop() || q, te = ((await e.browseModules({ query: R, pageSize: 50 })).items || []).find((oe) => Rn(oe, q));
      if (te) return te;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function fe(q) {
    const Z = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : Pn(q), O = s(Z), R = "full_name" in q ? q : void 0;
    v.value = {
      component: Z,
      label: R ? tn(R) : Z,
      description: R?.description || "",
      version: O ? ft(O) : String(R?.latest_version || ""),
      installed: !!O,
      installedId: O?.id
    }, k.value = R || null, C.value = "", _.value = [], P.value = [], T.value = "readme", S.value = !0;
    try {
      const [W, te, oe, ne] = await Promise.all([
        $(Z, R),
        e.getReadme(Z).then((ce) => ce.content || "").catch(() => ""),
        O ? g(Z) : Promise.resolve([]),
        e.listVersions(Z).then((ce) => ce.items || []).catch(() => [])
      ]);
      k.value = W, C.value = te, _.value = oe, P.value = ne, v.value && (v.value = {
        ...v.value,
        label: tn(W),
        description: W.description || v.value.description,
        version: O ? ft(O) : String(W.latest_version || v.value.version)
      }), te || (T.value = "overview");
    } finally {
      S.value = !1;
    }
  }
  function H() {
    v.value = null;
  }
  async function Q() {
    if (!v.value) return;
    const q = v.value.component, Z = s(q);
    v.value = {
      ...v.value,
      installed: !!Z,
      installedId: Z?.id,
      version: Z ? ft(Z) : v.value.version
    }, _.value = Z ? await g(q) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: _,
    detailLoading: S,
    detailTab: T,
    detailVersions: P,
    envVars: j,
    requirements: M,
    detailGroups: L,
    versionMeta: U,
    selectedInstalledDep: D,
    selectedCanUpdate: A,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: J,
    selectedIsPrivate: f,
    loadEntriesFor: g,
    findModule: $,
    openDetail: fe,
    closeDetail: H,
    refreshSelectedDetail: Q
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
  const o = V(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Ge(e, (v) => {
    l(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), fo(l);
  const p = K(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = K(() => Math.floor(o.value / 1e3));
  return { phase: p, elapsedSec: h };
}
function Tl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: p, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = V(!1), _ = V(null), S = V("block"), T = V(!1), P = V(!1), j = V(null), M = V([]), L = V(null), U = V(null), D = V([]), { phase: A, elapsedSec: d } = El(T, Ml), J = K(() => {
    const Q = o.value;
    return !t.value?.installed || !Q || s(Q) ? "" : i(Q);
  }), f = K(() => _.value ? T.value ? "Uninstall is running." : P.value ? "Waiting for uninstall preview to finish." : D.value.length > 0 ? `Still required by: ${D.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : U.value && !j.value ? U.value : j.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), g = K(() => _.value ? T.value ? "Uninstall is running." : P.value ? "Waiting for uninstall preview to finish." : D.value.length > 0 ? `Still required by: ${D.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function $(Q) {
    l(Q) && (_.value = Q, S.value = "block", L.value = null, U.value = null, D.value = [], j.value = null, M.value = [], C.value = !0, fe());
  }
  async function fe() {
    const Q = _.value;
    if (Q) {
      P.value = !0, L.value = null, U.value = null, D.value = [], j.value = null, M.value = [];
      try {
        const q = await e.uninstall({ id: Q.id, component: Q.component, dry_run: !0, migration_policy: S.value });
        j.value = q.preview || q.payload?.preview || null, j.value || (U.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (mt("modules:uninstall-preview", q), q instanceof nn && (L.value = q.code, D.value = yo(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        U.value = Me(q, "uninstall preview failed");
      } finally {
        P.value = !1;
      }
    }
  }
  async function H() {
    const Q = _.value;
    if (!(!Q || g.value)) {
      T.value = !0, L.value = null, U.value = null, M.value = [];
      try {
        const q = await e.uninstall({ id: Q.id, component: Q.component, migration_policy: S.value });
        M.value = Zn(q), v("ok", `Module uninstalled: ${Q.id}`), k(), await p(), await h();
      } catch (q) {
        if (mt("modules:uninstall", q), q instanceof nn && (L.value = q.code, D.value = yo(q.details), M.value = Zn(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, _.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await h();
          return;
        }
        U.value = Me(q, "uninstall failed");
      } finally {
        T.value = !1;
      }
    }
  }
  return Ge(S, () => {
    C.value && _.value && !T.value && fe();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: _,
    uninstallPolicy: S,
    uninstallRunning: T,
    uninstallPreviewLoading: P,
    uninstallPreview: j,
    uninstallExecution: M,
    uninstallCode: L,
    uninstallError: U,
    uninstallRequiredBy: D,
    uninstallPhase: A,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: J,
    uninstallBlockedReason: f,
    uninstallActionBlockedReason: g,
    openUninstallDialog: $,
    previewUninstall: fe,
    runUninstall: H
  };
}
const lo = "kickside/kickside", nt = "keeper/keeper", ho = "0.5.116", Pl = `>=${ho}`, fi = { includeEntries: !1, includeMigrations: !1 };
function mi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Mn(e) {
  const t = mi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function bi(e) {
  return e.modules?.find((t) => t.name === nt && t.installed !== !1);
}
async function ro(e) {
  const t = await e.listDependencies(fi), o = bi(t);
  if (Mn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === nt && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${ho} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Po(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Rl(e, t) {
  const o = Dn(e), s = Dn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const p = s.filter((h) => h.name === l.name || !l.name.includes(":") && h.name.split(":").at(-1) === l.name);
    if (p.length !== 1 || i.has(p[0].name) || Po(p[0].value) !== Po(l.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const hi = `Update Keeper to ${ho} or newer first, then retry the KickSide update.`;
async function Dl(e, t, o) {
  const s = t.root, i = Mn(o) ? `>=${mi(o)}` : Pl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: nt, version: i, parameters: Dn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = l.plans?.[0], h = p && en(p);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = l.install_payload?.dependencies, k = v?.[0], C = p?.graph?.find((S) => S.module === nt)?.version, _ = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || k?.component !== nt || k.id !== s.id || k.version !== i || !Rl(s.parameters, k.parameters) || !Mn(C) || p?.graph?.some((S) => S.module !== nt && _.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${hi}`);
  await Vn(e, l);
  for (let S = 0; S < 12; S++) {
    try {
      const T = await e.listDependencies(fi), P = bi(T), j = await e.securityProjectionStatus();
      if (P?.version && Mn(P.version) && j.current) return P.version;
    } catch {
    }
    S < 11 && await new Promise((T) => setTimeout(T, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Vl({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: p, refreshAll: h, refreshSelectedDetail: v }) {
  const k = V({}), C = V(!1), _ = V(!1);
  let S = !1;
  const T = K(() => t.value.filter((O) => {
    const R = D(O);
    return s(O) && i(O) && R && ["available", "failed", "blocked", "skipped"].includes(R.status) && L(R.latestVersion, ft(O));
  }));
  function P(O) {
    return (String(O || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function j(O, R) {
    const W = P(O), te = P(R), oe = Math.max(W.length, te.length);
    for (let ne = 0; ne < oe; ne++) {
      const ce = W[ne] || 0, _e = te[ne] || 0;
      if (ce !== _e) return ce > _e ? 1 : -1;
    }
    return String(O || "").localeCompare(String(R || ""));
  }
  function M(O = []) {
    const R = O.find((W) => W.is_latest) || O[0];
    return String(R?.version || "");
  }
  function L(O, R) {
    return !!(O && R && O !== R && j(O, R) > 0);
  }
  function U(O) {
    const R = String(O || "").trim().replace(/^[>=<~^]+v?/, "");
    return R ? `>=${R}` : ">=v0.0.0";
  }
  function D(O) {
    return O?.component && k.value[O.component] || null;
  }
  function A(O, R) {
    const W = k.value[O];
    k.value = {
      ...k.value,
      [O]: {
        component: O,
        currentVersion: R.currentVersion ?? W?.currentVersion ?? "",
        latestVersion: R.latestVersion ?? W?.latestVersion ?? "",
        status: R.status ?? W?.status ?? "current",
        message: R.message
      }
    };
  }
  function d(O) {
    const R = D(O);
    return R ? R.status === "available" ? `${R.currentVersion || "?"} → ${R.latestVersion || "?"}` : R.status === "queued" ? "queued" : R.status === "skipped" ? "skipped" : R.status === "planning" ? "planning" : R.status === "updating" ? "updating" : R.status === "updated" ? "updated" : R.status === "blocked" ? "blocked" : R.status === "failed" ? "failed" : "" : "";
  }
  function J(O) {
    const R = D(O)?.status;
    return R === "planning" || R === "updating" ? "tabler:loader-2" : R === "updated" ? "tabler:check" : R === "queued" ? "tabler:clock" : R === "skipped" ? "tabler:player-skip-forward" : R === "blocked" ? "tabler:lock" : R === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function f(O) {
    const R = D(O)?.status;
    return R === "planning" || R === "updating";
  }
  async function g() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const O = {};
    let R = 0, W = 0;
    try {
      for (const te of t.value) {
        if (!s(te) || !i(te)) continue;
        const oe = ft(te);
        try {
          const ne = await e.listVersions(te.component), ce = M(ne.items), _e = L(ce, oe) ? "available" : "current";
          _e === "available" && R++, O[te.component] = { component: te.component, currentVersion: oe, latestVersion: ce, status: _e }, k.value = { ...O };
        } catch (ne) {
          W++, O[te.component] = {
            component: te.component,
            currentVersion: oe,
            latestVersion: "",
            status: "failed",
            message: Me(ne, "version scan failed")
          }, k.value = { ...O };
        }
      }
      l("ok", `Found ${R} update${R === 1 ? "" : "s"}${W ? `, ${W} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function $(O, R) {
    const W = O.component;
    A(W, { status: "planning", message: void 0 });
    try {
      const te = await e.planInstall({ id: O.dependencyId, component: W, version: R, migration_policy: "up" }), oe = en(te);
      return oe ? (A(W, { status: "blocked", message: oe }), null) : te;
    } catch (te) {
      const oe = Me(te, "update plan failed");
      return A(W, { status: "failed", message: oe }), null;
    }
  }
  async function fe(O) {
    const R = k.value[nt]?.latestVersion;
    A(nt, { currentVersion: O.active, status: "planning" });
    try {
      const W = await Dl(e, O, R);
      A(nt, { status: "updated", currentVersion: W, latestVersion: W });
    } catch (W) {
      throw A(nt, { status: "failed", message: Me(W, "Keeper update failed") }), W;
    }
  }
  async function H(O) {
    if (!e || !O.component || _.value || S) return !1;
    S = !0;
    let R = !1;
    try {
      let W = D(O);
      if (!W) {
        const ce = ft(O), _e = await e.listVersions(O.component), ot = M(_e.items);
        W = {
          component: O.component,
          currentVersion: ce,
          latestVersion: ot,
          status: L(ot, ce) ? "available" : "current"
        }, A(O.component, W);
      }
      if (!W.latestVersion || !L(W.latestVersion, ft(O))) return !0;
      const te = U(W.latestVersion), oe = O.component === lo ? await ro(e) : null;
      let ne = await $(O, te);
      if (!ne) return !1;
      if (oe && (await fe(oe), R = !0, ne = await $(O, te), !ne)) {
        const ce = D(O)?.message || "KickSide update paused";
        return A(O.component, { message: `Keeper was updated. ${ce}` }), !1;
      }
      return A(O.component, { status: "updating" }), await Vn(e, ne), A(O.component, {
        status: "updated",
        currentVersion: W.latestVersion,
        latestVersion: W.latestVersion
      }), R || p(), !0;
    } catch (W) {
      const te = Me(W, "update failed");
      return A(O.component, { status: "failed", message: R ? `Keeper was updated. ${te}` : te }), !1;
    } finally {
      try {
        R && (p(), await Q());
      } finally {
        S = !1;
      }
    }
  }
  async function Q() {
    try {
      await h(), await v();
    } catch (O) {
      l("error", `Module status could not be refreshed: ${Me(O, "refresh failed")}`);
    }
  }
  async function q(O, R) {
    for (const oe of O) A(oe.component, { status: "planning" });
    const W = await e.planBatchInstall({
      dependencies: O.map((oe) => ({
        id: oe.dependencyId,
        component: oe.component,
        version: U(D(oe).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), te = /* @__PURE__ */ new Map();
    for (const oe of W.plans) {
      const ne = en(oe);
      ne && te.set(oe.dependency?.component || "Unknown module", ne);
    }
    if (!W.applicable || te.size) {
      for (const ne of O) A(ne.component, {
        status: te.has(ne.component) ? "blocked" : "skipped",
        message: te.get(ne.component) || "Batch not applied because its plan is blocked"
      });
      const oe = te.size ? [...te].map(([ne, ce]) => `${ne}: ${ce}`).join(". ") : R ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return l("error", R ? `Keeper was updated. ${oe}` : oe), null;
    }
    if (!W.install_payload?.dependencies?.length) throw new Error("Update plan returned no install payload");
    return W;
  }
  async function Z() {
    if (_.value || S || T.value.length === 0) return;
    _.value = !0;
    let O = [...T.value], R = !1, W = !1;
    try {
      const te = O.some((ce) => ce.component === lo) ? await ro(e) : null;
      let oe = await q(O, !1);
      if (!oe || te && (await fe(te), R = !0, O = O.filter((ce) => ce.component !== nt), oe = await q(O, !0), !oe))
        return;
      const ne = O.length + (R ? 1 : 0);
      for (const ce of O) A(ce.component, { status: "updating" });
      await Vn(e, oe), W = !0;
      for (const ce of O) A(ce.component, { status: "updated" });
      l("ok", `Updated ${ne} module${ne === 1 ? "" : "s"}`);
    } catch (te) {
      const oe = Me(te, "update failed"), ne = R ? `Keeper was updated. ${oe}` : oe;
      for (const ce of O) A(ce.component, { status: "failed", message: ne });
      l("error", ne);
    } finally {
      try {
        (R || W) && p(), await Q();
      } finally {
        _.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: C,
    updateAllRunning: _,
    availableUpdates: T,
    updateInfoForDep: D,
    updateStatusLabel: d,
    updateStatusIcon: J,
    updateStatusBusy: f,
    scanInstalledUpdates: g,
    updateInstalledDependency: H,
    updateAllAvailable: Z
  };
}
function Bl({ hub: e, loadCatalog: t }) {
  const o = V(!1), s = V(!1), i = V(!1), l = V(!1), p = V(null), h = V(""), v = V(!1), k = V(!1), C = V(null), _ = K(() => p.value?.orgs || []), S = K(() => p.value?.username || p.value?.user_id || ""), T = K(() => !!p.value?.authenticated), P = K(() => !!(p.value?.authenticated && p.value?.expired)), j = K(() => i.value ? "tabler:key" : P.value ? "tabler:alert-triangle" : "tabler:key-off"), M = K(() => i.value ? "Hub token set" : P.value ? "Hub token expired" : "Set Hub token"), L = K(() => {
    const f = p.value?.expires_at;
    if (!f) return "";
    const g = new Date(f);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function U(f) {
    p.value = f?.authenticated ? f : null;
    const g = ko(f);
    i.value = g, l.value = g;
  }
  async function D() {
    try {
      const { data: f } = await jn.get("/api/v1/user/me");
      o.value = !!(f?.success && f?.security?.is_admin);
    } catch (f) {
      mt("modules:auth", f), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function A() {
    try {
      const f = await e.authStatus();
      U(f);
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
      U(g), ko(g) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (g) {
      C.value = Me(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function J() {
    C.value = null;
    try {
      await e.logout();
    } catch (f) {
      C.value = Me(f, "failed to clear Hub token");
      return;
    }
    U(null), await t();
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
    hubTokenStored: T,
    hubTokenExpired: P,
    hubTokenIcon: j,
    hubTokenButtonLabel: M,
    hubExpiry: L,
    applyHubAuthStatus: U,
    loadAuth: D,
    loadHubAuth: A,
    saveHubToken: d,
    clearHubToken: J
  };
}
const Fl = ["kickside", "kickside-plugin"], Ro = "kickside", Ul = "https://portal.wippy.ai/account/tokens", Hl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function jl() {
  const e = mo(jn), t = V(!0), o = V(null), s = Bl({ hub: e, loadCatalog: xn }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: p,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: _,
    hubError: S,
    hubOrgs: T,
    hubIdentity: P,
    hubTokenStored: j,
    hubTokenExpired: M,
    hubTokenIcon: L,
    hubTokenButtonLabel: U,
    hubExpiry: D,
    loadAuth: A,
    loadHubAuth: d,
    saveHubToken: J,
    clearHubToken: f
  } = s, g = V([]), $ = V(""), fe = V("all"), H = V(!1), Q = V(null), q = V(!0), Z = V([]), O = V(!1), R = V(null), W = V(""), te = V("downloads"), oe = Al({
    hub: e,
    installed: g,
    catalog: Z,
    installedDepFor: Oe,
    installedCanUpdate: It,
    installedUpdateDisabledReason: Zt,
    installedCanUninstall: zt,
    installedIsPrivate: Lt
  }), {
    selected: ne,
    selectedModule: ce,
    detailReadme: _e,
    detailEntries: ot,
    detailLoading: it,
    detailTab: He,
    detailVersions: jt,
    envVars: Et,
    requirements: Re,
    detailGroups: Kt,
    versionMeta: bt,
    selectedInstalledDep: je,
    selectedCanUpdate: ht,
    selectedUpdateDisabledReason: Ze,
    selectedCanUninstall: Ye,
    selectedIsPrivate: Ke,
    openDetail: Ne,
    closeDetail: $e,
    refreshSelectedDetail: Xe
  } = oe, Je = Tl({
    hub: e,
    selected: ne,
    selectedInstalledDep: je,
    installedIsRoot: Se,
    installedUninstallDisabledReason: Gt,
    installedCanUninstall: zt,
    refreshAll: Bt,
    refreshSelectedDetail: Xe,
    showToast: x,
    notifyModulesChanged: ao
  }), {
    uninstallDialogOpen: vt,
    uninstallDep: st,
    uninstallPolicy: I,
    uninstallRunning: E,
    uninstallPreviewLoading: B,
    uninstallPreview: X,
    uninstallExecution: ie,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: De,
    uninstallPhase: ze,
    uninstallElapsedSec: Ve,
    selectedUninstallBlockedReason: gt,
    uninstallBlockedReason: yt,
    uninstallActionBlockedReason: Be,
    openUninstallDialog: he,
    previewUninstall: kt,
    runUninstall: at
  } = Je, ke = Vl({
    hub: e,
    installed: g,
    installedError: Q,
    installedCanUpdate: It,
    installedIsRoot: Se,
    showToast: x,
    notifyModulesChanged: ao,
    refreshAll: Bt,
    refreshSelectedDetail: Xe
  }), {
    updateScanLoading: Ee,
    updateAllRunning: wt,
    availableUpdates: Tt,
    updateInfoForDep: Nt,
    updateStatusLabel: Qe,
    updateStatusIcon: an,
    updateStatusBusy: Pt,
    scanInstalledUpdates: xt,
    updateInstalledDependency: Fe,
    updateAllAvailable: qe
  } = ke, St = K(() => {
    const F = /* @__PURE__ */ new Set();
    for (const ae of g.value)
      if (ae.installed !== !1)
        for (const dt of wo(ae)) F.add(dt);
    return F;
  }), Ct = K(() => ji(Z.value, W.value)), Ie = K(() => Ct.value.filter((F) => !_t(F))), lt = K(() => W.value.trim() || Ie.value.length < 7 ? [] : [...Ie.value].sort((F, ae) => (ae.total_downloads || 0) - (F.total_downloads || 0)).slice(0, 6)), ln = K(() => new Set(lt.value.map(Bn))), Ot = K(() => Ki(Ie.value.filter((F) => !ln.value.has(Bn(F))), te.value)), rt = K(() => g.value.filter((F) => F.installed !== !1).length), ut = K(() => {
    const F = $.value.trim().toLowerCase(), ae = fe.value, dt = g.value.filter((Te) => Te.installed === !1 || ae === "root" && !Se(Te) || ae === "transitive" && Se(Te) || ae === "local" && Te.source !== "local" ? !1 : F ? [
      Te.component,
      Te.id,
      Te.name,
      Te.namespace,
      Te.version,
      Te.source,
      Dt(Te),
      Vt(Te),
      To(Te),
      ft(Te)
    ].filter(Boolean).join(" ").toLowerCase().includes(F) : !0);
    return Ni(dt, xe);
  }), et = K(() => g.value.filter((F) => F.installed !== !1 && !!xe(F.component)).length), we = K(() => ut.value.filter((F) => !!xe(F.component)).length), tt = K(() => l.value && !i.value), ye = V(null), qt = K(() => ye.value !== null);
  function xe(F) {
    return Z.value.find((ae) => Rn(ae, F));
  }
  function Wt(F) {
    return vn({ full_name: F.component });
  }
  function Rt(F) {
    const ae = xe(F.component);
    return ae ? on(ae) : "tabler:package";
  }
  function Lt(F) {
    return hn(xe(F.component)) || hn(F);
  }
  function Se(F) {
    return qi(F || {});
  }
  function Dt(F) {
    return Wi(F);
  }
  function Vt(F) {
    return Gi(F);
  }
  function Gt(F) {
    if (Se(F)) return "";
    const ae = Vt(F);
    return ae ? `Installed as a dependency; ${ae}` : "Installed as a dependency of another module";
  }
  function It(F) {
    return !!(F?.component && F.source !== "local");
  }
  function Zt(F) {
    return F.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function zt(F) {
    return !!(F && Se(F));
  }
  function _t(F) {
    return wo(F).some((ae) => St.value.has(ae));
  }
  function Oe(F) {
    return g.value.find((ae) => Rn(ae, F));
  }
  function x(F, ae) {
    const dt = Xo?.toast;
    typeof dt == "function" ? dt({ severity: F === "ok" ? "success" : "error", summary: ae }) : (o.value = { kind: F, message: ae }, setTimeout(() => {
      o.value?.message === ae && (o.value = null);
    }, 5e3));
  }
  function y() {
    ne.value && N({
      full_name: ne.value.component,
      latest_version: ne.value.version,
      description: ne.value.description
    });
  }
  function We() {
    const F = ne.value && Oe(ne.value.component);
    F && It(F) && ve(F);
  }
  function Nn() {
    const F = ne.value && Oe(ne.value.component);
    F && zt(F) && he(F);
  }
  async function qn() {
    H.value = !0, Q.value = null;
    try {
      g.value = zl(await e.listDependencies());
    } catch (F) {
      g.value = [], mt("modules:listDependencies", F), Q.value = Me(F, "dependency graph unavailable");
    }
    H.value = !1;
  }
  async function xn() {
    O.value = !0, R.value = null;
    try {
      Z.value = (await e.fetchAllByKeyword(Fl, 100, !0)).filter(Zi);
    } catch (F) {
      mt("modules:catalog", F), F instanceof nn && (F.code === "UNAUTHORIZED" || F.code === "FORBIDDEN") ? h.value = !1 : R.value = Me(F, `failed to load ${Ro} catalog`);
    } finally {
      O.value = !1;
    }
  }
  async function Bt() {
    await Promise.all([qn(), xn()]);
  }
  function N(F) {
    const ae = Pn(F);
    ye.value = {
      mode: "install",
      component: ae,
      version: F.latest_version ? String(F.latest_version) : "",
      currentId: null,
      catalogItem: xe(ae) || F,
      installedDep: null
    };
  }
  function ve(F) {
    It(F) && (ye.value = {
      mode: "update",
      component: F.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: F.dependencyId || null,
      catalogItem: xe(F.component) || null,
      installedDep: F
    });
  }
  function ge() {
    ye.value = null;
  }
  async function Ce() {
    await Bt(), await Xe(), ge();
  }
  return Hn(() => {
    Yo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Pi(async () => {
    try {
      if (await A(), !i.value) return;
      await d(), await Bt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Ro,
    HUB_PORTAL: Ul,
    UNINSTALL_MIGRATION_OPTIONS: Hl,
    initialLoading: t,
    accessDenied: tt,
    statusBanner: o,
    hubConnected: p,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: _,
    hubError: S,
    hubOrgs: T,
    hubIdentity: P,
    hubTokenStored: j,
    hubTokenExpired: M,
    hubTokenIcon: L,
    hubTokenButtonLabel: U,
    hubExpiry: D,
    selected: ne,
    selectedModule: ce,
    detailReadme: _e,
    detailEntries: ot,
    detailLoading: it,
    detailTab: He,
    detailVersions: jt,
    envVars: Et,
    requirements: Re,
    detailGroups: Kt,
    versionMeta: bt,
    selectedCanUpdate: ht,
    selectedUpdateDisabledReason: Ze,
    selectedCanUninstall: Ye,
    selectedIsPrivate: Ke,
    selectedUninstallBlockedReason: gt,
    entryName: xl,
    entryDesc: Ol,
    entryIcon: Ll,
    installed: g,
    installedFilter: $,
    installedKindFilter: fe,
    installedTotal: rt,
    updateScanLoading: Ee,
    updateAllRunning: wt,
    availableUpdates: Tt,
    installedLoading: H,
    installedError: Q,
    installedOpen: q,
    catalog: Z,
    catalogLoading: O,
    catalogError: R,
    catalogInstalledTotal: et,
    visibleCatalogInstalled: we,
    browseFilter: W,
    sortBy: te,
    availableItems: Ie,
    featured: lt,
    sortedItems: Ot,
    visibleInstalled: ut,
    catalogItemFor: xe,
    installedAccent: Wt,
    installedIcon: Rt,
    installedIsPrivate: Lt,
    installedIsRoot: Se,
    installedRole: Dt,
    installedUsedBy: Vt,
    installedCanUpdate: It,
    installedUpdateDisabledReason: Zt,
    installedCanUninstall: zt,
    installedMigrationSummary: To,
    updateInfoForDep: Nt,
    updateStatusLabel: Qe,
    updateStatusIcon: an,
    updateStatusBusy: Pt,
    scanInstalledUpdates: xt,
    updateInstalledDependency: Fe,
    updateAllAvailable: qe,
    installDialogOpen: qt,
    installTarget: ye,
    closeInstallDialog: ge,
    onInstallChanged: Ce,
    uninstallDialogOpen: vt,
    uninstallDep: st,
    uninstallPolicy: I,
    uninstallRunning: E,
    uninstallPreviewLoading: B,
    uninstallPreview: X,
    uninstallExecution: ie,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: De,
    uninstallBlockedReason: yt,
    uninstallActionBlockedReason: Be,
    uninstallPhase: ze,
    uninstallElapsedSec: Ve,
    previewUninstall: kt,
    executionStepLabel: Zo,
    openDetail: Ne,
    closeDetail: $e,
    detailInstall: y,
    detailUpdate: We,
    detailUninstall: Nn,
    refreshAll: Bt,
    saveHubToken: J,
    clearHubToken: f,
    openUpdateDialog: ve,
    openUninstallDialog: he,
    installedUninstallDisabledReason: Gt,
    runUninstall: at
  };
}
const Kl = ["aria-label", "aria-busy"], Nl = /* @__PURE__ */ Ht({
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
      await bn();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function p(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return Ge(() => o.visible, l), Hn(l), po(() => {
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
        class: se(e.headerClass)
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
            z("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: se(e.contentClass)
      }, [
        re(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: se(e.footerClass)
      }, [
        re(h.$slots, "footer")
      ], 2)) : b("", !0)
    ], 40, Kl));
  }
}), ql = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Wl = { class: "p-select-label" }, Gl = {
  key: 0,
  class: "kx-ps-val"
}, Zl = { class: "kx-ps-val-label" }, Yl = {
  key: 1,
  class: "kx-ps-ph"
}, Xl = { class: "p-select-dropdown" }, Jl = { class: "p-select-overlay kx-ps-panel" }, Ql = { class: "p-select-header" }, er = ["aria-label", "aria-controls", "aria-activedescendant"], tr = ["id", "aria-label"], nr = {
  class: "p-select-option-group",
  role: "presentation"
}, or = ["id", "aria-selected", "onClick", "onMousemove"], ir = { class: "kx-ps-opt-body" }, sr = { class: "kx-ps-opt-title" }, ar = {
  key: 0,
  class: "kx-ps-opt-sub"
}, lr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, rr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, ur = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, dr = ["disabled"], Do = /* @__PURE__ */ Ht({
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
    const o = e, s = t, i = V(null), l = V(null), p = V(!1), h = V(""), v = V(0), k = Bi(), C = K(() => {
      const M = h.value.trim().toLowerCase(), L = /* @__PURE__ */ new Map();
      for (const D of o.items) {
        if (!o.remote && M && ![D.title, D.subtitle, D.id, D.group].some((J) => J?.toLowerCase().includes(M))) continue;
        const A = D.group || "Other", d = L.get(A);
        d ? d.push(D) : L.set(A, [D]);
      }
      let U = 0;
      return [...L.entries()].sort((D, A) => D[0].localeCompare(A[0])).map(([D, A]) => ({ group: D, items: A.map((d) => ({ item: d, index: U++ })) }));
    }), _ = K(() => C.value.flatMap((M) => M.items)), S = K(() => o.items.find((M) => M.id === o.modelValue)), T = K(() => _.value[v.value] ? `${k}-${v.value}` : void 0);
    Ge(h, () => {
      v.value = 0;
    }), Ge([p, h], ([M, L]) => {
      M && o.remote && s("search", L);
    }), Ge(() => o.disabled, (M) => {
      M && (p.value = !1);
    }), Ge(p, async (M) => {
      if (!M) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, _.value.findIndex(({ item: L }) => L.id === o.modelValue)), await bn(), l.value?.focus();
    });
    function P(M) {
      o.disabled || o.loading || (s("update:modelValue", M.id), p.value = !1);
    }
    async function j(M) {
      if (M.key === "Escape" && p.value) {
        M.preventDefault(), M.stopPropagation(), p.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(M.key)) return;
      if (M.preventDefault(), !p.value) {
        p.value = !0;
        return;
      }
      if (M.key === "Enter") {
        const D = _.value[v.value];
        D && P(D.item);
        return;
      }
      const L = _.value.length - 1;
      v.value = M.key === "Home" ? 0 : M.key === "End" ? L : Math.max(0, Math.min(L, v.value + (M.key === "ArrowDown" ? 1 : -1))), await bn(), i.value?.getRootNode()?.querySelector(`[id="${T.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (M, L) => (a(), u(Y, null, [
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
        onClick: L[0] || (L[0] = (U) => p.value = !p.value),
        onKeydown: j
      }, [
        r("span", Wl, [
          S.value ? (a(), u("span", Gl, [
            m(n(w), {
              icon: S.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Zl, c(S.value.title), 1)
          ])) : (a(), u("span", Yl, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", Xl, [
          m(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, ql),
      m(pi, {
        open: p.value,
        "onUpdate:open": L[3] || (L[3] = (U) => p.value = U),
        anchor: i.value
      }, {
        default: ee(() => [
          r("div", Jl, [
            r("div", Ql, [
              Ue(r("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": L[1] || (L[1] = (U) => h.value = U),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                "aria-activedescendant": T.value,
                onKeydown: j
              }, null, 40, er), [
                [zn, h.value]
              ])
            ]),
            r("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, ue(C.value, (U) => (a(), u(Y, {
                key: U.group
              }, [
                r("li", nr, c(U.group), 1),
                (a(!0), u(Y, null, ue(U.items, ({ item: D, index: A }) => (a(), u("li", {
                  id: `${n(k)}-${A}`,
                  key: D.id,
                  class: se(["p-select-option kx-ps-option", { "p-select-option-selected": D.id === e.modelValue, "p-focus": A === v.value }]),
                  role: "option",
                  "aria-selected": D.id === e.modelValue,
                  onClick: (d) => P(D),
                  onMousemove: (d) => v.value = A
                }, [
                  m(n(w), {
                    icon: D.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", ir, [
                    r("span", sr, c(D.title), 1),
                    D.subtitle ? (a(), u("span", ar, c(D.subtitle), 1)) : b("", !0)
                  ])
                ], 42, or))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", lr, "Loading…")) : !_.value.length && !e.error ? (a(), u("li", rr, "No matches")) : b("", !0)
            ], 8, tr),
            e.error ? (a(), u("div", ur, c(e.error), 1)) : b("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: L[2] || (L[2] = (U) => s("more"))
            }, "Load more", 8, dr)) : b("", !0)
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
function cr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const Vo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function pr(e) {
  return e.severity !== "critical";
}
const fr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Bo(e) {
  return fr.includes(e) ? e : "clean";
}
function mr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function br(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, _ = v.outcome_code === "TIMEOUT";
    _ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = (_ ? [] : v.findings || []).map((T, P) => ({
      id: `${k}#${P}`,
      module: k,
      version: C,
      severity: mr(T.severity),
      title: String(T.title || "Issue"),
      detail: T.detail ? String(T.detail) : void 0,
      location: T.location ? String(T.location) : void 0
    }));
    for (const T of S) s.push(T);
    o.push({
      module: k,
      version: C,
      status: Bo(v.status),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, p = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Bo(t.overall_status) : cr(s);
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
const hr = "existing_short";
function vr({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: p }) {
  const h = V([]), v = V({}), k = V({}), C = K(() => {
    const I = /* @__PURE__ */ new Map();
    for (const E of h.value) {
      const B = String(E.module || "");
      I.has(B) || I.set(B, []), I.get(B).push(E);
    }
    return Array.from(I.entries()).map(([E, B]) => ({ module: E, items: B, direct: !B.every((X) => On(X, e.component)) })).sort((E, B) => E.direct === B.direct ? E.module.localeCompare(B.module) : E.direct ? -1 : 1);
  }), _ = K(() => h.value.filter((I) => !On(I, e.component))), S = K(() => h.value.filter((I) => !ne(I))), T = K(() => h.value.length - _.value.length), P = K(() => h.value.filter((I) => I.missing === !0).map(me).filter(Boolean)), j = K(() => h.value.filter((I) => !g(I.value)).length), M = K(() => Et().length), L = V(!1), U = V(null);
  let D = null;
  const A = V(0), d = V({}), J = K(() => Object.keys(d.value).length);
  let f = 0;
  function g(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function $(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function fe(I) {
    if (I.expected_type) return I.expected_type;
    const E = [I.value, I.default, ...(I.suggestions || []).map((B) => B.value)];
    for (const B of E) {
      if (typeof B == "boolean" || typeof B == "number") return typeof B;
      if (Array.isArray(B)) return "array";
      if (B && typeof B == "object") return "object";
    }
    return "string";
  }
  function H(I, E) {
    if (typeof E != "string") return E;
    const B = E.trim(), X = fe(I);
    if (X === "boolean") return /^(true|false)$/.test(B) ? B === "true" : E;
    if (X === "number" || X === "integer") return B && Number.isFinite(Number(B)) ? Number(B) : E;
    if (X === "array" || X === "object")
      try {
        return JSON.parse(B);
      } catch {
        return E;
      }
    return E;
  }
  function Q(I, E) {
    const B = fe(I);
    return B === "array" ? Array.isArray(E) : B === "object" ? E !== null && typeof E == "object" && !Array.isArray(E) : B === "integer" ? typeof E == "number" && Number.isInteger(E) : typeof E === B && (B !== "number" || Number.isFinite(E));
  }
  function q(I) {
    const E = k.value[me(I)];
    return E !== void 0 && !g(E) && !Q(I, H(I, E));
  }
  function Z(I, E) {
    const B = me(I);
    if (!B || ne(I)) return;
    const X = $(E ?? ""), ie = H(I, E ?? ""), de = g(ie) || !Q(I, ie) ? void 0 : { value: typeof ie == "string" ? ie.trim() : ie, transitive: On(I, e.component) };
    if (k.value[B] === X && JSON.stringify(v.value[B]) === JSON.stringify(de)) return;
    k.value = { ...k.value, [B]: X };
    const pe = { ...v.value };
    de ? pe[B] = de : delete pe[B], v.value = pe, i();
  }
  function O(I) {
    return q(I);
  }
  function R(I) {
    const E = fe(I);
    return E === "boolean" ? "expects true or false" : `expects ${E === "integer" || E === "object" || E === "array" ? "an" : "a"} ${E}`;
  }
  const W = K(() => h.value.filter(q).map(me).filter(Boolean));
  function te(I) {
    const E = k.value[me(I)];
    return E !== void 0 ? E : $(I.value);
  }
  function oe(I) {
    return I.missing === !0;
  }
  function ne(I) {
    return On(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(me(I) in v.value) && !(me(I) in k.value);
  }
  function ce() {
    const I = [], E = [];
    for (const [B, X] of Object.entries(v.value))
      (X.transitive ? E : I).push({ name: B, value: X.value });
    return { parameters: I, requirement_bindings: E };
  }
  function _e(I) {
    const E = /* @__PURE__ */ new Set(), B = [];
    for (const X of I.suggestions || []) {
      const ie = $(X.value).trim();
      if (!ie || E.has(ie)) continue;
      E.add(ie);
      const de = String(X.label || ie).trim(), pe = [X.kind, X.source, X.description].filter(Boolean).map(String).join(" | ");
      B.push({ label: de && de !== ie ? `${de} (${ie})` : ie, value: ie, title: pe });
    }
    return B;
  }
  function ot(I) {
    for (const E of t.value?.recommended_parameters || [])
      if (E.name === I && $(E.value).trim() !== "") return $(E.value);
    return "";
  }
  function it(I) {
    const E = new Set((I.suggestions || []).filter((B) => B.source === hr).map((B) => $(B.value).trim()).filter(Boolean));
    return E.size === 1 ? [...E][0] : "";
  }
  function He(I) {
    const E = me(I);
    if (!E || ne(I) || !g(te(I))) return "";
    const B = it(I);
    if (B) return B;
    const X = ot(E).trim();
    if (X) return X;
    const ie = $(I.default).trim();
    if (ie) return ie;
    const de = _e(I).map((De) => De.value).filter(Boolean);
    if (de.length === 1) return de[0];
    const pe = jt(I);
    return pe.length && pe[0].score > 0 && (pe.length === 1 || pe[0].score > pe[1].score) ? pe[0].value : "";
  }
  function jt(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((E) => {
      const B = $(E.value).trim(), X = String(E.label || "").toLowerCase(), ie = String(E.description || "").toLowerCase();
      let de = 0;
      return B || (de -= 1e3), (X.includes("system") || ie.includes("system") || ie.includes("internal")) && (de -= 50), (X.includes("admin") || ie.includes("full access") || ie.includes("assign sparingly")) && (de -= 50), (ie.includes("signed-in") || ie.includes("authenticated")) && (de += 30), (X === "user" || X === "member") && (de += 20), { value: B, score: de };
    }).filter((E) => E.value).sort((E, B) => B.score - E.score || E.value.localeCompare(B.value));
  }
  function Et() {
    const I = [];
    for (const E of S.value) {
      if (!oe(E)) continue;
      const B = me(E), X = He(E);
      B && X && I.push({ name: B, value: X });
    }
    return I;
  }
  function Re(I) {
    return He(I) !== "";
  }
  function Kt(I) {
    const E = me(I), B = He(I);
    if (!E || !B) {
      s.value = "requirements", A.value++;
      return;
    }
    Z(I, B);
  }
  function bt() {
    const I = Et();
    if (!I.length) {
      s.value = "requirements", A.value++;
      return;
    }
    for (const E of I) {
      const B = h.value.find((X) => me(X) === E.name);
      B && Z(B, String(E.value));
    }
  }
  function je() {
    return S.value.filter((I) => g(te(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || _e(I).length)).map((I) => ({ name: I.full_id || me(I) }));
  }
  const ht = K(() => je().length);
  function Ze(I, E) {
    return g(E) || !Q(I, E) ? !1 : !I.expected_kind || !!I.suggestions?.some((B) => B.value === E);
  }
  function Ye(I) {
    const E = { ...d.value };
    for (const B of I) {
      const X = E[B];
      X?.value !== void 0 && (delete E[B], Z(X, X.value));
    }
    return E;
  }
  async function Ke(I) {
    if (!p.value || L.value) return;
    const E = Ye(I), B = f;
    if (await l(), B !== f || !p.value) return;
    const X = {};
    for (const ie of S.value) {
      const de = me(ie), pe = E[de];
      pe && g(te(ie)) && ie.expected_type === pe.expected_type && ie.expected_kind === pe.expected_kind && Ze(ie, pe.value) && (X[de] = pe);
    }
    d.value = X;
  }
  function Ne(I) {
    const E = { ...d.value };
    for (const B of I) delete E[B];
    d.value = E;
  }
  function $e(I) {
    !p.value || L.value || Ye(I);
  }
  async function Xe(I) {
    const E = je();
    if (!p.value || !E.length || L.value) return;
    vt();
    const B = f, X = new AbortController();
    D = X, L.value = !0, U.value = null, d.value = {}, await new Promise((ie) => {
      let de = !1, pe = !1;
      const De = (yt) => {
        if (de) return;
        if (de = !0, clearTimeout(ze), X.signal.aborted || B !== f || D !== X) {
          ie();
          return;
        }
        D = null;
        const Be = yt && typeof yt == "object" ? yt : {};
        if (Be.success === !0) {
          const he = new Set(E.map((ke) => ke.name)), kt = {}, at = new Map((Be.requirements || []).map((ke) => [ke.full_id, ke]));
          h.value = h.value.map((ke) => ({
            ...ke,
            resolution_error: at.get(ke.full_id)?.resolution_error
          }));
          for (const ke of Be.parameters || []) {
            const Ee = h.value.find((wt) => (wt.full_id || me(wt)) === ke.name || me(wt) === ke.name);
            if (!Ee || !he.has(Ee.full_id || me(Ee)) || !Ze(Ee, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              U.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            kt[me(Ee)] = { ...Ee, value: ke.value, choice_reason: ke.reason };
          }
          d.value = kt, Object.keys(kt).length ? U.value = { tone: "success", message: "Review AI suggestions before applying." } : U.value || (U.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          U.value = {
            tone: "warning",
            code: Be.code,
            kind: Be.kind,
            details: Be.details,
            message: Be.error || "AI could not resolve these settings. Choose a value manually."
          };
        L.value = !1, ie();
      }, ze = setTimeout(() => {
        De({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), X.abort();
      }, 2e4);
      X.signal.addEventListener("abort", () => {
        de || (de = !0, clearTimeout(ze), ie());
      }, { once: !0 });
      const Ve = o.value, gt = {
        component: Ve?.component || e.component,
        ...Ve?.version ? { version: Ve.version } : {},
        ...Ve?.id ? { current_id: Ve.id } : {},
        parameters: Ve?.parameters || [],
        requirement_bindings: Ve?.requirement_bindings || [],
        requirements: E,
        signal: X.signal,
        accept: () => {
          de || (pe = !0);
        },
        respond: De
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: gt, bubbles: !0, composed: !0 })), pe || De({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function Je(I) {
    t.value = I, h.value = (I.requirements || []).filter((B) => B.name !== "required_setup" && B.short_name !== "required_setup");
    const E = new Set(h.value.map(me));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([B]) => E.has(B))), k.value = Object.fromEntries(Object.entries(k.value).filter(([B]) => {
      const X = h.value.find((ie) => me(ie) === B);
      return X !== void 0 && q(X);
    }));
  }
  function vt() {
    D?.abort(), D = null, L.value = !1, f++, d.value = {}, U.value = null;
  }
  function st() {
    vt(), h.value = [], v.value = {}, k.value = {}, L.value = !1, U.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: J,
    acceptSuggestions: Ke,
    rejectSuggestions: Ne,
    editSuggestions: $e,
    displayValue: $,
    requirements: h,
    requirementGroups: C,
    rootRequirements: _,
    editableRequirements: S,
    transitiveRequirementCount: T,
    missingRequirements: P,
    boundRequirementCount: j,
    autoFitCount: M,
    aiResolving: L,
    aiResolutionNotice: U,
    typeInvalidRequirements: W,
    highlightTick: A,
    aiResolvableCount: ht,
    setParameter: Z,
    requirementTypeInvalid: O,
    requirementTypeHint: R,
    requirementValue: te,
    requirementMissing: oe,
    requirementReadOnly: ne,
    requirementOptions: _e,
    intent: ce,
    applyPlan: Je,
    recommendedValueFor: ot,
    autoFitValue: He,
    canAutoFitRequirement: Re,
    autoFitRequirement: Kt,
    autoFitRequirements: bt,
    resolveRequirementsWithAI: Xe,
    abortAI: vt,
    resetRequirements: st
  };
}
function Wn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function gr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = V(En()), l = V(/* @__PURE__ */ new Set()), p = V(!1);
  let h = 0, v = null;
  const k = K(() => i.value.findings.filter(pr)), C = K(() => k.value.filter((L) => !l.value.has(L.id)));
  function _(L) {
    const U = new Set(l.value);
    U.add(L.id), l.value = U;
  }
  function S() {
    const L = new Set(l.value);
    for (const U of k.value) L.add(U.id);
    l.value = L;
  }
  function T(L) {
    const U = L ? Wn(L) : null;
    U !== v && (h++, v = U, i.value = { ...En(), total: L?.length || 0 }, l.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function P() {
    const L = o.value?.install_payload;
    if (!t || !e.component || !s.value || !L) return;
    const U = o.value?.graph || [], D = Wn(U), A = ++h;
    l.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: U.length };
    try {
      const d = await t.scan({ component: L.component, version: L.version });
      if (A !== h) return;
      const J = br(d);
      if (Wn(J.modules) !== D)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = J;
    } catch (d) {
      if (A === h) {
        let J = "error", f = Me(d, "The reviewer did not return a result.");
        d instanceof nn && (d.code === "TIMEOUT" || d.status === 504 ? (J = "timed_out", d.code !== "TIMEOUT" && (f = "The reviewer did not respond before the deadline.")) : (d.code === "UNAVAILABLE" || d.code === "UNKNOWN" || d.code === "NETWORK" || d.status === 404 || d.status === 503) && (J = "unavailable")), i.value = { ...En(), status: J, total: U.length, error: f };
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
  function M() {
    h++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: p, softFindings: k, unacknowledgedSoft: C, acknowledge: _, acknowledgeAllSoft: S, resetScanForPlan: T, runScanNow: P, skipScan: j, cancelScan: M };
}
const yr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Gn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function kr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function wr(e, t) {
  const o = mo(jn), s = V("overview"), i = V(""), l = V("pin"), p = V([]), h = V(!1), v = K(() => [
    { label: "latest", value: "" },
    ...p.value.map((N) => String(N.version || "")).filter(Boolean).map((N) => ({ label: N, value: N }))
  ]), k = K(() => p.value.find((N) => N.version === i.value) || p.value[0]);
  function C() {
    const N = i.value.trim().replace(/^>=?/, "");
    if (N)
      return l.value === "track" ? `>=${N}` : N;
  }
  const _ = K(() => e.installedDep ? ft(e.installedDep) : ""), S = V(""), T = V(!1), P = V(null), j = V(null), M = V(!1), L = V(!1), U = V(null), D = V(null), A = V(null), d = K(() => (P.value?.graph || []).filter((N) => N.direct || N.module === e.component)), J = K(() => (P.value?.graph || []).filter((N) => !N.direct && N.module !== e.component)), f = K(() => Yi(P.value?.graph || [])), g = K(() => {
    const N = [], ve = (ge, Ce) => {
      for (const F of ge)
        N.push({ ...F, level: Ce }), ve(F.children, Ce + 1);
    };
    return ve(f.value, 0), N;
  }), $ = K(() => P.value?.module_count || P.value?.graph?.length || 0), fe = K(() => (P.value?.graph || []).reduce((N, ve) => N + (ve.size_bytes || 0), 0));
  function H(N) {
    return Qi(N, { currentVersion: _.value, targetModule: e.component });
  }
  const Q = vr({ props: e, plan: P, plannedRequest: j, activeSection: s, invalidatePlan: x, refreshPlan: _t, planCurrent: L }), {
    pendingSuggestions: q,
    pendingCount: Z,
    acceptSuggestions: O,
    rejectSuggestions: R,
    editSuggestions: W,
    displayValue: te,
    requirements: oe,
    requirementGroups: ne,
    rootRequirements: ce,
    transitiveRequirementCount: _e,
    editableRequirements: ot,
    missingRequirements: it,
    boundRequirementCount: He,
    autoFitCount: jt,
    aiResolvableCount: Et,
    aiResolving: Re,
    aiResolutionNotice: Kt,
    resolveRequirementsWithAI: bt,
    highlightTick: je,
    setParameter: ht,
    requirementValue: Ze,
    requirementMissing: Ye,
    requirementReadOnly: Ke,
    requirementOptions: Ne,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: Xe,
    requirementTypeHint: Je,
    canAutoFitRequirement: vt,
    autoFitRequirement: st,
    autoFitRequirements: I,
    intent: E,
    applyPlan: B,
    resetRequirements: X,
    abortAI: ie
  } = Q, de = V("up"), pe = V([]), De = K(() => pe.value.length > 0), ze = K({
    get: () => De.value ? "up" : de.value,
    set: (N) => {
      de.value = N;
    }
  }), Ve = K(() => De.value ? [Gn[0]] : Gn), gt = K(() => P.value?.migrations || []), yt = K(() => P.value?.dependency?.id || P.value?.install_payload?.id || ""), Be = gr({ props: e, hub: o, plan: P, planCurrent: L }), {
    scan: he,
    acknowledged: kt,
    criticalConfirmed: at,
    softFindings: ke,
    unacknowledgedSoft: Ee,
    acknowledge: wt,
    acknowledgeAllSoft: Tt,
    resetScanForPlan: Nt,
    runScanNow: Qe,
    skipScan: an,
    cancelScan: Pt
  } = Be, xt = K(() => {
    const N = M.value || Re.value ? { tone: "loading" } : Z.value ? { tone: "warn", badge: String(Z.value) } : it.value.length || $e.value.length ? { tone: "danger", badge: String(it.value.length + $e.value.length) } : oe.value.length ? { tone: "ok" } : { tone: "none" }, ve = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[he.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: M.value ? { tone: "loading" } : P.value ? { tone: "none", badge: String($.value) } : { tone: "none" },
      requirements: N,
      scan: { tone: ve, badge: he.value.findings.length ? String(he.value.findings.length) : void 0 },
      review: gt.value.length ? { tone: "none", badge: String(gt.value.length) } : { tone: "none" }
    };
  }), Fe = V(!1), qe = V(!1), St = V(null), Ct = V(null), Ie = V(null), lt = V(null), ln = K(() => Zn(St.value || lt.value)), Ot = V(""), rt = V(0);
  let ut = null, et = null, we = 0, tt = 0, ye = 0;
  function qt() {
    Ot.value = "", rt.value = 0;
    const N = Date.now();
    ut = setInterval(() => {
      rt.value = Math.floor((Date.now() - N) / 1e3);
    }, 250);
    try {
      const ve = ts("keeper.hub", (ge) => {
        const Ce = yr[kr(ge)];
        Ce && (Ot.value = Ce);
      });
      et = typeof ve == "function" ? ve : null;
    } catch {
      et = null;
    }
  }
  function xe() {
    if (ut && (clearInterval(ut), ut = null), et) {
      try {
        et();
      } catch {
      }
      et = null;
    }
  }
  function Wt() {
    const { parameters: N, requirement_bindings: ve } = E(), Ce = [...(e.mode === "update" ? Dn(e.installedDep?.parameters) : []).filter((F) => !N.some((ae) => ae.name === F.name || !F.name.includes(":") && ae.name.split(":").pop() === F.name)), ...N];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: ze.value,
      parameters: Ce.length ? Ce : void 0,
      requirement_bindings: ve.length ? ve : void 0
    };
  }
  function Rt(N, ve) {
    const ge = Xo?.toast;
    typeof ge == "function" && ge({ severity: N === "ok" ? "success" : "error", summary: ve });
  }
  async function Lt(N) {
    const ve = P.value;
    if (!o || !e.component || !ve || !L.value || en(ve) || Z.value || Re.value) return;
    const ge = ++ye, Ce = () => ge === ye && e.open;
    N ? qe.value = !0 : Fe.value = !0, St.value = null, Ie.value = null, Ct.value = null, lt.value = null, N || qt();
    let F = !1;
    try {
      if (!N && e.mode === "update" && e.component === lo) {
        if (await ro(o)) throw new Error(hi);
        if (!Ce()) return;
      }
      const ae = await Vn(o, ve, N);
      if (!Ce() || (N || await es(o, pe.value, {
        isCurrent: Ce,
        onPhase: (dt) => {
          Ot.value = dt;
        }
      }), !Ce())) return;
      if (St.value = ae, !N) {
        const dt = e.mode === "update" ? "updated" : "installed";
        Rt("ok", `Module ${dt}: ${ae.dependency?.id || e.component}`), ao(), F = !0;
      }
    } catch (ae) {
      if (!Ce()) return;
      mt("install:run", ae), ae instanceof nn && (Ie.value = ae.code, lt.value = ae.details), Ct.value = Me(ae, N ? "preview failed" : "install failed"), Rt("error", Ct.value);
    } finally {
      ge === ye && (N ? qe.value = !1 : (Fe.value = !1, xe()));
    }
    F && t("changed");
  }
  const Se = K(() => !P.value || U.value ? "modules" : Z.value || Re.value || it.value.length || $e.value.length || !L.value || en(P.value) ? "requirements" : he.value.status === "idle" || he.value.status === "scanning" || he.value.status === "critical" && !at.value || Ee.value.length ? "scan" : null), Dt = K(() => Fe.value || qe.value || M.value || !P.value || !!U.value || !L.value || Z.value > 0 || Re.value || he.value.status === "scanning" || s.value === "scan" && he.value.status === "idle"), Vt = K(() => {
    if (Z.value) return `Review ${Z.value} AI suggestion${Z.value === 1 ? "" : "s"}`;
    if (Re.value) return "Resolving settings…";
    if (!L.value) return "Validating settings…";
    const N = it.value.length;
    return N ? `${N} required setting${N === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Gt = K(() => Fe.value || qe.value || M.value || !P.value || !!U.value || !L.value || Z.value > 0 || Re.value), It = K(() => Fe.value ? e.mode === "update" ? "Updating…" : "Installing…" : he.value.status === "scanning" ? "Waiting for security scan…" : Se.value === "scan" && he.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : he.value.status === "timed_out" && (!Se.value || Se.value === "scan") ? Se.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Se.value === "scan" && s.value === "scan" && (he.value.status === "warnings" || he.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Zt() {
    if (Dt.value) return;
    const N = Se.value;
    if (N === "requirements") {
      s.value = "requirements", je.value++;
      return;
    }
    if (N === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (he.value.status === "idle" || he.value.status === "scanning" || he.value.status === "critical" && !at.value || (Tt(), Se.value)) return;
    }
    if (N === "modules") {
      s.value = "modules";
      return;
    }
    Lt(!1);
  }
  function zt() {
    if (!P.value || !L.value || en(P.value) || Z.value || Re.value || $e.value.length) {
      s.value = "requirements", je.value++;
      return;
    }
    s.value = "review", Lt(!0);
  }
  async function _t() {
    if (!o || !e.component) return;
    Oe && (clearTimeout(Oe), Oe = null);
    const N = ++we;
    L.value = !1, M.value = !0, U.value = null, D.value = null, A.value = null;
    const ve = Wt();
    try {
      const ge = await o.planInstall(ve);
      if (N !== we || !e.open) return;
      const Ce = Ji(ge.requirements || []);
      if (pe.value = Ce, N !== we) return;
      j.value = ve, B(ge), L.value = $e.value.length === 0, Nt(ge.graph || []);
    } catch (ge) {
      if (N !== we || !e.open) return;
      mt("install:plan", ge), P.value = null, j.value = null, he.value = En(), U.value = Me(ge, "failed to plan install"), ge instanceof nn && (D.value = ge.code, A.value = ge.details);
    } finally {
      N === we && (M.value = !1);
    }
  }
  let Oe = null;
  function x() {
    we++, L.value = !1, ie(), y();
  }
  function y() {
    Oe && clearTimeout(Oe), Oe = setTimeout(() => {
      _t();
    }, 350);
  }
  async function We() {
    if (p.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const N = await o.listVersions(e.component);
        p.value = N.items || [];
      } catch (N) {
        mt("install:versions", N);
      } finally {
        h.value = !1;
      }
    }
  }
  async function Nn() {
    if (S.value = "", !(!o || !e.component)) {
      T.value = !0;
      try {
        const N = await o.getReadme(e.component);
        S.value = N.content || "";
      } catch {
      } finally {
        T.value = !1;
      }
    }
  }
  function qn() {
    we++, s.value = "overview", P.value = null, j.value = null, L.value = !1, M.value = !1, pe.value = [], Fe.value = !1, qe.value = !1, U.value = null, D.value = null, A.value = null, ze.value = "up", St.value = null, Ct.value = null, Ie.value = null, lt.value = null, X(), Nt(), S.value = "", p.value = [];
  }
  async function xn() {
    const N = ++tt;
    qn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([We(), Nn()]), !(!e.open || N !== tt) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await _t());
  }
  Ge(() => e.open, (N) => {
    if (N) {
      xn();
      return;
    }
    ie(), xe(), ye++, Fe.value = !1, qe.value = !1, tt++, we++, Pt(), Oe && (clearTimeout(Oe), Oe = null);
  }, { immediate: !0 }), Ge([i, l], () => {
    e.open && o && x();
  }, { flush: "sync" }), Ge(ze, () => {
    e.open && o && (P.value || M.value) && x();
  }, { flush: "sync" }), fo(() => {
    ye++, ie(), xe(), tt++, we++, Pt(), Oe && clearTimeout(Oe);
  });
  function Bt() {
    ie(), ye++, Fe.value = !1, qe.value = !1, xe(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: xt,
    blockingSection: Se,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: k,
    currentVersion: _,
    // overview
    readme: S,
    readmeLoading: T,
    // plan
    plan: P,
    planCurrent: L,
    planLoading: M,
    planError: U,
    planCode: D,
    planErrorDetails: A,
    directModules: d,
    transitiveModules: J,
    planTree: f,
    planRows: g,
    moduleCount: $,
    totalSize: fe,
    badgesForNode: H,
    // requirements
    requirements: oe,
    requirementGroups: ne,
    rootRequirements: ce,
    editableRequirements: ot,
    transitiveRequirementCount: _e,
    missingRequirements: it,
    boundRequirementCount: He,
    autoFitCount: jt,
    aiResolvableCount: Et,
    aiResolving: Re,
    aiResolutionNotice: Kt,
    resolveRequirementsWithAI: bt,
    pendingSuggestions: q,
    pendingCount: Z,
    acceptSuggestions: O,
    rejectSuggestions: R,
    editSuggestions: W,
    displayValue: te,
    highlightTick: je,
    setParameter: ht,
    requirementValue: Ze,
    requirementMissing: Ye,
    requirementReadOnly: Ke,
    requirementOptions: Ne,
    requirementConfiguredBy: Xi,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: Xe,
    requirementTypeHint: Je,
    canAutoFitRequirement: vt,
    autoFitRequirement: st,
    autoFitRequirements: I,
    // review / options
    requiredSetup: De,
    migrationPolicy: ze,
    migrationOptions: Ve,
    migrations: gt,
    destinationId: yt,
    INSTALL_MIGRATION_OPTIONS: Gn,
    // scan
    scan: he,
    acknowledged: kt,
    criticalConfirmed: at,
    softFindings: ke,
    unacknowledgedSoft: Ee,
    acknowledge: wt,
    acknowledgeAllSoft: Tt,
    runScanNow: Qe,
    skipScan: an,
    // execution
    running: Fe,
    dryRunning: qe,
    result: St,
    resultError: Ct,
    resultCode: Ie,
    resultErrorDetails: lt,
    resultExecution: ln,
    executionStepLabel: Zo,
    progressPhase: Ot,
    elapsedSec: rt,
    requirementStatusMessage: Vt,
    primaryDisabled: Dt,
    previewDisabled: Gt,
    primaryLabel: It,
    primaryAction: Zt,
    preview: zt,
    refreshPlan: _t,
    close: Bt
  };
}
const Sr = { class: "km-2p-head-icon" }, Cr = { class: "km-2p-head-text" }, Ir = { class: "km-2p-head-title" }, _r = { class: "km-2p-head-sub" }, $r = { class: "km-dim km-mono" }, xr = { class: "km-2p" }, Or = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Lr = ["onClick"], zr = { class: "km-2p-navlabel" }, Ar = { class: "km-2p-navstatus" }, Mr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Er = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Tr = {
  key: 4,
  class: "km-navbadge"
}, Pr = { class: "km-sec" }, Rr = { class: "km-ov-hero" }, Dr = { class: "km-ov-icon" }, Vr = { class: "km-grow km-min0" }, Br = { class: "km-row-wrap" }, Fr = { class: "km-ov-name" }, Ur = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Hr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, jr = { class: "km-ov-org km-mono" }, Kr = {
  key: 0,
  class: "km-ov-desc"
}, Nr = {
  key: 1,
  class: "km-hint"
}, qr = { class: "km-field" }, Wr = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Gr = ["aria-pressed"], Zr = ["aria-pressed"], Yr = { class: "km-hint" }, Xr = { class: "km-ov-meta" }, Jr = { class: "km-meta-row" }, Qr = {
  key: 0,
  class: "km-meta-row"
}, eu = {
  key: 1,
  class: "km-meta-row"
}, tu = ["title"], nu = {
  key: 2,
  class: "km-meta-row"
}, ou = {
  key: 3,
  class: "km-meta-row"
}, iu = {
  key: 4,
  class: "km-meta-row"
}, su = {
  key: 5,
  class: "km-meta-row"
}, au = {
  key: 2,
  class: "km-loading"
}, lu = {
  key: 3,
  class: "km-ov-readme"
}, ru = { class: "km-sec" }, uu = {
  key: 1,
  class: "km-msg km-msg-err"
}, du = {
  key: 0,
  class: "km-code"
}, cu = { class: "km-sec-title" }, pu = {
  key: 0,
  class: "km-dim"
}, fu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, mu = { class: "km-mrow-badge kx-tag-caps" }, bu = { class: "km-mrow-name km-mono" }, hu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, vu = {
  key: 3,
  class: "km-dim km-mono"
}, gu = {
  key: 4,
  class: "km-dim"
}, yu = { class: "km-sec" }, ku = {
  key: 1,
  class: "km-empty-inline"
}, wu = { class: "km-sec-title" }, Su = { class: "km-dim" }, Cu = { class: "km-req-toolbar" }, Iu = {
  key: 0,
  class: "km-code"
}, _u = {
  key: 1,
  class: "km-code"
}, $u = {
  key: 2,
  class: "km-mono"
}, xu = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Ou = { class: "km-grow" }, Lu = { class: "km-req-group-head" }, zu = { class: "km-mono" }, Au = {
  key: 0,
  class: "km-dim"
}, Mu = { class: "km-req-meta" }, Eu = { class: "km-mono km-req-name" }, Tu = {
  key: 0,
  class: "km-req-flag"
}, Pu = {
  key: 1,
  class: "km-chip km-mono"
}, Ru = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Du = ["id"], Vu = ["value", "title"], Bu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Fu = { class: "km-req-foot" }, Uu = {
  key: 0,
  class: "km-req-src"
}, Hu = {
  key: 1,
  class: "km-req-invalid"
}, ju = {
  key: 2,
  class: "km-req-invalid"
}, Ku = {
  key: 3,
  class: "km-req-info"
}, Nu = {
  key: 4,
  class: "km-req-info"
}, qu = ["aria-label"], Wu = { class: "km-mono" }, Gu = { class: "km-row-gap" }, Zu = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Yu = { class: "km-code" }, Xu = { key: 0 }, Ju = {
  key: 4,
  class: "km-req-desc"
}, Qu = { class: "km-sec" }, ed = { class: "km-sec-title" }, td = {
  key: 0,
  class: "km-scan-run"
}, nd = {
  key: 1,
  class: "km-msg km-msg-info"
}, od = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, id = { class: "km-grow" }, sd = {
  key: 3,
  class: "km-empty-inline"
}, ad = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, ld = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, rd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, ud = {
  key: 1,
  class: "km-scan-overall"
}, dd = {
  key: 2,
  class: "km-msg km-msg-err"
}, cd = { class: "km-scan-mod-head" }, pd = { class: "km-mono km-scan-mod-name" }, fd = { class: "km-chip" }, md = {
  key: 0,
  class: "km-scan-mod-sum"
}, bd = { class: "km-grow km-min0" }, hd = { class: "km-finding-head" }, vd = { class: "km-finding-title" }, gd = {
  key: 0,
  class: "km-finding-detail"
}, yd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, kd = ["onClick"], wd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Sd = {
  key: 3,
  class: "km-check km-mt"
}, Cd = { class: "km-sec" }, Id = { class: "km-sec-title" }, _d = { class: "km-review-grid" }, $d = { class: "km-review-tile" }, xd = { class: "km-review-tile" }, Od = { class: "km-review-tile" }, Ld = { class: "km-review-tile" }, zd = { class: "km-field" }, Ad = {
  key: 0,
  class: "km-hint"
}, Md = {
  key: 1,
  class: "km-mig-list"
}, Ed = { class: "km-mono km-trunc" }, Td = { class: "km-chip" }, Pd = { class: "km-hint" }, Rd = { class: "km-adv" }, Dd = { class: "km-adv-body" }, Vd = { class: "km-meta-row" }, Bd = { class: "km-mono" }, Fd = { class: "km-meta-row" }, Ud = { class: "km-mono" }, Hd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, jd = { class: "km-panel-title" }, Kd = {
  key: 0,
  class: "km-dim"
}, Nd = {
  key: 1,
  class: "km-dim"
}, qd = {
  key: 0,
  class: "km-dim"
}, Wd = {
  key: 1,
  class: "km-ledger"
}, Gd = { class: "km-ledger-step" }, Zd = { class: "km-grow" }, Yd = { class: "km-chip" }, Xd = {
  key: 0,
  class: "km-ledger-msg"
}, Jd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Qd = {
  key: 0,
  class: "km-code"
}, ec = {
  key: 0,
  class: "km-running km-2p-progress"
}, tc = { class: "km-grow km-running-label" }, nc = { class: "km-dim" }, oc = {
  key: 0,
  class: "km-foot-note"
}, ic = /* @__PURE__ */ Ht({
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
    const o = e, i = wr(o, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = K(() => o.catalogItem || { full_name: o.component, component: o.component }), h = K(() => vn(p.value)), v = K(() => o.mode === "update" ? "Update module" : "Install module");
    function k(A) {
      const d = i.requirementOptions(A), J = i.requirementValue(A);
      return J && !d.some((f) => f.value === J) ? [{ label: `${J} (current)`, value: J }, ...d] : d;
    }
    function C(A) {
      return `km-req-options-${me(A).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function _(A) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(A.value_source || "")] || "";
    }
    const S = V(null), T = V(!1);
    let P;
    fo(() => clearTimeout(P)), Ge(() => i.highlightTick.value, async (A, d, J) => {
      let f = !0;
      if (J(() => {
        f = !1;
      }), i.activeSection.value !== "requirements" || (await bn(), !f)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), T.value = !0, clearTimeout(P), P = setTimeout(() => {
        T.value = !1;
      }, 1200);
    });
    function j(A) {
      return Vo[A.severity].tone;
    }
    function M(A) {
      return A === "critical" || A === "error" ? "km-dot-danger" : A === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function L(A) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${A}`;
    }
    function U(A) {
      return A === "failed" || A === "rollback_failed" ? "km-ledger-bad" : A === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const D = K(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Hn(() => {
      Yo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (A, d) => {
      const J = Le("wc-render-markdown");
      return a(), be(Nl, {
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
          r("span", Sr, [
            m(n(w), {
              icon: n(on)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", Cr, [
            r("span", Ir, c(v.value), 1),
            r("span", _r, [
              z(c(n(tn)(p.value)) + " ", 1),
              r("span", $r, c(o.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), u("div", ec, [
            m(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", tc, c(D.value), 1),
            r("span", nc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", oc, [
              m(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              z(" " + c(n(i).requirementStatusMessage.value), 1)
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
                d[79] || (d[79] = z(" Auto-fit ", -1))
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
                z("Cancel", -1)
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
                d[81] || (d[81] = z(" Skip scan ", -1))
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
                  class: se(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[82] || (d[82] = z(" Preview changes ", -1))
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
                z(" " + c(n(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          r("div", xr, [
            r("nav", Or, [
              (a(), u(Y, null, ue(l, (f) => r("button", {
                key: f.key,
                class: se(["km-2p-navitem", { active: n(i).activeSection.value === f.key }]),
                onClick: (g) => n(i).activeSection.value = f.key
              }, [
                m(n(w), {
                  icon: f.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", zr, c(f.label), 1),
                r("span", Ar, [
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
                  })) : n(i).sectionStatus.value[f.key].tone === "danger" ? (a(), u("span", Mr)) : n(i).sectionStatus.value[f.key].tone === "warn" ? (a(), u("span", Er)) : b("", !0),
                  n(i).sectionStatus.value[f.key].badge ? (a(), u("span", Tr, c(n(i).sectionStatus.value[f.key].badge), 1)) : b("", !0)
                ])
              ], 10, Lr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              Ue(r("section", Pr, [
                r("div", Rr, [
                  r("span", Dr, [
                    m(n(w), {
                      icon: n(on)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Vr, [
                    r("div", Br, [
                      r("span", Fr, c(n(tn)(p.value)), 1),
                      n(pn)(p.value) ? (a(), u("span", Ur, "app")) : b("", !0),
                      p.value.deprecated ? (a(), u("span", Hr, "deprecated")) : b("", !0)
                    ]),
                    r("div", jr, c(o.component), 1)
                  ])
                ]),
                p.value.description ? (a(), u("p", Kr, c(p.value.description), 1)) : b("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", Nr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                r("div", qr, [
                  d[23] || (d[23] = r("label", { class: "km-label" }, "Version", -1)),
                  m(Do, {
                    modelValue: n(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (f) => n(i).version.value = f),
                    items: n(i).versionOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Wr, [
                    r("button", {
                      class: se(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                      "aria-pressed": n(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (f) => n(i).versionMode.value = "pin")
                    }, [
                      m(n(w), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      z(" Pin " + c(n(i).version.value || "latest"), 1)
                    ], 10, Gr),
                    r("button", {
                      class: se(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                      "aria-pressed": n(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (f) => n(i).versionMode.value = "track")
                    }, [
                      m(n(w), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      d[22] || (d[22] = z(" Track updates ", -1))
                    ], 10, Zr)
                  ]),
                  r("p", Yr, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", Xr, [
                  r("div", Jr, [
                    m(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(n(gn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (a(), u("div", Qr, [
                    m(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : b("", !0),
                  p.value.license ? (a(), u("div", eu, [
                    m(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(n(Fn)(p.value.license)), 9, tu)
                  ])) : b("", !0),
                  p.value.type ? (a(), u("div", nu, [
                    m(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", ou, [
                    m(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", iu, [
                    m(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = r("span", null, "Size", -1)),
                    r("b", null, c(n(fn)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  p.value.update_time ? (a(), u("div", su, [
                    m(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(n(Un)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", au, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[31] || (d[31] = z(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", lu, [
                  m(J, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "overview"]
              ]),
              Ue(r("section", ru, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[32] || (d[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, ue(4, (f) => r("div", {
                    class: "km-skel km-skel-card",
                    key: f
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", uu, [
                  n(i).planCode.value ? (a(), u("span", du, c(n(i).planCode.value), 1)) : b("", !0),
                  z(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  r("div", cu, [
                    m(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    z(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", pu, "· " + c(n(fn)(n(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[34] || (d[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(Y, null, ue(n(i).planRows.value, (f) => (a(), u("div", {
                    key: f.path || f.module,
                    class: se(["km-mrow", { "km-mrow-direct": f.direct || f.module === o.component, "km-mrow-transitive": !(f.direct || f.module === o.component) }]),
                    style: Ut({ "--tree-level": f.level })
                  }, [
                    f.level > 0 ? (a(), be(n(w), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", fu)),
                    r("span", mu, c(f.direct || f.module === o.component ? "direct" : "transitive"), 1),
                    r("span", bu, c(f.module), 1),
                    f.version ? (a(), u("span", hu, c(f.version), 1)) : b("", !0),
                    f.constraint ? (a(), u("span", vu, c(f.constraint), 1)) : b("", !0),
                    d[33] || (d[33] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(Y, null, ue(n(i).badgesForNode(f), (g) => (a(), u("span", {
                      key: g.label,
                      class: se(L(g.tone))
                    }, c(g.label), 3))), 128)),
                    f.size_bytes ? (a(), u("span", gu, c(n(fn)(f.size_bytes)), 1)) : b("", !0)
                  ], 6))), 128))
                ], 64)) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "modules"]
              ]),
              Ue(r("section", yu, [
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
                  r("div", wu, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[37] || (d[37] = z(" Configuration ", -1)),
                    r("span", Su, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", Cu, [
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
                          class: se(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        z(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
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
                        d[38] || (d[38] = z(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: se(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", Iu, c(n(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", _u, c(n(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    z(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", $u, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  n(i).pendingCount.value ? (a(), u("div", xu, [
                    r("span", Ou, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    m(n(le), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (f) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[40] || (d[40] = [
                        z("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    m(n(le), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (f) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[41] || (d[41] = [
                        z("Reject all", -1)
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
                        z("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : b("", !0),
                  (a(!0), u(Y, null, ue(n(i).requirementGroups.value, (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-req-group"
                  }, [
                    r("div", Lu, [
                      m(n(w), {
                        icon: f.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", zu, c(f.module), 1),
                      f.direct ? b("", !0) : (a(), u("span", Au, "dependency"))
                    ]),
                    (a(!0), u(Y, null, ue(f.items, (g) => (a(), u("div", {
                      key: n(me)(g),
                      class: se(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": T.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      r("div", Mu, [
                        r("span", Eu, c(g.name || n(me)(g)), 1),
                        g.required || g.missing ? (a(), u("span", Tu, "required")) : b("", !0),
                        g.expected_kind ? (a(), u("span", Pu, c(g.expected_kind), 1)) : b("", !0),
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
                            d[43] || (d[43] = z(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : b("", !0)
                      ]),
                      n(i).requirementReadOnly(g) ? (a(), u("div", Bu, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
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
                          }, c($.label), 9, Vu))), 128))
                        ], 8, Du)) : b("", !0)
                      ], 64)),
                      r("div", Fu, [
                        _(g) ? (a(), u("span", Uu, [
                          m(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(_(g)), 1)
                        ])) : b("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), u("span", Hu, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", ju, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), u("span", Ku, [
                          m(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[45] || (d[45] = z(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        n(i).requirementReadOnly(g) ? (a(), u("span", Nu, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(me)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(me)(g)}`
                      }, [
                        r("div", Wu, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(me)(g)].value)), 1),
                        r("p", null, c(n(i).pendingSuggestions.value[n(me)(g)].choice_reason), 1),
                        r("div", Gu, [
                          m(n(le), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: ($) => n(i).acceptSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[46] || (d[46] = [
                              z("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          m(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).rejectSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[47] || (d[47] = [
                              z("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          m(n(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).editSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[48] || (d[48] = [
                              z("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, qu)) : b("", !0),
                      g.resolution_error ? (a(), u("div", Zu, [
                        r("span", Yu, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        z(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", Xu, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      g.description ? (a(), u("div", Ju, c(g.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", ku, [
                  m(n(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[36] || (d[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [dn, n(i).activeSection.value === "requirements"]
              ]),
              Ue(r("section", Qu, [
                r("div", ed, [
                  m(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[49] || (d[49] = z(" Security scan", -1))
                ]),
                d[64] || (d[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", td, [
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
                      d[50] || (d[50] = z(" Skip scan ", -1))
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
                      d[51] || (d[51] = z(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", nd, [
                  m(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[54] || (d[54] = z(" Security scan skipped. Install can continue without a scan result. ", -1)),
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
                      d[53] || (d[53] = z(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", od, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", id, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", sd, [
                  m(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", ad, [
                  d[56] || (d[56] = r("strong", null, "Security scan failed.", -1)),
                  z(" " + c(n(i).scan.value.error) + " ", 1),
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
                      d[55] || (d[55] = z(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", ld, [
                  m(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[58] || (d[58] = r("strong", null, "Security scan unavailable.", -1)),
                  z(" " + c(n(i).scan.value.error) + " ", 1),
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
                      d[57] || (d[57] = z(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(Y, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", rd, [
                    m(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[60] || (d[60] = r("strong", null, "The security review timed out.", -1)),
                    z(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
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
                        d[59] || (d[59] = z(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", ud, c(n(i).scan.value.summary), 1)) : b("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", dd, [
                    m(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[61] || (d[61] = z(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : b("", !0),
                  (a(!0), u(Y, null, ue(n(i).scan.value.modules.filter((f) => f.outcomeCode !== "TIMEOUT"), (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", cd, [
                      r("span", {
                        class: se(["km-dot", M(f.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", pd, [
                        z(c(f.module), 1),
                        f.version ? (a(), u(Y, { key: 0 }, [
                          z("@" + c(f.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[62] || (d[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", fd, c(f.status), 1)
                    ]),
                    f.summary ? (a(), u("p", md, c(f.summary), 1)) : b("", !0),
                    (a(!0), u(Y, null, ue(f.findings, (g) => (a(), u("div", {
                      key: g.id,
                      class: se(["km-finding", `km-sev-${j(g)}`])
                    }, [
                      m(n(w), {
                        icon: n(Vo)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", bd, [
                        r("div", hd, [
                          r("span", vd, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", gd, c(g.detail), 1)) : b("", !0),
                        g.location ? (a(), u("div", yd, c(g.location), 1)) : b("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: se(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: ($) => n(i).acknowledge(g)
                        }, [
                          m(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          z(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, kd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    f.findings.length ? b("", !0) : (a(), u("p", wd, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Sd, [
                    Ue(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[14] || (d[14] = (f) => n(i).criticalConfirmed.value = f)
                    }, null, 512), [
                      [Fi, n(i).criticalConfirmed.value]
                    ]),
                    d[63] || (d[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64))
              ], 512), [
                [dn, n(i).activeSection.value === "scan"]
              ]),
              Ue(r("section", Cd, [
                r("div", Id, [
                  m(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[65] || (d[65] = z(" Review & install", -1))
                ]),
                r("div", _d, [
                  r("div", $d, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).moduleCount.value), 1),
                    d[66] || (d[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", xd, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[67] || (d[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", Od, [
                    m(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).migrations.value.length), 1),
                    d[68] || (d[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", Ld, [
                    m(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scan.value.findings.length), 1),
                    d[69] || (d[69] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", zd, [
                  d[72] || (d[72] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  m(Do, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[15] || (d[15] = (f) => n(i).migrationPolicy.value = f),
                    items: n(i).migrationOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Ad, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  n(i).migrations.value.length ? (a(), u("div", Md, [
                    (a(!0), u(Y, null, ue(n(i).migrations.value, (f) => (a(), u("div", {
                      key: f.id,
                      class: "km-mig-row"
                    }, [
                      m(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", Ed, c(f.id), 1),
                      d[70] || (d[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Td, c(f.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  r("p", Pd, [
                    m(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[71] || (d[71] = z(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Rd, [
                  d[75] || (d[75] = r("summary", null, "Advanced", -1)),
                  r("div", Dd, [
                    r("div", Vd, [
                      d[73] || (d[73] = r("span", null, "Installs as", -1)),
                      r("b", Bd, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", Fd, [
                      d[74] || (d[74] = r("span", null, "Version", -1)),
                      r("b", Ud, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", Hd, [
                  r("div", jd, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[76] || (d[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", Kd, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", Nd, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[77] || (d[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", qd, c(n(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", Wd, [
                  d[78] || (d[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, ue(n(i).resultExecution.value, (f, g) => (a(), u("div", {
                    key: `${f.step}-${g}`,
                    class: se(["km-ledger-row", U(f.status)])
                  }, [
                    r("span", Gd, c(g + 1), 1),
                    r("span", Zd, c(n(i).executionStepLabel(f)), 1),
                    r("span", Yd, c(f.status), 1),
                    f.message ? (a(), u("span", Xd, c(f.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                n(i).resultError.value ? (a(), u("div", Jd, [
                  n(i).resultCode.value ? (a(), u("span", Qd, c(n(i).resultCode.value), 1)) : b("", !0),
                  z(c(n(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), sc = { class: "d-hero" }, ac = { class: "d-hero-icon" }, lc = { class: "km-grow km-min0" }, rc = { class: "km-row-wrap" }, uc = { class: "d-hero-name" }, dc = { class: "d-ver" }, cc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, pc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, fc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, mc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, bc = { class: "d-hero-org" }, hc = {
  key: 0,
  class: "d-hero-desc"
}, vc = { class: "d-hero-actions" }, gc = ["href"], yc = ["href"], kc = { class: "d-grid" }, wc = { class: "d-side" }, Sc = { class: "d-block" }, Cc = { class: "d-row" }, Ic = { class: "d-row-v" }, _c = {
  key: 0,
  class: "d-row"
}, $c = { class: "d-row-v" }, xc = {
  key: 1,
  class: "d-row"
}, Oc = ["title"], Lc = {
  key: 2,
  class: "d-row"
}, zc = { class: "d-row-v" }, Ac = {
  key: 3,
  class: "d-row"
}, Mc = {
  key: 4,
  class: "d-row"
}, Ec = { class: "d-row-v" }, Tc = {
  key: 5,
  class: "d-row"
}, Pc = { class: "d-row-v" }, Rc = {
  key: 6,
  class: "d-row"
}, Dc = { class: "d-row-v" }, Vc = {
  key: 0,
  class: "d-block"
}, Bc = { class: "km-pills" }, Fc = {
  key: 1,
  class: "d-block"
}, Uc = { class: "km-dep-list" }, Hc = { class: "km-trunc" }, jc = { class: "km-dim" }, Kc = {
  key: 2,
  class: "d-block"
}, Nc = { class: "km-pills" }, qc = { class: "d-main" }, Wc = { class: "d-tabs" }, Gc = ["disabled"], Zc = {
  key: 0,
  class: "km-dim"
}, Yc = { class: "d-tab-body" }, Xc = {
  key: 0,
  class: "km-loading"
}, Jc = {
  key: 0,
  class: "d-empty"
}, Qc = {
  key: 1,
  class: "rm"
}, ep = {
  key: 2,
  class: "km-stack-lg"
}, tp = { key: 0 }, np = { class: "d-block-title d-accent" }, op = { class: "km-dim" }, ip = { class: "km-2col" }, sp = { class: "d-field-i" }, ap = { class: "km-grow km-min0" }, lp = { class: "d-cfg-name" }, rp = {
  key: 0,
  class: "d-cfg-desc"
}, up = { key: 1 }, dp = { class: "d-block-title" }, cp = { class: "km-2col" }, pp = { class: "d-field-i d-field-i-req" }, fp = { class: "km-grow km-min0" }, mp = { class: "d-cfg-name" }, bp = {
  key: 0,
  class: "d-cfg-desc"
}, hp = { class: "d-field-i d-field-i-req" }, vp = { class: "km-grow km-min0" }, gp = { class: "d-cfg-name" }, yp = {
  key: 0,
  class: "d-cfg-desc"
}, kp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, wp = { class: "d-block-title" }, Sp = { key: 0 }, Cp = { class: "d-sub" }, Ip = { class: "km-pills" }, _p = {
  key: 1,
  class: "km-muted"
}, $p = {
  key: 1,
  class: "km-muted"
}, xp = {
  key: 2,
  class: "km-stack"
}, Op = { class: "km-group-head" }, Lp = { class: "km-dim" }, zp = { class: "km-2col" }, Ap = { class: "d-entry-name" }, Mp = { class: "d-entry-id" }, Ep = {
  key: 0,
  class: "km-muted"
}, Tp = {
  key: 1,
  class: "d-vers"
}, Pp = { class: "d-ver-tag" }, Rp = {
  key: 0,
  class: "km-dim"
}, Dp = {
  key: 1,
  class: "km-dim km-inline"
}, Vp = {
  key: 2,
  class: "km-dim"
}, Bp = /* @__PURE__ */ Ht({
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
      detailTab: T,
      detailReadme: P,
      detailLoading: j,
      detailVersions: M,
      envVars: L,
      requirements: U,
      entryIcon: D,
      entryName: A,
      entryDesc: d,
      detailGroups: J
    } = t.page, f = K(() => t.page.selected.value);
    return (g, $) => {
      const fe = Le("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ut({ "--accent": n(o) ? n(vn)(n(o)) : "var(--p-primary-color)" })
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
          $[4] || ($[4] = z(" Back to modules ", -1))
        ]),
        r("header", sc, [
          r("div", ac, [
            m(n(w), {
              icon: n(o) ? n(on)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", lc, [
            r("div", rc, [
              r("h2", uc, c(f.value.label), 1),
              r("span", dc, c(f.value.version || "—"), 1),
              n(pn)(n(o)) ? (a(), u("span", cc, "app")) : b("", !0),
              f.value.installed ? (a(), u("span", pc, "installed")) : b("", !0),
              n(s) ? (a(), u("span", fc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                $[5] || ($[5] = z(" private", -1))
              ])) : b("", !0),
              n(o)?.deprecated ? (a(), u("span", mc, "deprecated")) : b("", !0)
            ]),
            r("div", bc, c(f.value.component), 1),
            f.value.description ? (a(), u("p", hc, c(f.value.description), 1)) : b("", !0),
            r("div", vc, [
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
                    $[6] || ($[6] = z(" Update ", -1))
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
                    $[7] || ($[7] = z(" Update ", -1))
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
                    $[8] || ($[8] = z(" Uninstall ", -1))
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
                    $[9] || ($[9] = z(" Uninstall ", -1))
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
                  $[10] || ($[10] = z(" Install ", -1))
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
                $[11] || ($[11] = z(" Repository", -1))
              ], 8, gc)) : b("", !0),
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
                $[12] || ($[12] = z(" Homepage", -1))
              ], 8, yc)) : b("", !0)
            ])
          ])
        ]),
        r("div", kc, [
          r("aside", wc, [
            r("section", Sc, [
              r("div", Cc, [
                m(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[13] || ($[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", Ic, c(n(gn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", _c, [
                m(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[14] || ($[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", $c, c(n(o).favorites_count), 1)
              ])) : b("", !0),
              n(o)?.license ? (a(), u("div", xc, [
                m(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[15] || ($[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Fn)(n(o).license)), 9, Oc)
              ])) : b("", !0),
              n(o)?.type ? (a(), u("div", Lc, [
                m(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[16] || ($[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", zc, c(n(o).type), 1)
              ])) : b("", !0),
              n(s) ? (a(), u("div", Ac, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[17] || ($[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                $[18] || ($[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : b("", !0),
              n(o)?.update_time ? (a(), u("div", Mc, [
                m(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", Ec, c(n(Un)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : b("", !0),
              n(S)?.entry_count ? (a(), u("div", Tc, [
                m(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Pc, c(n(S).entry_count), 1)
              ])) : b("", !0),
              n(S)?.size_bytes ? (a(), u("div", Rc, [
                m(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Dc, c(n(fn)(n(S).size_bytes)), 1)
              ])) : b("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", Vc, [
              $[22] || ($[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Bc, [
                (a(!0), u(Y, null, ue(n(o).keywords, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", Fc, [
              $[23] || ($[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Uc, [
                (a(!0), u(Y, null, ue(n(S).dependencies, (H, Q) => (a(), u("div", {
                  key: Q,
                  class: "km-dep"
                }, [
                  r("span", Hc, c(H.org) + "/" + c(H.name), 1),
                  r("span", jc, c(H.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", Kc, [
              $[24] || ($[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", Nc, [
                (a(!0), u(Y, null, ue(n(S).lua_modules, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0)
          ]),
          r("main", qc, [
            r("div", Wc, [
              r("button", {
                class: se(["d-tab", { active: n(T) === "readme" }]),
                disabled: !n(P) && !n(j),
                onClick: $[1] || ($[1] = (H) => T.value = "readme")
              }, "Readme", 10, Gc),
              r("button", {
                class: se(["d-tab", { active: n(T) === "overview" }]),
                onClick: $[2] || ($[2] = (H) => T.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: se(["d-tab", { active: n(T) === "versions" }]),
                onClick: $[3] || ($[3] = (H) => T.value = "versions")
              }, [
                $[25] || ($[25] = z("Versions ", -1)),
                n(M).length ? (a(), u("span", Zc, c(n(M).length), 1)) : b("", !0)
              ], 2)
            ]),
            r("div", Yc, [
              n(j) ? (a(), u("div", Xc, [
                m(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                $[26] || ($[26] = z(" Loading… ", -1))
              ])) : n(T) === "readme" ? (a(), u(Y, { key: 1 }, [
                n(P) ? (a(), u("article", Qc, [
                  m(fe, { source: n(P) }, null, 8, ["source"])
                ])) : (a(), u("div", Jc, [
                  m(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  $[27] || ($[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(T) === "overview" ? (a(), u("div", ep, [
                n(L).length ? (a(), u("section", tp, [
                  r("div", np, [
                    m(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[28] || ($[28] = z(" Environment ", -1)),
                    r("span", op, c(n(L).length), 1)
                  ]),
                  $[29] || ($[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", ip, [
                    (a(!0), u(Y, null, ue(n(L), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", sp, [
                        m(n(w), {
                          icon: n(D)(H, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", ap, [
                        r("span", lp, c(n(A)(H)), 1),
                        n(d)(H) ? (a(), u("span", rp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                n(U).length || (n(S)?.requirements || []).length ? (a(), u("section", up, [
                  r("div", dp, [
                    m(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[30] || ($[30] = z(" Requires", -1))
                  ]),
                  $[31] || ($[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", cp, [
                    n(U).length ? (a(!0), u(Y, { key: 0 }, ue(n(U), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", pp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", fp, [
                        r("span", mp, c(n(A)(H)), 1),
                        n(d)(H) ? (a(), u("span", bp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, ue(n(S).requirements, (H, Q) => (a(), u("div", {
                      key: Q,
                      class: "d-field d-field-req"
                    }, [
                      r("span", hp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", vp, [
                        r("span", gp, c(H.name), 1),
                        H.description ? (a(), u("span", yp, c(H.description), 1)) : b("", !0),
                        H.default ? (a(), u("span", kp, "default: " + c(H.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                r("section", null, [
                  r("div", wp, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    $[32] || ($[32] = z(" Provides", -1))
                  ]),
                  f.value.installed ? n(J).length ? (a(), u("div", xp, [
                    (a(!0), u(Y, null, ue(n(J), (H) => (a(), u("div", {
                      key: H.key
                    }, [
                      r("div", Op, [
                        m(n(w), {
                          icon: H.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        z(" " + c(H.label) + " ", 1),
                        r("span", Lp, c(H.items.length), 1)
                      ]),
                      r("div", zp, [
                        (a(!0), u(Y, null, ue(H.items, (Q) => (a(), u("div", {
                          key: Q.id,
                          class: "d-entry"
                        }, [
                          r("div", Ap, c(Q.meta && Q.meta.title || n(A)(Q)), 1),
                          r("div", Mp, c(Q.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", $p, "No registry entries.")) : (a(), u("div", Sp, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      r("p", Cp, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", Ip, [
                        (a(!0), u(Y, null, ue(n(S).entry_kinds, (H) => (a(), u("span", {
                          key: H,
                          class: "provides-pill"
                        }, c(H), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", _p, [...$[33] || ($[33] = [
                      z("See the ", -1),
                      r("strong", null, "Readme", -1),
                      z(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                n(M).length ? (a(), u("div", Tp, [
                  (a(!0), u(Y, null, ue(n(M), (H) => (a(), u("div", {
                    key: H.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Pp, c(H.version), 1),
                    H.create_time ? (a(), u("span", Rp, c(n(Un)(H.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    $[34] || ($[34] = r("span", { class: "km-grow" }, null, -1)),
                    H.download_count ? (a(), u("span", Dp, [
                      m(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      z(" " + c(n(gn)(H.download_count)), 1)
                    ])) : b("", !0),
                    H.size_bytes ? (a(), u("span", Vp, c(n(fn)(H.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Ep, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Fp = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Up = { class: "km-first-boot-title" }, Hp = {
  key: 0,
  class: "km-first-boot-msg"
}, jp = { class: "km-first-boot-list" }, Kp = { class: "km-first-boot-name" }, Np = { class: "km-first-boot-state" }, qp = {
  key: 0,
  class: "km-first-boot-msg"
}, Wp = {
  key: 1,
  class: "km-first-boot-msg"
}, Gp = {
  key: 2,
  class: "km-first-boot-msg"
}, Zp = {
  key: 3,
  class: "km-first-boot-msg"
}, Fo = 3e3, Yp = /* @__PURE__ */ Ht({
  __name: "FirstBootStatus",
  setup(e) {
    const t = mo(jn), o = V(null);
    let s, i = !1, l = !1, p = Fo;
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
        C.configured && C.status !== "completed" && !_ ? (l = !0, p = C.status === "failed" ? Math.min(3e4, p * 2) : Fo, s = setTimeout(k, p)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(k, p), p = Math.min(3e4, p * 2);
      }
    }
    return Hn(k), po(() => {
      i = !0, s && clearTimeout(s);
    }), (C, _) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", Fp, [
      r("p", Up, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", Hp, c(o.value.message), 1)) : b("", !0),
      r("ul", jp, [
        (a(!0), u(Y, null, ue(o.value.modules, (S) => (a(), u("li", {
          key: S.component,
          class: "km-first-boot-item"
        }, [
          m(n(w), {
            icon: h[S.status],
            class: se(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", Kp, c(S.component), 1),
          r("span", Np, c(v[S.status]), 1),
          S.message ? (a(), u("span", qp, c(S.message), 1)) : b("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", Wp, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", Gp, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", Zp, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
    ])) : b("", !0);
  }
}), Xp = { class: "km" }, Jp = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, Qp = {
  key: 2,
  class: "km-denied"
}, ef = { class: "km-denied-box" }, tf = {
  key: 3,
  class: "km-scroll"
}, nf = {
  key: 1,
  class: "km-list"
}, of = { class: "km-sec-bar km-sec-bar-toolbar" }, sf = { class: "km-controls" }, af = {
  key: 0,
  class: "km-btn-count"
}, lf = { class: "km-hub-auth-panel" }, rf = { class: "km-hub-auth-row" }, uf = {
  key: 0,
  class: "km-hub-auth-meta"
}, df = {
  key: 1,
  class: "km-hub-auth-meta"
}, cf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, pf = { class: "km-hub-auth-org-name" }, ff = {
  key: 0,
  class: "km-hub-auth-org-role"
}, mf = { class: "km-hub-auth-hint" }, bf = ["href"], hf = { class: "km-hub-auth-actions" }, vf = {
  key: 0,
  class: "km-msg km-msg-err"
}, gf = {
  key: 1,
  class: "km-msg"
}, yf = {
  key: 2,
  class: "km-msg km-msg-err"
}, kf = {
  key: 3,
  class: "km-loading km-center"
}, wf = { key: 0 }, Sf = { class: "hub-section-head" }, Cf = { class: "feat-grid" }, If = ["onClick"], _f = { class: "feat-icon" }, $f = { class: "feat-body" }, xf = { class: "km-row-wrap" }, Of = { class: "feat-name" }, Lf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, zf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Af = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Mf = { class: "feat-org" }, Ef = {
  key: 0,
  class: "feat-desc"
}, Tf = { class: "feat-meta" }, Pf = { class: "meta-pill" }, Rf = { class: "meta-pill" }, Df = ["title"], Vf = { class: "hub-section-head" }, Bf = { class: "hub-section-title" }, Ff = { class: "hub-section-sub" }, Uf = { class: "mod-grid" }, Hf = ["onClick"], jf = { class: "mod-icon" }, Kf = { class: "mod-body" }, Nf = { class: "km-row-wrap" }, qf = { class: "mod-name" }, Wf = { class: "mod-version" }, Gf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Zf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Yf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Xf = { class: "mod-org" }, Jf = {
  key: 0,
  class: "mod-desc"
}, Qf = { class: "mod-foot" }, em = { class: "foot-stat" }, tm = {
  key: 0,
  class: "foot-stat"
}, nm = ["title"], om = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, im = {
  key: 5,
  class: "km-empty"
}, sm = { class: "km-muted" }, am = { class: "km-mono" }, lm = {
  key: 6,
  class: "km-empty"
}, rm = {
  key: 7,
  class: "km-empty"
}, um = { class: "km-muted" }, dm = { class: "km-mono" }, cm = {
  key: 0,
  class: "km-installed"
}, pm = ["aria-expanded"], fm = { class: "km-sub" }, mm = {
  key: 0,
  class: "km-update-count"
}, bm = {
  key: 1,
  class: "km-update-count"
}, hm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, vm = {
  key: 1,
  class: "inst-toolbar"
}, gm = {
  key: 2,
  class: "inst-list"
}, ym = ["onClick"], km = { class: "inst-icon" }, wm = { class: "km-grow km-min0" }, Sm = { class: "km-row-tight" }, Cm = { class: "inst-name" }, Im = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, _m = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, $m = {
  key: 2,
  class: "km-chip"
}, xm = ["title"], Om = { class: "inst-id" }, Lm = {
  key: 0,
  class: "km-dim"
}, zm = {
  key: 0,
  class: "inst-update-msg"
}, Am = { class: "inst-ver" }, Mm = { class: "inst-migs" }, Em = { class: "inst-actions" }, Tm = ["disabled", "aria-label", "onClick"], Pm = ["disabled", "aria-label", "onClick"], Rm = ["title", "aria-label"], Dm = ["aria-label", "onClick"], Vm = ["title", "aria-label"], Bm = {
  key: 3,
  class: "km-empty inst-empty"
}, Fm = { class: "km-modal-body" }, Um = { class: "km-uninstall-target" }, Hm = { class: "km-mono" }, jm = { class: "km-dim" }, Km = {
  key: 0,
  class: "km-msg km-msg-err"
}, Nm = {
  key: 0,
  class: "km-code"
}, qm = {
  key: 1,
  class: "km-mt"
}, Wm = {
  key: 1,
  class: "km-msg km-msg-info"
}, Gm = {
  key: 2,
  class: "km-running"
}, Zm = {
  key: 3,
  class: "km-uninstall-preview"
}, Ym = {
  key: 0,
  class: "km-msg"
}, Xm = {
  key: 1,
  class: "km-preview-block"
}, Jm = { class: "km-mono" }, Qm = { class: "km-dim" }, eb = {
  key: 2,
  class: "km-preview-block"
}, tb = { class: "km-mono" }, nb = { class: "km-dim" }, ob = {
  key: 3,
  class: "km-preview-block"
}, ib = { class: "km-mono" }, sb = { class: "km-dim" }, ab = {
  key: 4,
  class: "km-ledger"
}, lb = { class: "km-ledger-step" }, rb = { class: "km-grow" }, ub = { class: "km-chip" }, db = {
  key: 0,
  class: "km-ledger-msg"
}, cb = {
  key: 5,
  class: "km-running"
}, pb = { class: "km-grow km-running-label" }, fb = { class: "km-dim" }, mb = /* @__PURE__ */ Ht({
  __name: "modules",
  setup(e) {
    const t = jl(), {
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
      hubError: T,
      hubOrgs: P,
      hubIdentity: j,
      hubTokenStored: M,
      hubTokenExpired: L,
      hubTokenIcon: U,
      hubTokenButtonLabel: D,
      hubExpiry: A,
      saveHubToken: d,
      clearHubToken: J,
      selected: f,
      selectedModule: g,
      detailReadme: $,
      detailLoading: fe,
      detailTab: H,
      detailVersions: Q,
      envVars: q,
      requirements: Z,
      detailGroups: O,
      versionMeta: R,
      selectedCanUpdate: W,
      selectedUpdateDisabledReason: te,
      selectedCanUninstall: oe,
      selectedIsPrivate: ne,
      selectedUninstallBlockedReason: ce,
      entryName: _e,
      entryDesc: ot,
      entryIcon: it,
      openDetail: He,
      closeDetail: jt,
      detailInstall: Et,
      detailUpdate: Re,
      detailUninstall: Kt,
      installed: bt,
      installedFilter: je,
      installedKindFilter: ht,
      installedTotal: Ze,
      updateScanLoading: Ye,
      updateAllRunning: Ke,
      availableUpdates: Ne,
      installedLoading: $e,
      installedError: Xe,
      installedOpen: Je,
      catalog: vt,
      catalogLoading: st,
      catalogError: I,
      catalogInstalledTotal: E,
      visibleCatalogInstalled: B,
      browseFilter: X,
      sortBy: ie,
      availableItems: de,
      featured: pe,
      sortedItems: De,
      visibleInstalled: ze,
      catalogItemFor: Ve,
      installedAccent: gt,
      installedIcon: yt,
      installedIsRoot: Be,
      installedIsPrivate: he,
      installedRole: kt,
      installedUsedBy: at,
      installedCanUpdate: ke,
      installedUpdateDisabledReason: Ee,
      installedCanUninstall: wt,
      installedUninstallDisabledReason: Tt,
      installedMigrationSummary: Nt,
      updateInfoForDep: Qe,
      updateStatusLabel: an,
      updateStatusIcon: Pt,
      updateStatusBusy: xt,
      scanInstalledUpdates: Fe,
      updateInstalledDependency: qe,
      updateAllAvailable: St,
      refreshAll: Ct,
      installTarget: Ie,
      closeInstallDialog: lt,
      onInstallChanged: ln,
      openUpdateDialog: Ot,
      uninstallDialogOpen: rt,
      uninstallDep: ut,
      uninstallPolicy: et,
      uninstallRunning: we,
      uninstallPreviewLoading: tt,
      uninstallPreview: ye,
      uninstallExecution: qt,
      uninstallCode: xe,
      uninstallError: Wt,
      uninstallRequiredBy: Rt,
      uninstallBlockedReason: Lt,
      uninstallActionBlockedReason: Se,
      uninstallPhase: Dt,
      uninstallElapsedSec: Vt,
      openUninstallDialog: Gt,
      previewUninstall: It,
      executionStepLabel: Zt,
      runUninstall: zt
    } = t, _t = V(null);
    return (Oe, x) => (a(), u("div", Xp, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: se(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : b("", !0),
      n(l) ? (a(), u("div", Jp, [
        m(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = z(" Loading modules… ", -1))
      ])) : n(p) ? (a(), u("div", Qp, [
        r("div", ef, [
          m(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", tf, [
        n(f) ? (a(), be(Bp, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", nf, [
          m(Yp),
          r("section", null, [
            r("div", of, [
              r("div", sf, [
                m(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n($e) || n(st),
                  onClick: n(Ct)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n($e) || n(st) ? "tabler:loader-2" : "tabler:refresh",
                      class: se(["km-i", (n($e) || n(st)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = z(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Ye) || n(Ke) || n($e) || n(Ze) === 0,
                  onClick: n(Fe)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ye) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: se(["km-i", n(Ye) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = z(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(le), {
                  size: "small",
                  disabled: n(Ke) || n(Ye) || n(Ne).length === 0,
                  onClick: n(St)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ke) ? "tabler:loader-2" : "tabler:download",
                      class: se(["km-i", n(Ke) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = z(" Update all ", -1)),
                    n(Ne).length ? (a(), u("span", af, c(n(Ne).length), 1)) : b("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Ue(r("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (y) => At(X) ? X.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [zn, n(X)]
                ]),
                m(n(An), {
                  modelValue: n(ie),
                  "onUpdate:modelValue": x[1] || (x[1] = (y) => At(ie) ? ie.value = y : null),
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
                  ref: _t,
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
                        icon: n(U),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      z(" " + c(n(D)) + " ", 1),
                      m(n(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  m(pi, {
                    open: n(_),
                    "onUpdate:open": x[5] || (x[5] = (y) => At(_) ? _.value = y : null),
                    anchor: _t.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      r("div", lf, [
                        x[21] || (x[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(M) ? (a(), u("div", {
                          key: 0,
                          class: se(["km-hub-auth-active", n(L) && "is-expired"])
                        }, [
                          r("div", rf, [
                            m(n(w), {
                              icon: n(L) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: se(["km-i-sm", n(L) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              z(c(n(L) ? "Token expired" : "Token active"), 1),
                              n(j) ? (a(), u(Y, { key: 0 }, [
                                x[18] || (x[18] = z(" — ", -1)),
                                r("strong", null, c(n(j)), 1)
                              ], 64)) : b("", !0)
                            ])
                          ]),
                          n(k)?.registry ? (a(), u("div", uf, c(n(k).registry), 1)) : b("", !0),
                          n(A) ? (a(), u("div", df, "Expires " + c(n(A)), 1)) : b("", !0),
                          n(P).length ? (a(), u("div", cf, [
                            x[19] || (x[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Y, null, ue(n(P), (y) => (a(), u("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              m(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", pf, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", ff, c(y.role), 1)) : b("", !0)
                            ]))), 128))
                          ])) : b("", !0)
                        ], 2)) : b("", !0),
                        r("p", mf, [
                          z(c(n(M) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(M) ? (a(), u(Y, { key: 0 }, [
                            z("create a new one")
                          ], 64)) : b("", !0),
                          r("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(M) ? "↗" : "Create one →"), 9, bf)
                        ]),
                        Ue(r("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (y) => At(C) ? C.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Ui(
                            //@ts-ignore
                            (...y) => n(d) && n(d)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [zn, n(C)]
                        ]),
                        r("div", hf, [
                          m(n(le), {
                            size: "small",
                            disabled: n(S),
                            onClick: n(d)
                          }, {
                            default: ee(() => [
                              m(n(w), {
                                icon: n(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: se(["km-i", n(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              z(" " + c(n(S) ? "Saving…" : n(M) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(M) ? (a(), be(n(le), {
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
                              x[20] || (x[20] = z(" Clear ", -1))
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
            n(T) ? (a(), u("div", vf, c(n(T)), 1)) : b("", !0),
            !n(v) && n(L) ? (a(), u("div", gf, "Your Wippy Hub token is expired.")) : b("", !0),
            n(I) ? (a(), u("div", yf, c(n(I)), 1)) : b("", !0),
            n(st) || n($e) ? (a(), u("div", kf, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[22] || (x[22] = z(" Loading modules… ", -1))
            ])) : n(de).length > 0 ? (a(), u(Y, { key: 4 }, [
              n(pe).length ? (a(), u("div", wf, [
                r("div", Sf, [
                  m(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[23] || (x[23] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[24] || (x[24] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", Cf, [
                  (a(!0), u(Y, null, ue(n(pe), (y) => (a(), u("button", {
                    key: "f" + n(Bn)(y),
                    class: "feat-card",
                    style: Ut({ "--accent": n(vn)(y) }),
                    onClick: (We) => n(He)(y)
                  }, [
                    x[26] || (x[26] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", _f, [
                      m(n(w), {
                        icon: n(on)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", $f, [
                      r("span", xf, [
                        r("span", Of, c(n(tn)(y)), 1),
                        n(pn)(y) ? (a(), u("span", Lf, "app")) : b("", !0),
                        n(hn)(y) ? (a(), u("span", zf, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[25] || (x[25] = z(" private", -1))
                        ])) : b("", !0),
                        y.deprecated ? (a(), u("span", Af, "deprecated")) : b("", !0)
                      ]),
                      r("span", Mf, c(n(Pn)(y)), 1),
                      y.description ? (a(), u("span", Ef, c(y.description), 1)) : b("", !0),
                      r("span", Tf, [
                        r("span", Pf, [
                          m(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(y.latest_version || "?"), 1)
                        ]),
                        r("span", Rf, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(n(gn)(y.total_downloads)), 1)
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
                          z(" " + c(n(Fn)(y.license)), 1)
                        ], 8, Df)) : b("", !0)
                      ])
                    ])
                  ], 12, If))), 128))
                ])
              ])) : b("", !0),
              r("div", {
                class: se(n(pe).length ? "km-mt-sm" : "")
              }, [
                r("div", Vf, [
                  m(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Bf, c(n(pe).length ? "All modules" : "Available"), 1),
                  r("span", Ff, c(n(de).length) + " available", 1)
                ]),
                r("div", Uf, [
                  (a(!0), u(Y, null, ue(n(De), (y) => (a(), u("button", {
                    key: n(Bn)(y),
                    class: "mod-card",
                    style: Ut({ "--accent": n(vn)(y) }),
                    onClick: (We) => n(He)(y)
                  }, [
                    r("span", jf, [
                      m(n(w), {
                        icon: n(on)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Kf, [
                      r("span", Nf, [
                        r("span", qf, c(n(tn)(y)), 1),
                        r("span", Wf, c(y.latest_version || "—"), 1),
                        n(pn)(y) ? (a(), u("span", Gf, "app")) : b("", !0),
                        n(hn)(y) ? (a(), u("span", Zf, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[27] || (x[27] = z(" private", -1))
                        ])) : b("", !0),
                        y.deprecated ? (a(), u("span", Yf, "deprecated")) : b("", !0)
                      ]),
                      r("span", Xf, c(n(Pn)(y)), 1),
                      y.description ? (a(), u("span", Jf, c(y.description), 1)) : b("", !0),
                      r("span", Qf, [
                        r("span", em, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(n(gn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", tm, [
                          m(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(y.favorites_count), 1)
                        ])) : b("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(n(Fn)(y.license)), 9, nm)) : b("", !0),
                        y.update_time ? (a(), u("span", om, c(n(Un)(y.update_time, { maxUnit: "year" })), 1)) : b("", !0)
                      ])
                    ])
                  ], 12, Hf))), 128))
                ])
              ], 2)
            ], 64)) : !n(I) && n(vt).length === 0 ? (a(), u("div", im, [
              m(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", sm, [
                x[28] || (x[28] = z(" No modules tagged ", -1)),
                r("code", am, c(n(o)), 1),
                x[29] || (x[29] = z(" are published yet. ", -1))
              ])
            ])) : !n(I) && n(X) ? (a(), u("div", lm, [...x[30] || (x[30] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(I) ? b("", !0) : (a(), u("div", rm, [
              m(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", um, [
                x[31] || (x[31] = z(" All ", -1)),
                r("code", dm, c(n(o)), 1),
                x[32] || (x[32] = z(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(bt).length > 0 || n(Xe) ? (a(), u("section", cm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": n(Je),
              onClick: x[6] || (x[6] = (y) => Je.value = !n(Je))
            }, [
              m(n(w), {
                icon: n(Je) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[33] || (x[33] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", fm, [
                z(c(n(ze).length), 1),
                n(ze).length !== n(Ze) ? (a(), u(Y, { key: 0 }, [
                  z(" of " + c(n(Ze)), 1)
                ], 64)) : b("", !0),
                z(" module" + c(n(ze).length === 1 ? "" : "s"), 1)
              ]),
              n(E) > 0 && n(E) !== n(Ze) ? (a(), u("span", mm, c(n(B)) + " of " + c(n(E)) + " hub module" + c(n(E) === 1 ? "" : "s"), 1)) : b("", !0),
              n(Ne).length ? (a(), u("span", bm, c(n(Ne).length) + " update" + c(n(Ne).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, pm),
            n(Je) ? (a(), u(Y, { key: 0 }, [
              n(Xe) ? (a(), u("div", hm, c(n(Xe)), 1)) : b("", !0),
              n(bt).length > 0 ? (a(), u("div", vm, [
                Ue(r("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (y) => At(je) ? je.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [zn, n(je)]
                ]),
                m(n(An), {
                  modelValue: n(ht),
                  "onUpdate:modelValue": x[8] || (x[8] = (y) => At(ht) ? ht.value = y : null),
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
              n(ze).length > 0 ? (a(), u("div", gm, [
                (a(!0), u(Y, null, ue(n(ze), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Ut({ "--accent": n(gt)(y) }),
                  onClick: (We) => n(He)(y)
                }, [
                  x[35] || (x[35] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", km, [
                    m(n(w), {
                      icon: n(yt)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", wm, [
                    r("div", Sm, [
                      r("span", Cm, c(y.component), 1),
                      n(pn)(n(Ve)(y.component)) ? (a(), u("span", Im, "app")) : b("", !0),
                      r("span", {
                        class: se(n(Be)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(kt)(y)), 3),
                      n(he)(y) ? (a(), u("span", _m, [
                        m(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[34] || (x[34] = z(" private", -1))
                      ])) : b("", !0),
                      y.source ? (a(), u("span", $m, c(y.source), 1)) : b("", !0),
                      n(Qe)(y) && n(Qe)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: se(["inst-update", n(Qe)(y)?.status]),
                        title: n(Qe)(y)?.message || ""
                      }, [
                        m(n(w), {
                          icon: n(Pt)(y),
                          class: se(["km-i-xs", n(xt)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        z(" " + c(n(an)(y)), 1)
                      ], 10, xm)) : b("", !0)
                    ]),
                    r("div", Om, [
                      z(c(y.id) + " ", 1),
                      n(at)(y) ? (a(), u("span", Lm, " · " + c(n(at)(y)), 1)) : b("", !0)
                    ]),
                    n(Qe)(y)?.message ? (a(), u("div", zm, c(n(Qe)(y)?.message), 1)) : b("", !0)
                  ]),
                  r("span", Am, c(n(ft)(y)), 1),
                  r("span", Mm, c(n(Nt)(y)), 1),
                  r("div", Em, [
                    n(Qe)(y)?.status === "available" || n(xt)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: n(xt)(y) || n(Ke),
                      "aria-label": `Update ${y.component}`,
                      onClick: Ln((We) => n(qe)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: n(Pt)(y),
                        class: se(["km-i", n(xt)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Tm)) : n(ke)(y) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Ke),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: Ln((We) => n(Ot)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Pm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Ee)(y),
                      "aria-label": `Cannot update ${y.component}: ${n(Ee)(y)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Rm)),
                    n(wt)(y) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: Ln((We) => n(Gt)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Dm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Tt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${n(Tt)(y)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Vm))
                  ]),
                  m(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, ym))), 128))
              ])) : n(bt).length > 0 ? (a(), u("div", Bm, [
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
      n(Ie) ? (a(), be(ic, {
        key: 4,
        open: !0,
        mode: n(Ie).mode,
        component: n(Ie).component,
        version: n(Ie).version,
        "current-id": n(Ie).currentId,
        "catalog-item": n(Ie).catalogItem,
        "installed-dep": n(Ie).installedDep,
        onClose: n(lt),
        onChanged: n(ln)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      m(n(ti), {
        visible: n(rt),
        "onUpdate:visible": x[11] || (x[11] = (y) => At(rt) ? rt.value = y : null),
        modal: "",
        closable: !n(we),
        "dismissable-mask": !n(we),
        "close-on-escape": !n(we),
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
            disabled: n(we),
            onClick: x[10] || (x[10] = (y) => rt.value = !1)
          }, {
            default: ee(() => [...x[50] || (x[50] = [
              z("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          m(n(le), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(we) || n(tt),
            onClick: n(It)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(tt) ? "tabler:loader-2" : "tabler:eye",
                class: se(["km-i", n(tt) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[51] || (x[51] = z(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          m(n(le), {
            size: "small",
            severity: "danger",
            disabled: !!n(Se),
            title: n(Se) || void 0,
            onClick: n(zt)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(we) ? "tabler:loader-2" : "tabler:trash",
                class: se(["km-i", n(we) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = z(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          r("div", Fm, [
            r("p", Um, [
              x[38] || (x[38] = z(" Uninstall ", -1)),
              r("code", Hm, c(n(ut)?.component), 1),
              r("span", jm, "(" + c(n(ut)?.id) + ")", 1)
            ]),
            r("div", null, [
              x[39] || (x[39] = r("label", { class: "km-label" }, "Migration policy", -1)),
              m(n(An), {
                modelValue: n(et),
                "onUpdate:modelValue": x[9] || (x[9] = (y) => At(et) ? et.value = y : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              x[40] || (x[40] = r("p", { class: "km-req-desc" }, [
                z("Default "),
                r("code", { class: "km-mono" }, "block"),
                z(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                z(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(Wt) ? (a(), u("div", Km, [
              n(xe) ? (a(), u("span", Nm, c(n(xe)), 1)) : b("", !0),
              z(c(n(Wt)) + " ", 1),
              n(Rt).length ? (a(), u("div", qm, "required by: " + c(n(Rt).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            n(Lt) ? (a(), u("div", Wm, [
              x[41] || (x[41] = r("strong", null, "Uninstall blocked:", -1)),
              z(" " + c(n(Lt)), 1)
            ])) : b("", !0),
            n(tt) ? (a(), u("div", Gm, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[42] || (x[42] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(ye) ? (a(), u("div", Zm, [
              n(ye).warnings?.length ? (a(), u("div", Ym, [
                (a(!0), u(Y, null, ue(n(ye).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : b("", !0),
              n(ye).removed?.length ? (a(), u("div", Xm, [
                x[44] || (x[44] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Y, null, ue(n(ye).removed, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", Jm, c(y.name || y.component), 1),
                  x[43] || (x[43] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Qm, c(y.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n(ye).kept?.length ? (a(), u("div", eb, [
                x[46] || (x[46] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Y, null, ue(n(ye).kept, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", tb, c(y.name || y.component), 1),
                  x[45] || (x[45] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", nb, c(y.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n(ye).kept_under_uncertainty?.length ? (a(), u("div", ob, [
                x[48] || (x[48] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Y, null, ue(n(ye).kept_under_uncertainty, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ib, c(y.name || y.component), 1),
                  x[47] || (x[47] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", sb, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            n(qt).length ? (a(), u("div", ab, [
              x[49] || (x[49] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, ue(n(qt), (y, We) => (a(), u("div", {
                key: `${y.step}-${We}`,
                class: se(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", lb, c(We + 1), 1),
                r("span", rb, c(n(Zt)(y)), 1),
                r("span", ub, c(y.status), 1),
                y.message ? (a(), u("span", db, c(y.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            n(we) ? (a(), u("div", cb, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", pb, c(n(Dt)), 1),
              r("span", fb, c(n(Vt)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), wb = {
  rootComponent: mb,
  plugins: [Ri]
};
export {
  wb as mountConfig
};
//# sourceMappingURL=lazy-mount-14zvMM4W.js.map
