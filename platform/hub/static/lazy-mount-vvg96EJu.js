import { s as Et, B as _t, a as Uo, b as Mt, c as Nt, f as pt, R as uo, L as Ho, d as Ae, v as Qt, e as bi, U as gi, I as bo, g as yi, r as No, h as ki, i as jo, j as Ko, C as wi, k as $i, S as qo, _ as Si, x as en, m as Ci, z as Wo, n as Tn, o as rn, T as un, F as Ii, M as go, p as _i, q as xi, Y as Oi, t as Li, u as zi, D as Ai, O as Mi, $ as Ei, J as Ti, w as Jt, y as Pi, P as Fi } from "./wc-runtime-Chhe4T5p.js";
import { openBlock as a, createElementBlock as u, mergeProps as G, createElementVNode as r, renderSlot as re, createTextVNode as z, toDisplayString as c, resolveComponent as Le, resolveDirective as co, withDirectives as Ue, createBlock as he, resolveDynamicComponent as mn, withCtx as ee, createCommentVNode as h, normalizeClass as se, computed as j, createVNode as m, Transition as Go, Fragment as Y, renderList as ue, normalizeProps as Vi, createSlots as Di, withModifiers as Ln, defineComponent as jt, ref as D, watch as Ge, nextTick as hn, onBeforeUnmount as po, normalizeStyle as Ht, onUnmounted as fo, onMounted as Hn, unref as o, useId as Ri, vModelText as zn, vShow as dn, vModelCheckbox as Bi, isRef as At, withKeys as Ui } from "vue";
import { Icon as w } from "@iconify/vue";
import { m as vn, r as ft, a as Pn, b as nn, c as Fn, K as on, d as yo, e as Me, f as Zn, p as Vn, g as tn, i as Dn, h as ko, j as wo, k as Hi, l as Rn, s as Ni, n as ji, o as Ki, q as qi, t as Wi, u as Zo, v as sn, w as bn, x as mo, y as Gi, z as On, A as me, B as Zi, C as Yi, D as Xi, E as Ji, F as Qi, G as pn, H as gn, I as Bn, J as fn } from "./requiredSetup-D546yFgi.js";
import { api as Nn, loadByTagName as Yo, host as Xo, on as es } from "@wippy-fe/proxy";
var jn = {
  name: "SpinnerIcon",
  extends: Et
};
function ts(e) {
  return ss(e) || is(e) || os(e) || ns();
}
function ns() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function os(e, t) {
  if (e) {
    if (typeof e == "string") return Yn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Yn(e, t) : void 0;
  }
}
function is(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ss(e) {
  if (Array.isArray(e)) return Yn(e);
}
function Yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function as(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ts(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
jn.render = as;
var ls = `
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
`, rs = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Mt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Uo(n.value) && !s.$slots.default,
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
}, us = _t.extend({
  name: "badge",
  style: ls,
  classes: rs
}), ds = {
  name: "BaseBadge",
  extends: Nt,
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
  style: us,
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
function $o(e, t, n) {
  return (t = cs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function cs(e) {
  var t = ps(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function ps(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Jo = {
  name: "Badge",
  extends: ds,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return pt($o($o({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, fs = ["data-p"];
function ms(e, t, n, s, i, l) {
  return a(), u("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [re(e.$slots, "default", {}, function() {
    return [z(c(e.value), 1)];
  })], 16, fs);
}
Jo.render = ms;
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
function ct(e, t, n) {
  return (t = vs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function vs(e) {
  var t = bs(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function bs(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var gs = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", ct(ct(ct(ct(ct(ct(ct(ct(ct({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", ct({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, ys = _t.extend({
  name: "button",
  style: hs,
  classes: gs
}), ks = {
  name: "BaseButton",
  extends: Nt,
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
  style: ys,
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
function Pe(e, t, n) {
  return (t = ws(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ws(e) {
  var t = $s(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function $s(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var le = {
  name: "Button",
  extends: ks,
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
    SpinnerIcon: jn,
    Badge: Jo
  },
  directives: {
    ripple: uo
  }
}, Ss = ["data-p"], Cs = ["data-p"];
function Is(e, t, n, s, i, l) {
  var p = Le("SpinnerIcon"), v = Le("Badge"), b = co("ripple");
  return e.asChild ? re(e.$slots, "default", {
    key: 1,
    class: se(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : Ue((a(), he(mn(e.as), G({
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
          }, e.ptm("loadingIcon")), null, 16)) : (a(), he(p, G({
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
          }, e.ptm("icon")), null, 16, Ss)) : h("", !0)];
        }), e.label ? (a(), u("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Cs)) : h("", !0), e.badge ? (a(), he(v, {
          key: 3,
          value: e.badge,
          class: se(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : h("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[b]]);
}
le.render = Is;
var ho = {
  name: "TimesIcon",
  extends: Et
};
function _s(e) {
  return zs(e) || Ls(e) || Os(e) || xs();
}
function xs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Os(e, t) {
  if (e) {
    if (typeof e == "string") return Xn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xn(e, t) : void 0;
  }
}
function Ls(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function zs(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function As(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), _s(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ho.render = As;
var Qo = {
  name: "WindowMaximizeIcon",
  extends: Et
};
function Ms(e) {
  return Fs(e) || Ps(e) || Ts(e) || Es();
}
function Es() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ts(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jn(e, t) : void 0;
  }
}
function Ps(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Fs(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Vs(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ms(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qo.render = Vs;
var ei = {
  name: "WindowMinimizeIcon",
  extends: Et
};
function Ds(e) {
  return Hs(e) || Us(e) || Bs(e) || Rs();
}
function Rs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bs(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qn(e, t) : void 0;
  }
}
function Us(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Hs(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ns(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ds(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ei.render = Ns;
var js = _t.extend({
  name: "focustrap-directive"
}), Ks = bi.extend({
  style: js
});
function $n(e) {
  "@babel/helpers - typeof";
  return $n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $n(e);
}
function So(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Co(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? So(Object(n), !0).forEach(function(s) {
      qs(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : So(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function qs(e, t, n) {
  return (t = Ws(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ws(e) {
  var t = Gs(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function Gs(e, t) {
  if ($n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Zs = Ks.extend("focustrap", {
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
      var s = this, i = n.value || {}, l = i.onFocusIn, p = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(v) {
        v.forEach(function(b) {
          if (b.type === "childList" && !t.contains(document.activeElement)) {
            var k = function(I) {
              var $ = bo(I) ? bo(I, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? I : Qt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Qt(I);
              return Mt($) ? $ : I.nextSibling && k(I.nextSibling);
            };
            Ae(k(b.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(v) {
        return l && l(v);
      }, t.$_pfocustrap_focusoutlistener = function(v) {
        return p && p(v);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Co(Co({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, p = s.firstFocusableSelector, v = p === void 0 ? "" : p, b = s.autoFocus, k = b === void 0 ? !1 : b, S = Qt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !S && (S = Qt(t, this.getComputedSelector(v))), Ae(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Qt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ae(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Ho(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ae(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, p = l === void 0 ? 0 : l, v = i.firstFocusableSelector, b = v === void 0 ? "" : v, k = i.lastFocusableSelector, S = k === void 0 ? "" : k, I = function(N) {
        return gi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: N?.bind(s)
        });
      }, $ = I(this.onFirstHiddenElementFocus), T = I(this.onLastHiddenElementFocus);
      $.$_pfocustrap_lasthiddenfocusableelement = T, $.$_pfocustrap_focusableselector = b, $.setAttribute("data-pc-section", "firstfocusableelement"), T.$_pfocustrap_firsthiddenfocusableelement = $, T.$_pfocustrap_focusableselector = S, T.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend($), t.append(T);
    }
  }
});
function Io() {
  ki({
    variableName: No("scrollbar.width").name
  });
}
function _o() {
  yi({
    variableName: No("scrollbar.width").name
  });
}
var Ys = `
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
`, Xs = {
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
}, Js = {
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
}, Qs = _t.extend({
  name: "dialog",
  style: Ys,
  classes: Js,
  inlineStyles: Xs
}), ea = {
  name: "BaseDialog",
  extends: Nt,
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
  style: Qs,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ti = {
  name: "Dialog",
  extends: ea,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: j(function() {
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
      this.modal && !this.isUnstyled && Ci(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ae(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Ae(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Io() : _o());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Io();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && _o();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Si(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      this.documentDragListener = function(n) {
        if (t.dragging) {
          var s = Ko(t.container), i = wi(t.container), l = n.pageX - t.lastPageX, p = n.pageY - t.lastPageY, v = t.container.getBoundingClientRect(), b = v.left + l, k = v.top + p, S = $i(), I = getComputedStyle(t.container), $ = parseFloat(I.marginLeft), T = parseFloat(I.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (b >= t.minX && b + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = b - $ + "px"), k >= t.minY && k + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = k - T + "px")) : (t.lastPageX = n.pageX, t.container.style.left = b - $ + "px", t.lastPageY = n.pageY, t.container.style.top = k - T + "px");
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
      return pt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: uo,
    focustrap: Zs
  },
  components: {
    Button: le,
    Portal: jo,
    WindowMinimizeIcon: ei,
    WindowMaximizeIcon: Qo,
    TimesIcon: ho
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
function xo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Oo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xo(Object(n), !0).forEach(function(s) {
      ta(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ta(e, t, n) {
  return (t = na(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function na(e) {
  var t = oa(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function oa(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ia = ["data-p"], sa = ["aria-labelledby", "aria-modal", "data-p"], aa = ["id"], la = ["data-p"];
function ra(e, t, n, s, i, l) {
  var p = Le("Button"), v = Le("Portal"), b = co("focustrap");
  return a(), he(v, {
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
            maximizeCallback: function(S) {
              return l.maximize(S);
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
            }, e.ptm("title")), c(e.header), 17, aa)) : h("", !0)];
          }), r("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? re(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return l.maximize(S);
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
                  return [(a(), he(mn(l.maximizeIconComponent), G({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : h("", !0), e.closable ? re(e.$slots, "closebutton", {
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
                  return [(a(), he(mn(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : h("", !0)], 16)], 16)) : h("", !0), r("div", G({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Oo(Oo({}, e.contentProps), e.ptm("content"))), [re(e.$slots, "default")], 16, la), e.footer || e.$slots.footer ? (a(), u("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [re(e.$slots, "footer", {}, function() {
            return [z(c(e.footer), 1)];
          })], 16)) : h("", !0)], 64))], 16, sa)), [[b, {
            disabled: !e.modal
          }]]) : h("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ia)) : h("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ti.render = ra;
var ni = {
  name: "BlankIcon",
  extends: Et
};
function ua(e) {
  return fa(e) || pa(e) || ca(e) || da();
}
function da() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ca(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function pa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function fa(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ma(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ua(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ni.render = ma;
var oi = {
  name: "CheckIcon",
  extends: Et
};
function ha(e) {
  return ya(e) || ga(e) || ba(e) || va();
}
function va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ba(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function ga(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ya(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ka(e, t, n, s, i, l) {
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
oi.render = ka;
var ii = {
  name: "ChevronDownIcon",
  extends: Et
};
function wa(e) {
  return Ia(e) || Ca(e) || Sa(e) || $a();
}
function $a() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sa(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function Ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ia(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function _a(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), wa(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = _a;
var si = {
  name: "SearchIcon",
  extends: Et
};
function xa(e) {
  return Aa(e) || za(e) || La(e) || Oa();
}
function Oa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function La(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function za(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Aa(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ma(e, t, n, s, i, l) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), xa(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Ma;
var Ea = `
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
`, Ta = {
  root: "p-iconfield"
}, Pa = _t.extend({
  name: "iconfield",
  style: Ea,
  classes: Ta
}), Fa = {
  name: "BaseIconField",
  extends: Nt,
  style: Pa,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ai = {
  name: "IconField",
  extends: Fa,
  inheritAttrs: !1
};
function Va(e, t, n, s, i, l) {
  return a(), u("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [re(e.$slots, "default")], 16);
}
ai.render = Va;
var Da = {
  root: "p-inputicon"
}, Ra = _t.extend({
  name: "inputicon",
  classes: Da
}), Ba = {
  name: "BaseInputIcon",
  extends: Nt,
  style: Ra,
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
  extends: Ba,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ua(e, t, n, s, i, l) {
  return a(), u("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [re(e.$slots, "default")], 16);
}
li.render = Ua;
var Ha = {
  name: "BaseEditableHolder",
  extends: Nt,
  emits: ["update:modelValue", "value-change"],
  props: {
    modelValue: {
      type: null,
      default: void 0
    },
    defaultValue: {
      type: null,
      default: void 0
    },
    name: {
      type: String,
      default: void 0
    },
    invalid: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formControl: {
      type: Object,
      default: void 0
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcForm: {
      default: void 0
    },
    $pcFormField: {
      default: void 0
    }
  },
  data: function() {
    return {
      d_value: this.defaultValue !== void 0 ? this.defaultValue : this.modelValue
    };
  },
  watch: {
    modelValue: {
      deep: !0,
      handler: function(t) {
        this.d_value = t;
      }
    },
    defaultValue: function(t) {
      this.d_value = t;
    },
    $formName: {
      immediate: !0,
      handler: function(t) {
        var n, s;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (s = n.register) === null || s === void 0 ? void 0 : s.call(n, t, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(t) {
        var n, s;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (s = n.register) === null || s === void 0 ? void 0 : s.call(n, this.$formName, t)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(t) {
        this.d_value !== t && (this.d_value = t);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(t) {
        var n;
        (n = this.$pcForm) !== null && n !== void 0 && n.getFieldState(this.$formName) && t !== this.d_value && (this.d_value = t);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(t, n) {
      var s, i;
      this.controlled && (this.d_value = t, this.$emit("update:modelValue", t)), this.$emit("value-change", t), (s = (i = this.formField).onChange) === null || s === void 0 || s.call(i, {
        originalEvent: n,
        value: t
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++)
        n[s] = arguments[s];
      return n.find(Mt);
    }
  },
  computed: {
    $filled: function() {
      return Mt(this.d_value);
    },
    $invalid: function() {
      var t, n;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (t = this.$pcFormField) === null || t === void 0 || (t = t.$field) === null || t === void 0 ? void 0 : t.invalid, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.invalid);
    },
    $formName: function() {
      var t;
      return this.$formNovalidate ? void 0 : this.name || ((t = this.$formControl) === null || t === void 0 ? void 0 : t.name);
    },
    $formControl: function() {
      var t;
      return this.formControl || ((t = this.$pcFormField) === null || t === void 0 ? void 0 : t.formControl);
    },
    $formNovalidate: function() {
      var t;
      return (t = this.$formControl) === null || t === void 0 ? void 0 : t.novalidate;
    },
    $formDefaultValue: function() {
      var t, n;
      return this.findNonEmpty(this.d_value, (t = this.$pcFormField) === null || t === void 0 ? void 0 : t.initialValue, (n = this.$pcForm) === null || n === void 0 || (n = n.initialValues) === null || n === void 0 ? void 0 : n[this.$formName]);
    },
    $formValue: function() {
      var t, n;
      return this.findNonEmpty((t = this.$pcFormField) === null || t === void 0 || (t = t.$field) === null || t === void 0 ? void 0 : t.value, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.value);
    },
    controlled: function() {
      return this.$inProps.hasOwnProperty("modelValue") || !this.$inProps.hasOwnProperty("modelValue") && !this.$inProps.hasOwnProperty("defaultValue");
    },
    // @deprecated use $filled instead
    filled: function() {
      return this.$filled;
    }
  }
}, ri = {
  name: "BaseInput",
  extends: Ha,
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
`, ja = {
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
}, Ka = _t.extend({
  name: "inputtext",
  style: Na,
  classes: ja
}), qa = {
  name: "BaseInputText",
  extends: ri,
  style: Ka,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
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
function Wa(e, t, n) {
  return (t = Ga(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ga(e) {
  var t = Za(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Za(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Cn(s) != "object") return s;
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
function Xa(e, t, n, s, i, l) {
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
`, Lo = _t.extend({
  name: "virtualscroller",
  css: Qa,
  style: Ja
}), el = {
  name: "BaseVirtualScroller",
  extends: Nt,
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
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
}
function zo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function cn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zo(Object(n), !0).forEach(function(s) {
      di(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function di(e, t, n) {
  return (t = tl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function tl(e) {
  var t = nl(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function nl(e, t) {
  if (In(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (In(s) != "object") return s;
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
      var n = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), l = this.isHorizontal(), p = i ? t.every(function(f) {
        return f > -1;
      }) : t > -1;
      if (p) {
        var v = this.first, b = this.element, k = b.scrollTop, S = k === void 0 ? 0 : k, I = b.scrollLeft, $ = I === void 0 ? 0 : I, T = this.calculateNumItems(), P = T.numToleratedItems, N = this.getContentPosition(), M = this.itemSize, L = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 ? arguments[1] : void 0;
          return g <= _ ? 0 : g;
        }, U = function(g, _, fe) {
          return g * _ + fe;
        }, V = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, _ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: g,
            top: _,
            behavior: s
          });
        }, A = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, J = !1;
        i ? (A = {
          rows: L(t[0], P[0]),
          cols: L(t[1], P[1])
        }, V(U(A.cols, M[1], N.left), U(A.rows, M[0], N.top)), J = this.lastScrollPos.top !== S || this.lastScrollPos.left !== $, d = A.rows !== v.rows || A.cols !== v.cols) : (A = L(t, P), l ? V(U(A, M, N.left), S) : V($, U(A, M, N.top)), J = this.lastScrollPos !== (l ? $ : S), d = A !== v), this.isRangeChanged = d, J && (this.first = A);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), p = this.isHorizontal(), v = l ? t.every(function(M) {
          return M > -1;
        }) : t > -1;
        if (v) {
          var b = this.getRenderedRange(), k = b.first, S = b.viewport, I = function() {
            var L = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, U = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: L,
              top: U,
              behavior: i
            });
          }, $ = n === "to-start", T = n === "to-end";
          if ($) {
            if (l)
              S.first.rows - k.rows > t[0] ? I(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - k.cols > t[1] && I((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - k > t) {
              var P = (S.first - 1) * this.itemSize;
              p ? I(P, 0) : I(0, P);
            }
          } else if (T) {
            if (l)
              S.last.rows - k.rows <= t[0] + 1 ? I(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - k.cols <= t[1] + 1 && I((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - k <= t + 1) {
              var N = (S.first + 1) * this.itemSize;
              p ? I(N, 0) : I(0, N);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(I, $) {
        return Math.floor(I / ($ || I));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), p = this.element, v = p.scrollTop, b = p.scrollLeft;
        if (i)
          n = {
            rows: t(v, this.itemSize[0]),
            cols: t(b, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var k = l ? b : v;
          n = t(k, this.itemSize), s = n + this.numItemsInViewport;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, v = function($, T) {
        return Math.ceil($ / (T || $));
      }, b = function($) {
        return Math.ceil($ / 2);
      }, k = t ? {
        rows: v(p, s[0]),
        cols: v(l, s[1])
      } : v(n ? l : p, s), S = this.d_numToleratedItems || (t ? [b(k.rows), b(k.cols)] : b(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, p = i.numToleratedItems, v = function(S, I, $) {
        var T = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + I + (S < $ ? 2 : 3) * $, T);
      }, b = n ? {
        rows: v(s.rows, l.rows, p[0]),
        cols: v(s.cols, l.cols, p[1], !0)
      } : v(s, l, p);
      this.last = b, this.numItemsInViewport = l, this.d_numToleratedItems = p, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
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
          first: t.step ? n ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : b, ((k = t.items) === null || k === void 0 ? void 0 : k.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [rn(t.element), un(t.element)], p = l[0], v = l[1];
          (n || s) && (t.element.style.width = p < t.defaultWidth ? p + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = v < t.defaultHeight ? v + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), p = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), v = function(k, S) {
          return t.element.style[k] = S;
        };
        n || s ? (v("height", p), v("width", l)) : v("height", p);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), p = function(b, k, S) {
          var I = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = cn(cn({}, t.spacerStyle), di({}, "".concat(b), (k || []).length * S + I + "px"));
        };
        s ? (p("height", n, this.itemSize[0], l.y), p("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? p("width", this.columns || n, this.itemSize, l.x) : p("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, p = function(S, I) {
          return S * I;
        }, v = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, I = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = cn(cn({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(I, "px, 0)")
          });
        };
        if (s)
          v(p(l.cols, this.itemSize[1]), p(l.rows, this.itemSize[0]));
        else {
          var b = p(l, this.itemSize);
          i ? v(b, 0) : v(0, b);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), p = this.getContentPosition(), v = function(H, Q) {
        return H ? H > Q ? H - Q : H : 0;
      }, b = function(H, Q) {
        return Math.floor(H / (Q || H));
      }, k = function(H, Q, q, Z, O, F) {
        return H <= O ? O : F ? q - Z - O : Q + O - 1;
      }, S = function(H, Q, q, Z, O, F, W, te) {
        if (H <= F) return 0;
        var oe = Math.max(0, W ? H < Q ? q : H - F : H > Q ? q : H - 2 * F), ne = n.getLast(oe, te);
        return oe > ne ? ne - O : oe;
      }, I = function(H, Q, q, Z, O, F) {
        var W = Q + Z + 2 * O;
        return H >= O && (W += O + 1), n.getLast(W, F);
      }, $ = v(s.scrollTop, p.top), T = v(s.scrollLeft, p.left), P = i ? {
        rows: 0,
        cols: 0
      } : 0, N = this.last, M = !1, L = this.lastScrollPos;
      if (i) {
        var U = this.lastScrollPos.top <= $, V = this.lastScrollPos.left <= T;
        if (!this.appendOnly || this.appendOnly && (U || V)) {
          var A = {
            rows: b($, this.itemSize[0]),
            cols: b(T, this.itemSize[1])
          }, d = {
            rows: k(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], U),
            cols: k(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], V)
          };
          P = {
            rows: S(A.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], U),
            cols: S(A.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], V, !0)
          }, N = {
            rows: I(A.rows, P.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: I(A.cols, P.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, M = P.rows !== this.first.rows || N.rows !== this.last.rows || P.cols !== this.first.cols || N.cols !== this.last.cols || this.isRangeChanged, L = {
            top: $,
            left: T
          };
        }
      } else {
        var J = l ? T : $, f = this.lastScrollPos <= J;
        if (!this.appendOnly || this.appendOnly && f) {
          var g = b(J, this.itemSize), _ = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f);
          P = S(g, _, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f), N = I(g, P, this.last, this.numItemsInViewport, this.d_numToleratedItems), M = P !== this.first || N !== this.last || this.isRangeChanged, L = J;
        }
      }
      return {
        first: P,
        last: N,
        isRangeChanged: M,
        scrollPos: L
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, l = n.isRangeChanged, p = n.scrollPos;
      if (l) {
        var v = {
          first: s,
          last: i
        };
        if (this.setContentPosition(v), this.first = s, this.last = i, this.lastScrollPos = p, this.$emit("scroll-index-change", v), this.lazy && this.isPageChanged(s)) {
          var b, k, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((b = this.items) === null || b === void 0 ? void 0 : b.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, I = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          I && this.$emit("lazy-load", S), this.lazyLoadState = S;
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
        if (Tn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [rn(t.element), un(t.element)], p = l[0], v = l[1], b = p !== t.defaultWidth, k = v !== t.defaultHeight, S = n ? b || k : i ? b : s ? k : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = v, t.defaultContentWidth = rn(t.content), t.defaultContentHeight = un(t.content), t.init());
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
      return cn({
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
}, ol = ["tabindex"];
function il(e, t, n, s, i, l) {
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
    }, e.ptm("content")), [(a(!0), u(Y, null, ue(l.loadedItems, function(v, b) {
      return re(e.$slots, "item", {
        key: b,
        item: v,
        options: l.getOptions(b)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : h("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", G({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(Y, {
    key: 0
  }, ue(i.loaderArr, function(v, b) {
    return re(e.$slots, "loader", {
      key: b,
      options: l.getLoaderOptions(b, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : h("", !0), re(e.$slots, "loadingicon", {}, function() {
    return [m(p, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : h("", !0)], 16, ol));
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
    var n = t.instance, s = t.props, i = t.state, l = t.option, p = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(l) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === p,
      "p-disabled": n.isOptionDisabled(l)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, ll = _t.extend({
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
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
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
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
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
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ao(e, t) {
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
    t % 2 ? Ao(Object(n), !0).forEach(function(s) {
      Ut(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ao(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ut(e, t, n) {
  return (t = ml(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ml(e) {
  var t = hl(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function hl(e, t) {
  if (_n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (_n(s) != "object") return s;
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
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Jt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Jt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Jt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? Jt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Jt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Jt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ae(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Ae(n.$refs.focusInput);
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
            n.$refs.filterInput && Ae(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Mt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Qt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ae(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Ho(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ae(n);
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Ae(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      en.set("overlay", t, this.$primevue.config.zIndex.overlay), qo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Ae(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Ae(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      en.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? zi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Ko(this.$el) + "px", Ai(this.overlay, this.$el));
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
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Tn(n) && (this.labelClickListener = function() {
          Ae(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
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
      return xi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Mt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return _i(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return go(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? go(this.visibleOptions.slice(0, t), function(i) {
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
      return Mt(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
        return s.isOptionExactMatched(p);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(p) {
        return s.isOptionStartsWith(p);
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = Wo(t.list, 'li[id="'.concat(s, '"]'));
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
        var p = n.getOptionGroupChildren(i);
        return p && p.forEach(function(v) {
          return s.push(v);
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
        var s = Ii.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(p) {
            var v = t.getOptionGroupChildren(p), b = v.filter(function(k) {
              return s.includes(k);
            });
            b.length > 0 && l.push(Mo(Mo({}, p), {}, Ut({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", ul(b))));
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
      return Mt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return pt(Ut({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return pt(Ut(Ut({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return pt(Ut({}, this.size, this.size));
    },
    overlayDataP: function() {
      return pt(Ut({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: uo
  },
  components: {
    InputText: ui,
    VirtualScroller: ci,
    Portal: jo,
    InputIcon: li,
    IconField: ai,
    TimesIcon: ho,
    ChevronDownIcon: ii,
    SpinnerIcon: jn,
    SearchIcon: si,
    CheckIcon: oi,
    BlankIcon: ni
  }
}, vl = ["id", "data-p"], bl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], gl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], yl = ["data-p"], kl = ["id"], wl = ["id"], $l = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Sl(e, t, n, s, i, l) {
  var p = Le("SpinnerIcon"), v = Le("InputText"), b = Le("SearchIcon"), k = Le("InputIcon"), S = Le("IconField"), I = Le("CheckIcon"), $ = Le("BlankIcon"), T = Le("VirtualScroller"), P = Le("Portal"), N = co("ripple");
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
  }, e.ptm("label")), null, 16, bl)) : (a(), u("span", G({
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
    return [(a(), he(mn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : h("", !0), r("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? re(e.$slots, "loadingicon", {
    key: 0,
    class: se(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), he(p, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : re(e.$slots, "dropdownicon", {
    key: 1,
    class: se(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), he(mn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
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
          }, e.ptm("header")), [m(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [m(v, {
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
                    }, e.ptm("filterIcon")), null, 16)) : (a(), he(b, Vi(G({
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
          }), c(l.filterResultMessageText), 17)], 16)) : h("", !0), r("div", G({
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
          }), Di({
            content: ee(function(M) {
              var L = M.styleClass, U = M.contentRef, V = M.items, A = M.getItemOptions, d = M.contentStyle, J = M.itemSize;
              return [r("ul", G({
                ref: function(g) {
                  return l.listRef(g, U);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), L],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, ue(V, function(f, g) {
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
                }, [l.isSelected(f) ? (a(), he(I, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), he($, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : h("", !0), re(e.$slots, "option", {
                  option: f,
                  selected: l.isSelected(f),
                  index: l.getOptionIndex(g, A)
                }, function() {
                  return [r("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(f)), 17)];
                })], 16, $l)), [[N]])], 64);
              }), 128)), i.filterValue && (!V || V && V.length === 0) ? (a(), u("li", G({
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
              })], 16)) : h("", !0)], 16, kl)];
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
          }), c(l.emptyMessageText), 17)) : h("", !0), r("span", G({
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
          }), null, 16)], 16, yl)) : h("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, vl);
}
An.render = Sl;
const Cl = 2e3;
function Eo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), l), v = e.align === "right" ? e.anchor.right - p : e.anchor.left, b = Math.max(t, Math.min(v, s - t - p)), k = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), I = k < e.requestedMaxHeight && S > k ? "above" : "below", $ = I === "above" ? S : k, T = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), $)), P = Math.min(Math.max(0, e.panelHeight ?? T), T), N = I === "above" ? e.anchor.top - n - P : e.anchor.bottom + n, M = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(b - M.left),
    width: Math.round(p),
    maxHeight: T,
    side: I,
    top: Math.round(N - M.top)
  };
}
const pi = /* @__PURE__ */ jt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Cl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = D(null), l = D({ position: "fixed", visibility: "hidden" });
    function p() {
      const N = n.anchor, M = i.value;
      if (!N || !M) return;
      const L = N.getBoundingClientRect(), U = n.width === "anchor" ? Math.max(n.minWidth, L.width) : Math.max(n.minWidth, n.width), V = {
        anchor: L,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: U,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, A = Eo(V);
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
        ...V,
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
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      l.value = f;
    }
    let v = null, b = !1;
    function k() {
      b || !n.open || (b = !0, requestAnimationFrame(() => {
        b = !1, n.open && p();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (v = new ResizeObserver(k), i.value && v.observe(i.value), n.anchor && v.observe(n.anchor));
    }
    function I() {
      v?.disconnect(), v = null, b = !1;
    }
    Ge(() => n.open, async (N) => {
      I(), N && (l.value = { position: "fixed", visibility: "hidden" }, await hn(), p(), S());
    }, { immediate: !0 });
    function $(N) {
      if (!n.open) return;
      const M = N.composedPath();
      i.value && M.includes(i.value) || n.anchor && M.includes(n.anchor) || s("update:open", !1);
    }
    function T(N) {
      !n.open || N.key !== "Escape" || (N.preventDefault(), N.stopImmediatePropagation(), s("update:open", !1));
    }
    function P() {
      n.open && p();
    }
    return document.addEventListener("click", $), document.addEventListener("keydown", T, !0), window.addEventListener("resize", P), window.addEventListener("scroll", P, !0), po(() => {
      I(), document.removeEventListener("click", $), document.removeEventListener("keydown", T, !0), window.removeEventListener("resize", P), window.removeEventListener("scroll", P, !0);
    }), (N, M) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ht(l.value)
    }, [
      re(N.$slots, "default")
    ], 4)) : h("", !0);
  }
});
function Il(e) {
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
function Un(e, t) {
  const n = Il(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", p = t?.future ?? !1, v = 6e4, b = 60 * v, k = 24 * b, S = 30 * k, I = 365 * k, $ = s - n;
  if (p && $ < 0) {
    const N = -$;
    return N < v ? "in <1m" : N < b ? `in ${Math.floor(N / v)}m` : N < k ? `in ${Math.floor(N / b)}h` : `in ${Math.floor(N / k)}d`;
  }
  const T = Math.max(0, $);
  if (T < v) return "just now";
  const P = i ? " ago" : "";
  return T < b ? `${Math.floor(T / v)}m${P}` : T < k ? `${Math.floor(T / b)}h${P}` : l === "year" ? T < S ? `${Math.floor(T / k)}d${P}` : T < I ? `${Math.floor(T / S)}mo${P}` : `${Math.floor(T / I)}y${P}` : `${Math.floor(T / k)}d${P}`;
}
const so = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function _l(e) {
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
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function ao() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function zl(e) {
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
      const l = n.used_by || [], p = n.used_by_count || l.length || 0;
      if (n.is_root !== !0 && n.transitive === !0 && p === 0) continue;
      const v = s.split("/");
      t.set(s, {
        id: s,
        namespace: v.length > 1 ? v[0] : "",
        name: v[v.length - 1] || s,
        component: s,
        version: n.version || "",
        is_root: n.is_root ?? !n.transitive,
        used_by: l,
        used_by_count: p,
        source: n.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((n) => n.installed !== !1);
}
function To(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Al({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: p, installedIsPrivate: v }) {
  const b = D(null), k = D(null), S = D(""), I = D([]), $ = D(!1), T = D("readme"), P = D([]), N = j(() => I.value.filter((q) => q.kind === "env.variable")), M = j(() => I.value.filter((q) => q.kind === "ns.requirement")), L = j(() => {
    const q = {};
    for (const Z of I.value) {
      if (Z.kind === "env.variable" || Z.kind === "ns.requirement") continue;
      const O = _l(Z);
      (q[O] ||= []).push(Z);
    }
    return Object.entries(q).map(([Z, O]) => ({
      key: Z,
      label: so[Z]?.label || Z,
      icon: so[Z]?.icon || "tabler:point",
      items: O
    })).sort((Z, O) => O.items.length - Z.items.length);
  }), U = j(() => P.value.find((q) => q.version === b.value?.version) || P.value[0]), V = j(() => b.value ? s(b.value.component) : void 0), A = j(() => !!(V.value && i(V.value))), d = j(() => V.value && !i(V.value) ? l(V.value) : ""), J = j(() => !!(V.value && p(V.value))), f = j(() => vn(k.value) || !!(V.value && v(V.value)));
  async function g(q) {
    try {
      const Z = t.value.find((W) => W.component === q);
      return Z?.entries ? Z.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((W) => W.component === q)?.entries || [];
    } catch (Z) {
      return mt("modules:entries", Z), [];
    }
  }
  async function _(q, Z) {
    if (Z && Z.full_name) return Z;
    const O = n.value.find((F) => Fn(F, q));
    if (O) return O;
    try {
      const F = q.split("/").pop() || q, te = ((await e.browseModules({ query: F, pageSize: 50 })).items || []).find((oe) => Fn(oe, q));
      if (te) return te;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function fe(q) {
    const Z = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : Pn(q), O = s(Z), F = "full_name" in q ? q : void 0;
    b.value = {
      component: Z,
      label: F ? nn(F) : Z,
      description: F?.description || "",
      version: O ? ft(O) : String(F?.latest_version || ""),
      installed: !!O,
      installedId: O?.id
    }, k.value = F || null, S.value = "", I.value = [], P.value = [], T.value = "readme", $.value = !0;
    try {
      const [W, te, oe, ne] = await Promise.all([
        _(Z, F),
        e.getReadme(Z).then((ce) => ce.content || "").catch(() => ""),
        O ? g(Z) : Promise.resolve([]),
        e.listVersions(Z).then((ce) => ce.items || []).catch(() => [])
      ]);
      k.value = W, S.value = te, I.value = oe, P.value = ne, b.value && (b.value = {
        ...b.value,
        label: nn(W),
        description: W.description || b.value.description,
        version: O ? ft(O) : String(W.latest_version || b.value.version)
      }), te || (T.value = "overview");
    } finally {
      $.value = !1;
    }
  }
  function H() {
    b.value = null;
  }
  async function Q() {
    if (!b.value) return;
    const q = b.value.component, Z = s(q);
    b.value = {
      ...b.value,
      installed: !!Z,
      installedId: Z?.id,
      version: Z ? ft(Z) : b.value.version
    }, I.value = Z ? await g(q) : [];
  }
  return {
    selected: b,
    selectedModule: k,
    detailReadme: S,
    detailEntries: I,
    detailLoading: $,
    detailTab: T,
    detailVersions: P,
    envVars: N,
    requirements: M,
    detailGroups: L,
    versionMeta: U,
    selectedInstalledDep: V,
    selectedCanUpdate: A,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: J,
    selectedIsPrivate: f,
    loadEntriesFor: g,
    findModule: _,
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
  const n = D(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Ge(e, (b) => {
    l(), b ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), fo(l);
  const p = j(() => t.find((b) => n.value < b.until)?.label || t[t.length - 1].label), v = j(() => Math.floor(n.value / 1e3));
  return { phase: p, elapsedSec: v };
}
function Tl({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: p, refreshSelectedDetail: v, showToast: b, notifyModulesChanged: k }) {
  const S = D(!1), I = D(null), $ = D("block"), T = D(!1), P = D(!1), N = D(null), M = D([]), L = D(null), U = D(null), V = D([]), { phase: A, elapsedSec: d } = El(T, Ml), J = j(() => {
    const Q = n.value;
    return !t.value?.installed || !Q || s(Q) ? "" : i(Q);
  }), f = j(() => I.value ? T.value ? "Uninstall is running." : P.value ? "Waiting for uninstall preview to finish." : V.value.length > 0 ? `Still required by: ${V.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : U.value && !N.value ? U.value : N.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), g = j(() => I.value ? T.value ? "Uninstall is running." : P.value ? "Waiting for uninstall preview to finish." : V.value.length > 0 ? `Still required by: ${V.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function _(Q) {
    l(Q) && (I.value = Q, $.value = "block", L.value = null, U.value = null, V.value = [], N.value = null, M.value = [], S.value = !0, fe());
  }
  async function fe() {
    const Q = I.value;
    if (Q) {
      P.value = !0, L.value = null, U.value = null, V.value = [], N.value = null, M.value = [];
      try {
        const q = await e.uninstall({ id: Q.id, component: Q.component, dry_run: !0, migration_policy: $.value });
        N.value = q.preview || q.payload?.preview || null, N.value || (U.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (mt("modules:uninstall-preview", q), q instanceof on && (L.value = q.code, V.value = yo(q.details), q.code === "NOT_FOUND")) {
          S.value = !1, I.value = null, b("ok", "Module already removed; refreshed installed modules"), await p(), await v();
          return;
        }
        U.value = Me(q, "uninstall preview failed");
      } finally {
        P.value = !1;
      }
    }
  }
  async function H() {
    const Q = I.value;
    if (!(!Q || g.value)) {
      T.value = !0, L.value = null, U.value = null, M.value = [];
      try {
        const q = await e.uninstall({ id: Q.id, component: Q.component, migration_policy: $.value });
        M.value = Zn(q), b("ok", `Module uninstalled: ${Q.id}`), k(), await p(), await v();
      } catch (q) {
        if (mt("modules:uninstall", q), q instanceof on && (L.value = q.code, V.value = yo(q.details), M.value = Zn(q.details), q.code === "NOT_FOUND")) {
          S.value = !1, I.value = null, b("ok", "Module already removed; refreshed installed modules"), await p(), await v();
          return;
        }
        U.value = Me(q, "uninstall failed");
      } finally {
        T.value = !1;
      }
    }
  }
  return Ge($, () => {
    S.value && I.value && !T.value && fe();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: I,
    uninstallPolicy: $,
    uninstallRunning: T,
    uninstallPreviewLoading: P,
    uninstallPreview: N,
    uninstallExecution: M,
    uninstallCode: L,
    uninstallError: U,
    uninstallRequiredBy: V,
    uninstallPhase: A,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: J,
    uninstallBlockedReason: f,
    uninstallActionBlockedReason: g,
    openUninstallDialog: _,
    previewUninstall: fe,
    runUninstall: H
  };
}
const lo = "kickside/kickside", nt = "keeper/keeper", vo = "0.5.116", Pl = `>=${vo}`, fi = { includeEntries: !1, includeMigrations: !1 };
function mi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Mn(e) {
  const t = mi(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function hi(e) {
  return e.modules?.find((t) => t.name === nt && t.installed !== !1);
}
async function ro(e) {
  const t = await e.listDependencies(fi), n = hi(t);
  if (Mn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === nt && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${vo} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Po(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function Fl(e, t) {
  const n = Vn(e), s = Vn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const p = s.filter((v) => v.name === l.name || !l.name.includes(":") && v.name.split(":").at(-1) === l.name);
    if (p.length !== 1 || i.has(p[0].name) || Po(p[0].value) !== Po(l.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const vi = `Update Keeper to ${vo} or newer first, then retry the KickSide update.`;
async function Vl(e, t, n) {
  const s = t.root, i = Mn(n) ? `>=${mi(n)}` : Pl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: nt, version: i, parameters: Vn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = l.plans?.[0], v = p && tn(p);
  if (v) throw new Error(`Keeper: ${v}`);
  const b = l.install_payload?.dependencies, k = b?.[0], S = p?.graph?.find(($) => $.module === nt)?.version, I = new Map(t.state.modules?.map(($) => [$.name, $.version]));
  if (!l.applicable || l.plans?.length !== 1 || b?.length !== 1 || k?.component !== nt || k.id !== s.id || k.version !== i || !Fl(s.parameters, k.parameters) || !Mn(S) || p?.graph?.some(($) => $.module !== nt && I.get($.module) !== $.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${vi}`);
  await Dn(e, l);
  for (let $ = 0; $ < 12; $++) {
    try {
      const T = await e.listDependencies(fi), P = hi(T), N = await e.securityProjectionStatus();
      if (P?.version && Mn(P.version) && N.current) return P.version;
    } catch {
    }
    $ < 11 && await new Promise((T) => setTimeout(T, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Dl({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: p, refreshAll: v, refreshSelectedDetail: b }) {
  const k = D({}), S = D(!1), I = D(!1);
  let $ = !1;
  const T = j(() => t.value.filter((O) => {
    const F = V(O);
    return s(O) && i(O) && F && ["available", "failed", "blocked", "skipped"].includes(F.status) && L(F.latestVersion, ft(O));
  }));
  function P(O) {
    return (String(O || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function N(O, F) {
    const W = P(O), te = P(F), oe = Math.max(W.length, te.length);
    for (let ne = 0; ne < oe; ne++) {
      const ce = W[ne] || 0, Ie = te[ne] || 0;
      if (ce !== Ie) return ce > Ie ? 1 : -1;
    }
    return String(O || "").localeCompare(String(F || ""));
  }
  function M(O = []) {
    const F = O.find((W) => W.is_latest) || O[0];
    return String(F?.version || "");
  }
  function L(O, F) {
    return !!(O && F && O !== F && N(O, F) > 0);
  }
  function U(O) {
    const F = String(O || "").trim().replace(/^[>=<~^]+v?/, "");
    return F ? `>=${F}` : ">=v0.0.0";
  }
  function V(O) {
    return O?.component && k.value[O.component] || null;
  }
  function A(O, F) {
    const W = k.value[O];
    k.value = {
      ...k.value,
      [O]: {
        component: O,
        currentVersion: F.currentVersion ?? W?.currentVersion ?? "",
        latestVersion: F.latestVersion ?? W?.latestVersion ?? "",
        status: F.status ?? W?.status ?? "current",
        message: F.message
      }
    };
  }
  function d(O) {
    const F = V(O);
    return F ? F.status === "available" ? `${F.currentVersion || "?"} → ${F.latestVersion || "?"}` : F.status === "queued" ? "queued" : F.status === "skipped" ? "skipped" : F.status === "planning" ? "planning" : F.status === "updating" ? "updating" : F.status === "updated" ? "updated" : F.status === "blocked" ? "blocked" : F.status === "failed" ? "failed" : "" : "";
  }
  function J(O) {
    const F = V(O)?.status;
    return F === "planning" || F === "updating" ? "tabler:loader-2" : F === "updated" ? "tabler:check" : F === "queued" ? "tabler:clock" : F === "skipped" ? "tabler:player-skip-forward" : F === "blocked" ? "tabler:lock" : F === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function f(O) {
    const F = V(O)?.status;
    return F === "planning" || F === "updating";
  }
  async function g() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const O = {};
    let F = 0, W = 0;
    try {
      for (const te of t.value) {
        if (!s(te) || !i(te)) continue;
        const oe = ft(te);
        try {
          const ne = await e.listVersions(te.component), ce = M(ne.items), Ie = L(ce, oe) ? "available" : "current";
          Ie === "available" && F++, O[te.component] = { component: te.component, currentVersion: oe, latestVersion: ce, status: Ie }, k.value = { ...O };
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
      l("ok", `Found ${F} update${F === 1 ? "" : "s"}${W ? `, ${W} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function _(O, F) {
    const W = O.component;
    A(W, { status: "planning", message: void 0 });
    try {
      const te = await e.planInstall({ id: O.dependencyId, component: W, version: F, migration_policy: "up" }), oe = tn(te);
      return oe ? (A(W, { status: "blocked", message: oe }), null) : te;
    } catch (te) {
      const oe = Me(te, "update plan failed");
      return A(W, { status: "failed", message: oe }), null;
    }
  }
  async function fe(O) {
    const F = k.value[nt]?.latestVersion;
    A(nt, { currentVersion: O.active, status: "planning" });
    try {
      const W = await Vl(e, O, F);
      A(nt, { status: "updated", currentVersion: W, latestVersion: W });
    } catch (W) {
      throw A(nt, { status: "failed", message: Me(W, "Keeper update failed") }), W;
    }
  }
  async function H(O) {
    if (!e || !O.component || I.value || $) return !1;
    $ = !0;
    let F = !1;
    try {
      let W = V(O);
      if (!W) {
        const ce = ft(O), Ie = await e.listVersions(O.component), ot = M(Ie.items);
        W = {
          component: O.component,
          currentVersion: ce,
          latestVersion: ot,
          status: L(ot, ce) ? "available" : "current"
        }, A(O.component, W);
      }
      if (!W.latestVersion || !L(W.latestVersion, ft(O))) return !0;
      const te = U(W.latestVersion), oe = O.component === lo ? await ro(e) : null;
      let ne = await _(O, te);
      if (!ne) return !1;
      if (oe && (await fe(oe), F = !0, ne = await _(O, te), !ne)) {
        const ce = V(O)?.message || "KickSide update paused";
        return A(O.component, { message: `Keeper was updated. ${ce}` }), !1;
      }
      return A(O.component, { status: "updating" }), await Dn(e, ne), A(O.component, {
        status: "updated",
        currentVersion: W.latestVersion,
        latestVersion: W.latestVersion
      }), F || p(), !0;
    } catch (W) {
      const te = Me(W, "update failed");
      return A(O.component, { status: "failed", message: F ? `Keeper was updated. ${te}` : te }), !1;
    } finally {
      try {
        F && (p(), await Q());
      } finally {
        $ = !1;
      }
    }
  }
  async function Q() {
    try {
      await v(), await b();
    } catch (O) {
      l("error", `Module status could not be refreshed: ${Me(O, "refresh failed")}`);
    }
  }
  async function q(O, F) {
    for (const oe of O) A(oe.component, { status: "planning" });
    const W = await e.planBatchInstall({
      dependencies: O.map((oe) => ({
        id: oe.dependencyId,
        component: oe.component,
        version: U(V(oe).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), te = /* @__PURE__ */ new Map();
    for (const oe of W.plans) {
      const ne = tn(oe);
      ne && te.set(oe.dependency?.component || "Unknown module", ne);
    }
    if (!W.applicable || te.size) {
      for (const ne of O) A(ne.component, {
        status: te.has(ne.component) ? "blocked" : "skipped",
        message: te.get(ne.component) || "Batch not applied because its plan is blocked"
      });
      const oe = te.size ? [...te].map(([ne, ce]) => `${ne}: ${ce}`).join(". ") : F ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return l("error", F ? `Keeper was updated. ${oe}` : oe), null;
    }
    if (!W.install_payload?.dependencies?.length) throw new Error("Update plan returned no install payload");
    return W;
  }
  async function Z() {
    if (I.value || $ || T.value.length === 0) return;
    I.value = !0;
    let O = [...T.value], F = !1, W = !1;
    try {
      const te = O.some((ce) => ce.component === lo) ? await ro(e) : null;
      let oe = await q(O, !1);
      if (!oe || te && (await fe(te), F = !0, O = O.filter((ce) => ce.component !== nt), oe = await q(O, !0), !oe))
        return;
      const ne = O.length + (F ? 1 : 0);
      for (const ce of O) A(ce.component, { status: "updating" });
      await Dn(e, oe), W = !0;
      for (const ce of O) A(ce.component, { status: "updated" });
      l("ok", `Updated ${ne} module${ne === 1 ? "" : "s"}`);
    } catch (te) {
      const oe = Me(te, "update failed"), ne = F ? `Keeper was updated. ${oe}` : oe;
      for (const ce of O) A(ce.component, { status: "failed", message: ne });
      l("error", ne);
    } finally {
      try {
        (F || W) && p(), await Q();
      } finally {
        I.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: S,
    updateAllRunning: I,
    availableUpdates: T,
    updateInfoForDep: V,
    updateStatusLabel: d,
    updateStatusIcon: J,
    updateStatusBusy: f,
    scanInstalledUpdates: g,
    updateInstalledDependency: H,
    updateAllAvailable: Z
  };
}
function Rl({ hub: e, loadCatalog: t }) {
  const n = D(!1), s = D(!1), i = D(!1), l = D(!1), p = D(null), v = D(""), b = D(!1), k = D(!1), S = D(null), I = j(() => p.value?.orgs || []), $ = j(() => p.value?.username || p.value?.user_id || ""), T = j(() => !!p.value?.authenticated), P = j(() => !!(p.value?.authenticated && p.value?.expired)), N = j(() => i.value ? "tabler:key" : P.value ? "tabler:alert-triangle" : "tabler:key-off"), M = j(() => i.value ? "Hub token set" : P.value ? "Hub token expired" : "Set Hub token"), L = j(() => {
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
  async function V() {
    try {
      const { data: f } = await Nn.get("/api/v1/user/me");
      n.value = !!(f?.success && f?.security?.is_admin);
    } catch (f) {
      mt("modules:auth", f), n.value = !1;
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
    const f = v.value.trim();
    if (!f) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, k.value = !0;
    try {
      const g = await e.authenticate(f);
      U(g), ko(g) ? (v.value = "", b.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (g) {
      S.value = Me(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function J() {
    S.value = null;
    try {
      await e.logout();
    } catch (f) {
      S.value = Me(f, "failed to clear Hub token");
      return;
    }
    U(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: p,
    hubToken: v,
    showTokenPanel: b,
    hubConnecting: k,
    hubError: S,
    hubOrgs: I,
    hubIdentity: $,
    hubTokenStored: T,
    hubTokenExpired: P,
    hubTokenIcon: N,
    hubTokenButtonLabel: M,
    hubExpiry: L,
    applyHubAuthStatus: U,
    loadAuth: V,
    loadHubAuth: A,
    saveHubToken: d,
    clearHubToken: J
  };
}
const Bl = ["kickside", "kickside-plugin"], Fo = "kickside", Ul = "https://portal.wippy.ai/account/tokens", Hl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Nl() {
  const e = mo(Nn), t = D(!0), n = D(null), s = Rl({ hub: e, loadCatalog: xn }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: p,
    hubUsable: v,
    hubStatus: b,
    hubToken: k,
    showTokenPanel: S,
    hubConnecting: I,
    hubError: $,
    hubOrgs: T,
    hubIdentity: P,
    hubTokenStored: N,
    hubTokenExpired: M,
    hubTokenIcon: L,
    hubTokenButtonLabel: U,
    hubExpiry: V,
    loadAuth: A,
    loadHubAuth: d,
    saveHubToken: J,
    clearHubToken: f
  } = s, g = D([]), _ = D(""), fe = D("all"), H = D(!1), Q = D(null), q = D(!0), Z = D([]), O = D(!1), F = D(null), W = D(""), te = D("downloads"), oe = Al({
    hub: e,
    installed: g,
    catalog: Z,
    installedDepFor: Oe,
    installedCanUpdate: Ct,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: zt,
    installedIsPrivate: Lt
  }), {
    selected: ne,
    selectedModule: ce,
    detailReadme: Ie,
    detailEntries: ot,
    detailLoading: it,
    detailTab: He,
    detailVersions: Kt,
    envVars: Tt,
    requirements: Fe,
    detailGroups: qt,
    versionMeta: ht,
    selectedInstalledDep: Ne,
    selectedCanUpdate: vt,
    selectedUpdateDisabledReason: Ze,
    selectedCanUninstall: Ye,
    selectedIsPrivate: je,
    openDetail: Ke,
    closeDetail: _e,
    refreshSelectedDetail: Xe
  } = oe, Je = Tl({
    hub: e,
    selected: ne,
    selectedInstalledDep: Ne,
    installedIsRoot: $e,
    installedUninstallDisabledReason: Yt,
    installedCanUninstall: zt,
    refreshAll: Bt,
    refreshSelectedDetail: Xe,
    showToast: x,
    notifyModulesChanged: ao
  }), {
    uninstallDialogOpen: bt,
    uninstallDep: st,
    uninstallPolicy: C,
    uninstallRunning: E,
    uninstallPreviewLoading: R,
    uninstallPreview: X,
    uninstallExecution: ie,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: Ve,
    uninstallPhase: ze,
    uninstallElapsedSec: De,
    selectedUninstallBlockedReason: gt,
    uninstallBlockedReason: yt,
    uninstallActionBlockedReason: Re,
    openUninstallDialog: ve,
    previewUninstall: kt,
    runUninstall: at
  } = Je, ke = Dl({
    hub: e,
    installed: g,
    installedError: Q,
    installedCanUpdate: Ct,
    installedIsRoot: $e,
    showToast: x,
    notifyModulesChanged: ao,
    refreshAll: Bt,
    refreshSelectedDetail: Xe
  }), {
    updateScanLoading: Ee,
    updateAllRunning: wt,
    availableUpdates: Pt,
    updateInfoForDep: Wt,
    updateStatusLabel: Qe,
    updateStatusIcon: an,
    updateStatusBusy: Ft,
    scanInstalledUpdates: xt,
    updateInstalledDependency: Be,
    updateAllAvailable: qe
  } = ke, $t = j(() => {
    const B = /* @__PURE__ */ new Set();
    for (const ae of g.value)
      if (ae.installed !== !1)
        for (const dt of wo(ae)) B.add(dt);
    return B;
  }), St = j(() => Hi(Z.value, W.value)), Ce = j(() => St.value.filter((B) => !It(B))), lt = j(() => W.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((B, ae) => (ae.total_downloads || 0) - (B.total_downloads || 0)).slice(0, 6)), ln = j(() => new Set(lt.value.map(Rn))), Ot = j(() => Ni(Ce.value.filter((B) => !ln.value.has(Rn(B))), te.value)), rt = j(() => g.value.filter((B) => B.installed !== !1).length), ut = j(() => {
    const B = _.value.trim().toLowerCase(), ae = fe.value, dt = g.value.filter((Te) => Te.installed === !1 || ae === "root" && !$e(Te) || ae === "transitive" && $e(Te) || ae === "local" && Te.source !== "local" ? !1 : B ? [
      Te.component,
      Te.id,
      Te.name,
      Te.namespace,
      Te.version,
      Te.source,
      Dt(Te),
      Rt(Te),
      To(Te),
      ft(Te)
    ].filter(Boolean).join(" ").toLowerCase().includes(B) : !0);
    return ji(dt, xe);
  }), et = j(() => g.value.filter((B) => B.installed !== !1 && !!xe(B.component)).length), we = j(() => ut.value.filter((B) => !!xe(B.component)).length), tt = j(() => l.value && !i.value), ye = D(null), Gt = j(() => ye.value !== null);
  function xe(B) {
    return Z.value.find((ae) => Fn(ae, B));
  }
  function Zt(B) {
    return bn({ full_name: B.component });
  }
  function Vt(B) {
    const ae = xe(B.component);
    return ae ? sn(ae) : "tabler:package";
  }
  function Lt(B) {
    return vn(xe(B.component)) || vn(B);
  }
  function $e(B) {
    return Ki(B || {});
  }
  function Dt(B) {
    return qi(B);
  }
  function Rt(B) {
    return Wi(B);
  }
  function Yt(B) {
    if ($e(B)) return "";
    const ae = Rt(B);
    return ae ? `Installed as a dependency; ${ae}` : "Installed as a dependency of another module";
  }
  function Ct(B) {
    return !!(B?.component && B.source !== "local");
  }
  function Xt(B) {
    return B.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function zt(B) {
    return !!(B && $e(B));
  }
  function It(B) {
    return wo(B).some((ae) => $t.value.has(ae));
  }
  function Oe(B) {
    return g.value.find((ae) => Fn(ae, B));
  }
  function x(B, ae) {
    const dt = Xo?.toast;
    typeof dt == "function" ? dt({ severity: B === "ok" ? "success" : "error", summary: ae }) : (n.value = { kind: B, message: ae }, setTimeout(() => {
      n.value?.message === ae && (n.value = null);
    }, 5e3));
  }
  function y() {
    ne.value && K({
      full_name: ne.value.component,
      latest_version: ne.value.version,
      description: ne.value.description
    });
  }
  function We() {
    const B = ne.value && Oe(ne.value.component);
    B && Ct(B) && be(B);
  }
  function Kn() {
    const B = ne.value && Oe(ne.value.component);
    B && zt(B) && ve(B);
  }
  async function qn() {
    H.value = !0, Q.value = null;
    try {
      g.value = zl(await e.listDependencies());
    } catch (B) {
      g.value = [], mt("modules:listDependencies", B), Q.value = Me(B, "dependency graph unavailable");
    }
    H.value = !1;
  }
  async function xn() {
    O.value = !0, F.value = null;
    try {
      Z.value = (await e.fetchAllByKeyword(Bl, 100, !0)).filter(Gi);
    } catch (B) {
      mt("modules:catalog", B), B instanceof on && (B.code === "UNAUTHORIZED" || B.code === "FORBIDDEN") ? v.value = !1 : F.value = Me(B, `failed to load ${Fo} catalog`);
    } finally {
      O.value = !1;
    }
  }
  async function Bt() {
    await Promise.all([qn(), xn()]);
  }
  function K(B) {
    const ae = Pn(B);
    ye.value = {
      mode: "install",
      component: ae,
      version: B.latest_version ? String(B.latest_version) : "",
      currentId: null,
      catalogItem: xe(ae) || B,
      installedDep: null
    };
  }
  function be(B) {
    Ct(B) && (ye.value = {
      mode: "update",
      component: B.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: B.dependencyId || null,
      catalogItem: xe(B.component) || null,
      installedDep: B
    });
  }
  function ge() {
    ye.value = null;
  }
  async function Se() {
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
    LABEL: Fo,
    HUB_PORTAL: Ul,
    UNINSTALL_MIGRATION_OPTIONS: Hl,
    initialLoading: t,
    accessDenied: tt,
    statusBanner: n,
    hubConnected: p,
    hubStatus: b,
    hubToken: k,
    showTokenPanel: S,
    hubConnecting: I,
    hubError: $,
    hubOrgs: T,
    hubIdentity: P,
    hubTokenStored: N,
    hubTokenExpired: M,
    hubTokenIcon: L,
    hubTokenButtonLabel: U,
    hubExpiry: V,
    selected: ne,
    selectedModule: ce,
    detailReadme: Ie,
    detailEntries: ot,
    detailLoading: it,
    detailTab: He,
    detailVersions: Kt,
    envVars: Tt,
    requirements: Fe,
    detailGroups: qt,
    versionMeta: ht,
    selectedCanUpdate: vt,
    selectedUpdateDisabledReason: Ze,
    selectedCanUninstall: Ye,
    selectedIsPrivate: je,
    selectedUninstallBlockedReason: gt,
    entryName: xl,
    entryDesc: Ol,
    entryIcon: Ll,
    installed: g,
    installedFilter: _,
    installedKindFilter: fe,
    installedTotal: rt,
    updateScanLoading: Ee,
    updateAllRunning: wt,
    availableUpdates: Pt,
    installedLoading: H,
    installedError: Q,
    installedOpen: q,
    catalog: Z,
    catalogLoading: O,
    catalogError: F,
    catalogInstalledTotal: et,
    visibleCatalogInstalled: we,
    browseFilter: W,
    sortBy: te,
    availableItems: Ce,
    featured: lt,
    sortedItems: Ot,
    visibleInstalled: ut,
    catalogItemFor: xe,
    installedAccent: Zt,
    installedIcon: Vt,
    installedIsPrivate: Lt,
    installedIsRoot: $e,
    installedRole: Dt,
    installedUsedBy: Rt,
    installedCanUpdate: Ct,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: zt,
    installedMigrationSummary: To,
    updateInfoForDep: Wt,
    updateStatusLabel: Qe,
    updateStatusIcon: an,
    updateStatusBusy: Ft,
    scanInstalledUpdates: xt,
    updateInstalledDependency: Be,
    updateAllAvailable: qe,
    installDialogOpen: Gt,
    installTarget: ye,
    closeInstallDialog: ge,
    onInstallChanged: Se,
    uninstallDialogOpen: bt,
    uninstallDep: st,
    uninstallPolicy: C,
    uninstallRunning: E,
    uninstallPreviewLoading: R,
    uninstallPreview: X,
    uninstallExecution: ie,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: Ve,
    uninstallBlockedReason: yt,
    uninstallActionBlockedReason: Re,
    uninstallPhase: ze,
    uninstallElapsedSec: De,
    previewUninstall: kt,
    executionStepLabel: Zo,
    openDetail: Ke,
    closeDetail: _e,
    detailInstall: y,
    detailUpdate: We,
    detailUninstall: Kn,
    refreshAll: Bt,
    saveHubToken: J,
    clearHubToken: f,
    openUpdateDialog: be,
    openUninstallDialog: ve,
    installedUninstallDisabledReason: Yt,
    runUninstall: at
  };
}
const jl = ["aria-label", "aria-busy"], Kl = /* @__PURE__ */ jt({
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
    const n = e, s = t, i = D(null);
    async function l() {
      await hn();
      const v = i.value;
      v && (n.visible && !v.open ? v.showModal() : !n.visible && v.open && v.close());
    }
    function p(v) {
      v.preventDefault(), n.busy || s("close");
    }
    return Ge(() => n.visible, l), Hn(l), po(() => {
      i.value?.open && i.value.close();
    }), (v, b) => (a(), u("dialog", {
      ref_key: "dialog",
      ref: i,
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: p,
      onClose: b[1] || (b[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      r("header", {
        class: se(e.headerClass)
      }, [
        re(v.$slots, "header"),
        m(o(le), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: b[0] || (b[0] = (k) => s("close"))
        }, {
          default: ee(() => [...b[2] || (b[2] = [
            z("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: se(e.contentClass)
      }, [
        re(v.$slots, "default")
      ], 2),
      v.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: se(e.footerClass)
      }, [
        re(v.$slots, "footer")
      ], 2)) : h("", !0)
    ], 40, jl));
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
}, dr = ["disabled"], Vo = /* @__PURE__ */ jt({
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
    const n = e, s = t, i = D(null), l = D(null), p = D(!1), v = D(""), b = D(0), k = Ri(), S = j(() => {
      const M = v.value.trim().toLowerCase(), L = /* @__PURE__ */ new Map();
      for (const V of n.items) {
        if (!n.remote && M && ![V.title, V.subtitle, V.id, V.group].some((J) => J?.toLowerCase().includes(M))) continue;
        const A = V.group || "Other", d = L.get(A);
        d ? d.push(V) : L.set(A, [V]);
      }
      let U = 0;
      return [...L.entries()].sort((V, A) => V[0].localeCompare(A[0])).map(([V, A]) => ({ group: V, items: A.map((d) => ({ item: d, index: U++ })) }));
    }), I = j(() => S.value.flatMap((M) => M.items)), $ = j(() => n.items.find((M) => M.id === n.modelValue)), T = j(() => I.value[b.value] ? `${k}-${b.value}` : void 0);
    Ge(v, () => {
      b.value = 0;
    }), Ge([p, v], ([M, L]) => {
      M && n.remote && s("search", L);
    }), Ge(() => n.disabled, (M) => {
      M && (p.value = !1);
    }), Ge(p, async (M) => {
      if (!M) {
        i.value?.focus();
        return;
      }
      v.value = "", b.value = Math.max(0, I.value.findIndex(({ item: L }) => L.id === n.modelValue)), await hn(), l.value?.focus();
    });
    function P(M) {
      n.disabled || n.loading || (s("update:modelValue", M.id), p.value = !1);
    }
    async function N(M) {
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
        const V = I.value[b.value];
        V && P(V.item);
        return;
      }
      const L = I.value.length - 1;
      b.value = M.key === "Home" ? 0 : M.key === "End" ? L : Math.max(0, Math.min(L, b.value + (M.key === "ArrowDown" ? 1 : -1))), await hn(), i.value?.getRootNode()?.querySelector(`[id="${T.value}"]`)?.scrollIntoView({ block: "nearest" });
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
        "aria-controls": o(k),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: L[0] || (L[0] = (U) => p.value = !p.value),
        onKeydown: N
      }, [
        r("span", Wl, [
          $.value ? (a(), u("span", Gl, [
            m(o(w), {
              icon: $.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Zl, c($.value.title), 1)
          ])) : (a(), u("span", Yl, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", Xl, [
          m(o(w), {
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
                "onUpdate:modelValue": L[1] || (L[1] = (U) => v.value = U),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(k),
                "aria-activedescendant": T.value,
                onKeydown: N
              }, null, 40, er), [
                [zn, v.value]
              ])
            ]),
            r("ul", {
              id: o(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, ue(S.value, (U) => (a(), u(Y, {
                key: U.group
              }, [
                r("li", nr, c(U.group), 1),
                (a(!0), u(Y, null, ue(U.items, ({ item: V, index: A }) => (a(), u("li", {
                  id: `${o(k)}-${A}`,
                  key: V.id,
                  class: se(["p-select-option kx-ps-option", { "p-select-option-selected": V.id === e.modelValue, "p-focus": A === b.value }]),
                  role: "option",
                  "aria-selected": V.id === e.modelValue,
                  onClick: (d) => P(V),
                  onMousemove: (d) => b.value = A
                }, [
                  m(o(w), {
                    icon: V.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", ir, [
                    r("span", sr, c(V.title), 1),
                    V.subtitle ? (a(), u("span", ar, c(V.subtitle), 1)) : h("", !0)
                  ])
                ], 42, or))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", lr, "Loading…")) : !I.value.length && !e.error ? (a(), u("li", rr, "No matches")) : h("", !0)
            ], 8, tr),
            e.error ? (a(), u("div", ur, c(e.error), 1)) : h("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: L[2] || (L[2] = (U) => s("more"))
            }, "Load more", 8, dr)) : h("", !0)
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
const Do = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function pr(e) {
  return e.severity !== "critical";
}
const fr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Ro(e) {
  return fr.includes(e) ? e : "clean";
}
function mr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function hr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const b of t.modules || []) {
    const k = String(b.module || ""), S = b.version ? String(b.version) : void 0, I = b.outcome_code === "TIMEOUT";
    I && (i ??= b.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const $ = (I ? [] : b.findings || []).map((T, P) => ({
      id: `${k}#${P}`,
      module: k,
      version: S,
      severity: mr(T.severity),
      title: String(T.title || "Issue"),
      detail: T.detail ? String(T.detail) : void 0,
      location: T.location ? String(T.location) : void 0
    }));
    for (const T of $) s.push(T);
    n.push({
      module: k,
      version: S,
      status: Ro(b.status),
      outcomeCode: b.outcome_code,
      summary: b.summary ? String(b.summary) : void 0,
      findings: $
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, p = typeof t.scanned == "number" ? t.scanned : n.length, v = t.overall_status ? Ro(t.overall_status) : cr(s);
  return {
    status: i && v !== "critical" ? "timed_out" : v,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: n,
    findings: s,
    scanned: p,
    total: l
  };
}
const vr = "existing_short";
function br({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: p }) {
  const v = D([]), b = D({}), k = D({}), S = j(() => {
    const C = /* @__PURE__ */ new Map();
    for (const E of v.value) {
      const R = String(E.module || "");
      C.has(R) || C.set(R, []), C.get(R).push(E);
    }
    return Array.from(C.entries()).map(([E, R]) => ({ module: E, items: R, direct: !R.every((X) => On(X, e.component)) })).sort((E, R) => E.direct === R.direct ? E.module.localeCompare(R.module) : E.direct ? -1 : 1);
  }), I = j(() => v.value.filter((C) => !On(C, e.component))), $ = j(() => v.value.filter((C) => !ne(C))), T = j(() => v.value.length - I.value.length), P = j(() => v.value.filter((C) => C.missing === !0).map(me).filter(Boolean)), N = j(() => v.value.filter((C) => !g(C.value)).length), M = j(() => Tt().length), L = D(!1), U = D(null);
  let V = null;
  const A = D(0), d = D({}), J = j(() => Object.keys(d.value).length);
  let f = 0;
  function g(C) {
    return C == null || typeof C == "string" && !C.trim();
  }
  function _(C) {
    return C == null ? "" : typeof C == "object" ? JSON.stringify(C) : String(C);
  }
  function fe(C) {
    if (C.expected_type) return C.expected_type;
    const E = [C.value, C.default, ...(C.suggestions || []).map((R) => R.value)];
    for (const R of E) {
      if (typeof R == "boolean" || typeof R == "number") return typeof R;
      if (Array.isArray(R)) return "array";
      if (R && typeof R == "object") return "object";
    }
    return "string";
  }
  function H(C, E) {
    if (typeof E != "string") return E;
    const R = E.trim(), X = fe(C);
    if (X === "boolean") return /^(true|false)$/.test(R) ? R === "true" : E;
    if (X === "number" || X === "integer") return R && Number.isFinite(Number(R)) ? Number(R) : E;
    if (X === "array" || X === "object")
      try {
        return JSON.parse(R);
      } catch {
        return E;
      }
    return E;
  }
  function Q(C, E) {
    const R = fe(C);
    return R === "array" ? Array.isArray(E) : R === "object" ? E !== null && typeof E == "object" && !Array.isArray(E) : R === "integer" ? typeof E == "number" && Number.isInteger(E) : typeof E === R && (R !== "number" || Number.isFinite(E));
  }
  function q(C) {
    const E = k.value[me(C)];
    return E !== void 0 && !g(E) && !Q(C, H(C, E));
  }
  function Z(C, E) {
    const R = me(C);
    if (!R || ne(C)) return;
    const X = _(E ?? ""), ie = H(C, E ?? ""), de = g(ie) || !Q(C, ie) ? void 0 : { value: typeof ie == "string" ? ie.trim() : ie, transitive: On(C, e.component) };
    if (k.value[R] === X && JSON.stringify(b.value[R]) === JSON.stringify(de)) return;
    k.value = { ...k.value, [R]: X };
    const pe = { ...b.value };
    de ? pe[R] = de : delete pe[R], b.value = pe, i();
  }
  function O(C) {
    return q(C);
  }
  function F(C) {
    const E = fe(C);
    return E === "boolean" ? "expects true or false" : `expects ${E === "integer" || E === "object" || E === "array" ? "an" : "a"} ${E}`;
  }
  const W = j(() => v.value.filter(q).map(me).filter(Boolean));
  function te(C) {
    const E = k.value[me(C)];
    return E !== void 0 ? E : _(C.value);
  }
  function oe(C) {
    return C.missing === !0;
  }
  function ne(C) {
    return On(C, e.component) && C.missing !== !0 && C.value_source !== "provided" && C.value_source !== "provided_bare" && !(me(C) in b.value) && !(me(C) in k.value);
  }
  function ce() {
    const C = [], E = [];
    for (const [R, X] of Object.entries(b.value))
      (X.transitive ? E : C).push({ name: R, value: X.value });
    return { parameters: C, requirement_bindings: E };
  }
  function Ie(C) {
    const E = /* @__PURE__ */ new Set(), R = [];
    for (const X of C.suggestions || []) {
      const ie = _(X.value).trim();
      if (!ie || E.has(ie)) continue;
      E.add(ie);
      const de = String(X.label || ie).trim(), pe = [X.kind, X.source, X.description].filter(Boolean).map(String).join(" | ");
      R.push({ label: de && de !== ie ? `${de} (${ie})` : ie, value: ie, title: pe });
    }
    return R;
  }
  function ot(C) {
    for (const E of t.value?.recommended_parameters || [])
      if (E.name === C && _(E.value).trim() !== "") return _(E.value);
    return "";
  }
  function it(C) {
    const E = new Set((C.suggestions || []).filter((R) => R.source === vr).map((R) => _(R.value).trim()).filter(Boolean));
    return E.size === 1 ? [...E][0] : "";
  }
  function He(C) {
    const E = me(C);
    if (!E || ne(C) || !g(te(C))) return "";
    const R = it(C);
    if (R) return R;
    const X = ot(E).trim();
    if (X) return X;
    const ie = _(C.default).trim();
    if (ie) return ie;
    const de = Ie(C).map((Ve) => Ve.value).filter(Boolean);
    if (de.length === 1) return de[0];
    const pe = Kt(C);
    return pe.length && pe[0].score > 0 && (pe.length === 1 || pe[0].score > pe[1].score) ? pe[0].value : "";
  }
  function Kt(C) {
    return String(C.expected_kind || "").trim() !== "security.scope" ? [] : (C.suggestions || []).map((E) => {
      const R = _(E.value).trim(), X = String(E.label || "").toLowerCase(), ie = String(E.description || "").toLowerCase();
      let de = 0;
      return R || (de -= 1e3), (X.includes("system") || ie.includes("system") || ie.includes("internal")) && (de -= 50), (X.includes("admin") || ie.includes("full access") || ie.includes("assign sparingly")) && (de -= 50), (ie.includes("signed-in") || ie.includes("authenticated")) && (de += 30), (X === "user" || X === "member") && (de += 20), { value: R, score: de };
    }).filter((E) => E.value).sort((E, R) => R.score - E.score || E.value.localeCompare(R.value));
  }
  function Tt() {
    const C = [];
    for (const E of $.value) {
      if (!oe(E)) continue;
      const R = me(E), X = He(E);
      R && X && C.push({ name: R, value: X });
    }
    return C;
  }
  function Fe(C) {
    return He(C) !== "";
  }
  function qt(C) {
    const E = me(C), R = He(C);
    if (!E || !R) {
      s.value = "requirements", A.value++;
      return;
    }
    Z(C, R);
  }
  function ht() {
    const C = Tt();
    if (!C.length) {
      s.value = "requirements", A.value++;
      return;
    }
    for (const E of C) {
      const R = v.value.find((X) => me(X) === E.name);
      R && Z(R, String(E.value));
    }
  }
  function Ne() {
    return $.value.filter((C) => g(te(C)) && (C.missing || C.value_source === "conflict" || C.expected_type || Ie(C).length)).map((C) => ({ name: C.full_id || me(C) }));
  }
  const vt = j(() => Ne().length);
  function Ze(C, E) {
    return g(E) || !Q(C, E) ? !1 : !C.expected_kind || !!C.suggestions?.some((R) => R.value === E);
  }
  function Ye(C) {
    const E = { ...d.value };
    for (const R of C) {
      const X = E[R];
      X?.value !== void 0 && (delete E[R], Z(X, X.value));
    }
    return E;
  }
  async function je(C) {
    if (!p.value || L.value) return;
    const E = Ye(C), R = f;
    if (await l(), R !== f || !p.value) return;
    const X = {};
    for (const ie of $.value) {
      const de = me(ie), pe = E[de];
      pe && g(te(ie)) && ie.expected_type === pe.expected_type && ie.expected_kind === pe.expected_kind && Ze(ie, pe.value) && (X[de] = pe);
    }
    d.value = X;
  }
  function Ke(C) {
    const E = { ...d.value };
    for (const R of C) delete E[R];
    d.value = E;
  }
  function _e(C) {
    !p.value || L.value || Ye(C);
  }
  async function Xe(C) {
    const E = Ne();
    if (!p.value || !E.length || L.value) return;
    bt();
    const R = f, X = new AbortController();
    V = X, L.value = !0, U.value = null, d.value = {}, await new Promise((ie) => {
      let de = !1, pe = !1;
      const Ve = (yt) => {
        if (de) return;
        if (de = !0, clearTimeout(ze), X.signal.aborted || R !== f || V !== X) {
          ie();
          return;
        }
        V = null;
        const Re = yt && typeof yt == "object" ? yt : {};
        if (Re.success === !0) {
          const ve = new Set(E.map((ke) => ke.name)), kt = {}, at = new Map((Re.requirements || []).map((ke) => [ke.full_id, ke]));
          v.value = v.value.map((ke) => ({
            ...ke,
            resolution_error: at.get(ke.full_id)?.resolution_error
          }));
          for (const ke of Re.parameters || []) {
            const Ee = v.value.find((wt) => (wt.full_id || me(wt)) === ke.name || me(wt) === ke.name);
            if (!Ee || !ve.has(Ee.full_id || me(Ee)) || !Ze(Ee, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              U.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            kt[me(Ee)] = { ...Ee, value: ke.value, choice_reason: ke.reason };
          }
          d.value = kt, Object.keys(kt).length ? U.value = { tone: "success", message: "Review AI suggestions before applying." } : U.value || (U.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          U.value = {
            tone: "warning",
            code: Re.code,
            kind: Re.kind,
            details: Re.details,
            message: Re.error || "AI could not resolve these settings. Choose a value manually."
          };
        L.value = !1, ie();
      }, ze = setTimeout(() => {
        Ve({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), X.abort();
      }, 2e4);
      X.signal.addEventListener("abort", () => {
        de || (de = !0, clearTimeout(ze), ie());
      }, { once: !0 });
      const De = n.value, gt = {
        component: De?.component || e.component,
        ...De?.version ? { version: De.version } : {},
        ...De?.id ? { current_id: De.id } : {},
        parameters: De?.parameters || [],
        requirement_bindings: De?.requirement_bindings || [],
        requirements: E,
        signal: X.signal,
        accept: () => {
          de || (pe = !0);
        },
        respond: Ve
      };
      C?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: gt, bubbles: !0, composed: !0 })), pe || Ve({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function Je(C) {
    t.value = C, v.value = (C.requirements || []).filter((R) => R.name !== "required_setup" && R.short_name !== "required_setup");
    const E = new Set(v.value.map(me));
    b.value = Object.fromEntries(Object.entries(b.value).filter(([R]) => E.has(R))), k.value = Object.fromEntries(Object.entries(k.value).filter(([R]) => {
      const X = v.value.find((ie) => me(ie) === R);
      return X !== void 0 && q(X);
    }));
  }
  function bt() {
    V?.abort(), V = null, L.value = !1, f++, d.value = {}, U.value = null;
  }
  function st() {
    bt(), v.value = [], b.value = {}, k.value = {}, L.value = !1, U.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: J,
    acceptSuggestions: je,
    rejectSuggestions: Ke,
    editSuggestions: _e,
    displayValue: _,
    requirements: v,
    requirementGroups: S,
    rootRequirements: I,
    editableRequirements: $,
    transitiveRequirementCount: T,
    missingRequirements: P,
    boundRequirementCount: N,
    autoFitCount: M,
    aiResolving: L,
    aiResolutionNotice: U,
    typeInvalidRequirements: W,
    highlightTick: A,
    aiResolvableCount: vt,
    setParameter: Z,
    requirementTypeInvalid: O,
    requirementTypeHint: F,
    requirementValue: te,
    requirementMissing: oe,
    requirementReadOnly: ne,
    requirementOptions: Ie,
    intent: ce,
    applyPlan: Je,
    recommendedValueFor: ot,
    autoFitValue: He,
    canAutoFitRequirement: Fe,
    autoFitRequirement: qt,
    autoFitRequirements: ht,
    resolveRequirementsWithAI: Xe,
    abortAI: bt,
    resetRequirements: st
  };
}
function Wn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function gr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = D(En()), l = D(/* @__PURE__ */ new Set()), p = D(!1);
  let v = 0, b = null;
  const k = j(() => i.value.findings.filter(pr)), S = j(() => k.value.filter((L) => !l.value.has(L.id)));
  function I(L) {
    const U = new Set(l.value);
    U.add(L.id), l.value = U;
  }
  function $() {
    const L = new Set(l.value);
    for (const U of k.value) L.add(U.id);
    l.value = L;
  }
  function T(L) {
    const U = L ? Wn(L) : null;
    U !== b && (v++, b = U, i.value = { ...En(), total: L?.length || 0 }, l.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function P() {
    const L = n.value?.install_payload;
    if (!t || !e.component || !s.value || !L) return;
    const U = n.value?.graph || [], V = Wn(U), A = ++v;
    l.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: U.length };
    try {
      const d = await t.scan({ component: L.component, version: L.version });
      if (A !== v) return;
      const J = hr(d);
      if (Wn(J.modules) !== V)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = J;
    } catch (d) {
      if (A === v) {
        let J = "error", f = Me(d, "The reviewer did not return a result.");
        d instanceof on && (d.code === "TIMEOUT" || d.status === 504 ? (J = "timed_out", d.code !== "TIMEOUT" && (f = "The reviewer did not respond before the deadline.")) : (d.code === "UNAVAILABLE" || d.code === "UNKNOWN" || d.code === "NETWORK" || d.status === 404 || d.status === 503) && (J = "unavailable")), i.value = { ...En(), status: J, total: U.length, error: f };
      }
    }
  }
  function N() {
    const L = n.value?.graph || [];
    v++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: L.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), p.value = !1;
  }
  function M() {
    v++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: p, softFindings: k, unacknowledgedSoft: S, acknowledge: I, acknowledgeAllSoft: $, resetScanForPlan: T, runScanNow: P, skipScan: N, cancelScan: M };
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
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function wr(e, t) {
  const n = mo(Nn), s = D("overview"), i = D(""), l = D("pin"), p = D([]), v = D(!1), b = j(() => [
    { label: "latest", value: "" },
    ...p.value.map((K) => String(K.version || "")).filter(Boolean).map((K) => ({ label: K, value: K }))
  ]), k = j(() => p.value.find((K) => K.version === i.value) || p.value[0]);
  function S() {
    const K = i.value.trim().replace(/^>=?/, "");
    if (K)
      return l.value === "track" ? `>=${K}` : K;
  }
  const I = j(() => e.installedDep ? ft(e.installedDep) : ""), $ = D(""), T = D(!1), P = D(null), N = D(null), M = D(!1), L = D(!1), U = D(null), V = D(null), A = D(null), d = j(() => (P.value?.graph || []).filter((K) => K.direct || K.module === e.component)), J = j(() => (P.value?.graph || []).filter((K) => !K.direct && K.module !== e.component)), f = j(() => Zi(P.value?.graph || [])), g = j(() => {
    const K = [], be = (ge, Se) => {
      for (const B of ge)
        K.push({ ...B, level: Se }), be(B.children, Se + 1);
    };
    return be(f.value, 0), K;
  }), _ = j(() => P.value?.module_count || P.value?.graph?.length || 0), fe = j(() => (P.value?.graph || []).reduce((K, be) => K + (be.size_bytes || 0), 0));
  function H(K) {
    return Ji(K, { currentVersion: I.value, targetModule: e.component });
  }
  const Q = br({ props: e, plan: P, plannedRequest: N, activeSection: s, invalidatePlan: x, refreshPlan: It, planCurrent: L }), {
    pendingSuggestions: q,
    pendingCount: Z,
    acceptSuggestions: O,
    rejectSuggestions: F,
    editSuggestions: W,
    displayValue: te,
    requirements: oe,
    requirementGroups: ne,
    rootRequirements: ce,
    transitiveRequirementCount: Ie,
    editableRequirements: ot,
    missingRequirements: it,
    boundRequirementCount: He,
    autoFitCount: Kt,
    aiResolvableCount: Tt,
    aiResolving: Fe,
    aiResolutionNotice: qt,
    resolveRequirementsWithAI: ht,
    highlightTick: Ne,
    setParameter: vt,
    requirementValue: Ze,
    requirementMissing: Ye,
    requirementReadOnly: je,
    requirementOptions: Ke,
    typeInvalidRequirements: _e,
    requirementTypeInvalid: Xe,
    requirementTypeHint: Je,
    canAutoFitRequirement: bt,
    autoFitRequirement: st,
    autoFitRequirements: C,
    intent: E,
    applyPlan: R,
    resetRequirements: X,
    abortAI: ie
  } = Q, de = D("up"), pe = D([]), Ve = j(() => pe.value.length > 0), ze = j({
    get: () => Ve.value ? "up" : de.value,
    set: (K) => {
      de.value = K;
    }
  }), De = j(() => Ve.value ? [Gn[0]] : Gn), gt = j(() => P.value?.migrations || []), yt = j(() => P.value?.dependency?.id || P.value?.install_payload?.id || ""), Re = gr({ props: e, hub: n, plan: P, planCurrent: L }), {
    scan: ve,
    acknowledged: kt,
    criticalConfirmed: at,
    softFindings: ke,
    unacknowledgedSoft: Ee,
    acknowledge: wt,
    acknowledgeAllSoft: Pt,
    resetScanForPlan: Wt,
    runScanNow: Qe,
    skipScan: an,
    cancelScan: Ft
  } = Re, xt = j(() => {
    const K = M.value || Fe.value ? { tone: "loading" } : Z.value ? { tone: "warn", badge: String(Z.value) } : it.value.length || _e.value.length ? { tone: "danger", badge: String(it.value.length + _e.value.length) } : oe.value.length ? { tone: "ok" } : { tone: "none" }, be = {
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
      modules: M.value ? { tone: "loading" } : P.value ? { tone: "none", badge: String(_.value) } : { tone: "none" },
      requirements: K,
      scan: { tone: be, badge: ve.value.findings.length ? String(ve.value.findings.length) : void 0 },
      review: gt.value.length ? { tone: "none", badge: String(gt.value.length) } : { tone: "none" }
    };
  }), Be = D(!1), qe = D(!1), $t = D(null), St = D(null), Ce = D(null), lt = D(null), ln = j(() => Zn($t.value || lt.value)), Ot = D(""), rt = D(0);
  let ut = null, et = null, we = 0, tt = 0, ye = 0;
  function Gt() {
    Ot.value = "", rt.value = 0;
    const K = Date.now();
    ut = setInterval(() => {
      rt.value = Math.floor((Date.now() - K) / 1e3);
    }, 250);
    try {
      const be = es("keeper.hub", (ge) => {
        const Se = yr[kr(ge)];
        Se && (Ot.value = Se);
      });
      et = typeof be == "function" ? be : null;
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
  function Zt() {
    const { parameters: K, requirement_bindings: be } = E(), Se = [...(e.mode === "update" ? Vn(e.installedDep?.parameters) : []).filter((B) => !K.some((ae) => ae.name === B.name || !B.name.includes(":") && ae.name.split(":").pop() === B.name)), ...K];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: ze.value,
      parameters: Se.length ? Se : void 0,
      requirement_bindings: be.length ? be : void 0
    };
  }
  function Vt(K, be) {
    const ge = Xo?.toast;
    typeof ge == "function" && ge({ severity: K === "ok" ? "success" : "error", summary: be });
  }
  async function Lt(K) {
    const be = P.value;
    if (!n || !e.component || !be || !L.value || tn(be) || Z.value || Fe.value) return;
    const ge = ++ye, Se = () => ge === ye && e.open;
    K ? qe.value = !0 : Be.value = !0, $t.value = null, Ce.value = null, St.value = null, lt.value = null, K || Gt();
    let B = !1;
    try {
      if (!K && e.mode === "update" && e.component === lo) {
        if (await ro(n)) throw new Error(vi);
        if (!Se()) return;
      }
      const ae = await Dn(n, be, K);
      if (!Se() || (K || await Qi(n, pe.value, {
        isCurrent: Se,
        onPhase: (dt) => {
          Ot.value = dt;
        }
      }), !Se())) return;
      if ($t.value = ae, !K) {
        const dt = e.mode === "update" ? "updated" : "installed";
        Vt("ok", `Module ${dt}: ${ae.dependency?.id || e.component}`), ao(), B = !0;
      }
    } catch (ae) {
      if (!Se()) return;
      mt("install:run", ae), ae instanceof on && (Ce.value = ae.code, lt.value = ae.details), St.value = Me(ae, K ? "preview failed" : "install failed"), Vt("error", St.value);
    } finally {
      ge === ye && (K ? qe.value = !1 : (Be.value = !1, xe()));
    }
    B && t("changed");
  }
  const $e = j(() => !P.value || U.value ? "modules" : Z.value || Fe.value || it.value.length || _e.value.length || !L.value || tn(P.value) ? "requirements" : ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !at.value || Ee.value.length ? "scan" : null), Dt = j(() => Be.value || qe.value || M.value || !P.value || !!U.value || !L.value || Z.value > 0 || Fe.value || ve.value.status === "scanning" || s.value === "scan" && ve.value.status === "idle"), Rt = j(() => {
    if (Z.value) return `Review ${Z.value} AI suggestion${Z.value === 1 ? "" : "s"}`;
    if (Fe.value) return "Resolving settings…";
    if (!L.value) return "Validating settings…";
    const K = it.value.length;
    return K ? `${K} required setting${K === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Yt = j(() => Be.value || qe.value || M.value || !P.value || !!U.value || !L.value || Z.value > 0 || Fe.value), Ct = j(() => Be.value ? e.mode === "update" ? "Updating…" : "Installing…" : ve.value.status === "scanning" ? "Waiting for security scan…" : $e.value === "scan" && ve.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ve.value.status === "timed_out" && (!$e.value || $e.value === "scan") ? $e.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : $e.value === "scan" && s.value === "scan" && (ve.value.status === "warnings" || ve.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Xt() {
    if (Dt.value) return;
    const K = $e.value;
    if (K === "requirements") {
      s.value = "requirements", Ne.value++;
      return;
    }
    if (K === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !at.value || (Pt(), $e.value)) return;
    }
    if (K === "modules") {
      s.value = "modules";
      return;
    }
    Lt(!1);
  }
  function zt() {
    if (!P.value || !L.value || tn(P.value) || Z.value || Fe.value || _e.value.length) {
      s.value = "requirements", Ne.value++;
      return;
    }
    s.value = "review", Lt(!0);
  }
  async function It() {
    if (!n || !e.component) return;
    Oe && (clearTimeout(Oe), Oe = null);
    const K = ++we;
    L.value = !1, M.value = !0, U.value = null, V.value = null, A.value = null;
    const be = Zt();
    try {
      const ge = await n.planInstall(be);
      if (K !== we || !e.open) return;
      const Se = Xi(ge.requirements || []);
      if (pe.value = Se, K !== we) return;
      N.value = be, R(ge), L.value = _e.value.length === 0, Wt(ge.graph || []);
    } catch (ge) {
      if (K !== we || !e.open) return;
      mt("install:plan", ge), P.value = null, N.value = null, ve.value = En(), U.value = Me(ge, "failed to plan install"), ge instanceof on && (V.value = ge.code, A.value = ge.details);
    } finally {
      K === we && (M.value = !1);
    }
  }
  let Oe = null;
  function x() {
    we++, L.value = !1, ie(), y();
  }
  function y() {
    Oe && clearTimeout(Oe), Oe = setTimeout(() => {
      It();
    }, 350);
  }
  async function We() {
    if (p.value = [], !(!n || !e.component)) {
      v.value = !0;
      try {
        const K = await n.listVersions(e.component);
        p.value = K.items || [];
      } catch (K) {
        mt("install:versions", K);
      } finally {
        v.value = !1;
      }
    }
  }
  async function Kn() {
    if ($.value = "", !(!n || !e.component)) {
      T.value = !0;
      try {
        const K = await n.getReadme(e.component);
        $.value = K.content || "";
      } catch {
      } finally {
        T.value = !1;
      }
    }
  }
  function qn() {
    we++, s.value = "overview", P.value = null, N.value = null, L.value = !1, M.value = !1, pe.value = [], Be.value = !1, qe.value = !1, U.value = null, V.value = null, A.value = null, ze.value = "up", $t.value = null, St.value = null, Ce.value = null, lt.value = null, X(), Wt(), $.value = "", p.value = [];
  }
  async function xn() {
    const K = ++tt;
    qn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([We(), Kn()]), !(!e.open || K !== tt) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await It());
  }
  Ge(() => e.open, (K) => {
    if (K) {
      xn();
      return;
    }
    ie(), xe(), ye++, Be.value = !1, qe.value = !1, tt++, we++, Ft(), Oe && (clearTimeout(Oe), Oe = null);
  }, { immediate: !0 }), Ge([i, l], () => {
    e.open && n && x();
  }, { flush: "sync" }), Ge(ze, () => {
    e.open && n && (P.value || M.value) && x();
  }, { flush: "sync" }), fo(() => {
    ye++, ie(), xe(), tt++, we++, Ft(), Oe && clearTimeout(Oe);
  });
  function Bt() {
    ie(), ye++, Be.value = !1, qe.value = !1, xe(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: xt,
    blockingSection: $e,
    // version
    version: i,
    versionMode: l,
    versionOptions: b,
    versionsLoading: v,
    versionMeta: k,
    currentVersion: I,
    // overview
    readme: $,
    readmeLoading: T,
    // plan
    plan: P,
    planCurrent: L,
    planLoading: M,
    planError: U,
    planCode: V,
    planErrorDetails: A,
    directModules: d,
    transitiveModules: J,
    planTree: f,
    planRows: g,
    moduleCount: _,
    totalSize: fe,
    badgesForNode: H,
    // requirements
    requirements: oe,
    requirementGroups: ne,
    rootRequirements: ce,
    editableRequirements: ot,
    transitiveRequirementCount: Ie,
    missingRequirements: it,
    boundRequirementCount: He,
    autoFitCount: Kt,
    aiResolvableCount: Tt,
    aiResolving: Fe,
    aiResolutionNotice: qt,
    resolveRequirementsWithAI: ht,
    pendingSuggestions: q,
    pendingCount: Z,
    acceptSuggestions: O,
    rejectSuggestions: F,
    editSuggestions: W,
    displayValue: te,
    highlightTick: Ne,
    setParameter: vt,
    requirementValue: Ze,
    requirementMissing: Ye,
    requirementReadOnly: je,
    requirementOptions: Ke,
    requirementConfiguredBy: Yi,
    typeInvalidRequirements: _e,
    requirementTypeInvalid: Xe,
    requirementTypeHint: Je,
    canAutoFitRequirement: bt,
    autoFitRequirement: st,
    autoFitRequirements: C,
    // review / options
    requiredSetup: Ve,
    migrationPolicy: ze,
    migrationOptions: De,
    migrations: gt,
    destinationId: yt,
    INSTALL_MIGRATION_OPTIONS: Gn,
    // scan
    scan: ve,
    acknowledged: kt,
    criticalConfirmed: at,
    softFindings: ke,
    unacknowledgedSoft: Ee,
    acknowledge: wt,
    acknowledgeAllSoft: Pt,
    runScanNow: Qe,
    skipScan: an,
    // execution
    running: Be,
    dryRunning: qe,
    result: $t,
    resultError: St,
    resultCode: Ce,
    resultErrorDetails: lt,
    resultExecution: ln,
    executionStepLabel: Zo,
    progressPhase: Ot,
    elapsedSec: rt,
    requirementStatusMessage: Rt,
    primaryDisabled: Dt,
    previewDisabled: Yt,
    primaryLabel: Ct,
    primaryAction: Xt,
    preview: zt,
    refreshPlan: It,
    close: Bt
  };
}
const $r = { class: "km-2p-head-icon" }, Sr = { class: "km-2p-head-text" }, Cr = { class: "km-2p-head-title" }, Ir = { class: "km-2p-head-sub" }, _r = { class: "km-dim km-mono" }, xr = { class: "km-2p" }, Or = {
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
}, Pr = { class: "km-sec" }, Fr = { class: "km-ov-hero" }, Vr = { class: "km-ov-icon" }, Dr = { class: "km-grow km-min0" }, Rr = { class: "km-row-wrap" }, Br = { class: "km-ov-name" }, Ur = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Hr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Nr = { class: "km-ov-org km-mono" }, jr = {
  key: 0,
  class: "km-ov-desc"
}, Kr = {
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
}, mu = { class: "km-mrow-badge kx-tag-caps" }, hu = { class: "km-mrow-name km-mono" }, vu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, bu = {
  key: 3,
  class: "km-dim km-mono"
}, gu = {
  key: 4,
  class: "km-dim"
}, yu = { class: "km-sec" }, ku = {
  key: 1,
  class: "km-empty-inline"
}, wu = { class: "km-sec-title" }, $u = { class: "km-dim" }, Su = { class: "km-req-toolbar" }, Cu = {
  key: 0,
  class: "km-code"
}, Iu = {
  key: 1,
  class: "km-code"
}, _u = {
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
}, Fu = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Vu = ["id"], Du = ["value", "title"], Ru = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Bu = { class: "km-req-foot" }, Uu = {
  key: 0,
  class: "km-req-src"
}, Hu = {
  key: 1,
  class: "km-req-invalid"
}, Nu = {
  key: 2,
  class: "km-req-invalid"
}, ju = {
  key: 3,
  class: "km-req-info"
}, Ku = {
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
}, hd = { class: "km-grow km-min0" }, vd = { class: "km-finding-head" }, bd = { class: "km-finding-title" }, gd = {
  key: 0,
  class: "km-finding-detail"
}, yd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, kd = ["onClick"], wd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, $d = {
  key: 3,
  class: "km-check km-mt"
}, Sd = { class: "km-sec" }, Cd = { class: "km-sec-title" }, Id = { class: "km-review-grid" }, _d = { class: "km-review-tile" }, xd = { class: "km-review-tile" }, Od = { class: "km-review-tile" }, Ld = { class: "km-review-tile" }, zd = { class: "km-field" }, Ad = {
  key: 0,
  class: "km-hint"
}, Md = {
  key: 1,
  class: "km-mig-list"
}, Ed = { class: "km-mono km-trunc" }, Td = { class: "km-chip" }, Pd = { class: "km-hint" }, Fd = { class: "km-adv" }, Vd = { class: "km-adv-body" }, Dd = { class: "km-meta-row" }, Rd = { class: "km-mono" }, Bd = { class: "km-meta-row" }, Ud = { class: "km-mono" }, Hd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Nd = { class: "km-panel-title" }, jd = {
  key: 0,
  class: "km-dim"
}, Kd = {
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
}, ic = /* @__PURE__ */ jt({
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
    const n = e, i = wr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = j(() => n.catalogItem || { full_name: n.component, component: n.component }), v = j(() => bn(p.value)), b = j(() => n.mode === "update" ? "Update module" : "Install module");
    function k(A) {
      const d = i.requirementOptions(A), J = i.requirementValue(A);
      return J && !d.some((f) => f.value === J) ? [{ label: `${J} (current)`, value: J }, ...d] : d;
    }
    function S(A) {
      return `km-req-options-${me(A).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function I(A) {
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
    const $ = D(null), T = D(!1);
    let P;
    fo(() => clearTimeout(P)), Ge(() => i.highlightTick.value, async (A, d, J) => {
      let f = !0;
      if (J(() => {
        f = !1;
      }), i.activeSection.value !== "requirements" || (await hn(), !f)) return;
      $.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), T.value = !0, clearTimeout(P), P = setTimeout(() => {
        T.value = !1;
      }, 1200);
    });
    function N(A) {
      return Do[A.severity].tone;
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
    const V = j(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return Hn(() => {
      Yo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (A, d) => {
      const J = Le("wc-render-markdown");
      return a(), he(Kl, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: b.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ht({ "--accent": v.value }),
        onClose: d[21] || (d[21] = (f) => o(i).close())
      }, {
        header: ee(() => [
          r("span", $r, [
            m(o(w), {
              icon: o(sn)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", Sr, [
            r("span", Cr, c(b.value), 1),
            r("span", Ir, [
              z(c(o(nn)(p.value)) + " ", 1),
              r("span", _r, c(n.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          o(i).running.value ? (a(), u("div", ec, [
            m(o(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", tc, c(V.value), 1),
            r("span", nc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), u("span", oc, [
              m(o(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              z(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : h("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), he(o(le), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[16] || (d[16] = (f) => o(i).autoFitRequirements())
            }, {
              default: ee(() => [
                m(o(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[79] || (d[79] = z(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : h("", !0),
            d[83] || (d[83] = r("span", { class: "km-grow" }, null, -1)),
            m(o(le), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[17] || (d[17] = (f) => o(i).close())
            }, {
              default: ee(() => [...d[80] || (d[80] = [
                z("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), he(o(le), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[18] || (d[18] = (f) => o(i).skipScan())
            }, {
              default: ee(() => [
                m(o(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[81] || (d[81] = z(" Skip scan ", -1))
              ]),
              _: 1
            })) : h("", !0),
            m(o(le), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[19] || (d[19] = (f) => o(i).preview())
            }, {
              default: ee(() => [
                m(o(w), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: se(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[82] || (d[82] = z(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            m(o(le), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[20] || (d[20] = (f) => o(i).primaryAction())
            }, {
              default: ee(() => [
                m(o(w), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                z(" " + c(o(i).primaryLabel.value), 1)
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
                class: se(["km-2p-navitem", { active: o(i).activeSection.value === f.key }]),
                onClick: (g) => o(i).activeSection.value = f.key
              }, [
                m(o(w), {
                  icon: f.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", zr, c(f.label), 1),
                r("span", Ar, [
                  o(i).sectionStatus.value[f.key].tone === "loading" ? (a(), he(o(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[f.key].tone === "ok" ? (a(), he(o(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[f.key].tone === "danger" ? (a(), u("span", Mr)) : o(i).sectionStatus.value[f.key].tone === "warn" ? (a(), u("span", Er)) : h("", !0),
                  o(i).sectionStatus.value[f.key].badge ? (a(), u("span", Tr, c(o(i).sectionStatus.value[f.key].badge), 1)) : h("", !0)
                ])
              ], 10, Lr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: $,
              class: "km-2p-main"
            }, [
              Ue(r("section", Pr, [
                r("div", Fr, [
                  r("span", Vr, [
                    m(o(w), {
                      icon: o(sn)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Dr, [
                    r("div", Rr, [
                      r("span", Br, c(o(nn)(p.value)), 1),
                      o(pn)(p.value) ? (a(), u("span", Ur, "app")) : h("", !0),
                      p.value.deprecated ? (a(), u("span", Hr, "deprecated")) : h("", !0)
                    ]),
                    r("div", Nr, c(n.component), 1)
                  ])
                ]),
                p.value.description ? (a(), u("p", jr, c(p.value.description), 1)) : h("", !0),
                n.mode === "update" && !n.currentId ? (a(), u("p", Kr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : h("", !0),
                r("div", qr, [
                  d[23] || (d[23] = r("label", { class: "km-label" }, "Version", -1)),
                  m(Vo, {
                    modelValue: o(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (f) => o(i).version.value = f),
                    items: o(i).versionOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Wr, [
                    r("button", {
                      class: se(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                      "aria-pressed": o(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (f) => o(i).versionMode.value = "pin")
                    }, [
                      m(o(w), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      z(" Pin " + c(o(i).version.value || "latest"), 1)
                    ], 10, Gr),
                    r("button", {
                      class: se(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                      "aria-pressed": o(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (f) => o(i).versionMode.value = "track")
                    }, [
                      m(o(w), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      d[22] || (d[22] = z(" Track updates ", -1))
                    ], 10, Zr)
                  ]),
                  r("p", Yr, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", Xr, [
                  r("div", Jr, [
                    m(o(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(o(gn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (a(), u("div", Qr, [
                    m(o(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : h("", !0),
                  p.value.license ? (a(), u("div", eu, [
                    m(o(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(o(Bn)(p.value.license)), 9, tu)
                  ])) : h("", !0),
                  p.value.type ? (a(), u("div", nu, [
                    m(o(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : h("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), u("div", ou, [
                    m(o(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : h("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), u("div", iu, [
                    m(o(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = r("span", null, "Size", -1)),
                    r("b", null, c(o(fn)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : h("", !0),
                  p.value.update_time ? (a(), u("div", su, [
                    m(o(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(o(Un)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : h("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), u("div", au, [
                  m(o(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[31] || (d[31] = z(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), u("article", lu, [
                  m(J, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : h("", !0)
              ], 512), [
                [dn, o(i).activeSection.value === "overview"]
              ]),
              Ue(r("section", ru, [
                o(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[32] || (d[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, ue(4, (f) => r("div", {
                    class: "km-skel km-skel-card",
                    key: f
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), u("div", uu, [
                  o(i).planCode.value ? (a(), u("span", du, c(o(i).planCode.value), 1)) : h("", !0),
                  z(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  r("div", cu, [
                    m(o(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    z(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), u("span", pu, "· " + c(o(fn)(o(i).totalSize.value)), 1)) : h("", !0)
                  ]),
                  d[34] || (d[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(Y, null, ue(o(i).planRows.value, (f) => (a(), u("div", {
                    key: f.path || f.module,
                    class: se(["km-mrow", { "km-mrow-direct": f.direct || f.module === n.component, "km-mrow-transitive": !(f.direct || f.module === n.component) }]),
                    style: Ht({ "--tree-level": f.level })
                  }, [
                    f.level > 0 ? (a(), he(o(w), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", fu)),
                    r("span", mu, c(f.direct || f.module === n.component ? "direct" : "transitive"), 1),
                    r("span", hu, c(f.module), 1),
                    f.version ? (a(), u("span", vu, c(f.version), 1)) : h("", !0),
                    f.constraint ? (a(), u("span", bu, c(f.constraint), 1)) : h("", !0),
                    d[33] || (d[33] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(Y, null, ue(o(i).badgesForNode(f), (g) => (a(), u("span", {
                      key: g.label,
                      class: se(L(g.tone))
                    }, c(g.label), 3))), 128)),
                    f.size_bytes ? (a(), u("span", gu, c(o(fn)(f.size_bytes)), 1)) : h("", !0)
                  ], 6))), 128))
                ], 64)) : h("", !0)
              ], 512), [
                [dn, o(i).activeSection.value === "modules"]
              ]),
              Ue(r("section", yu, [
                o(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[35] || (d[35] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(Y, null, ue(3, (f) => r("div", {
                    class: "km-skel km-skel-field",
                    key: f
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), u(Y, { key: 2 }, [
                  r("div", wu, [
                    m(o(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[37] || (d[37] = z(" Configuration ", -1)),
                    r("span", $u, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", Su, [
                    d[39] || (d[39] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), he(o(le), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[3] || (d[3] = (f) => o(i).resolveRequirementsWithAI($.value))
                    }, {
                      default: ee(() => [
                        m(o(w), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: se(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        z(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : h("", !0),
                    o(i).missingRequirements.value.length ? (a(), he(o(le), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[4] || (d[4] = (f) => o(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        m(o(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[38] || (d[38] = z(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : h("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: se(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), u("span", Cu, c(o(i).aiResolutionNotice.value.code), 1)) : h("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), u("span", Iu, c(o(i).aiResolutionNotice.value.kind), 1)) : h("", !0),
                    z(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), u("pre", _u, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : h("", !0)
                  ], 2)) : h("", !0),
                  o(i).pendingCount.value ? (a(), u("div", xu, [
                    r("span", Ou, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    m(o(le), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (f) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[40] || (d[40] = [
                        z("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    m(o(le), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (f) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[41] || (d[41] = [
                        z("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    m(o(le), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[7] || (d[7] = (f) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[42] || (d[42] = [
                        z("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : h("", !0),
                  (a(!0), u(Y, null, ue(o(i).requirementGroups.value, (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-req-group"
                  }, [
                    r("div", Lu, [
                      m(o(w), {
                        icon: f.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", zu, c(f.module), 1),
                      f.direct ? h("", !0) : (a(), u("span", Au, "dependency"))
                    ]),
                    (a(!0), u(Y, null, ue(f.items, (g) => (a(), u("div", {
                      key: o(me)(g),
                      class: se(["km-req", { "is-missing": o(i).requirementMissing(g), "is-invalid": o(i).requirementTypeInvalid(g), "is-flash": T.value && (o(i).requirementMissing(g) || o(i).requirementTypeInvalid(g)) }])
                    }, [
                      r("div", Mu, [
                        r("span", Eu, c(g.name || o(me)(g)), 1),
                        g.required || g.missing ? (a(), u("span", Tu, "required")) : h("", !0),
                        g.expected_kind ? (a(), u("span", Pu, c(g.expected_kind), 1)) : h("", !0),
                        d[44] || (d[44] = r("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(g) && o(i).canAutoFitRequirement(g) ? (a(), he(o(le), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (_) => o(i).autoFitRequirement(g)
                        }, {
                          default: ee(() => [
                            m(o(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[43] || (d[43] = z(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : h("", !0)
                      ]),
                      o(i).requirementReadOnly(g) ? (a(), u("div", Ru, c(o(i).requirementValue(g) || o(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || o(me)(g),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(g),
                          list: k(g).length ? S(g) : void 0,
                          placeholder: o(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: (_) => o(i).setParameter(g, _.target.value)
                        }, null, 40, Fu),
                        k(g).length ? (a(), u("datalist", {
                          key: 0,
                          id: S(g)
                        }, [
                          (a(!0), u(Y, null, ue(k(g), (_) => (a(), u("option", {
                            key: _.value,
                            value: _.value,
                            title: _.title
                          }, c(_.label), 9, Du))), 128))
                        ], 8, Vu)) : h("", !0)
                      ], 64)),
                      r("div", Bu, [
                        I(g) ? (a(), u("span", Uu, [
                          m(o(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(I(g)), 1)
                        ])) : h("", !0),
                        o(i).requirementTypeInvalid(g) ? (a(), u("span", Hu, [
                          m(o(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(o(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", Nu, [
                          m(o(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : h("", !0),
                        o(i).requirementMissing(g) && !o(i).canAutoFitRequirement(g) ? (a(), u("span", ju, [
                          m(o(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[45] || (d[45] = z(" choose a value to continue ", -1))
                        ])) : h("", !0),
                        o(i).requirementReadOnly(g) ? (a(), u("span", Ku, [
                          m(o(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" configured by " + c(o(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : h("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(me)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || o(me)(g)}`
                      }, [
                        r("div", Wu, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(me)(g)].value)), 1),
                        r("p", null, c(o(i).pendingSuggestions.value[o(me)(g)].choice_reason), 1),
                        r("div", Gu, [
                          m(o(le), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (_) => o(i).acceptSuggestions([o(me)(g)])
                          }, {
                            default: ee(() => [...d[46] || (d[46] = [
                              z("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          m(o(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: (_) => o(i).rejectSuggestions([o(me)(g)])
                          }, {
                            default: ee(() => [...d[47] || (d[47] = [
                              z("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          m(o(le), {
                            size: "small",
                            severity: "secondary",
                            onClick: (_) => o(i).editSuggestions([o(me)(g)])
                          }, {
                            default: ee(() => [...d[48] || (d[48] = [
                              z("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, qu)) : h("", !0),
                      g.resolution_error ? (a(), u("div", Zu, [
                        r("span", Yu, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        z(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", Xu, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : h("", !0)
                      ])) : h("", !0),
                      g.description ? (a(), u("div", Ju, c(g.description), 1)) : h("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", ku, [
                  m(o(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[36] || (d[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [dn, o(i).activeSection.value === "requirements"]
              ]),
              Ue(r("section", Qu, [
                r("div", ed, [
                  m(o(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[49] || (d[49] = z(" Security scan", -1))
                ]),
                d[64] || (d[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), u("div", td, [
                  m(o(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  m(o(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[8] || (d[8] = (f) => o(i).skipScan())
                  }, {
                    default: ee(() => [
                      m(o(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[50] || (d[50] = z(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  m(o(le), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (f) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(o(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[51] || (d[51] = z(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), u("div", nd, [
                  m(o(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[54] || (d[54] = z(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  m(o(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (f) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(o(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = z(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), u("div", od, [
                  m(o(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", id, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), u("div", sd, [
                  m(o(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), u("div", ad, [
                  d[56] || (d[56] = r("strong", null, "Security scan failed.", -1)),
                  z(" " + c(o(i).scan.value.error) + " ", 1),
                  m(o(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (f) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(o(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = z(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), u("div", ld, [
                  m(o(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[58] || (d[58] = r("strong", null, "Security scan unavailable.", -1)),
                  z(" " + c(o(i).scan.value.error) + " ", 1),
                  m(o(le), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (f) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(o(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[57] || (d[57] = z(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(Y, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), u("div", rd, [
                    m(o(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[60] || (d[60] = r("strong", null, "The security review timed out.", -1)),
                    z(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    m(o(le), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[13] || (d[13] = (f) => o(i).runScanNow())
                    }, {
                      default: ee(() => [
                        m(o(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[59] || (d[59] = z(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), u("p", ud, c(o(i).scan.value.summary), 1)) : h("", !0),
                  o(i).scan.value.status === "critical" ? (a(), u("div", dd, [
                    m(o(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[61] || (d[61] = z(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : h("", !0),
                  (a(!0), u(Y, null, ue(o(i).scan.value.modules.filter((f) => f.outcomeCode !== "TIMEOUT"), (f) => (a(), u("div", {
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
                        ], 64)) : h("", !0)
                      ]),
                      d[62] || (d[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", fd, c(f.status), 1)
                    ]),
                    f.summary ? (a(), u("p", md, c(f.summary), 1)) : h("", !0),
                    (a(!0), u(Y, null, ue(f.findings, (g) => (a(), u("div", {
                      key: g.id,
                      class: se(["km-finding", `km-sev-${N(g)}`])
                    }, [
                      m(o(w), {
                        icon: o(Do)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", hd, [
                        r("div", vd, [
                          r("span", bd, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", gd, c(g.detail), 1)) : h("", !0),
                        g.location ? (a(), u("div", yd, c(g.location), 1)) : h("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: se(["km-ack", { done: o(i).acknowledged.value.has(g.id) }]),
                          onClick: (_) => o(i).acknowledge(g)
                        }, [
                          m(o(w), {
                            icon: o(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          z(" " + c(o(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, kd)) : h("", !0)
                      ])
                    ], 2))), 128)),
                    f.findings.length ? h("", !0) : (a(), u("p", wd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), u("label", $d, [
                    Ue(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[14] || (d[14] = (f) => o(i).criticalConfirmed.value = f)
                    }, null, 512), [
                      [Bi, o(i).criticalConfirmed.value]
                    ]),
                    d[63] || (d[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : h("", !0)
                ], 64))
              ], 512), [
                [dn, o(i).activeSection.value === "scan"]
              ]),
              Ue(r("section", Sd, [
                r("div", Cd, [
                  m(o(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[65] || (d[65] = z(" Review & install", -1))
                ]),
                r("div", Id, [
                  r("div", _d, [
                    m(o(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).moduleCount.value), 1),
                    d[66] || (d[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", xd, [
                    m(o(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[67] || (d[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", Od, [
                    m(o(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).migrations.value.length), 1),
                    d[68] || (d[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", Ld, [
                    m(o(w), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scan.value.findings.length), 1),
                    d[69] || (d[69] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", zd, [
                  d[72] || (d[72] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  m(Vo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[15] || (d[15] = (f) => o(i).migrationPolicy.value = f),
                    items: o(i).migrationOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), u("p", Ad, "This module requires setup. Installation completes after migrations and setup pass verification.")) : h("", !0),
                  o(i).migrations.value.length ? (a(), u("div", Md, [
                    (a(!0), u(Y, null, ue(o(i).migrations.value, (f) => (a(), u("div", {
                      key: f.id,
                      class: "km-mig-row"
                    }, [
                      m(o(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", Ed, c(f.id), 1),
                      d[70] || (d[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Td, c(f.status), 1)
                    ]))), 128))
                  ])) : h("", !0),
                  r("p", Pd, [
                    m(o(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[71] || (d[71] = z(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Fd, [
                  d[75] || (d[75] = r("summary", null, "Advanced", -1)),
                  r("div", Vd, [
                    r("div", Dd, [
                      d[73] || (d[73] = r("span", null, "Installs as", -1)),
                      r("b", Rd, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", Bd, [
                      d[74] || (d[74] = r("span", null, "Version", -1)),
                      r("b", Ud, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), u("div", Hd, [
                  r("div", Nd, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[76] || (d[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), u("div", jd, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", Kd, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[77] || (d[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), u("div", qd, c(o(i).result.value.apply.message), 1)) : h("", !0)
                  ], 64))
                ])) : h("", !0),
                o(i).resultExecution.value.length ? (a(), u("div", Wd, [
                  d[78] || (d[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, ue(o(i).resultExecution.value, (f, g) => (a(), u("div", {
                    key: `${f.step}-${g}`,
                    class: se(["km-ledger-row", U(f.status)])
                  }, [
                    r("span", Gd, c(g + 1), 1),
                    r("span", Zd, c(o(i).executionStepLabel(f)), 1),
                    r("span", Yd, c(f.status), 1),
                    f.message ? (a(), u("span", Xd, c(f.message), 1)) : h("", !0)
                  ], 2))), 128))
                ])) : h("", !0),
                o(i).resultError.value ? (a(), u("div", Jd, [
                  o(i).resultCode.value ? (a(), u("span", Qd, c(o(i).resultCode.value), 1)) : h("", !0),
                  z(c(o(i).resultError.value), 1)
                ])) : h("", !0)
              ], 512), [
                [dn, o(i).activeSection.value === "review"]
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
}, hc = { class: "d-hero-org" }, vc = {
  key: 0,
  class: "d-hero-desc"
}, bc = { class: "d-hero-actions" }, gc = ["href"], yc = ["href"], kc = { class: "d-grid" }, wc = { class: "d-side" }, $c = { class: "d-block" }, Sc = { class: "d-row" }, Cc = { class: "d-row-v" }, Ic = {
  key: 0,
  class: "d-row"
}, _c = { class: "d-row-v" }, xc = {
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
}, Pc = { class: "d-row-v" }, Fc = {
  key: 6,
  class: "d-row"
}, Vc = { class: "d-row-v" }, Dc = {
  key: 0,
  class: "d-block"
}, Rc = { class: "km-pills" }, Bc = {
  key: 1,
  class: "d-block"
}, Uc = { class: "km-dep-list" }, Hc = { class: "km-trunc" }, Nc = { class: "km-dim" }, jc = {
  key: 2,
  class: "d-block"
}, Kc = { class: "km-pills" }, qc = { class: "d-main" }, Wc = { class: "d-tabs" }, Gc = ["disabled"], Zc = {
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
}, up = { key: 1 }, dp = { class: "d-block-title" }, cp = { class: "km-2col" }, pp = { class: "d-field-i d-field-i-req" }, fp = { class: "km-grow km-min0" }, mp = { class: "d-cfg-name" }, hp = {
  key: 0,
  class: "d-cfg-desc"
}, vp = { class: "d-field-i d-field-i-req" }, bp = { class: "km-grow km-min0" }, gp = { class: "d-cfg-name" }, yp = {
  key: 0,
  class: "d-cfg-desc"
}, kp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, wp = { class: "d-block-title" }, $p = { key: 0 }, Sp = { class: "d-sub" }, Cp = { class: "km-pills" }, Ip = {
  key: 1,
  class: "km-muted"
}, _p = {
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
}, Pp = { class: "d-ver-tag" }, Fp = {
  key: 0,
  class: "km-dim"
}, Vp = {
  key: 1,
  class: "km-dim km-inline"
}, Dp = {
  key: 2,
  class: "km-dim"
}, Rp = /* @__PURE__ */ jt({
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
      selectedCanUninstall: p,
      selectedUninstallBlockedReason: v,
      detailUpdate: b,
      detailUninstall: k,
      detailInstall: S,
      closeDetail: I,
      versionMeta: $,
      detailTab: T,
      detailReadme: P,
      detailLoading: N,
      detailVersions: M,
      envVars: L,
      requirements: U,
      entryIcon: V,
      entryName: A,
      entryDesc: d,
      detailGroups: J
    } = t.page, f = j(() => t.page.selected.value);
    return (g, _) => {
      const fe = Le("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ht({ "--accent": o(n) ? o(bn)(o(n)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: _[0] || (_[0] = //@ts-ignore
          (...H) => o(I) && o(I)(...H))
        }, [
          m(o(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          _[4] || (_[4] = z(" Back to modules ", -1))
        ]),
        r("header", sc, [
          r("div", ac, [
            m(o(w), {
              icon: o(n) ? o(sn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", lc, [
            r("div", rc, [
              r("h2", uc, c(f.value.label), 1),
              r("span", dc, c(f.value.version || "—"), 1),
              o(pn)(o(n)) ? (a(), u("span", cc, "app")) : h("", !0),
              f.value.installed ? (a(), u("span", pc, "installed")) : h("", !0),
              o(s) ? (a(), u("span", fc, [
                m(o(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                _[5] || (_[5] = z(" private", -1))
              ])) : h("", !0),
              o(n)?.deprecated ? (a(), u("span", mc, "deprecated")) : h("", !0)
            ]),
            r("div", hc, c(f.value.component), 1),
            f.value.description ? (a(), u("p", vc, c(f.value.description), 1)) : h("", !0),
            r("div", bc, [
              f.value.installed ? (a(), u(Y, { key: 0 }, [
                o(i) ? (a(), he(o(le), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: o(b)
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[6] || (_[6] = z(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), he(o(le), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[7] || (_[7] = z(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(p) ? (a(), he(o(le), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(k)
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[8] || (_[8] = z(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(v) ? (a(), he(o(le), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(v)
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    _[9] || (_[9] = z(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : h("", !0)
              ], 64)) : (a(), he(o(le), {
                key: 1,
                size: "small",
                onClick: o(S)
              }, {
                default: ee(() => [
                  m(o(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  _[10] || (_[10] = z(" Install ", -1))
                ]),
                _: 1
              }, 8, ["onClick"])),
              o(n)?.repository ? (a(), u("a", {
                key: 2,
                href: String(o(n).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                m(o(w), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                _[11] || (_[11] = z(" Repository", -1))
              ], 8, gc)) : h("", !0),
              o(n)?.homepage ? (a(), u("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                m(o(w), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                _[12] || (_[12] = z(" Homepage", -1))
              ], 8, yc)) : h("", !0)
            ])
          ])
        ]),
        r("div", kc, [
          r("aside", wc, [
            r("section", $c, [
              r("div", Sc, [
                m(o(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[13] || (_[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", Cc, c(o(gn)(o(n)?.total_downloads)), 1)
              ]),
              o(n)?.favorites_count ? (a(), u("div", Ic, [
                m(o(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[14] || (_[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", _c, c(o(n).favorites_count), 1)
              ])) : h("", !0),
              o(n)?.license ? (a(), u("div", xc, [
                m(o(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[15] || (_[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: o(n).license
                }, c(o(Bn)(o(n).license)), 9, Oc)
              ])) : h("", !0),
              o(n)?.type ? (a(), u("div", Lc, [
                m(o(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[16] || (_[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", zc, c(o(n).type), 1)
              ])) : h("", !0),
              o(s) ? (a(), u("div", Ac, [
                m(o(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[17] || (_[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                _[18] || (_[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : h("", !0),
              o(n)?.update_time ? (a(), u("div", Mc, [
                m(o(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[19] || (_[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", Ec, c(o(Un)(o(n).update_time, { maxUnit: "year" })), 1)
              ])) : h("", !0),
              o($)?.entry_count ? (a(), u("div", Tc, [
                m(o(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[20] || (_[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Pc, c(o($).entry_count), 1)
              ])) : h("", !0),
              o($)?.size_bytes ? (a(), u("div", Fc, [
                m(o(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                _[21] || (_[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Vc, c(o(fn)(o($).size_bytes)), 1)
              ])) : h("", !0)
            ]),
            (o(n)?.keywords || []).length ? (a(), u("section", Dc, [
              _[22] || (_[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Rc, [
                (a(!0), u(Y, null, ue(o(n).keywords, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : h("", !0),
            (o($)?.dependencies || []).length ? (a(), u("section", Bc, [
              _[23] || (_[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Uc, [
                (a(!0), u(Y, null, ue(o($).dependencies, (H, Q) => (a(), u("div", {
                  key: Q,
                  class: "km-dep"
                }, [
                  r("span", Hc, c(H.org) + "/" + c(H.name), 1),
                  r("span", Nc, c(H.version_constraint), 1)
                ]))), 128))
              ])
            ])) : h("", !0),
            (o($)?.lua_modules || []).length ? (a(), u("section", jc, [
              _[24] || (_[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", Kc, [
                (a(!0), u(Y, null, ue(o($).lua_modules, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : h("", !0)
          ]),
          r("main", qc, [
            r("div", Wc, [
              r("button", {
                class: se(["d-tab", { active: o(T) === "readme" }]),
                disabled: !o(P) && !o(N),
                onClick: _[1] || (_[1] = (H) => T.value = "readme")
              }, "Readme", 10, Gc),
              r("button", {
                class: se(["d-tab", { active: o(T) === "overview" }]),
                onClick: _[2] || (_[2] = (H) => T.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: se(["d-tab", { active: o(T) === "versions" }]),
                onClick: _[3] || (_[3] = (H) => T.value = "versions")
              }, [
                _[25] || (_[25] = z("Versions ", -1)),
                o(M).length ? (a(), u("span", Zc, c(o(M).length), 1)) : h("", !0)
              ], 2)
            ]),
            r("div", Yc, [
              o(N) ? (a(), u("div", Xc, [
                m(o(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                _[26] || (_[26] = z(" Loading… ", -1))
              ])) : o(T) === "readme" ? (a(), u(Y, { key: 1 }, [
                o(P) ? (a(), u("article", Qc, [
                  m(fe, { source: o(P) }, null, 8, ["source"])
                ])) : (a(), u("div", Jc, [
                  m(o(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  _[27] || (_[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(T) === "overview" ? (a(), u("div", ep, [
                o(L).length ? (a(), u("section", tp, [
                  r("div", np, [
                    m(o(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    _[28] || (_[28] = z(" Environment ", -1)),
                    r("span", op, c(o(L).length), 1)
                  ]),
                  _[29] || (_[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", ip, [
                    (a(!0), u(Y, null, ue(o(L), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", sp, [
                        m(o(w), {
                          icon: o(V)(H, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", ap, [
                        r("span", lp, c(o(A)(H)), 1),
                        o(d)(H) ? (a(), u("span", rp, c(o(d)(H)), 1)) : h("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : h("", !0),
                o(U).length || (o($)?.requirements || []).length ? (a(), u("section", up, [
                  r("div", dp, [
                    m(o(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    _[30] || (_[30] = z(" Requires", -1))
                  ]),
                  _[31] || (_[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", cp, [
                    o(U).length ? (a(!0), u(Y, { key: 0 }, ue(o(U), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", pp, [
                        m(o(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", fp, [
                        r("span", mp, c(o(A)(H)), 1),
                        o(d)(H) ? (a(), u("span", hp, c(o(d)(H)), 1)) : h("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, ue(o($).requirements, (H, Q) => (a(), u("div", {
                      key: Q,
                      class: "d-field d-field-req"
                    }, [
                      r("span", vp, [
                        m(o(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", bp, [
                        r("span", gp, c(H.name), 1),
                        H.description ? (a(), u("span", yp, c(H.description), 1)) : h("", !0),
                        H.default ? (a(), u("span", kp, "default: " + c(H.default), 1)) : h("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : h("", !0),
                r("section", null, [
                  r("div", wp, [
                    m(o(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    _[32] || (_[32] = z(" Provides", -1))
                  ]),
                  f.value.installed ? o(J).length ? (a(), u("div", xp, [
                    (a(!0), u(Y, null, ue(o(J), (H) => (a(), u("div", {
                      key: H.key
                    }, [
                      r("div", Op, [
                        m(o(w), {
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
                          r("div", Ap, c(Q.meta && Q.meta.title || o(A)(Q)), 1),
                          r("div", Mp, c(Q.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", _p, "No registry entries.")) : (a(), u("div", $p, [
                    (o($)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      r("p", Sp, "Publishes " + c(o($).entry_count || o($).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", Cp, [
                        (a(!0), u(Y, null, ue(o($).entry_kinds, (H) => (a(), u("span", {
                          key: H,
                          class: "provides-pill"
                        }, c(H), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", Ip, [..._[33] || (_[33] = [
                      z("See the ", -1),
                      r("strong", null, "Readme", -1),
                      z(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                o(M).length ? (a(), u("div", Tp, [
                  (a(!0), u(Y, null, ue(o(M), (H) => (a(), u("div", {
                    key: H.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Pp, c(H.version), 1),
                    H.create_time ? (a(), u("span", Fp, c(o(Un)(H.create_time, { maxUnit: "year" })), 1)) : h("", !0),
                    _[34] || (_[34] = r("span", { class: "km-grow" }, null, -1)),
                    H.download_count ? (a(), u("span", Vp, [
                      m(o(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      z(" " + c(o(gn)(H.download_count)), 1)
                    ])) : h("", !0),
                    H.size_bytes ? (a(), u("span", Dp, c(o(fn)(H.size_bytes)), 1)) : h("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Ep, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Bp = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Up = { class: "km-first-boot-title" }, Hp = {
  key: 0,
  class: "km-first-boot-msg"
}, Np = { class: "km-first-boot-list" }, jp = { class: "km-first-boot-name" }, Kp = { class: "km-first-boot-state" }, qp = {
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
}, Bo = 3e3, Yp = /* @__PURE__ */ jt({
  __name: "FirstBootStatus",
  setup(e) {
    const t = mo(Nn), n = D(null);
    let s, i = !1, l = !1, p = Bo;
    const v = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, b = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    async function k() {
      try {
        const S = await t.firstBootStatus();
        if (i) return;
        n.value = S;
        const I = S.retryable === !1 && S.modules.length === 0;
        S.configured && S.status !== "completed" && !I ? (l = !0, p = S.status === "failed" ? Math.min(3e4, p * 2) : Bo, s = setTimeout(k, p)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(k, p), p = Math.min(3e4, p * 2);
      }
    }
    return Hn(k), po(() => {
      i = !0, s && clearTimeout(s);
    }), (S, I) => n.value?.configured && n.value.status !== "completed" ? (a(), u("section", Bp, [
      r("p", Up, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (a(), u("p", Hp, c(n.value.message), 1)) : h("", !0),
      r("ul", Np, [
        (a(!0), u(Y, null, ue(n.value.modules, ($) => (a(), u("li", {
          key: $.component,
          class: "km-first-boot-item"
        }, [
          m(o(w), {
            icon: v[$.status],
            class: se(["km-i", $.status === "installing" && "spin", `km-first-boot-${$.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", jp, c($.component), 1),
          r("span", Kp, c(b[$.status]), 1),
          $.message ? (a(), u("span", qp, c($.message), 1)) : h("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (a(), u("p", Wp, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (a(), u("p", Gp, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (a(), u("p", Zp, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : h("", !0)
    ])) : h("", !0);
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
}, mf = { class: "km-hub-auth-hint" }, hf = ["href"], vf = { class: "km-hub-auth-actions" }, bf = {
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
}, wf = { key: 0 }, $f = { class: "hub-section-head" }, Sf = { class: "feat-grid" }, Cf = ["onClick"], If = { class: "feat-icon" }, _f = { class: "feat-body" }, xf = { class: "km-row-wrap" }, Of = { class: "feat-name" }, Lf = {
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
}, Tf = { class: "feat-meta" }, Pf = { class: "meta-pill" }, Ff = { class: "meta-pill" }, Vf = ["title"], Df = { class: "hub-section-head" }, Rf = { class: "hub-section-title" }, Bf = { class: "hub-section-sub" }, Uf = { class: "mod-grid" }, Hf = ["onClick"], Nf = { class: "mod-icon" }, jf = { class: "mod-body" }, Kf = { class: "km-row-wrap" }, qf = { class: "mod-name" }, Wf = { class: "mod-version" }, Gf = {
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
}, hm = {
  key: 1,
  class: "km-update-count"
}, vm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, bm = {
  key: 1,
  class: "inst-toolbar"
}, gm = {
  key: 2,
  class: "inst-list"
}, ym = ["onClick"], km = { class: "inst-icon" }, wm = { class: "km-grow km-min0" }, $m = { class: "km-row-tight" }, Sm = { class: "inst-name" }, Cm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Im = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, _m = {
  key: 2,
  class: "km-chip"
}, xm = ["title"], Om = { class: "inst-id" }, Lm = {
  key: 0,
  class: "km-dim"
}, zm = {
  key: 0,
  class: "inst-update-msg"
}, Am = { class: "inst-ver" }, Mm = { class: "inst-migs" }, Em = { class: "inst-actions" }, Tm = ["disabled", "aria-label", "onClick"], Pm = ["disabled", "aria-label", "onClick"], Fm = ["title", "aria-label"], Vm = ["aria-label", "onClick"], Dm = ["title", "aria-label"], Rm = {
  key: 3,
  class: "km-empty inst-empty"
}, Bm = { class: "km-modal-body" }, Um = { class: "km-uninstall-target" }, Hm = { class: "km-mono" }, Nm = { class: "km-dim" }, jm = {
  key: 0,
  class: "km-msg km-msg-err"
}, Km = {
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
}, Jm = { class: "km-mono" }, Qm = { class: "km-dim" }, eh = {
  key: 2,
  class: "km-preview-block"
}, th = { class: "km-mono" }, nh = { class: "km-dim" }, oh = {
  key: 3,
  class: "km-preview-block"
}, ih = { class: "km-mono" }, sh = { class: "km-dim" }, ah = {
  key: 4,
  class: "km-ledger"
}, lh = { class: "km-ledger-step" }, rh = { class: "km-grow" }, uh = { class: "km-chip" }, dh = {
  key: 0,
  class: "km-ledger-msg"
}, ch = {
  key: 5,
  class: "km-running"
}, ph = { class: "km-grow km-running-label" }, fh = { class: "km-dim" }, mh = /* @__PURE__ */ jt({
  __name: "modules",
  setup(e) {
    const t = Nl(), {
      LABEL: n,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: l,
      accessDenied: p,
      statusBanner: v,
      hubConnected: b,
      hubStatus: k,
      hubToken: S,
      showTokenPanel: I,
      hubConnecting: $,
      hubError: T,
      hubOrgs: P,
      hubIdentity: N,
      hubTokenStored: M,
      hubTokenExpired: L,
      hubTokenIcon: U,
      hubTokenButtonLabel: V,
      hubExpiry: A,
      saveHubToken: d,
      clearHubToken: J,
      selected: f,
      selectedModule: g,
      detailReadme: _,
      detailLoading: fe,
      detailTab: H,
      detailVersions: Q,
      envVars: q,
      requirements: Z,
      detailGroups: O,
      versionMeta: F,
      selectedCanUpdate: W,
      selectedUpdateDisabledReason: te,
      selectedCanUninstall: oe,
      selectedIsPrivate: ne,
      selectedUninstallBlockedReason: ce,
      entryName: Ie,
      entryDesc: ot,
      entryIcon: it,
      openDetail: He,
      closeDetail: Kt,
      detailInstall: Tt,
      detailUpdate: Fe,
      detailUninstall: qt,
      installed: ht,
      installedFilter: Ne,
      installedKindFilter: vt,
      installedTotal: Ze,
      updateScanLoading: Ye,
      updateAllRunning: je,
      availableUpdates: Ke,
      installedLoading: _e,
      installedError: Xe,
      installedOpen: Je,
      catalog: bt,
      catalogLoading: st,
      catalogError: C,
      catalogInstalledTotal: E,
      visibleCatalogInstalled: R,
      browseFilter: X,
      sortBy: ie,
      availableItems: de,
      featured: pe,
      sortedItems: Ve,
      visibleInstalled: ze,
      catalogItemFor: De,
      installedAccent: gt,
      installedIcon: yt,
      installedIsRoot: Re,
      installedIsPrivate: ve,
      installedRole: kt,
      installedUsedBy: at,
      installedCanUpdate: ke,
      installedUpdateDisabledReason: Ee,
      installedCanUninstall: wt,
      installedUninstallDisabledReason: Pt,
      installedMigrationSummary: Wt,
      updateInfoForDep: Qe,
      updateStatusLabel: an,
      updateStatusIcon: Ft,
      updateStatusBusy: xt,
      scanInstalledUpdates: Be,
      updateInstalledDependency: qe,
      updateAllAvailable: $t,
      refreshAll: St,
      installTarget: Ce,
      closeInstallDialog: lt,
      onInstallChanged: ln,
      openUpdateDialog: Ot,
      uninstallDialogOpen: rt,
      uninstallDep: ut,
      uninstallPolicy: et,
      uninstallRunning: we,
      uninstallPreviewLoading: tt,
      uninstallPreview: ye,
      uninstallExecution: Gt,
      uninstallCode: xe,
      uninstallError: Zt,
      uninstallRequiredBy: Vt,
      uninstallBlockedReason: Lt,
      uninstallActionBlockedReason: $e,
      uninstallPhase: Dt,
      uninstallElapsedSec: Rt,
      openUninstallDialog: Yt,
      previewUninstall: Ct,
      executionStepLabel: Xt,
      runUninstall: zt
    } = t, It = D(null);
    return (Oe, x) => (a(), u("div", Xp, [
      o(v) ? (a(), u("div", {
        key: 0,
        class: se(["km-banner", o(v).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(v).message), 3)) : h("", !0),
      o(l) ? (a(), u("div", Jp, [
        m(o(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = z(" Loading modules… ", -1))
      ])) : o(p) ? (a(), u("div", Qp, [
        r("div", ef, [
          m(o(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", tf, [
        o(f) ? (a(), he(Rp, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), u("div", nf, [
          m(Yp),
          r("section", null, [
            r("div", of, [
              r("div", sf, [
                m(o(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(_e) || o(st),
                  onClick: o(St)
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: o(_e) || o(st) ? "tabler:loader-2" : "tabler:refresh",
                      class: se(["km-i", (o(_e) || o(st)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = z(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(o(le), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(Ye) || o(je) || o(_e) || o(Ze) === 0,
                  onClick: o(Be)
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: o(Ye) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: se(["km-i", o(Ye) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = z(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(o(le), {
                  size: "small",
                  disabled: o(je) || o(Ye) || o(Ke).length === 0,
                  onClick: o($t)
                }, {
                  default: ee(() => [
                    m(o(w), {
                      icon: o(je) ? "tabler:loader-2" : "tabler:download",
                      class: se(["km-i", o(je) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = z(" Update all ", -1)),
                    o(Ke).length ? (a(), u("span", af, c(o(Ke).length), 1)) : h("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Ue(r("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (y) => At(X) ? X.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [zn, o(X)]
                ]),
                m(o(An), {
                  modelValue: o(ie),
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
                  ref: It,
                  class: "km-hub-auth"
                }, [
                  m(o(le), {
                    size: "small",
                    severity: o(b) ? "secondary" : o(L) ? "warn" : void 0,
                    outlined: o(b) || o(L),
                    disabled: o($),
                    onClick: x[2] || (x[2] = (y) => I.value = !o(I))
                  }, {
                    default: ee(() => [
                      m(o(w), {
                        icon: o(U),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      z(" " + c(o(V)) + " ", 1),
                      m(o(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  m(pi, {
                    open: o(I),
                    "onUpdate:open": x[5] || (x[5] = (y) => At(I) ? I.value = y : null),
                    anchor: It.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      r("div", lf, [
                        x[21] || (x[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        o(M) ? (a(), u("div", {
                          key: 0,
                          class: se(["km-hub-auth-active", o(L) && "is-expired"])
                        }, [
                          r("div", rf, [
                            m(o(w), {
                              icon: o(L) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: se(["km-i-sm", o(L) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              z(c(o(L) ? "Token expired" : "Token active"), 1),
                              o(N) ? (a(), u(Y, { key: 0 }, [
                                x[18] || (x[18] = z(" — ", -1)),
                                r("strong", null, c(o(N)), 1)
                              ], 64)) : h("", !0)
                            ])
                          ]),
                          o(k)?.registry ? (a(), u("div", uf, c(o(k).registry), 1)) : h("", !0),
                          o(A) ? (a(), u("div", df, "Expires " + c(o(A)), 1)) : h("", !0),
                          o(P).length ? (a(), u("div", cf, [
                            x[19] || (x[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Y, null, ue(o(P), (y) => (a(), u("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              m(o(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", pf, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", ff, c(y.role), 1)) : h("", !0)
                            ]))), 128))
                          ])) : h("", !0)
                        ], 2)) : h("", !0),
                        r("p", mf, [
                          z(c(o(M) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          o(M) ? (a(), u(Y, { key: 0 }, [
                            z("create a new one")
                          ], 64)) : h("", !0),
                          r("a", {
                            href: o(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(o(M) ? "↗" : "Create one →"), 9, hf)
                        ]),
                        Ue(r("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (y) => At(S) ? S.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Ui(
                            //@ts-ignore
                            (...y) => o(d) && o(d)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [zn, o(S)]
                        ]),
                        r("div", vf, [
                          m(o(le), {
                            size: "small",
                            disabled: o($),
                            onClick: o(d)
                          }, {
                            default: ee(() => [
                              m(o(w), {
                                icon: o($) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: se(["km-i", o($) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              z(" " + c(o($) ? "Saving…" : o(M) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          o(M) ? (a(), he(o(le), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: o(J)
                          }, {
                            default: ee(() => [
                              m(o(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              x[20] || (x[20] = z(" Clear ", -1))
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : h("", !0)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["open", "anchor"])
                ], 512)
              ])
            ]),
            o(T) ? (a(), u("div", bf, c(o(T)), 1)) : h("", !0),
            !o(b) && o(L) ? (a(), u("div", gf, "Your Wippy Hub token is expired.")) : h("", !0),
            o(C) ? (a(), u("div", yf, c(o(C)), 1)) : h("", !0),
            o(st) || o(_e) ? (a(), u("div", kf, [
              m(o(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[22] || (x[22] = z(" Loading modules… ", -1))
            ])) : o(de).length > 0 ? (a(), u(Y, { key: 4 }, [
              o(pe).length ? (a(), u("div", wf, [
                r("div", $f, [
                  m(o(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[23] || (x[23] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[24] || (x[24] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", Sf, [
                  (a(!0), u(Y, null, ue(o(pe), (y) => (a(), u("button", {
                    key: "f" + o(Rn)(y),
                    class: "feat-card",
                    style: Ht({ "--accent": o(bn)(y) }),
                    onClick: (We) => o(He)(y)
                  }, [
                    x[26] || (x[26] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", If, [
                      m(o(w), {
                        icon: o(sn)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", _f, [
                      r("span", xf, [
                        r("span", Of, c(o(nn)(y)), 1),
                        o(pn)(y) ? (a(), u("span", Lf, "app")) : h("", !0),
                        o(vn)(y) ? (a(), u("span", zf, [
                          m(o(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[25] || (x[25] = z(" private", -1))
                        ])) : h("", !0),
                        y.deprecated ? (a(), u("span", Af, "deprecated")) : h("", !0)
                      ]),
                      r("span", Mf, c(o(Pn)(y)), 1),
                      y.description ? (a(), u("span", Ef, c(y.description), 1)) : h("", !0),
                      r("span", Tf, [
                        r("span", Pf, [
                          m(o(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(y.latest_version || "?"), 1)
                        ]),
                        r("span", Ff, [
                          m(o(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(o(gn)(y.total_downloads)), 1)
                        ]),
                        y.license ? (a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: y.license
                        }, [
                          m(o(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(o(Bn)(y.license)), 1)
                        ], 8, Vf)) : h("", !0)
                      ])
                    ])
                  ], 12, Cf))), 128))
                ])
              ])) : h("", !0),
              r("div", {
                class: se(o(pe).length ? "km-mt-sm" : "")
              }, [
                r("div", Df, [
                  m(o(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Rf, c(o(pe).length ? "All modules" : "Available"), 1),
                  r("span", Bf, c(o(de).length) + " available", 1)
                ]),
                r("div", Uf, [
                  (a(!0), u(Y, null, ue(o(Ve), (y) => (a(), u("button", {
                    key: o(Rn)(y),
                    class: "mod-card",
                    style: Ht({ "--accent": o(bn)(y) }),
                    onClick: (We) => o(He)(y)
                  }, [
                    r("span", Nf, [
                      m(o(w), {
                        icon: o(sn)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", jf, [
                      r("span", Kf, [
                        r("span", qf, c(o(nn)(y)), 1),
                        r("span", Wf, c(y.latest_version || "—"), 1),
                        o(pn)(y) ? (a(), u("span", Gf, "app")) : h("", !0),
                        o(vn)(y) ? (a(), u("span", Zf, [
                          m(o(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[27] || (x[27] = z(" private", -1))
                        ])) : h("", !0),
                        y.deprecated ? (a(), u("span", Yf, "deprecated")) : h("", !0)
                      ]),
                      r("span", Xf, c(o(Pn)(y)), 1),
                      y.description ? (a(), u("span", Jf, c(y.description), 1)) : h("", !0),
                      r("span", Qf, [
                        r("span", em, [
                          m(o(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(o(gn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", tm, [
                          m(o(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          z(" " + c(y.favorites_count), 1)
                        ])) : h("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(o(Bn)(y.license)), 9, nm)) : h("", !0),
                        y.update_time ? (a(), u("span", om, c(o(Un)(y.update_time, { maxUnit: "year" })), 1)) : h("", !0)
                      ])
                    ])
                  ], 12, Hf))), 128))
                ])
              ], 2)
            ], 64)) : !o(C) && o(bt).length === 0 ? (a(), u("div", im, [
              m(o(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", sm, [
                x[28] || (x[28] = z(" No modules tagged ", -1)),
                r("code", am, c(o(n)), 1),
                x[29] || (x[29] = z(" are published yet. ", -1))
              ])
            ])) : !o(C) && o(X) ? (a(), u("div", lm, [...x[30] || (x[30] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : o(C) ? h("", !0) : (a(), u("div", rm, [
              m(o(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", um, [
                x[31] || (x[31] = z(" All ", -1)),
                r("code", dm, c(o(n)), 1),
                x[32] || (x[32] = z(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          o(ht).length > 0 || o(Xe) ? (a(), u("section", cm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": o(Je),
              onClick: x[6] || (x[6] = (y) => Je.value = !o(Je))
            }, [
              m(o(w), {
                icon: o(Je) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[33] || (x[33] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", fm, [
                z(c(o(ze).length), 1),
                o(ze).length !== o(Ze) ? (a(), u(Y, { key: 0 }, [
                  z(" of " + c(o(Ze)), 1)
                ], 64)) : h("", !0),
                z(" module" + c(o(ze).length === 1 ? "" : "s"), 1)
              ]),
              o(E) > 0 && o(E) !== o(Ze) ? (a(), u("span", mm, c(o(R)) + " of " + c(o(E)) + " hub module" + c(o(E) === 1 ? "" : "s"), 1)) : h("", !0),
              o(Ke).length ? (a(), u("span", hm, c(o(Ke).length) + " update" + c(o(Ke).length === 1 ? "" : "s"), 1)) : h("", !0)
            ], 8, pm),
            o(Je) ? (a(), u(Y, { key: 0 }, [
              o(Xe) ? (a(), u("div", vm, c(o(Xe)), 1)) : h("", !0),
              o(ht).length > 0 ? (a(), u("div", bm, [
                Ue(r("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (y) => At(Ne) ? Ne.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [zn, o(Ne)]
                ]),
                m(o(An), {
                  modelValue: o(vt),
                  "onUpdate:modelValue": x[8] || (x[8] = (y) => At(vt) ? vt.value = y : null),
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
              ])) : h("", !0),
              o(ze).length > 0 ? (a(), u("div", gm, [
                (a(!0), u(Y, null, ue(o(ze), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Ht({ "--accent": o(gt)(y) }),
                  onClick: (We) => o(He)(y)
                }, [
                  x[35] || (x[35] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", km, [
                    m(o(w), {
                      icon: o(yt)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", wm, [
                    r("div", $m, [
                      r("span", Sm, c(y.component), 1),
                      o(pn)(o(De)(y.component)) ? (a(), u("span", Cm, "app")) : h("", !0),
                      r("span", {
                        class: se(o(Re)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(o(kt)(y)), 3),
                      o(ve)(y) ? (a(), u("span", Im, [
                        m(o(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[34] || (x[34] = z(" private", -1))
                      ])) : h("", !0),
                      y.source ? (a(), u("span", _m, c(y.source), 1)) : h("", !0),
                      o(Qe)(y) && o(Qe)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: se(["inst-update", o(Qe)(y)?.status]),
                        title: o(Qe)(y)?.message || ""
                      }, [
                        m(o(w), {
                          icon: o(Ft)(y),
                          class: se(["km-i-xs", o(xt)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        z(" " + c(o(an)(y)), 1)
                      ], 10, xm)) : h("", !0)
                    ]),
                    r("div", Om, [
                      z(c(y.id) + " ", 1),
                      o(at)(y) ? (a(), u("span", Lm, " · " + c(o(at)(y)), 1)) : h("", !0)
                    ]),
                    o(Qe)(y)?.message ? (a(), u("div", zm, c(o(Qe)(y)?.message), 1)) : h("", !0)
                  ]),
                  r("span", Am, c(o(ft)(y)), 1),
                  r("span", Mm, c(o(Wt)(y)), 1),
                  r("div", Em, [
                    o(Qe)(y)?.status === "available" || o(xt)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: o(xt)(y) || o(je),
                      "aria-label": `Update ${y.component}`,
                      onClick: Ln((We) => o(qe)(y), ["stop"])
                    }, [
                      m(o(w), {
                        icon: o(Ft)(y),
                        class: se(["km-i", o(xt)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Tm)) : o(ke)(y) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: o(je),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: Ln((We) => o(Ot)(y), ["stop"])
                    }, [
                      m(o(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Pm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(Ee)(y),
                      "aria-label": `Cannot update ${y.component}: ${o(Ee)(y)}`
                    }, [
                      m(o(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Fm)),
                    o(wt)(y) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: Ln((We) => o(Yt)(y), ["stop"])
                    }, [
                      m(o(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Vm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(Pt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${o(Pt)(y)}`
                    }, [
                      m(o(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Dm))
                  ]),
                  m(o(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, ym))), 128))
              ])) : o(ht).length > 0 ? (a(), u("div", Rm, [
                m(o(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                x[36] || (x[36] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : h("", !0)
            ], 64)) : h("", !0)
          ])) : h("", !0)
        ]))
      ])),
      o(Ce) ? (a(), he(ic, {
        key: 4,
        open: !0,
        mode: o(Ce).mode,
        component: o(Ce).component,
        version: o(Ce).version,
        "current-id": o(Ce).currentId,
        "catalog-item": o(Ce).catalogItem,
        "installed-dep": o(Ce).installedDep,
        onClose: o(lt),
        onChanged: o(ln)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : h("", !0),
      m(o(ti), {
        visible: o(rt),
        "onUpdate:visible": x[11] || (x[11] = (y) => At(rt) ? rt.value = y : null),
        modal: "",
        closable: !o(we),
        "dismissable-mask": !o(we),
        "close-on-escape": !o(we),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...x[37] || (x[37] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          m(o(le), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(we),
            onClick: x[10] || (x[10] = (y) => rt.value = !1)
          }, {
            default: ee(() => [...x[50] || (x[50] = [
              z("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          m(o(le), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(we) || o(tt),
            onClick: o(Ct)
          }, {
            default: ee(() => [
              m(o(w), {
                icon: o(tt) ? "tabler:loader-2" : "tabler:eye",
                class: se(["km-i", o(tt) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[51] || (x[51] = z(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          m(o(le), {
            size: "small",
            severity: "danger",
            disabled: !!o($e),
            title: o($e) || void 0,
            onClick: o(zt)
          }, {
            default: ee(() => [
              m(o(w), {
                icon: o(we) ? "tabler:loader-2" : "tabler:trash",
                class: se(["km-i", o(we) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = z(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          r("div", Bm, [
            r("p", Um, [
              x[38] || (x[38] = z(" Uninstall ", -1)),
              r("code", Hm, c(o(ut)?.component), 1),
              r("span", Nm, "(" + c(o(ut)?.id) + ")", 1)
            ]),
            r("div", null, [
              x[39] || (x[39] = r("label", { class: "km-label" }, "Migration policy", -1)),
              m(o(An), {
                modelValue: o(et),
                "onUpdate:modelValue": x[9] || (x[9] = (y) => At(et) ? et.value = y : null),
                class: "km-sort km-w-full",
                options: o(i),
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
            o(Zt) ? (a(), u("div", jm, [
              o(xe) ? (a(), u("span", Km, c(o(xe)), 1)) : h("", !0),
              z(c(o(Zt)) + " ", 1),
              o(Vt).length ? (a(), u("div", qm, "required by: " + c(o(Vt).join(", ")), 1)) : h("", !0)
            ])) : h("", !0),
            o(Lt) ? (a(), u("div", Wm, [
              x[41] || (x[41] = r("strong", null, "Uninstall blocked:", -1)),
              z(" " + c(o(Lt)), 1)
            ])) : h("", !0),
            o(tt) ? (a(), u("div", Gm, [
              m(o(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[42] || (x[42] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(ye) ? (a(), u("div", Zm, [
              o(ye).warnings?.length ? (a(), u("div", Ym, [
                (a(!0), u(Y, null, ue(o(ye).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : h("", !0),
              o(ye).removed?.length ? (a(), u("div", Xm, [
                x[44] || (x[44] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Y, null, ue(o(ye).removed, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(o(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", Jm, c(y.name || y.component), 1),
                  x[43] || (x[43] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Qm, c(y.version), 1)
                ]))), 128))
              ])) : h("", !0),
              o(ye).kept?.length ? (a(), u("div", eh, [
                x[46] || (x[46] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Y, null, ue(o(ye).kept, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(o(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", th, c(y.name || y.component), 1),
                  x[45] || (x[45] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", nh, c(y.version), 1)
                ]))), 128))
              ])) : h("", !0),
              o(ye).kept_under_uncertainty?.length ? (a(), u("div", oh, [
                x[48] || (x[48] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Y, null, ue(o(ye).kept_under_uncertainty, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(o(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ih, c(y.name || y.component), 1),
                  x[47] || (x[47] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", sh, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : h("", !0)
            ])) : h("", !0),
            o(Gt).length ? (a(), u("div", ah, [
              x[49] || (x[49] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, ue(o(Gt), (y, We) => (a(), u("div", {
                key: `${y.step}-${We}`,
                class: se(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", lh, c(We + 1), 1),
                r("span", rh, c(o(Xt)(y)), 1),
                r("span", uh, c(y.status), 1),
                y.message ? (a(), u("span", dh, c(y.message), 1)) : h("", !0)
              ], 2))), 128))
            ])) : h("", !0),
            o(we) ? (a(), u("div", ch, [
              m(o(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", ph, c(o(Dt)), 1),
              r("span", fh, c(o(Rt)) + "s", 1)
            ])) : h("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), wh = {
  rootComponent: mh,
  plugins: [Fi]
};
export {
  wh as mountConfig
};
//# sourceMappingURL=lazy-mount-vvg96EJu.js.map
