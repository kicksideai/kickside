import { s as Vt, B as Lt, a as Wo, b as Tt, c as Wt, f as mt, R as mo, L as Go, d as Me, v as on, e as $i, U as Ci, I as wo, g as Ii, r as Zo, h as xi, i as Yo, j as Xo, C as Oi, k as Li, S as Jo, _ as zi, x as sn, m as Ai, z as Qo, n as Dn, o as fn, T as mn, F as Ei, M as So, p as Mi, q as Pi, Y as Ti, t as Fi, u as Vi, D as Di, O as Ri, $ as Bi, J as Ni, w as nn, y as Ui, P as ji } from "./wc-runtime-jtOX3Qf7.js";
import { openBlock as l, createElementBlock as u, mergeProps as G, createElementVNode as r, renderSlot as le, createTextVNode as P, toDisplayString as c, resolveComponent as Ae, resolveDirective as ho, withDirectives as je, createBlock as he, resolveDynamicComponent as gn, withCtx as ne, createCommentVNode as b, normalizeClass as se, computed as H, createVNode as h, Transition as ei, Fragment as Y, renderList as re, normalizeProps as Hi, createSlots as Ki, withModifiers as Mn, defineComponent as Gt, ref as R, watch as Ye, nextTick as yn, onBeforeUnmount as bo, normalizeStyle as qt, onUnmounted as vo, onMounted as Kn, unref as o, useId as qi, vModelText as Pn, vShow as hn, vModelCheckbox as Wi, isRef as Pt, withKeys as Gi } from "vue";
import { Icon as _ } from "@iconify/vue";
import { api as qn, loadByTagName as ti, host as ni, on as Zi } from "@wippy-fe/proxy";
var Wn = {
  name: "SpinnerIcon",
  extends: Vt
};
function Yi(e) {
  return es(e) || Qi(e) || Ji(e) || Xi();
}
function Xi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ji(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jn(e, t) : void 0;
  }
}
function Qi(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function es(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ts(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Yi(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Wn.render = ts;
var ns = `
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
`, os = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Tt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Wo(n.value) && !s.$slots.default,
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
}, is = Lt.extend({
  name: "badge",
  style: ns,
  classes: os
}), ss = {
  name: "BaseBadge",
  extends: Wt,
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
  style: is,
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
function _o(e, t, n) {
  return (t = as(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function as(e) {
  var t = ls(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function ls(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var oi = {
  name: "Badge",
  extends: ss,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return mt(_o(_o({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, rs = ["data-p"];
function us(e, t, n, s, i, a) {
  return l(), u("span", G({
    class: e.cx("root"),
    "data-p": a.dataP
  }, e.ptmi("root")), [le(e.$slots, "default", {}, function() {
    return [P(c(e.value), 1)];
  })], 16, rs);
}
oi.render = us;
var ds = `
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
function ft(e, t, n) {
  return (t = cs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function cs(e) {
  var t = ps(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function ps(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fs = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", ft(ft(ft(ft(ft(ft(ft(ft(ft({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", ft({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, ms = Lt.extend({
  name: "button",
  style: ds,
  classes: fs
}), hs = {
  name: "BaseButton",
  extends: Wt,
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
  style: ms,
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
function Ve(e, t, n) {
  return (t = bs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function bs(e) {
  var t = vs(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function vs(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ue = {
  name: "Button",
  extends: hs,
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
      return Wo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return mt(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return mt(Ve(Ve({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return mt(Ve(Ve({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Wn,
    Badge: oi
  },
  directives: {
    ripple: mo
  }
}, gs = ["data-p"], ys = ["data-p"];
function ks(e, t, n, s, i, a) {
  var p = Ae("SpinnerIcon"), f = Ae("Badge"), v = ho("ripple");
  return e.asChild ? le(e.$slots, "default", {
    key: 1,
    class: se(e.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : je((l(), he(gn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: ne(function() {
      return [le(e.$slots, "default", {}, function() {
        return [e.loading ? le(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (l(), u("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (l(), he(p, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : le(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (l(), u("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": a.dataIconP
          }, e.ptm("icon")), null, 16, gs)) : b("", !0)];
        }), e.label ? (l(), u("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": a.dataLabelP
        }), c(e.label), 17, ys)) : b("", !0), e.badge ? (l(), he(f, {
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
ue.render = ks;
var go = {
  name: "TimesIcon",
  extends: Vt
};
function ws(e) {
  return Cs(e) || $s(e) || _s(e) || Ss();
}
function Ss() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _s(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qn(e, t) : void 0;
  }
}
function $s(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Cs(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Is(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ws(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
go.render = Is;
var ii = {
  name: "WindowMaximizeIcon",
  extends: Vt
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
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function zs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function As(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Es(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), xs(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = Es;
var si = {
  name: "WindowMinimizeIcon",
  extends: Vt
};
function Ms(e) {
  return Vs(e) || Fs(e) || Ts(e) || Ps();
}
function Ps() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ts(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function Fs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Vs(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ds(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ms(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Ds;
var Rs = Lt.extend({
  name: "focustrap-directive"
}), Bs = $i.extend({
  style: Rs
});
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function $o(e, t) {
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
    t % 2 ? $o(Object(n), !0).forEach(function(s) {
      Ns(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $o(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ns(e, t, n) {
  return (t = Us(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Us(e) {
  var t = js(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function js(e, t) {
  if (_n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Hs = Bs.extend("focustrap", {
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
      var s = this, i = n.value || {}, a = i.onFocusIn, p = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var g = function($) {
              var w = wo($) ? wo($, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? $ : on(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : on($);
              return Tt(w) ? w : $.nextSibling && g($.nextSibling);
            };
            Me(g(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(f) {
        return a && a(f);
      }, t.$_pfocustrap_focusoutlistener = function(f) {
        return p && p(f);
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
      var s = n.value || {}, i = s.autoFocusSelector, a = i === void 0 ? "" : i, p = s.firstFocusableSelector, f = p === void 0 ? "" : p, v = s.autoFocus, g = v === void 0 ? !1 : v, S = on(t, "[autofocus]".concat(this.getComputedSelector(a)));
      g && !S && (S = on(t, this.getComputedSelector(f))), Me(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, a = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? on(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Me(a);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, a = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Go(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Me(a);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, a = i.tabIndex, p = a === void 0 ? 0 : a, f = i.firstFocusableSelector, v = f === void 0 ? "" : f, g = i.lastFocusableSelector, S = g === void 0 ? "" : g, $ = function(U) {
        return Ci("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: U?.bind(s)
        });
      }, w = $(this.onFirstHiddenElementFocus), A = $(this.onLastHiddenElementFocus);
      w.$_pfocustrap_lasthiddenfocusableelement = A, w.$_pfocustrap_focusableselector = v, w.setAttribute("data-pc-section", "firstfocusableelement"), A.$_pfocustrap_firsthiddenfocusableelement = w, A.$_pfocustrap_focusableselector = S, A.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(w), t.append(A);
    }
  }
});
function Io() {
  xi({
    variableName: Zo("scrollbar.width").name
  });
}
function xo() {
  Ii({
    variableName: Zo("scrollbar.width").name
  });
}
var Ks = `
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
`, qs = {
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
}, Ws = {
  mask: function(t) {
    var n = t.props, s = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = s.find(function(a) {
      return a === n.position;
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
}, Gs = Lt.extend({
  name: "dialog",
  style: Ks,
  classes: Ws,
  inlineStyles: qs
}), Zs = {
  name: "BaseDialog",
  extends: Wt,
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
  style: Gs,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ai = {
  name: "Dialog",
  extends: Zs,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: H(function() {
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
      this.modal && !this.isUnstyled && Ai(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Me(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Me(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Io() : xo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Io();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", zi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Jo(document.body, {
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
          var s = Xo(t.container), i = Oi(t.container), a = n.pageX - t.lastPageX, p = n.pageY - t.lastPageY, f = t.container.getBoundingClientRect(), v = f.left + a, g = f.top + p, S = Li(), $ = getComputedStyle(t.container), w = parseFloat($.marginLeft), A = parseFloat($.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = v - w + "px"), g >= t.minY && g + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = g - A + "px")) : (t.lastPageX = n.pageX, t.container.style.left = v - w + "px", t.lastPageY = n.pageY, t.container.style.top = g - A + "px");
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
      return mt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: mo,
    focustrap: Hs
  },
  components: {
    Button: ue,
    Portal: Yo,
    WindowMinimizeIcon: si,
    WindowMaximizeIcon: ii,
    TimesIcon: go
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
      Ys(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Oo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ys(e, t, n) {
  return (t = Xs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Xs(e) {
  var t = Js(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function Js(e, t) {
  if ($n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Qs = ["data-p"], ea = ["aria-labelledby", "aria-modal", "data-p"], ta = ["id"], na = ["data-p"];
function oa(e, t, n, s, i, a) {
  var p = Ae("Button"), f = Ae("Portal"), v = ho("focustrap");
  return l(), he(f, {
    appendTo: e.appendTo
  }, {
    default: ne(function() {
      return [i.containerVisible ? (l(), u("div", G({
        key: 0,
        ref: a.maskRef,
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        onMousedown: t[1] || (t[1] = function() {
          return a.onMaskMouseDown && a.onMaskMouseDown.apply(a, arguments);
        }),
        onMouseup: t[2] || (t[2] = function() {
          return a.onMaskMouseUp && a.onMaskMouseUp.apply(a, arguments);
        }),
        "data-p": a.dataP
      }, e.ptm("mask")), [h(ei, G({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ne(function() {
          return [e.visible ? je((l(), u("div", G({
            key: 0,
            ref: a.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": a.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": a.dataP
          }, e.ptmi("root")), [e.$slots.container ? le(e.$slots, "container", {
            key: 0,
            closeCallback: a.close,
            maximizeCallback: function(S) {
              return a.maximize(S);
            },
            initDragCallback: a.initDrag
          }) : (l(), u(Y, {
            key: 1
          }, [e.showHeader ? (l(), u("div", G({
            key: 0,
            ref: a.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, e.ptm("header")), [le(e.$slots, "header", {
            class: se(e.cx("title"))
          }, function() {
            return [e.header ? (l(), u("span", G({
              key: 0,
              id: a.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ta)) : b("", !0)];
          }), r("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? le(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return a.maximize(S);
            }
          }, function() {
            return [h(p, G({
              ref: a.maximizableRef,
              autofocus: i.focusableMax,
              class: e.cx("pcMaximizeButton"),
              onClick: a.maximize,
              tabindex: e.maximizable ? "0" : "-1",
              unstyled: e.unstyled
            }, e.maximizeButtonProps, {
              pt: e.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: ne(function(g) {
                return [le(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(l(), he(gn(a.maximizeIconComponent), G({
                    class: [g.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : b("", !0), e.closable ? le(e.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [h(p, G({
              ref: a.closeButtonRef,
              autofocus: i.focusableClose,
              class: e.cx("pcCloseButton"),
              onClick: a.close,
              "aria-label": a.closeAriaLabel,
              unstyled: e.unstyled
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: ne(function(g) {
                return [le(e.$slots, "closeicon", {}, function() {
                  return [(l(), he(gn(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, g.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : b("", !0)], 16)], 16)) : b("", !0), r("div", G({
            ref: a.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": a.dataP
          }, Lo(Lo({}, e.contentProps), e.ptm("content"))), [le(e.$slots, "default")], 16, na), e.footer || e.$slots.footer ? (l(), u("div", G({
            key: 1,
            ref: a.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [le(e.$slots, "footer", {}, function() {
            return [P(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, ea)), [[v, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Qs)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ai.render = oa;
var li = {
  name: "BlankIcon",
  extends: Vt
};
function ia(e) {
  return ra(e) || la(e) || aa(e) || sa();
}
function sa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function aa(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function la(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ra(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ua(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ia(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
li.render = ua;
var ri = {
  name: "CheckIcon",
  extends: Vt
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
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function fa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ma(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ha(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), da(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ri.render = ha;
var ui = {
  name: "ChevronDownIcon",
  extends: Vt
};
function ba(e) {
  return ka(e) || ya(e) || ga(e) || va();
}
function va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ga(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function ya(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ka(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function wa(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ba(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = wa;
var di = {
  name: "SearchIcon",
  extends: Vt
};
function Sa(e) {
  return Ia(e) || Ca(e) || $a(e) || _a();
}
function _a() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $a(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function Ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ia(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function xa(e, t, n, s, i, a) {
  return l(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Sa(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
di.render = xa;
var Oa = `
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
`, La = {
  root: "p-iconfield"
}, za = Lt.extend({
  name: "iconfield",
  style: Oa,
  classes: La
}), Aa = {
  name: "BaseIconField",
  extends: Wt,
  style: za,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ci = {
  name: "IconField",
  extends: Aa,
  inheritAttrs: !1
};
function Ea(e, t, n, s, i, a) {
  return l(), u("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [le(e.$slots, "default")], 16);
}
ci.render = Ea;
var Ma = {
  root: "p-inputicon"
}, Pa = Lt.extend({
  name: "inputicon",
  classes: Ma
}), Ta = {
  name: "BaseInputIcon",
  extends: Wt,
  style: Pa,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, pi = {
  name: "InputIcon",
  extends: Ta,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Fa(e, t, n, s, i, a) {
  return l(), u("span", G({
    class: a.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [le(e.$slots, "default")], 16);
}
pi.render = Fa;
var Va = {
  name: "BaseEditableHolder",
  extends: Wt,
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
      return n.find(Tt);
    }
  },
  computed: {
    $filled: function() {
      return Tt(this.d_value);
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
}, fi = {
  name: "BaseInput",
  extends: Va,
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
}, Da = `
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
`, Ra = {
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
}, Ba = Lt.extend({
  name: "inputtext",
  style: Da,
  classes: Ra
}), Na = {
  name: "BaseInputText",
  extends: fi,
  style: Ba,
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
function Ua(e, t, n) {
  return (t = ja(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ja(e) {
  var t = Ha(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Ha(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var mi = {
  name: "InputText",
  extends: Na,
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
      return mt(Ua({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ka = ["value", "name", "disabled", "aria-invalid", "data-p"];
function qa(e, t, n, s, i, a) {
  return l(), u("input", G({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": a.dataP,
    onInput: t[0] || (t[0] = function() {
      return a.onInput && a.onInput.apply(a, arguments);
    })
  }, a.attrs), null, 16, Ka);
}
mi.render = qa;
var Wa = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Ga = `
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
`, zo = Lt.extend({
  name: "virtualscroller",
  css: Ga,
  style: Wa
}), Za = {
  name: "BaseVirtualScroller",
  extends: Wt,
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
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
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
function bn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ao(Object(n), !0).forEach(function(s) {
      hi(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ao(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function hi(e, t, n) {
  return (t = Ya(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ya(e) {
  var t = Xa(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Xa(e, t) {
  if (In(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var bi = {
  name: "VirtualScroller",
  extends: Za,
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
      Dn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = fn(this.element), this.defaultHeight = mn(this.element), this.defaultContentWidth = fn(this.content), this.defaultContentHeight = mn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var n = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), a = this.isHorizontal(), p = i ? t.every(function(m) {
        return m > -1;
      }) : t > -1;
      if (p) {
        var f = this.first, v = this.element, g = v.scrollTop, S = g === void 0 ? 0 : g, $ = v.scrollLeft, w = $ === void 0 ? 0 : $, A = this.calculateNumItems(), x = A.numToleratedItems, U = this.getContentPosition(), E = this.itemSize, L = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, I = arguments.length > 1 ? arguments[1] : void 0;
          return y <= I ? 0 : y;
        }, V = function(y, I, fe) {
          return y * I + fe;
        }, D = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, I = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: y,
            top: I,
            behavior: s
          });
        }, M = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, Q = !1;
        i ? (M = {
          rows: L(t[0], x[0]),
          cols: L(t[1], x[1])
        }, D(V(M.cols, E[1], U.left), V(M.rows, E[0], U.top)), Q = this.lastScrollPos.top !== S || this.lastScrollPos.left !== w, d = M.rows !== f.rows || M.cols !== f.cols) : (M = L(t, x), a ? D(V(M, E, U.left), S) : D(w, V(M, E, U.top)), Q = this.lastScrollPos !== (a ? w : S), d = M !== f), this.isRangeChanged = d, Q && (this.first = M);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var a = this.isBoth(), p = this.isHorizontal(), f = a ? t.every(function(E) {
          return E > -1;
        }) : t > -1;
        if (f) {
          var v = this.getRenderedRange(), g = v.first, S = v.viewport, $ = function() {
            var L = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, V = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: L,
              top: V,
              behavior: i
            });
          }, w = n === "to-start", A = n === "to-end";
          if (w) {
            if (a)
              S.first.rows - g.rows > t[0] ? $(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - g.cols > t[1] && $((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - g > t) {
              var x = (S.first - 1) * this.itemSize;
              p ? $(x, 0) : $(0, x);
            }
          } else if (A) {
            if (a)
              S.last.rows - g.rows <= t[0] + 1 ? $(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - g.cols <= t[1] + 1 && $((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - g <= t + 1) {
              var U = (S.first + 1) * this.itemSize;
              p ? $(U, 0) : $(0, U);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function($, w) {
        return Math.floor($ / (w || $));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), a = this.isHorizontal(), p = this.element, f = p.scrollTop, v = p.scrollLeft;
        if (i)
          n = {
            rows: t(f, this.itemSize[0]),
            cols: t(v, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var g = a ? v : f;
          n = t(g, this.itemSize), s = n + this.numItemsInViewport;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), a = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, f = function(w, A) {
        return Math.ceil(w / (A || w));
      }, v = function(w) {
        return Math.ceil(w / 2);
      }, g = t ? {
        rows: f(p, s[0]),
        cols: f(a, s[1])
      } : f(n ? a : p, s), S = this.d_numToleratedItems || (t ? [v(g.rows), v(g.cols)] : v(g));
      return {
        numItemsInViewport: g,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), a = i.numItemsInViewport, p = i.numToleratedItems, f = function(S, $, w) {
        var A = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + $ + (S < w ? 2 : 3) * w, A);
      }, v = n ? {
        rows: f(s.rows, a.rows, p[0]),
        cols: f(s.cols, a.cols, p[1], !0)
      } : f(s, a, p);
      this.last = v, this.numItemsInViewport = a, this.d_numToleratedItems = p, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: a.rows
      }).map(function() {
        return Array.from({
          length: a.cols
        });
      }) : Array.from({
        length: a
      })), this.lazy && Promise.resolve().then(function() {
        var g;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : v, ((g = t.items) === null || g === void 0 ? void 0 : g.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var a = [fn(t.element), mn(t.element)], p = a[0], f = a[1];
          (n || s) && (t.element.style.width = p < t.defaultWidth ? p + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = f < t.defaultHeight ? f + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, n, s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, i = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(i ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, s) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), n = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), s = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), i = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), a = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: n,
          right: s,
          top: i,
          bottom: a,
          x: n + s,
          y: i + a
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, a = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), p = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), f = function(g, S) {
          return t.element.style[g] = S;
        };
        n || s ? (f("height", p), f("width", a)) : f("height", p);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), a = this.getContentPosition(), p = function(v, g, S) {
          var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = bn(bn({}, t.spacerStyle), hi({}, "".concat(v), (g || []).length * S + $ + "px"));
        };
        s ? (p("height", n, this.itemSize[0], a.y), p("width", this.columns || n[1], this.itemSize[1], a.x)) : i ? p("width", this.columns || n, this.itemSize, a.x) : p("height", n, this.itemSize, a.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), a = t ? t.first : this.first, p = function(S, $) {
          return S * $;
        }, f = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = bn(bn({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat($, "px, 0)")
          });
        };
        if (s)
          f(p(a.cols, this.itemSize[1]), p(a.rows, this.itemSize[0]));
        else {
          var v = p(a, this.itemSize);
          i ? f(v, 0) : f(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), a = this.isHorizontal(), p = this.getContentPosition(), f = function(j, J) {
        return j ? j > J ? j - J : j : 0;
      }, v = function(j, J) {
        return Math.floor(j / (J || j));
      }, g = function(j, J, q, Z, z, F) {
        return j <= z ? z : F ? q - Z - z : J + z - 1;
      }, S = function(j, J, q, Z, z, F, W, ee) {
        if (j <= F) return 0;
        var oe = Math.max(0, W ? j < J ? q : j - F : j > J ? q : j - 2 * F), te = n.getLast(oe, ee);
        return oe > te ? te - z : oe;
      }, $ = function(j, J, q, Z, z, F) {
        var W = J + Z + 2 * z;
        return j >= z && (W += z + 1), n.getLast(W, F);
      }, w = f(s.scrollTop, p.top), A = f(s.scrollLeft, p.left), x = i ? {
        rows: 0,
        cols: 0
      } : 0, U = this.last, E = !1, L = this.lastScrollPos;
      if (i) {
        var V = this.lastScrollPos.top <= w, D = this.lastScrollPos.left <= A;
        if (!this.appendOnly || this.appendOnly && (V || D)) {
          var M = {
            rows: v(w, this.itemSize[0]),
            cols: v(A, this.itemSize[1])
          }, d = {
            rows: g(M.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], V),
            cols: g(M.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D)
          };
          x = {
            rows: S(M.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], V),
            cols: S(M.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D, !0)
          }, U = {
            rows: $(M.rows, x.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: $(M.cols, x.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, E = x.rows !== this.first.rows || U.rows !== this.last.rows || x.cols !== this.first.cols || U.cols !== this.last.cols || this.isRangeChanged, L = {
            top: w,
            left: A
          };
        }
      } else {
        var Q = a ? A : w, m = this.lastScrollPos <= Q;
        if (!this.appendOnly || this.appendOnly && m) {
          var y = v(Q, this.itemSize), I = g(y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, m);
          x = S(y, I, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, m), U = $(y, x, this.last, this.numItemsInViewport, this.d_numToleratedItems), E = x !== this.first || U !== this.last || this.isRangeChanged, L = Q;
        }
      }
      return {
        first: x,
        last: U,
        isRangeChanged: E,
        scrollPos: L
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, a = n.isRangeChanged, p = n.scrollPos;
      if (a) {
        var f = {
          first: s,
          last: i
        };
        if (this.setContentPosition(f), this.first = s, this.last = i, this.lastScrollPos = p, this.$emit("scroll-index-change", f), this.lazy && this.isPageChanged(s)) {
          var v, g, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((g = this.items) === null || g === void 0 ? void 0 : g.length) || 0)
          }, $ = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          $ && this.$emit("lazy-load", S), this.lazyLoadState = S;
        }
      }
    },
    onScroll: function(t) {
      var n = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var s = this.onScrollPositionChange(t), i = s.isRangeChanged, a = i || (this.step ? this.isPageChanged() : !1);
            a && (this.d_loading = !0);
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
        if (Dn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), a = [fn(t.element), mn(t.element)], p = a[0], f = a[1], v = p !== t.defaultWidth, g = f !== t.defaultHeight, S = n ? v || g : i ? v : s ? g : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = f, t.defaultContentWidth = fn(t.content), t.defaultContentHeight = mn(t.content), t.init());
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
      return bn({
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
      this.content = t || this.content || Qo(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Wn
  }
}, Ja = ["tabindex"];
function Qa(e, t, n, s, i, a) {
  var p = Ae("SpinnerIcon");
  return e.disabled ? (l(), u(Y, {
    key: 1
  }, [le(e.$slots, "default"), le(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: a.loadedColumns
  })], 64)) : (l(), u("div", G({
    key: 0,
    ref: a.elementRef,
    class: a.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return a.onScroll && a.onScroll.apply(a, arguments);
    })
  }, e.ptmi("root")), [le(e.$slots, "content", {
    styleClass: a.contentClass,
    items: a.loadedItems,
    getItemOptions: a.getOptions,
    loading: i.d_loading,
    getLoaderOptions: a.getLoaderOptions,
    itemSize: e.itemSize,
    rows: a.loadedRows,
    columns: a.loadedColumns,
    contentRef: a.contentRef,
    spacerStyle: i.spacerStyle,
    contentStyle: i.contentStyle,
    vertical: a.isVertical(),
    horizontal: a.isHorizontal(),
    both: a.isBoth()
  }, function() {
    return [r("div", G({
      ref: a.contentRef,
      class: a.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(l(!0), u(Y, null, re(a.loadedItems, function(f, v) {
      return le(e.$slots, "item", {
        key: v,
        item: f,
        options: a.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (l(), u("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : b("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (l(), u("div", G({
    key: 1,
    class: a.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (l(!0), u(Y, {
    key: 0
  }, re(i.loaderArr, function(f, v) {
    return le(e.$slots, "loader", {
      key: v,
      options: a.getLoaderOptions(v, a.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : b("", !0), le(e.$slots, "loadingicon", {}, function() {
    return [h(p, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : b("", !0)], 16, Ja));
}
bi.render = Qa;
var el = `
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
`, tl = {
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
    var n = t.instance, s = t.props, i = t.state, a = t.option, p = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(a) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === p,
      "p-disabled": n.isOptionDisabled(a)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, nl = Lt.extend({
  name: "select",
  style: el,
  classes: tl
}), ol = {
  name: "BaseSelect",
  extends: fi,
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
  style: nl,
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
function il(e) {
  return rl(e) || ll(e) || al(e) || sl();
}
function sl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function al(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function ll(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function rl(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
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
      Kt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Eo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Kt(e, t, n) {
  return (t = ul(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ul(e) {
  var t = dl(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function dl(e, t) {
  if (xn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Tn = {
  name: "Select",
  extends: ol,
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
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? nn(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? nn(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? nn(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? nn(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return nn(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return nn(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Me(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Me(n.$refs.focusInput);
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
      if (Bi())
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
          !s && Ni(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && Me(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Tt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? on(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Go(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(n);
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
      Ri.emit("overlay-click", {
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Me(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      sn.set("overlay", t, this.$primevue.config.zIndex.overlay), Jo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Me(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Me(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      sn.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Vi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Xo(this.$el) + "px", Di(this.overlay, this.$el));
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
        t.overlayVisible && !Ti() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Dn(n) && (this.labelClickListener = function() {
          Me(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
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
      return Pi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Tt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Mi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return So(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? So(this.visibleOptions.slice(0, t), function(i) {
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
      var i = -1, a = !1;
      return Tt(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
        return s.isOptionExactMatched(p);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(p) {
        return s.isOptionStartsWith(p);
      })), i !== -1 && (a = !0), i === -1 && this.focusedOptionIndex === -1 && (i = this.findFirstFocusedOptionIndex()), i !== -1 && this.changeFocusedOptionIndex(t, i)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        s.searchValue = "", s.searchTimeout = null;
      }, 500), a;
    },
    changeFocusedOptionIndex: function(t, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = Qo(t.list, 'li[id="'.concat(s, '"]'));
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
      return (t || []).reduce(function(s, i, a) {
        s.push({
          optionGroup: i,
          group: !0,
          index: a
        });
        var p = n.getOptionGroupChildren(i);
        return p && p.forEach(function(f) {
          return s.push(f);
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
        var s = Ei.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], a = [];
          return i.forEach(function(p) {
            var f = t.getOptionGroupChildren(p), v = f.filter(function(g) {
              return s.includes(g);
            });
            v.length > 0 && a.push(Mo(Mo({}, p), {}, Kt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", il(v))));
          }), this.flatOptions(a);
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
      return Tt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return mt(Kt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return mt(Kt(Kt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return mt(Kt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return mt(Kt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: mo
  },
  components: {
    InputText: mi,
    VirtualScroller: bi,
    Portal: Yo,
    InputIcon: pi,
    IconField: ci,
    TimesIcon: go,
    ChevronDownIcon: ui,
    SpinnerIcon: Wn,
    SearchIcon: di,
    CheckIcon: ri,
    BlankIcon: li
  }
}, cl = ["id", "data-p"], pl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], fl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], ml = ["data-p"], hl = ["id"], bl = ["id"], vl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function gl(e, t, n, s, i, a) {
  var p = Ae("SpinnerIcon"), f = Ae("InputText"), v = Ae("SearchIcon"), g = Ae("InputIcon"), S = Ae("IconField"), $ = Ae("CheckIcon"), w = Ae("BlankIcon"), A = Ae("VirtualScroller"), x = Ae("Portal"), U = ho("ripple");
  return l(), u("div", G({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return a.onContainerClick && a.onContainerClick.apply(a, arguments);
    }),
    "data-p": a.containerDataP
  }, e.ptmi("root")), [e.editable ? (l(), u("input", G({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: a.editableInputValue,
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
    "aria-activedescendant": i.focused ? a.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return a.onFocus && a.onFocus.apply(a, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return a.onBlur && a.onBlur.apply(a, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return a.onKeyDown && a.onKeyDown.apply(a, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return a.onEditableInput && a.onEditableInput.apply(a, arguments);
    }),
    "data-p": a.labelDataP
  }, e.ptm("label")), null, 16, pl)) : (l(), u("span", G({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (a.label === "p-emptylabel" ? void 0 : a.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": i.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": i.focused ? a.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return a.onFocus && a.onFocus.apply(a, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return a.onBlur && a.onBlur.apply(a, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return a.onKeyDown && a.onKeyDown.apply(a, arguments);
    }),
    "data-p": a.labelDataP
  }, e.ptm("label")), [le(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var E;
    return [P(c(a.label === "p-emptylabel" ? " " : (E = a.label) !== null && E !== void 0 ? E : "empty"), 1)];
  })], 16, fl)), a.isClearIconVisible ? le(e.$slots, "clearicon", {
    key: 2,
    class: se(e.cx("clearIcon")),
    clearCallback: a.onClearClick
  }, function() {
    return [(l(), he(gn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: a.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : b("", !0), r("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? le(e.$slots, "loadingicon", {
    key: 0,
    class: se(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (l(), u("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (l(), he(p, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : le(e.$slots, "dropdownicon", {
    key: 1,
    class: se(e.cx("dropdownIcon"))
  }, function() {
    return [(l(), he(gn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": a.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), h(x, {
    appendTo: e.appendTo
  }, {
    default: ne(function() {
      return [h(ei, G({
        name: "p-anchored-overlay",
        onEnter: a.onOverlayEnter,
        onAfterEnter: a.onOverlayAfterEnter,
        onLeave: a.onOverlayLeave,
        onAfterLeave: a.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ne(function() {
          return [i.overlayVisible ? (l(), u("div", G({
            key: 0,
            ref: a.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return a.onOverlayClick && a.onOverlayClick.apply(a, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return a.onOverlayKeyDown && a.onOverlayKeyDown.apply(a, arguments);
            }),
            "data-p": a.overlayDataP
          }, e.ptm("overlay")), [r("span", G({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return a.onFirstHiddenFocus && a.onFirstHiddenFocus.apply(a, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), le(e.$slots, "header", {
            value: e.d_value,
            options: a.visibleOptions
          }), e.filter ? (l(), u("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [h(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ne(function() {
              return [h(f, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: a.onFilterUpdated,
                onVnodeUpdated: a.onFilterUpdated,
                class: se(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": a.focusedOptionId,
                onKeydown: a.onFilterKeyDown,
                onBlur: a.onFilterBlur,
                onInput: a.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), h(g, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ne(function() {
                  return [le(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (l(), u("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (l(), he(v, Hi(G({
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
          }), c(a.filterResultMessageText), 17)], 16)) : b("", !0), r("div", G({
            class: e.cx("listContainer"),
            style: {
              "max-height": a.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [h(A, G({
            ref: a.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: a.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: a.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Ki({
            content: ne(function(E) {
              var L = E.styleClass, V = E.contentRef, D = E.items, M = E.getItemOptions, d = E.contentStyle, Q = E.itemSize;
              return [r("ul", G({
                ref: function(y) {
                  return a.listRef(y, V);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), L],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(l(!0), u(Y, null, re(D, function(m, y) {
                return l(), u(Y, {
                  key: a.getOptionRenderKey(m, a.getOptionIndex(y, M))
                }, [a.isOptionGroup(m) ? (l(), u("li", G({
                  key: 0,
                  id: e.$id + "_" + a.getOptionIndex(y, M),
                  style: {
                    height: Q ? Q + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [le(e.$slots, "optiongroup", {
                  option: m.optionGroup,
                  index: a.getOptionIndex(y, M)
                }, function() {
                  return [r("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(a.getOptionGroupLabel(m.optionGroup)), 17)];
                })], 16, bl)) : je((l(), u("li", G({
                  key: 1,
                  id: e.$id + "_" + a.getOptionIndex(y, M),
                  class: e.cx("option", {
                    option: m,
                    focusedOption: a.getOptionIndex(y, M)
                  }),
                  style: {
                    height: Q ? Q + "px" : void 0
                  },
                  role: "option",
                  "aria-label": a.getOptionLabel(m),
                  "aria-selected": a.isSelected(m),
                  "aria-disabled": a.isOptionDisabled(m),
                  "aria-setsize": a.ariaSetSize,
                  "aria-posinset": a.getAriaPosInset(a.getOptionIndex(y, M)),
                  onMousedown: function(fe) {
                    return a.onOptionSelect(fe, m);
                  },
                  onMousemove: function(fe) {
                    return a.onOptionMouseMove(fe, a.getOptionIndex(y, M));
                  },
                  onClick: t[8] || (t[8] = Mn(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && a.isSelected(m),
                  "data-p-focused": i.focusedOptionIndex === a.getOptionIndex(y, M),
                  "data-p-disabled": a.isOptionDisabled(m)
                }, {
                  ref_for: !0
                }, a.getPTItemOptions(m, M, y, "option")), [e.checkmark ? (l(), u(Y, {
                  key: 0
                }, [a.isSelected(m) ? (l(), he($, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (l(), he(w, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : b("", !0), le(e.$slots, "option", {
                  option: m,
                  selected: a.isSelected(m),
                  index: a.getOptionIndex(y, M)
                }, function() {
                  return [r("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(a.getOptionLabel(m)), 17)];
                })], 16, vl)), [[U]])], 64);
              }), 128)), i.filterValue && (!D || D && D.length === 0) ? (l(), u("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [le(e.$slots, "emptyfilter", {}, function() {
                return [P(c(a.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (l(), u("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [le(e.$slots, "empty", {}, function() {
                return [P(c(a.emptyMessageText), 1)];
              })], 16)) : b("", !0)], 16, hl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ne(function(E) {
              var L = E.options;
              return [le(e.$slots, "loader", {
                options: L
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), le(e.$slots, "footer", {
            value: e.d_value,
            options: a.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (l(), u("span", G({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(a.emptyMessageText), 17)) : b("", !0), r("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(a.selectedMessageText), 17), r("span", G({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return a.onLastHiddenFocus && a.onLastHiddenFocus.apply(a, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, ml)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, cl);
}
Tn.render = gl;
const yl = 2e3;
function Po(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), a = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), a), f = e.align === "right" ? e.anchor.right - p : e.anchor.left, v = Math.max(t, Math.min(f, s - t - p)), g = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), $ = g < e.requestedMaxHeight && S > g ? "above" : "below", w = $ === "above" ? S : g, A = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), w)), x = Math.min(Math.max(0, e.panelHeight ?? A), A), U = $ === "above" ? e.anchor.top - n - x : e.anchor.bottom + n, E = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - E.left),
    width: Math.round(p),
    maxHeight: A,
    side: $,
    top: Math.round(U - E.top)
  };
}
const vi = /* @__PURE__ */ Gt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: yl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = R(null), a = R({ position: "fixed", visibility: "hidden" });
    function p() {
      const U = n.anchor, E = i.value;
      if (!U || !E) return;
      const L = U.getBoundingClientRect(), V = n.width === "anchor" ? Math.max(n.minWidth, L.width) : Math.max(n.minWidth, n.width), D = {
        anchor: L,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: V,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, M = Po(D);
      Object.assign(E.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${M.width}px`,
        maxHeight: `${M.maxHeight}px`,
        visibility: "hidden"
      });
      const d = E.getBoundingClientRect(), Q = Po({
        ...D,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), m = {
        position: "fixed",
        left: `${Q.left}px`,
        top: `${Q.top}px`,
        width: `${Q.width}px`,
        maxHeight: `${Q.maxHeight}px`,
        "--anchored-panel-available-height": `${Q.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      a.value = m;
    }
    let f = null, v = !1;
    function g() {
      v || !n.open || (v = !0, requestAnimationFrame(() => {
        v = !1, n.open && p();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (f = new ResizeObserver(g), i.value && f.observe(i.value), n.anchor && f.observe(n.anchor));
    }
    function $() {
      f?.disconnect(), f = null, v = !1;
    }
    Ye(() => n.open, async (U) => {
      $(), U && (a.value = { position: "fixed", visibility: "hidden" }, await yn(), p(), S());
    }, { immediate: !0 });
    function w(U) {
      if (!n.open) return;
      const E = U.composedPath();
      i.value && E.includes(i.value) || n.anchor && E.includes(n.anchor) || s("update:open", !1);
    }
    function A(U) {
      !n.open || U.key !== "Escape" || (U.preventDefault(), U.stopImmediatePropagation(), s("update:open", !1));
    }
    function x() {
      n.open && p();
    }
    return document.addEventListener("click", w), document.addEventListener("keydown", A, !0), window.addEventListener("resize", x), window.addEventListener("scroll", x, !0), bo(() => {
      $(), document.removeEventListener("click", w), document.removeEventListener("keydown", A, !0), window.removeEventListener("resize", x), window.removeEventListener("scroll", x, !0);
    }), (U, E) => e.open ? (l(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: qt(a.value)
    }, [
      le(U.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function kl(e) {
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
function Rn(e, t) {
  const n = kl(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, a = t?.maxUnit ?? "day", p = t?.future ?? !1, f = 6e4, v = 60 * f, g = 24 * v, S = 30 * g, $ = 365 * g, w = s - n;
  if (p && w < 0) {
    const U = -w;
    return U < f ? "in <1m" : U < v ? `in ${Math.floor(U / f)}m` : U < g ? `in ${Math.floor(U / v)}h` : `in ${Math.floor(U / g)}d`;
  }
  const A = Math.max(0, w);
  if (A < f) return "just now";
  const x = i ? " ago" : "";
  return A < v ? `${Math.floor(A / f)}m${x}` : A < g ? `${Math.floor(A / v)}h${x}` : a === "year" ? A < S ? `${Math.floor(A / g)}d${x}` : A < $ ? `${Math.floor(A / S)}mo${x}` : `${Math.floor(A / $)}y${x}` : `${Math.floor(A / g)}d${x}`;
}
function Fn(e) {
  return String(e || "").trim().toLowerCase();
}
function an(e) {
  if (!e) return [];
  const t = /* @__PURE__ */ new Set(), n = (a) => {
    const p = Fn(a);
    p && t.add(p);
  };
  if (n(e.full_name), n(e.component), n(e.module), e.org && e.name && n(`${e.org}/${e.name}`), typeof e.organization == "string" && e.name && n(`${e.organization}/${e.name}`), e.organization && typeof e.organization == "object" && e.name) {
    const a = e.organization;
    a.slug && n(`${a.slug}/${e.name}`), a.name && n(`${a.name}/${e.name}`);
  }
  e.namespace && e.name && n(`${e.namespace}/${e.name}`);
  const s = Fn(e.name);
  s.includes("/") && n(s);
  const i = Fn(e.id);
  return i.includes("/") && n(i), Array.from(t);
}
function Bn(e, t) {
  const n = Fn(t);
  return n ? an(e).includes(n) : !1;
}
function On(e) {
  return e ? e >= 1e6 ? (e / 1e6).toFixed(1) + "M" : e >= 1e3 ? (e / 1e3).toFixed(1) + "k" : String(e) : "0";
}
function vn(e) {
  return e ? e >= 1048576 ? (e / 1048576).toFixed(1) + " MB" : e >= 1024 ? (e / 1024).toFixed(1) + " KB" : e + " B" : "";
}
function Nn(e) {
  return e?.replace(/[^\s()]+/g, (t) => t.startsWith("LicenseRef-") ? t.slice(11).replace(/-/g, " ") : t) ?? "";
}
const wl = {
  library: "tabler:book-2",
  service: "tabler:server",
  application: "tabler:apps",
  app: "tabler:apps",
  page: "tabler:browser",
  agent: "tabler:robot"
}, To = [261, 200, 24, 142, 330, 174, 12, 220, 280, 50];
function Ln(e) {
  const t = String(e.full_name || e.name || e.id || "");
  let n = 0;
  for (let s = 0; s < t.length; s++) n = n * 31 + t.charCodeAt(s) | 0;
  return `hsl(${To[Math.abs(n) % To.length]} 70% 56%)`;
}
function rn(e) {
  return wl[String(e.type || "").toLowerCase()] || "tabler:package";
}
function ln(e) {
  const t = String(e?.type || "").toLowerCase();
  return t === "app" || t === "application";
}
function Sl(e) {
  return !(!e || e.deprecated === !0);
}
function Ot(e) {
  return typeof e == "string" ? e.trim().toLowerCase() : "";
}
function zn(e) {
  if (!e) return !1;
  if (e.is_private === !0 || e.private === !0 || (Ot(e.visibility) || Ot(e.module_visibility) || Ot(e.access)) === "private") return !0;
  const n = e.meta && typeof e.meta == "object" ? e.meta : void 0;
  if (!n) return !1;
  if ((Ot(n.visibility) || Ot(n.module_visibility) || Ot(n.access)) === "private") return !0;
  const i = n.hub && typeof n.hub == "object" ? n.hub : void 0;
  return (i ? Ot(i.visibility) || Ot(i.module_visibility) || Ot(i.access) : "") === "private";
}
function un(e) {
  return e.full_name ? e.full_name : e.component ? e.component : e.org && e.name ? `${e.org}/${e.name}` : e.namespace && e.name ? `${e.namespace}/${e.name}` : "";
}
function dn(e) {
  return e.display_name || un(e) || e.id || "—";
}
function Un(e) {
  return String(e.full_name || e.id || un(e));
}
function _l(e, t) {
  const n = t.trim().toLowerCase();
  return n ? e.filter((s) => {
    const i = (s.display_name || s.name || "").toLowerCase(), a = (s.full_name || "").toLowerCase(), p = (s.description || "").toLowerCase();
    return i.includes(n) || a.includes(n) || p.includes(n);
  }) : e;
}
function $l(e, t) {
  const n = [...e];
  return t === "name" ? n.sort((s, i) => String(s.display_name || s.name).localeCompare(String(i.display_name || i.name))) : t === "recent" ? n.sort((s, i) => String(i.update_time || "").localeCompare(String(s.update_time || ""))) : n.sort((s, i) => (i.total_downloads || 0) - (s.total_downloads || 0));
}
function Fo(e, t) {
  return ln(t(e.component)) ? 0 : String(e.component || "").startsWith("kickside/") ? 1 : 2;
}
function Cl(e, t) {
  return e.slice().sort((n, s) => {
    const i = Fo(n, t) - Fo(s, t);
    return i !== 0 ? i : String(n.component || "").localeCompare(String(s.component || ""));
  });
}
function gi(e) {
  return typeof e.is_root == "boolean" ? e.is_root : (e.used_by_count || 0) === 0 && (!e.used_by || e.used_by.length === 0);
}
function Il(e) {
  return gi(e) ? "root" : "transitive";
}
function xl(e) {
  const t = (e.used_by || []).filter(Boolean), n = e.used_by_count ?? t.length;
  return n <= 0 ? "" : t.length > 0 ? `used by ${t.join(", ")}` : `used by ${n} root${n === 1 ? "" : "s"}`;
}
function ht(e) {
  const t = e.meta?.hub?.resolved_modules?.find((i) => i.name === e.component)?.version;
  if (t) return String(t);
  const n = (e.entries || []).find((i) => i.module === e.component && i.module_version)?.module_version;
  if (n) return String(n);
  const s = String(e.version || "").trim();
  return s === "*" || s === ">=v0.0.0" || s === ">=0.0.0" ? "" : s.replace(/^[>=<~^]+v?/, "");
}
function me(e) {
  return (e.parameter_name || e.full_id || e.id || e.name || "").trim();
}
function Ol(e) {
  return String(e.path || e.module || "").trim();
}
function Ll(e) {
  const t = e.map((a) => ({ ...a, children: [] })), n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (const a of t) {
    const p = Ol(a);
    p && n.set(p, a);
    const f = s.get(a.module) || [];
    f.push(a), s.set(a.module, f);
  }
  const i = [];
  for (const a of t) {
    let p;
    const f = String(a.parent || "").trim();
    if (f && (p = n.get(f) || s.get(f)?.[0]), !p && a.path && a.path.includes("/")) {
      const v = a.path.lastIndexOf("/");
      p = n.get(a.path.slice(0, v));
    }
    p && p !== a ? p.children.push(a) : i.push(a);
  }
  return i;
}
function zl(e, t) {
  const n = [], s = String(t?.currentVersion || "");
  return s && e.version && (!t?.targetModule || e.module === t.targetModule || e.direct) && s !== String(e.version) && n.push({ label: `upgrade from ${s}`, tone: "upgrade" }), e.installed ? n.push({ label: "installed", tone: "installed" }) : e.shared ? n.push({ label: "shared", tone: "shared" }) : n.push({ label: "new", tone: "new" }), n;
}
function En(e, t) {
  return e.transitive === !0 || (e.depth || 0) > 0 ? !0 : !!(t && e.module && e.module !== t);
}
function Al(e) {
  return String(e.module || e.namespace || "a dependency");
}
function Vo(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return Array.isArray(t.required_by) ? t.required_by.map(String).filter(Boolean) : t.required_by && typeof t.required_by == "object" ? Object.values(t.required_by).map(String).filter(Boolean) : typeof t.required_by_text == "string" ? t.required_by_text.split(",").map((n) => n.trim()).filter(Boolean) : [];
}
function lo(e) {
  if (!e || typeof e != "object") return [];
  const t = e;
  return t.payload?.execution || t.execution || [];
}
function yi(e) {
  return String(e.step || "").replace(/[._-]+/g, " ").trim() || "step";
}
function Do(e) {
  return !!(e?.authenticated && e.expired !== !0);
}
function Pe(e, t = "Something went wrong") {
  if (e instanceof Error) return e.message;
  if (typeof e == "string") return e;
  if (e && typeof e == "object") {
    const n = e;
    return n.response?.data?.error || n.message || t;
  }
  return t;
}
class Se extends Error {
  code;
  status;
  details;
  constructor(t, n, s, i) {
    super(n), this.name = "KeeperHubError", this.code = t, this.status = s, this.details = i;
  }
}
function _e(e) {
  return e.then(({ data: t, status: n }) => {
    if (!t || typeof t != "object")
      throw new Se("UNKNOWN", "empty or malformed response body", n);
    if (t.success === !1) {
      const i = t;
      throw new Se(i.code || "UNKNOWN", i.error || "request failed", n, i.details);
    }
    return t;
  }).catch((t) => {
    if (t instanceof Se) throw t;
    const n = t, s = n?.response?.data;
    if (s && s.success === !1)
      throw new Se(s.code || "UNKNOWN", s.error || "request failed", n.response?.status, s.details);
    const i = n?.response?.status, a = t instanceof Error && t.message || "network error";
    throw new Se(i === 401 ? "UNAUTHORIZED" : i === 403 ? "FORBIDDEN" : "NETWORK", a, i);
  });
}
function yo(e) {
  return {
    securityProjectionStatus() {
      return _e(e.get("/api/v1/security/projection"));
    },
    listDependencies(t) {
      const n = {};
      return t?.component && (n.component = t.component), t?.includeEntries === !1 && (n.entries = "0"), t?.includeMigrations === !1 && (n.migrations = "0"), _e(e.get("/api/v1/keeper/hub/dependencies", { params: n }));
    },
    browseModules(t) {
      const n = {};
      return t?.query && (n.q = t.query), t?.page && (n.page = t.page), t?.pageSize && (n.page_size = t.pageSize), t?.visibility && (n.visibility = t.visibility), t?.type && (n.type = t.type), t?.sort && (n.sort = t.sort), _e(e.get("/api/v1/keeper/hub/browse", { params: n }));
    },
    listVersions(t) {
      return _e(e.get("/api/v1/keeper/hub/versions", { params: { module: t } }));
    },
    getReadme(t, n) {
      const s = { module: t };
      return n && (s.version = n), _e(e.get("/api/v1/keeper/hub/readme", { params: s }));
    },
    listMigrations(t) {
      const n = {};
      return t && (n.component = t), _e(e.get("/api/v1/keeper/hub/migrations", { params: n }));
    },
    planInstall(t) {
      return _e(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    planBatchInstall(t) {
      return _e(e.post("/api/v1/keeper/hub/dependencies/plan", t));
    },
    install(t) {
      return _e(e.post("/api/v1/keeper/hub/dependencies/install", t));
    },
    uninstall(t) {
      return _e(e.post("/api/v1/keeper/hub/dependencies/uninstall", t));
    },
    runMigrations(t) {
      return _e(e.post("/api/v1/keeper/hub/migrations/run", t));
    },
    requiredSetupStatus(t) {
      return _e(e.get("/api/v1/hub/required-setup", { params: { descriptor: t } }));
    },
    firstBootStatus() {
      return _e(e.get("/api/v1/hub/first-boot"));
    },
    applyRequiredSetup(t) {
      return _e(e.post("/api/v1/hub/required-setup", { descriptor: t }));
    },
    scan(t) {
      return _e(e.post("/api/v1/keeper/hub/scan", t));
    },
    // ── Hub token (manual, native hub.auth seam, admin-set) ──────────────
    authStatus() {
      return _e(e.get("/api/v1/hub/auth"));
    },
    authenticate(t) {
      return _e(e.post("/api/v1/hub/auth", { token: t }));
    },
    logout() {
      return _e(e.delete("/api/v1/hub/auth"));
    },
    async fetchAllByKeyword(t, n = 100, s = !1) {
      const i = (Array.isArray(t) ? t : [t]).map((w) => w.trim().toLowerCase()).filter(Boolean);
      if (i.length === 0) return [];
      const a = new Set(i), p = [], f = /* @__PURE__ */ new Set(), v = 50;
      function g(w) {
        const A = an(w)[0] || String(w.full_name || w.id || "").trim().toLowerCase();
        !A || f.has(A) || (f.add(A), p.push(w));
      }
      async function* S(w) {
        for (let A = 1; A <= v; A++) {
          const x = await _e(e.get("/api/v1/keeper/hub/browse", {
            params: { ...w, page: A, page_size: n }
          })), U = x.items || [];
          if (yield U, typeof x.total == "number" && A * n >= x.total || U.length < n) return;
        }
      }
      for (const w of i)
        for await (const A of S({ q: w }))
          for (const x of A) {
            const U = (x.keywords || []).map((V) => String(V).trim().toLowerCase()), E = typeof x.org == "string" ? x.org : typeof x.organization == "string" ? x.organization : x.organization?.slug || x.organization?.name || String(x.full_name || "").split("/")[0], L = String(E || "").trim().toLowerCase();
            !U.some((V) => a.has(V)) && !a.has(L) || g(x);
          }
      const $ = /* @__PURE__ */ new Set();
      for await (const w of S({ visibility: "private" }))
        for (const A of w) {
          for (const x of an(A)) $.add(x);
          s && g(A);
        }
      for (const w of p)
        an(w).some((A) => $.has(A)) && (w.visibility = "private");
      return p;
    }
  };
}
const ro = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function El(e) {
  const t = e.meta?.type || "";
  return t && ro[t] ? t : e.kind;
}
function Ml(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Pl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Tl(e, t) {
  return String(e.meta?.icon || t);
}
function bt(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function uo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Fl(e) {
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
      const a = n.used_by || [], p = n.used_by_count || a.length || 0;
      if (n.is_root !== !0 && n.transitive === !0 && p === 0) continue;
      const f = s.split("/");
      t.set(s, {
        id: s,
        namespace: f.length > 1 ? f[0] : "",
        name: f[f.length - 1] || s,
        component: s,
        version: n.version || "",
        is_root: n.is_root ?? !n.transitive,
        used_by: a,
        used_by_count: p,
        source: n.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((n) => n.installed !== !1);
}
function Ro(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((a) => a.status === "applied").length, s = t.filter((a) => a.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Vl({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: a, installedCanUninstall: p, installedIsPrivate: f }) {
  const v = R(null), g = R(null), S = R(""), $ = R([]), w = R(!1), A = R("readme"), x = R([]), U = H(() => $.value.filter((q) => q.kind === "env.variable")), E = H(() => $.value.filter((q) => q.kind === "ns.requirement")), L = H(() => {
    const q = {};
    for (const Z of $.value) {
      if (Z.kind === "env.variable" || Z.kind === "ns.requirement") continue;
      const z = El(Z);
      (q[z] ||= []).push(Z);
    }
    return Object.entries(q).map(([Z, z]) => ({
      key: Z,
      label: ro[Z]?.label || Z,
      icon: ro[Z]?.icon || "tabler:point",
      items: z
    })).sort((Z, z) => z.items.length - Z.items.length);
  }), V = H(() => x.value.find((q) => q.version === v.value?.version) || x.value[0]), D = H(() => v.value ? s(v.value.component) : void 0), M = H(() => !!(D.value && i(D.value))), d = H(() => D.value && !i(D.value) ? a(D.value) : ""), Q = H(() => !!(D.value && p(D.value))), m = H(() => zn(g.value) || !!(D.value && f(D.value)));
  async function y(q) {
    try {
      const Z = t.value.find((W) => W.component === q);
      return Z?.entries ? Z.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((W) => W.component === q)?.entries || [];
    } catch (Z) {
      return bt("modules:entries", Z), [];
    }
  }
  async function I(q, Z) {
    if (Z && Z.full_name) return Z;
    const z = n.value.find((F) => Bn(F, q));
    if (z) return z;
    try {
      const F = q.split("/").pop() || q, ee = ((await e.browseModules({ query: F, pageSize: 50 })).items || []).find((oe) => Bn(oe, q));
      if (ee) return ee;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function fe(q) {
    const Z = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : un(q), z = s(Z), F = "full_name" in q ? q : void 0;
    v.value = {
      component: Z,
      label: F ? dn(F) : Z,
      description: F?.description || "",
      version: z ? ht(z) : String(F?.latest_version || ""),
      installed: !!z,
      installedId: z?.id
    }, g.value = F || null, S.value = "", $.value = [], x.value = [], A.value = "readme", w.value = !0;
    try {
      const [W, ee, oe, te] = await Promise.all([
        I(Z, F),
        e.getReadme(Z).then((ce) => ce.content || "").catch(() => ""),
        z ? y(Z) : Promise.resolve([]),
        e.listVersions(Z).then((ce) => ce.items || []).catch(() => [])
      ]);
      g.value = W, S.value = ee, $.value = oe, x.value = te, v.value && (v.value = {
        ...v.value,
        label: dn(W),
        description: W.description || v.value.description,
        version: z ? ht(z) : String(W.latest_version || v.value.version)
      }), ee || (A.value = "overview");
    } finally {
      w.value = !1;
    }
  }
  function j() {
    v.value = null;
  }
  async function J() {
    if (!v.value) return;
    const q = v.value.component, Z = s(q);
    v.value = {
      ...v.value,
      installed: !!Z,
      installedId: Z?.id,
      version: Z ? ht(Z) : v.value.version
    }, $.value = Z ? await y(q) : [];
  }
  return {
    selected: v,
    selectedModule: g,
    detailReadme: S,
    detailEntries: $,
    detailLoading: w,
    detailTab: A,
    detailVersions: x,
    envVars: U,
    requirements: E,
    detailGroups: L,
    versionMeta: V,
    selectedInstalledDep: D,
    selectedCanUpdate: M,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: Q,
    selectedIsPrivate: m,
    loadEntriesFor: y,
    findModule: I,
    openDetail: fe,
    closeDetail: j,
    refreshSelectedDetail: J
  };
}
const Dl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Rl(e, t) {
  const n = R(0);
  let s = 0, i = null;
  function a() {
    i && (clearInterval(i), i = null);
  }
  Ye(e, (v) => {
    a(), v ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), vo(a);
  const p = H(() => t.find((v) => n.value < v.until)?.label || t[t.length - 1].label), f = H(() => Math.floor(n.value / 1e3));
  return { phase: p, elapsedSec: f };
}
function Bl({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: a, refreshAll: p, refreshSelectedDetail: f, showToast: v, notifyModulesChanged: g }) {
  const S = R(!1), $ = R(null), w = R("block"), A = R(!1), x = R(!1), U = R(null), E = R([]), L = R(null), V = R(null), D = R([]), { phase: M, elapsedSec: d } = Rl(A, Dl), Q = H(() => {
    const J = n.value;
    return !t.value?.installed || !J || s(J) ? "" : i(J);
  }), m = H(() => $.value ? A.value ? "Uninstall is running." : x.value ? "Waiting for uninstall preview to finish." : D.value.length > 0 ? `Still required by: ${D.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : V.value && !U.value ? V.value : U.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), y = H(() => $.value ? A.value ? "Uninstall is running." : x.value ? "Waiting for uninstall preview to finish." : D.value.length > 0 ? `Still required by: ${D.value.join(", ")}. Uninstall those root modules first.` : L.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function I(J) {
    a(J) && ($.value = J, w.value = "block", L.value = null, V.value = null, D.value = [], U.value = null, E.value = [], S.value = !0, fe());
  }
  async function fe() {
    const J = $.value;
    if (J) {
      x.value = !0, L.value = null, V.value = null, D.value = [], U.value = null, E.value = [];
      try {
        const q = await e.uninstall({ id: J.id, component: J.component, dry_run: !0, migration_policy: w.value });
        U.value = q.preview || q.payload?.preview || null, U.value || (V.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (bt("modules:uninstall-preview", q), q instanceof Se && (L.value = q.code, D.value = Vo(q.details), q.code === "NOT_FOUND")) {
          S.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await f();
          return;
        }
        V.value = Pe(q, "uninstall preview failed");
      } finally {
        x.value = !1;
      }
    }
  }
  async function j() {
    const J = $.value;
    if (!(!J || y.value)) {
      A.value = !0, L.value = null, V.value = null, E.value = [];
      try {
        const q = await e.uninstall({ id: J.id, component: J.component, migration_policy: w.value });
        E.value = lo(q), v("ok", `Module uninstalled: ${J.id}`), g(), await p(), await f();
      } catch (q) {
        if (bt("modules:uninstall", q), q instanceof Se && (L.value = q.code, D.value = Vo(q.details), E.value = lo(q.details), q.code === "NOT_FOUND")) {
          S.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await f();
          return;
        }
        V.value = Pe(q, "uninstall failed");
      } finally {
        A.value = !1;
      }
    }
  }
  return Ye(w, () => {
    S.value && $.value && !A.value && fe();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: $,
    uninstallPolicy: w,
    uninstallRunning: A,
    uninstallPreviewLoading: x,
    uninstallPreview: U,
    uninstallExecution: E,
    uninstallCode: L,
    uninstallError: V,
    uninstallRequiredBy: D,
    uninstallPhase: M,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: Q,
    uninstallBlockedReason: m,
    uninstallActionBlockedReason: y,
    openUninstallDialog: I,
    previewUninstall: fe,
    runUninstall: j
  };
}
function Ft(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function Nl(e) {
  for (const t of e.plans || []) {
    const n = Ft(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function jn(e, t, n = !1) {
  const s = "plans" in t ? Nl(t) : Ft(t);
  if (s) throw new Se("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new Se("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const a = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (a.success !== !0)
    throw new Se("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, a);
  return a;
}
function Hn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const co = "kickside/kickside", it = "keeper/keeper", ko = "0.5.116", Ul = `>=${ko}`, ki = { includeEntries: !1, includeMigrations: !1 };
function wi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Vn(e) {
  const t = wi(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function Si(e) {
  return e.modules?.find((t) => t.name === it && t.installed !== !1);
}
async function po(e) {
  const t = await e.listDependencies(ki), n = Si(t);
  if (Vn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === it && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${ko} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Bo(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function jl(e, t) {
  const n = Hn(e), s = Hn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const a of n) {
    const p = s.filter((f) => f.name === a.name || !a.name.includes(":") && f.name.split(":").at(-1) === a.name);
    if (p.length !== 1 || i.has(p[0].name) || Bo(p[0].value) !== Bo(a.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const _i = `Update Keeper to ${ko} or newer first, then retry the KickSide update.`;
async function Hl(e, t, n) {
  const s = t.root, i = Vn(n) ? `>=${wi(n)}` : Ul, a = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: it, version: i, parameters: Hn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = a.plans?.[0], f = p && Ft(p);
  if (f) throw new Error(`Keeper: ${f}`);
  const v = a.install_payload?.dependencies, g = v?.[0], S = p?.graph?.find((w) => w.module === it)?.version, $ = new Map(t.state.modules?.map((w) => [w.name, w.version]));
  if (!a.applicable || a.plans?.length !== 1 || v?.length !== 1 || g?.component !== it || g.id !== s.id || g.version !== i || !jl(s.parameters, g.parameters) || !Vn(S) || p?.graph?.some((w) => w.module !== it && $.get(w.module) !== w.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${_i}`);
  await jn(e, a);
  for (let w = 0; w < 12; w++) {
    try {
      const A = await e.listDependencies(ki), x = Si(A), U = await e.securityProjectionStatus();
      if (x?.version && Vn(x.version) && U.current) return x.version;
    } catch {
    }
    w < 11 && await new Promise((A) => setTimeout(A, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Kl({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: a, notifyModulesChanged: p, refreshAll: f, refreshSelectedDetail: v }) {
  const g = R({}), S = R(!1), $ = R(!1);
  let w = !1;
  const A = H(() => t.value.filter((z) => {
    const F = D(z);
    return s(z) && i(z) && F && ["available", "failed", "blocked", "skipped"].includes(F.status) && L(F.latestVersion, ht(z));
  }));
  function x(z) {
    return (String(z || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function U(z, F) {
    const W = x(z), ee = x(F), oe = Math.max(W.length, ee.length);
    for (let te = 0; te < oe; te++) {
      const ce = W[te] || 0, Ie = ee[te] || 0;
      if (ce !== Ie) return ce > Ie ? 1 : -1;
    }
    return String(z || "").localeCompare(String(F || ""));
  }
  function E(z = []) {
    const F = z.find((W) => W.is_latest) || z[0];
    return String(F?.version || "");
  }
  function L(z, F) {
    return !!(z && F && z !== F && U(z, F) > 0);
  }
  function V(z) {
    const F = String(z || "").trim().replace(/^[>=<~^]+v?/, "");
    return F ? `>=${F}` : ">=v0.0.0";
  }
  function D(z) {
    return z?.component && g.value[z.component] || null;
  }
  function M(z, F) {
    const W = g.value[z];
    g.value = {
      ...g.value,
      [z]: {
        component: z,
        currentVersion: F.currentVersion ?? W?.currentVersion ?? "",
        latestVersion: F.latestVersion ?? W?.latestVersion ?? "",
        status: F.status ?? W?.status ?? "current",
        message: F.message
      }
    };
  }
  function d(z) {
    const F = D(z);
    return F ? F.status === "available" ? `${F.currentVersion || "?"} → ${F.latestVersion || "?"}` : F.status === "queued" ? "queued" : F.status === "skipped" ? "skipped" : F.status === "planning" ? "planning" : F.status === "updating" ? "updating" : F.status === "updated" ? "updated" : F.status === "blocked" ? "blocked" : F.status === "failed" ? "failed" : "" : "";
  }
  function Q(z) {
    const F = D(z)?.status;
    return F === "planning" || F === "updating" ? "tabler:loader-2" : F === "updated" ? "tabler:check" : F === "queued" ? "tabler:clock" : F === "skipped" ? "tabler:player-skip-forward" : F === "blocked" ? "tabler:lock" : F === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function m(z) {
    const F = D(z)?.status;
    return F === "planning" || F === "updating";
  }
  async function y() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const z = {};
    let F = 0, W = 0;
    try {
      for (const ee of t.value) {
        if (!s(ee) || !i(ee)) continue;
        const oe = ht(ee);
        try {
          const te = await e.listVersions(ee.component), ce = E(te.items), Ie = L(ce, oe) ? "available" : "current";
          Ie === "available" && F++, z[ee.component] = { component: ee.component, currentVersion: oe, latestVersion: ce, status: Ie }, g.value = { ...z };
        } catch (te) {
          W++, z[ee.component] = {
            component: ee.component,
            currentVersion: oe,
            latestVersion: "",
            status: "failed",
            message: Pe(te, "version scan failed")
          }, g.value = { ...z };
        }
      }
      a("ok", `Found ${F} update${F === 1 ? "" : "s"}${W ? `, ${W} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function I(z, F) {
    const W = z.component;
    M(W, { status: "planning", message: void 0 });
    try {
      const ee = await e.planInstall({ id: z.dependencyId, component: W, version: F, migration_policy: "up" }), oe = Ft(ee);
      return oe ? (M(W, { status: "blocked", message: oe }), null) : ee;
    } catch (ee) {
      const oe = Pe(ee, "update plan failed");
      return M(W, { status: "failed", message: oe }), null;
    }
  }
  async function fe(z) {
    const F = g.value[it]?.latestVersion;
    M(it, { currentVersion: z.active, status: "planning" });
    try {
      const W = await Hl(e, z, F);
      M(it, { status: "updated", currentVersion: W, latestVersion: W });
    } catch (W) {
      throw M(it, { status: "failed", message: Pe(W, "Keeper update failed") }), W;
    }
  }
  async function j(z) {
    if (!e || !z.component || $.value || w) return !1;
    w = !0;
    let F = !1;
    try {
      let W = D(z);
      if (!W) {
        const ce = ht(z), Ie = await e.listVersions(z.component), st = E(Ie.items);
        W = {
          component: z.component,
          currentVersion: ce,
          latestVersion: st,
          status: L(st, ce) ? "available" : "current"
        }, M(z.component, W);
      }
      if (!W.latestVersion || !L(W.latestVersion, ht(z))) return !0;
      const ee = V(W.latestVersion), oe = z.component === co ? await po(e) : null;
      let te = await I(z, ee);
      if (!te) return !1;
      if (oe && (await fe(oe), F = !0, te = await I(z, ee), !te)) {
        const ce = D(z)?.message || "KickSide update paused";
        return M(z.component, { message: `Keeper was updated. ${ce}` }), !1;
      }
      return M(z.component, { status: "updating" }), await jn(e, te), M(z.component, {
        status: "updated",
        currentVersion: W.latestVersion,
        latestVersion: W.latestVersion
      }), F || p(), !0;
    } catch (W) {
      const ee = Pe(W, "update failed");
      return M(z.component, { status: "failed", message: F ? `Keeper was updated. ${ee}` : ee }), !1;
    } finally {
      try {
        F && (p(), await J());
      } finally {
        w = !1;
      }
    }
  }
  async function J() {
    try {
      await f(), await v();
    } catch (z) {
      a("error", `Module status could not be refreshed: ${Pe(z, "refresh failed")}`);
    }
  }
  async function q(z, F) {
    for (const oe of z) M(oe.component, { status: "planning" });
    const W = await e.planBatchInstall({
      dependencies: z.map((oe) => ({
        id: oe.dependencyId,
        component: oe.component,
        version: V(D(oe).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ee = /* @__PURE__ */ new Map();
    for (const oe of W.plans) {
      const te = Ft(oe);
      te && ee.set(oe.dependency?.component || "Unknown module", te);
    }
    if (!W.applicable || ee.size) {
      for (const te of z) M(te.component, {
        status: ee.has(te.component) ? "blocked" : "skipped",
        message: ee.get(te.component) || "Batch not applied because its plan is blocked"
      });
      const oe = ee.size ? [...ee].map(([te, ce]) => `${te}: ${ce}`).join(". ") : F ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return a("error", F ? `Keeper was updated. ${oe}` : oe), null;
    }
    if (!W.install_payload?.dependencies?.length) throw new Error("Update plan returned no install payload");
    return W;
  }
  async function Z() {
    if ($.value || w || A.value.length === 0) return;
    $.value = !0;
    let z = [...A.value], F = !1, W = !1;
    try {
      const ee = z.some((ce) => ce.component === co) ? await po(e) : null;
      let oe = await q(z, !1);
      if (!oe || ee && (await fe(ee), F = !0, z = z.filter((ce) => ce.component !== it), oe = await q(z, !0), !oe))
        return;
      const te = z.length + (F ? 1 : 0);
      for (const ce of z) M(ce.component, { status: "updating" });
      await jn(e, oe), W = !0;
      for (const ce of z) M(ce.component, { status: "updated" });
      a("ok", `Updated ${te} module${te === 1 ? "" : "s"}`);
    } catch (ee) {
      const oe = Pe(ee, "update failed"), te = F ? `Keeper was updated. ${oe}` : oe;
      for (const ce of z) M(ce.component, { status: "failed", message: te });
      a("error", te);
    } finally {
      try {
        (F || W) && p(), await J();
      } finally {
        $.value = !1;
      }
    }
  }
  return {
    updateScan: g,
    updateScanLoading: S,
    updateAllRunning: $,
    availableUpdates: A,
    updateInfoForDep: D,
    updateStatusLabel: d,
    updateStatusIcon: Q,
    updateStatusBusy: m,
    scanInstalledUpdates: y,
    updateInstalledDependency: j,
    updateAllAvailable: Z
  };
}
function ql({ hub: e, loadCatalog: t }) {
  const n = R(!1), s = R(!1), i = R(!1), a = R(!1), p = R(null), f = R(""), v = R(!1), g = R(!1), S = R(null), $ = H(() => p.value?.orgs || []), w = H(() => p.value?.username || p.value?.user_id || ""), A = H(() => !!p.value?.authenticated), x = H(() => !!(p.value?.authenticated && p.value?.expired)), U = H(() => i.value ? "tabler:key" : x.value ? "tabler:alert-triangle" : "tabler:key-off"), E = H(() => i.value ? "Hub token set" : x.value ? "Hub token expired" : "Set Hub token"), L = H(() => {
    const m = p.value?.expires_at;
    if (!m) return "";
    const y = new Date(m);
    return isNaN(y.getTime()) ? "" : y.toLocaleDateString();
  });
  function V(m) {
    p.value = m?.authenticated ? m : null;
    const y = Do(m);
    i.value = y, a.value = y;
  }
  async function D() {
    try {
      const { data: m } = await qn.get("/api/v1/user/me");
      n.value = !!(m?.success && m?.security?.is_admin);
    } catch (m) {
      bt("modules:auth", m), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function M() {
    try {
      const m = await e.authStatus();
      V(m);
    } catch (m) {
      bt("modules:hub-auth", m);
    }
  }
  async function d() {
    const m = f.value.trim();
    if (!m) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, g.value = !0;
    try {
      const y = await e.authenticate(m);
      V(y), Do(y) ? (f.value = "", v.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (y) {
      S.value = Pe(y, "failed to save Hub token");
    } finally {
      g.value = !1;
    }
  }
  async function Q() {
    S.value = null;
    try {
      await e.logout();
    } catch (m) {
      S.value = Pe(m, "failed to clear Hub token");
      return;
    }
    V(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: a,
    hubStatus: p,
    hubToken: f,
    showTokenPanel: v,
    hubConnecting: g,
    hubError: S,
    hubOrgs: $,
    hubIdentity: w,
    hubTokenStored: A,
    hubTokenExpired: x,
    hubTokenIcon: U,
    hubTokenButtonLabel: E,
    hubExpiry: L,
    applyHubAuthStatus: V,
    loadAuth: D,
    loadHubAuth: M,
    saveHubToken: d,
    clearHubToken: Q
  };
}
const Wl = ["kickside", "kickside-plugin"], No = "kickside", Gl = "https://portal.wippy.ai/account/tokens", Zl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Yl() {
  const e = yo(qn), t = R(!0), n = R(null), s = ql({ hub: e, loadCatalog: An }), {
    isAdmin: i,
    authLoaded: a,
    hubConnected: p,
    hubUsable: f,
    hubStatus: v,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: $,
    hubError: w,
    hubOrgs: A,
    hubIdentity: x,
    hubTokenStored: U,
    hubTokenExpired: E,
    hubTokenIcon: L,
    hubTokenButtonLabel: V,
    hubExpiry: D,
    loadAuth: M,
    loadHubAuth: d,
    saveHubToken: Q,
    clearHubToken: m
  } = s, y = R([]), I = R(""), fe = R("all"), j = R(!1), J = R(null), q = R(!0), Z = R([]), z = R(!1), F = R(null), W = R(""), ee = R("downloads"), oe = Vl({
    hub: e,
    installed: y,
    catalog: Z,
    installedDepFor: ze,
    installedCanUpdate: It,
    installedUpdateDisabledReason: tn,
    installedCanUninstall: Mt,
    installedIsPrivate: Et
  }), {
    selected: te,
    selectedModule: ce,
    detailReadme: Ie,
    detailEntries: st,
    detailLoading: at,
    detailTab: He,
    detailVersions: Zt,
    envVars: Dt,
    requirements: De,
    detailGroups: Yt,
    versionMeta: vt,
    selectedInstalledDep: Ke,
    selectedCanUpdate: gt,
    selectedUpdateDisabledReason: Xe,
    selectedCanUninstall: Je,
    selectedIsPrivate: qe,
    openDetail: We,
    closeDetail: xe,
    refreshSelectedDetail: Qe
  } = oe, et = Bl({
    hub: e,
    selected: te,
    selectedInstalledDep: Ke,
    installedIsRoot: Le,
    installedUninstallDisabledReason: en,
    installedCanUninstall: Mt,
    refreshAll: Ht,
    refreshSelectedDetail: Qe,
    showToast: O,
    notifyModulesChanged: uo
  }), {
    uninstallDialogOpen: yt,
    uninstallDep: lt,
    uninstallPolicy: C,
    uninstallRunning: T,
    uninstallPreviewLoading: B,
    uninstallPreview: X,
    uninstallExecution: ie,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: Re,
    uninstallPhase: Ee,
    uninstallElapsedSec: Be,
    selectedUninstallBlockedReason: kt,
    uninstallBlockedReason: wt,
    uninstallActionBlockedReason: Ne,
    openUninstallDialog: ve,
    previewUninstall: St,
    runUninstall: rt
  } = et, ke = Kl({
    hub: e,
    installed: y,
    installedError: J,
    installedCanUpdate: It,
    installedIsRoot: Le,
    showToast: O,
    notifyModulesChanged: uo,
    refreshAll: Ht,
    refreshSelectedDetail: Qe
  }), {
    updateScanLoading: Te,
    updateAllRunning: _t,
    availableUpdates: Rt,
    updateInfoForDep: Xt,
    updateStatusLabel: tt,
    updateStatusIcon: cn,
    updateStatusBusy: Bt,
    scanInstalledUpdates: zt,
    updateInstalledDependency: Ue,
    updateAllAvailable: Ge
  } = ke, $t = H(() => {
    const N = /* @__PURE__ */ new Set();
    for (const ae of y.value)
      if (ae.installed !== !1)
        for (const pt of an(ae)) N.add(pt);
    return N;
  }), Ct = H(() => _l(Z.value, W.value)), Ce = H(() => Ct.value.filter((N) => !xt(N))), ut = H(() => W.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((N, ae) => (ae.total_downloads || 0) - (N.total_downloads || 0)).slice(0, 6)), pn = H(() => new Set(ut.value.map(Un))), At = H(() => $l(Ce.value.filter((N) => !pn.value.has(Un(N))), ee.value)), dt = H(() => y.value.filter((N) => N.installed !== !1).length), ct = H(() => {
    const N = I.value.trim().toLowerCase(), ae = fe.value, pt = y.value.filter((Fe) => Fe.installed === !1 || ae === "root" && !Le(Fe) || ae === "transitive" && Le(Fe) || ae === "local" && Fe.source !== "local" ? !1 : N ? [
      Fe.component,
      Fe.id,
      Fe.name,
      Fe.namespace,
      Fe.version,
      Fe.source,
      Ut(Fe),
      jt(Fe),
      Ro(Fe),
      ht(Fe)
    ].filter(Boolean).join(" ").toLowerCase().includes(N) : !0);
    return Cl(pt, Oe);
  }), nt = H(() => y.value.filter((N) => N.installed !== !1 && !!Oe(N.component)).length), we = H(() => ct.value.filter((N) => !!Oe(N.component)).length), ot = H(() => a.value && !i.value), ye = R(null), Jt = H(() => ye.value !== null);
  function Oe(N) {
    return Z.value.find((ae) => Bn(ae, N));
  }
  function Qt(N) {
    return Ln({ full_name: N.component });
  }
  function Nt(N) {
    const ae = Oe(N.component);
    return ae ? rn(ae) : "tabler:package";
  }
  function Et(N) {
    return zn(Oe(N.component)) || zn(N);
  }
  function Le(N) {
    return gi(N || {});
  }
  function Ut(N) {
    return Il(N);
  }
  function jt(N) {
    return xl(N);
  }
  function en(N) {
    if (Le(N)) return "";
    const ae = jt(N);
    return ae ? `Installed as a dependency; ${ae}` : "Installed as a dependency of another module";
  }
  function It(N) {
    return !!(N?.component && N.source !== "local");
  }
  function tn(N) {
    return N.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Mt(N) {
    return !!(N && Le(N));
  }
  function xt(N) {
    return an(N).some((ae) => $t.value.has(ae));
  }
  function ze(N) {
    return y.value.find((ae) => Bn(ae, N));
  }
  function O(N, ae) {
    const pt = ni?.toast;
    typeof pt == "function" ? pt({ severity: N === "ok" ? "success" : "error", summary: ae }) : (n.value = { kind: N, message: ae }, setTimeout(() => {
      n.value?.message === ae && (n.value = null);
    }, 5e3));
  }
  function k() {
    te.value && K({
      full_name: te.value.component,
      latest_version: te.value.version,
      description: te.value.description
    });
  }
  function Ze() {
    const N = te.value && ze(te.value.component);
    N && It(N) && be(N);
  }
  function Gn() {
    const N = te.value && ze(te.value.component);
    N && Mt(N) && ve(N);
  }
  async function Zn() {
    j.value = !0, J.value = null;
    try {
      y.value = Fl(await e.listDependencies());
    } catch (N) {
      y.value = [], bt("modules:listDependencies", N), J.value = Pe(N, "dependency graph unavailable");
    }
    j.value = !1;
  }
  async function An() {
    z.value = !0, F.value = null;
    try {
      Z.value = (await e.fetchAllByKeyword(Wl, 100, !0)).filter(Sl);
    } catch (N) {
      bt("modules:catalog", N), N instanceof Se && (N.code === "UNAUTHORIZED" || N.code === "FORBIDDEN") ? f.value = !1 : F.value = Pe(N, `failed to load ${No} catalog`);
    } finally {
      z.value = !1;
    }
  }
  async function Ht() {
    await Promise.all([Zn(), An()]);
  }
  function K(N) {
    const ae = un(N);
    ye.value = {
      mode: "install",
      component: ae,
      version: N.latest_version ? String(N.latest_version) : "",
      currentId: null,
      catalogItem: Oe(ae) || N,
      installedDep: null
    };
  }
  function be(N) {
    It(N) && (ye.value = {
      mode: "update",
      component: N.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: N.dependencyId || null,
      catalogItem: Oe(N.component) || null,
      installedDep: N
    });
  }
  function ge() {
    ye.value = null;
  }
  async function $e() {
    await Ht(), await Qe(), ge();
  }
  return Kn(() => {
    ti("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ui(async () => {
    try {
      if (await M(), !i.value) return;
      await d(), await Ht();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: No,
    HUB_PORTAL: Gl,
    UNINSTALL_MIGRATION_OPTIONS: Zl,
    initialLoading: t,
    accessDenied: ot,
    statusBanner: n,
    hubConnected: p,
    hubStatus: v,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: $,
    hubError: w,
    hubOrgs: A,
    hubIdentity: x,
    hubTokenStored: U,
    hubTokenExpired: E,
    hubTokenIcon: L,
    hubTokenButtonLabel: V,
    hubExpiry: D,
    selected: te,
    selectedModule: ce,
    detailReadme: Ie,
    detailEntries: st,
    detailLoading: at,
    detailTab: He,
    detailVersions: Zt,
    envVars: Dt,
    requirements: De,
    detailGroups: Yt,
    versionMeta: vt,
    selectedCanUpdate: gt,
    selectedUpdateDisabledReason: Xe,
    selectedCanUninstall: Je,
    selectedIsPrivate: qe,
    selectedUninstallBlockedReason: kt,
    entryName: Ml,
    entryDesc: Pl,
    entryIcon: Tl,
    installed: y,
    installedFilter: I,
    installedKindFilter: fe,
    installedTotal: dt,
    updateScanLoading: Te,
    updateAllRunning: _t,
    availableUpdates: Rt,
    installedLoading: j,
    installedError: J,
    installedOpen: q,
    catalog: Z,
    catalogLoading: z,
    catalogError: F,
    catalogInstalledTotal: nt,
    visibleCatalogInstalled: we,
    browseFilter: W,
    sortBy: ee,
    availableItems: Ce,
    featured: ut,
    sortedItems: At,
    visibleInstalled: ct,
    catalogItemFor: Oe,
    installedAccent: Qt,
    installedIcon: Nt,
    installedIsPrivate: Et,
    installedIsRoot: Le,
    installedRole: Ut,
    installedUsedBy: jt,
    installedCanUpdate: It,
    installedUpdateDisabledReason: tn,
    installedCanUninstall: Mt,
    installedMigrationSummary: Ro,
    updateInfoForDep: Xt,
    updateStatusLabel: tt,
    updateStatusIcon: cn,
    updateStatusBusy: Bt,
    scanInstalledUpdates: zt,
    updateInstalledDependency: Ue,
    updateAllAvailable: Ge,
    installDialogOpen: Jt,
    installTarget: ye,
    closeInstallDialog: ge,
    onInstallChanged: $e,
    uninstallDialogOpen: yt,
    uninstallDep: lt,
    uninstallPolicy: C,
    uninstallRunning: T,
    uninstallPreviewLoading: B,
    uninstallPreview: X,
    uninstallExecution: ie,
    uninstallCode: de,
    uninstallError: pe,
    uninstallRequiredBy: Re,
    uninstallBlockedReason: wt,
    uninstallActionBlockedReason: Ne,
    uninstallPhase: Ee,
    uninstallElapsedSec: Be,
    previewUninstall: St,
    executionStepLabel: yi,
    openDetail: We,
    closeDetail: xe,
    detailInstall: k,
    detailUpdate: Ze,
    detailUninstall: Gn,
    refreshAll: Ht,
    saveHubToken: Q,
    clearHubToken: m,
    openUpdateDialog: be,
    openUninstallDialog: ve,
    installedUninstallDisabledReason: en,
    runUninstall: rt
  };
}
const Xl = ["aria-label", "aria-busy"], Jl = /* @__PURE__ */ Gt({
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
    const n = e, s = t, i = R(null);
    async function a() {
      await yn();
      const f = i.value;
      f && (n.visible && !f.open ? f.showModal() : !n.visible && f.open && f.close());
    }
    function p(f) {
      f.preventDefault(), n.busy || s("close");
    }
    return Ye(() => n.visible, a), Kn(a), bo(() => {
      i.value?.open && i.value.close();
    }), (f, v) => (l(), u("dialog", {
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
        le(f.$slots, "header"),
        h(o(ue), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (g) => s("close"))
        }, {
          default: ne(() => [...v[2] || (v[2] = [
            P("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: se(e.contentClass)
      }, [
        le(f.$slots, "default")
      ], 2),
      f.$slots.footer ? (l(), u("footer", {
        key: 0,
        class: se(e.footerClass)
      }, [
        le(f.$slots, "footer")
      ], 2)) : b("", !0)
    ], 40, Xl));
  }
}), Ql = ["aria-expanded", "aria-controls", "aria-label", "disabled"], er = { class: "p-select-label" }, tr = {
  key: 0,
  class: "kx-ps-val"
}, nr = { class: "kx-ps-val-label" }, or = {
  key: 1,
  class: "kx-ps-ph"
}, ir = { class: "p-select-dropdown" }, sr = { class: "p-select-overlay kx-ps-panel" }, ar = { class: "p-select-header" }, lr = ["aria-label", "aria-controls", "aria-activedescendant"], rr = ["id", "aria-label"], ur = {
  class: "p-select-option-group",
  role: "presentation"
}, dr = ["id", "aria-selected", "onClick", "onMousemove"], cr = { class: "kx-ps-opt-body" }, pr = { class: "kx-ps-opt-title" }, fr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, mr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, hr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, br = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, vr = ["disabled"], Uo = /* @__PURE__ */ Gt({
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
    const n = e, s = t, i = R(null), a = R(null), p = R(!1), f = R(""), v = R(0), g = qi(), S = H(() => {
      const E = f.value.trim().toLowerCase(), L = /* @__PURE__ */ new Map();
      for (const D of n.items) {
        if (!n.remote && E && ![D.title, D.subtitle, D.id, D.group].some((Q) => Q?.toLowerCase().includes(E))) continue;
        const M = D.group || "Other", d = L.get(M);
        d ? d.push(D) : L.set(M, [D]);
      }
      let V = 0;
      return [...L.entries()].sort((D, M) => D[0].localeCompare(M[0])).map(([D, M]) => ({ group: D, items: M.map((d) => ({ item: d, index: V++ })) }));
    }), $ = H(() => S.value.flatMap((E) => E.items)), w = H(() => n.items.find((E) => E.id === n.modelValue)), A = H(() => $.value[v.value] ? `${g}-${v.value}` : void 0);
    Ye(f, () => {
      v.value = 0;
    }), Ye([p, f], ([E, L]) => {
      E && n.remote && s("search", L);
    }), Ye(() => n.disabled, (E) => {
      E && (p.value = !1);
    }), Ye(p, async (E) => {
      if (!E) {
        i.value?.focus();
        return;
      }
      f.value = "", v.value = Math.max(0, $.value.findIndex(({ item: L }) => L.id === n.modelValue)), await yn(), a.value?.focus();
    });
    function x(E) {
      n.disabled || n.loading || (s("update:modelValue", E.id), p.value = !1);
    }
    async function U(E) {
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
        const D = $.value[v.value];
        D && x(D.item);
        return;
      }
      const L = $.value.length - 1;
      v.value = E.key === "Home" ? 0 : E.key === "End" ? L : Math.max(0, Math.min(L, v.value + (E.key === "ArrowDown" ? 1 : -1))), await yn(), i.value?.getRootNode()?.querySelector(`[id="${A.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (E, L) => (l(), u(Y, null, [
      r("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": p.value,
        "aria-controls": o(g),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: L[0] || (L[0] = (V) => p.value = !p.value),
        onKeydown: U
      }, [
        r("span", er, [
          w.value ? (l(), u("span", tr, [
            h(o(_), {
              icon: w.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", nr, c(w.value.title), 1)
          ])) : (l(), u("span", or, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", ir, [
          h(o(_), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Ql),
      h(vi, {
        open: p.value,
        "onUpdate:open": L[3] || (L[3] = (V) => p.value = V),
        anchor: i.value
      }, {
        default: ne(() => [
          r("div", sr, [
            r("div", ar, [
              je(r("input", {
                ref_key: "search",
                ref: a,
                "onUpdate:modelValue": L[1] || (L[1] = (V) => f.value = V),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(g),
                "aria-activedescendant": A.value,
                onKeydown: U
              }, null, 40, lr), [
                [Pn, f.value]
              ])
            ]),
            r("ul", {
              id: o(g),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (l(!0), u(Y, null, re(S.value, (V) => (l(), u(Y, {
                key: V.group
              }, [
                r("li", ur, c(V.group), 1),
                (l(!0), u(Y, null, re(V.items, ({ item: D, index: M }) => (l(), u("li", {
                  id: `${o(g)}-${M}`,
                  key: D.id,
                  class: se(["p-select-option kx-ps-option", { "p-select-option-selected": D.id === e.modelValue, "p-focus": M === v.value }]),
                  role: "option",
                  "aria-selected": D.id === e.modelValue,
                  onClick: (d) => x(D),
                  onMousemove: (d) => v.value = M
                }, [
                  h(o(_), {
                    icon: D.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", cr, [
                    r("span", pr, c(D.title), 1),
                    D.subtitle ? (l(), u("span", fr, c(D.subtitle), 1)) : b("", !0)
                  ])
                ], 42, dr))), 128))
              ], 64))), 128)),
              e.loading ? (l(), u("li", mr, "Loading…")) : !$.value.length && !e.error ? (l(), u("li", hr, "No matches")) : b("", !0)
            ], 8, rr),
            e.error ? (l(), u("div", br, c(e.error), 1)) : b("", !0),
            e.more ? (l(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: L[2] || (L[2] = (V) => s("more"))
            }, "Load more", 8, vr)) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function fo() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function gr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const jo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function yr(e) {
  return e.severity !== "critical";
}
const kr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Ho(e) {
  return kr.includes(e) ? e : "clean";
}
function wr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Sr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  for (const f of t.modules || []) {
    const v = String(f.module || ""), g = f.version ? String(f.version) : void 0, S = (f.findings || []).map(($, w) => ({
      id: `${v}#${w}`,
      module: v,
      version: g,
      severity: wr($.severity),
      title: String($.title || "Issue"),
      detail: $.detail ? String($.detail) : void 0,
      location: $.location ? String($.location) : void 0
    }));
    for (const $ of S) s.push($);
    n.push({
      module: v,
      version: g,
      status: Ho(f.status),
      summary: f.summary ? String(f.summary) : void 0,
      findings: S
    });
  }
  const i = typeof t.total == "number" ? t.total : n.length, a = typeof t.scanned == "number" ? t.scanned : n.length;
  return {
    status: t.overall_status ? Ho(t.overall_status) : gr(s),
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    modules: n,
    findings: s,
    scanned: a,
    total: i
  };
}
const _r = "existing_short";
function $r({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: a, planCurrent: p }) {
  const f = R([]), v = R({}), g = R({}), S = H(() => {
    const C = /* @__PURE__ */ new Map();
    for (const T of f.value) {
      const B = String(T.module || "");
      C.has(B) || C.set(B, []), C.get(B).push(T);
    }
    return Array.from(C.entries()).map(([T, B]) => ({ module: T, items: B, direct: !B.every((X) => En(X, e.component)) })).sort((T, B) => T.direct === B.direct ? T.module.localeCompare(B.module) : T.direct ? -1 : 1);
  }), $ = H(() => f.value.filter((C) => !En(C, e.component))), w = H(() => f.value.filter((C) => !te(C))), A = H(() => f.value.length - $.value.length), x = H(() => f.value.filter((C) => C.missing === !0).map(me).filter(Boolean)), U = H(() => f.value.filter((C) => !y(C.value)).length), E = H(() => Dt().length), L = R(!1), V = R(null);
  let D = null;
  const M = R(0), d = R({}), Q = H(() => Object.keys(d.value).length);
  let m = 0;
  function y(C) {
    return C == null || typeof C == "string" && !C.trim();
  }
  function I(C) {
    return C == null ? "" : typeof C == "object" ? JSON.stringify(C) : String(C);
  }
  function fe(C) {
    if (C.expected_type) return C.expected_type;
    const T = [C.value, C.default, ...(C.suggestions || []).map((B) => B.value)];
    for (const B of T) {
      if (typeof B == "boolean" || typeof B == "number") return typeof B;
      if (Array.isArray(B)) return "array";
      if (B && typeof B == "object") return "object";
    }
    return "string";
  }
  function j(C, T) {
    if (typeof T != "string") return T;
    const B = T.trim(), X = fe(C);
    if (X === "boolean") return /^(true|false)$/.test(B) ? B === "true" : T;
    if (X === "number" || X === "integer") return B && Number.isFinite(Number(B)) ? Number(B) : T;
    if (X === "array" || X === "object")
      try {
        return JSON.parse(B);
      } catch {
        return T;
      }
    return T;
  }
  function J(C, T) {
    const B = fe(C);
    return B === "array" ? Array.isArray(T) : B === "object" ? T !== null && typeof T == "object" && !Array.isArray(T) : B === "integer" ? typeof T == "number" && Number.isInteger(T) : typeof T === B && (B !== "number" || Number.isFinite(T));
  }
  function q(C) {
    const T = g.value[me(C)];
    return T !== void 0 && !y(T) && !J(C, j(C, T));
  }
  function Z(C, T) {
    const B = me(C);
    if (!B || te(C)) return;
    const X = I(T ?? ""), ie = j(C, T ?? ""), de = y(ie) || !J(C, ie) ? void 0 : { value: typeof ie == "string" ? ie.trim() : ie, transitive: En(C, e.component) };
    if (g.value[B] === X && JSON.stringify(v.value[B]) === JSON.stringify(de)) return;
    g.value = { ...g.value, [B]: X };
    const pe = { ...v.value };
    de ? pe[B] = de : delete pe[B], v.value = pe, i();
  }
  function z(C) {
    return q(C);
  }
  function F(C) {
    const T = fe(C);
    return T === "boolean" ? "expects true or false" : `expects ${T === "integer" || T === "object" || T === "array" ? "an" : "a"} ${T}`;
  }
  const W = H(() => f.value.filter(q).map(me).filter(Boolean));
  function ee(C) {
    const T = g.value[me(C)];
    return T !== void 0 ? T : I(C.value);
  }
  function oe(C) {
    return C.missing === !0;
  }
  function te(C) {
    return En(C, e.component) && C.missing !== !0 && C.value_source !== "provided" && C.value_source !== "provided_bare" && !(me(C) in v.value) && !(me(C) in g.value);
  }
  function ce() {
    const C = [], T = [];
    for (const [B, X] of Object.entries(v.value))
      (X.transitive ? T : C).push({ name: B, value: X.value });
    return { parameters: C, requirement_bindings: T };
  }
  function Ie(C) {
    const T = /* @__PURE__ */ new Set(), B = [];
    for (const X of C.suggestions || []) {
      const ie = I(X.value).trim();
      if (!ie || T.has(ie)) continue;
      T.add(ie);
      const de = String(X.label || ie).trim(), pe = [X.kind, X.source, X.description].filter(Boolean).map(String).join(" | ");
      B.push({ label: de && de !== ie ? `${de} (${ie})` : ie, value: ie, title: pe });
    }
    return B;
  }
  function st(C) {
    for (const T of t.value?.recommended_parameters || [])
      if (T.name === C && I(T.value).trim() !== "") return I(T.value);
    return "";
  }
  function at(C) {
    const T = new Set((C.suggestions || []).filter((B) => B.source === _r).map((B) => I(B.value).trim()).filter(Boolean));
    return T.size === 1 ? [...T][0] : "";
  }
  function He(C) {
    const T = me(C);
    if (!T || te(C) || !y(ee(C))) return "";
    const B = at(C);
    if (B) return B;
    const X = st(T).trim();
    if (X) return X;
    const ie = I(C.default).trim();
    if (ie) return ie;
    const de = Ie(C).map((Re) => Re.value).filter(Boolean);
    if (de.length === 1) return de[0];
    const pe = Zt(C);
    return pe.length && pe[0].score > 0 && (pe.length === 1 || pe[0].score > pe[1].score) ? pe[0].value : "";
  }
  function Zt(C) {
    return String(C.expected_kind || "").trim() !== "security.scope" ? [] : (C.suggestions || []).map((T) => {
      const B = I(T.value).trim(), X = String(T.label || "").toLowerCase(), ie = String(T.description || "").toLowerCase();
      let de = 0;
      return B || (de -= 1e3), (X.includes("system") || ie.includes("system") || ie.includes("internal")) && (de -= 50), (X.includes("admin") || ie.includes("full access") || ie.includes("assign sparingly")) && (de -= 50), (ie.includes("signed-in") || ie.includes("authenticated")) && (de += 30), (X === "user" || X === "member") && (de += 20), { value: B, score: de };
    }).filter((T) => T.value).sort((T, B) => B.score - T.score || T.value.localeCompare(B.value));
  }
  function Dt() {
    const C = [];
    for (const T of w.value) {
      if (!oe(T)) continue;
      const B = me(T), X = He(T);
      B && X && C.push({ name: B, value: X });
    }
    return C;
  }
  function De(C) {
    return He(C) !== "";
  }
  function Yt(C) {
    const T = me(C), B = He(C);
    if (!T || !B) {
      s.value = "requirements", M.value++;
      return;
    }
    Z(C, B);
  }
  function vt() {
    const C = Dt();
    if (!C.length) {
      s.value = "requirements", M.value++;
      return;
    }
    for (const T of C) {
      const B = f.value.find((X) => me(X) === T.name);
      B && Z(B, String(T.value));
    }
  }
  function Ke() {
    return w.value.filter((C) => y(ee(C)) && (C.missing || C.value_source === "conflict" || C.expected_type || Ie(C).length)).map((C) => ({ name: C.full_id || me(C) }));
  }
  const gt = H(() => Ke().length);
  function Xe(C, T) {
    return y(T) || !J(C, T) ? !1 : !C.expected_kind || !!C.suggestions?.some((B) => B.value === T);
  }
  function Je(C) {
    const T = { ...d.value };
    for (const B of C) {
      const X = T[B];
      X?.value !== void 0 && (delete T[B], Z(X, X.value));
    }
    return T;
  }
  async function qe(C) {
    if (!p.value || L.value) return;
    const T = Je(C), B = m;
    if (await a(), B !== m || !p.value) return;
    const X = {};
    for (const ie of w.value) {
      const de = me(ie), pe = T[de];
      pe && y(ee(ie)) && ie.expected_type === pe.expected_type && ie.expected_kind === pe.expected_kind && Xe(ie, pe.value) && (X[de] = pe);
    }
    d.value = X;
  }
  function We(C) {
    const T = { ...d.value };
    for (const B of C) delete T[B];
    d.value = T;
  }
  function xe(C) {
    !p.value || L.value || Je(C);
  }
  async function Qe(C) {
    const T = Ke();
    if (!p.value || !T.length || L.value) return;
    yt();
    const B = m, X = new AbortController();
    D = X, L.value = !0, V.value = null, d.value = {}, await new Promise((ie) => {
      let de = !1, pe = !1;
      const Re = (wt) => {
        if (de) return;
        if (de = !0, clearTimeout(Ee), X.signal.aborted || B !== m || D !== X) {
          ie();
          return;
        }
        D = null;
        const Ne = wt && typeof wt == "object" ? wt : {};
        if (Ne.success === !0) {
          const ve = new Set(T.map((ke) => ke.name)), St = {}, rt = new Map((Ne.requirements || []).map((ke) => [ke.full_id, ke]));
          f.value = f.value.map((ke) => ({
            ...ke,
            resolution_error: rt.get(ke.full_id)?.resolution_error
          }));
          for (const ke of Ne.parameters || []) {
            const Te = f.value.find((_t) => (_t.full_id || me(_t)) === ke.name || me(_t) === ke.name);
            if (!Te || !ve.has(Te.full_id || me(Te)) || !Xe(Te, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              V.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            St[me(Te)] = { ...Te, value: ke.value, choice_reason: ke.reason };
          }
          d.value = St, Object.keys(St).length ? V.value = { tone: "success", message: "Review AI suggestions before applying." } : V.value || (V.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          V.value = {
            tone: "warning",
            code: Ne.code,
            kind: Ne.kind,
            details: Ne.details,
            message: Ne.error || "AI could not resolve these settings. Choose a value manually."
          };
        L.value = !1, ie();
      }, Ee = setTimeout(() => {
        Re({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), X.abort();
      }, 2e4);
      X.signal.addEventListener("abort", () => {
        de || (de = !0, clearTimeout(Ee), ie());
      }, { once: !0 });
      const Be = n.value, kt = {
        component: Be?.component || e.component,
        ...Be?.version ? { version: Be.version } : {},
        ...Be?.id ? { current_id: Be.id } : {},
        parameters: Be?.parameters || [],
        requirement_bindings: Be?.requirement_bindings || [],
        requirements: T,
        signal: X.signal,
        accept: () => {
          de || (pe = !0);
        },
        respond: Re
      };
      C?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: kt, bubbles: !0, composed: !0 })), pe || Re({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function et(C) {
    t.value = C, f.value = (C.requirements || []).filter((B) => B.name !== "required_setup" && B.short_name !== "required_setup");
    const T = new Set(f.value.map(me));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([B]) => T.has(B))), g.value = Object.fromEntries(Object.entries(g.value).filter(([B]) => {
      const X = f.value.find((ie) => me(ie) === B);
      return X !== void 0 && q(X);
    }));
  }
  function yt() {
    D?.abort(), D = null, L.value = !1, m++, d.value = {}, V.value = null;
  }
  function lt() {
    yt(), f.value = [], v.value = {}, g.value = {}, L.value = !1, V.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: Q,
    acceptSuggestions: qe,
    rejectSuggestions: We,
    editSuggestions: xe,
    displayValue: I,
    requirements: f,
    requirementGroups: S,
    rootRequirements: $,
    editableRequirements: w,
    transitiveRequirementCount: A,
    missingRequirements: x,
    boundRequirementCount: U,
    autoFitCount: E,
    aiResolving: L,
    aiResolutionNotice: V,
    typeInvalidRequirements: W,
    highlightTick: M,
    aiResolvableCount: gt,
    setParameter: Z,
    requirementTypeInvalid: z,
    requirementTypeHint: F,
    requirementValue: ee,
    requirementMissing: oe,
    requirementReadOnly: te,
    requirementOptions: Ie,
    intent: ce,
    applyPlan: et,
    recommendedValueFor: st,
    autoFitValue: He,
    canAutoFitRequirement: De,
    autoFitRequirement: Yt,
    autoFitRequirements: vt,
    resolveRequirementsWithAI: Qe,
    abortAI: yt,
    resetRequirements: lt
  };
}
function Yn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Cr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = R(fo()), a = R(/* @__PURE__ */ new Set()), p = R(!1);
  let f = 0, v = null;
  const g = H(() => i.value.findings.filter(yr)), S = H(() => g.value.filter((L) => !a.value.has(L.id)));
  function $(L) {
    const V = new Set(a.value);
    V.add(L.id), a.value = V;
  }
  function w() {
    const L = new Set(a.value);
    for (const V of g.value) L.add(V.id);
    a.value = L;
  }
  function A(L) {
    const V = L ? Yn(L) : null;
    V !== v && (f++, v = V, i.value = { ...fo(), total: L?.length || 0 }, a.value = /* @__PURE__ */ new Set(), p.value = !1);
  }
  async function x() {
    const L = n.value?.install_payload;
    if (!t || !e.component || !s.value || !L) return;
    const V = n.value?.graph || [], D = Yn(V), M = ++f;
    a.value = /* @__PURE__ */ new Set(), p.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: V.length };
    try {
      const d = await t.scan({ component: L.component, version: L.version });
      if (M !== f) return;
      const Q = Sr(d);
      if (Yn(Q.modules) !== D)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = Q;
    } catch (d) {
      if (M === f) {
        const Q = d instanceof Se && (d.status === 404 || d.code === "UNKNOWN" || d.code === "NETWORK");
        i.value = Q ? { status: "unavailable", modules: [], findings: [], scanned: 0, total: V.length, error: "Security scan unavailable" } : { status: "error", modules: [], findings: [], scanned: 0, total: V.length, error: Pe(d, "scan failed") };
      }
    }
  }
  function U() {
    const L = n.value?.graph || [];
    f++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: L.length,
      summary: "Security scan skipped by operator."
    }, a.value = /* @__PURE__ */ new Set(), p.value = !1;
  }
  function E() {
    f++;
  }
  return { scan: i, acknowledged: a, criticalConfirmed: p, softFindings: g, unacknowledgedSoft: S, acknowledge: $, acknowledgeAllSoft: w, resetScanForPlan: A, runScanNow: x, skipScan: U, cancelScan: E };
}
const Ko = "registry:v1:", Ir = 3e4, xr = 250;
function Or(e) {
  const t = /* @__PURE__ */ new Set();
  for (const n of e) {
    if (n.name !== "required_setup" && n.short_name !== "required_setup") continue;
    const s = String(n.value ?? "").trim() || String(n.default ?? "").trim(), i = s.startsWith(Ko) ? s.slice(Ko.length) : "";
    if (!/^[A-Za-z0-9_.-]+:[A-Za-z0-9_.-]+$/.test(i))
      throw new Se("INVALID_SETUP_DESCRIPTOR", "The module declares an invalid required setup descriptor.");
    t.add(i);
  }
  return [...t];
}
async function Lr(e, t, n = {}) {
  const s = () => {
    if (n.isCurrent && !n.isCurrent())
      throw new Se("INSTALL_SUPERSEDED", "Installation is closed or superseded.");
  };
  for (const i of t) {
    s(), n.onPhase?.("Checking required setup…");
    const a = Date.now() + Ir;
    let p;
    for (; !p; ) {
      s();
      try {
        const S = await e.requiredSetupStatus(i);
        s(), S.status !== "building" && (p = S);
      } catch (S) {
        if (!(S instanceof Se) || S.status !== 404) throw S;
      }
      if (p) break;
      const g = a - Date.now();
      if (g <= 0)
        throw new Se("SETUP_DESCRIPTOR_NOT_VISIBLE", "Required setup does not become available after installation.");
      await new Promise((S) => setTimeout(S, Math.min(xr, g)));
    }
    if (p.success && p.ready && p.status === "ready") continue;
    s(), n.onPhase?.(p.pending_label || "Running required setup…");
    const f = await e.applyRequiredSetup(i);
    if (s(), !f.success || !f.ready || f.status !== "ready")
      throw new Se("SETUP_INCOMPLETE", f.error || f.detail || "Required setup fails.", void 0, f);
    n.onPhase?.("Verifying required setup…");
    const v = await e.requiredSetupStatus(i);
    if (s(), !v.success || !v.ready || v.status !== "ready")
      throw new Se("SETUP_POSTCONDITION_FAILED", v.error || v.detail || "Required setup fails verification.", void 0, v);
  }
}
const zr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Xn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Ar(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Er(e, t) {
  const n = yo(qn), s = R("overview"), i = R(""), a = R("pin"), p = R([]), f = R(!1), v = H(() => [
    { label: "latest", value: "" },
    ...p.value.map((K) => String(K.version || "")).filter(Boolean).map((K) => ({ label: K, value: K }))
  ]), g = H(() => p.value.find((K) => K.version === i.value) || p.value[0]);
  function S() {
    const K = i.value.trim().replace(/^>=?/, "");
    if (K)
      return a.value === "track" ? `>=${K}` : K;
  }
  const $ = H(() => e.installedDep ? ht(e.installedDep) : ""), w = R(""), A = R(!1), x = R(null), U = R(null), E = R(!1), L = R(!1), V = R(null), D = R(null), M = R(null), d = H(() => (x.value?.graph || []).filter((K) => K.direct || K.module === e.component)), Q = H(() => (x.value?.graph || []).filter((K) => !K.direct && K.module !== e.component)), m = H(() => Ll(x.value?.graph || [])), y = H(() => {
    const K = [], be = (ge, $e) => {
      for (const N of ge)
        K.push({ ...N, level: $e }), be(N.children, $e + 1);
    };
    return be(m.value, 0), K;
  }), I = H(() => x.value?.module_count || x.value?.graph?.length || 0), fe = H(() => (x.value?.graph || []).reduce((K, be) => K + (be.size_bytes || 0), 0));
  function j(K) {
    return zl(K, { currentVersion: $.value, targetModule: e.component });
  }
  const J = $r({ props: e, plan: x, plannedRequest: U, activeSection: s, invalidatePlan: O, refreshPlan: xt, planCurrent: L }), {
    pendingSuggestions: q,
    pendingCount: Z,
    acceptSuggestions: z,
    rejectSuggestions: F,
    editSuggestions: W,
    displayValue: ee,
    requirements: oe,
    requirementGroups: te,
    rootRequirements: ce,
    transitiveRequirementCount: Ie,
    editableRequirements: st,
    missingRequirements: at,
    boundRequirementCount: He,
    autoFitCount: Zt,
    aiResolvableCount: Dt,
    aiResolving: De,
    aiResolutionNotice: Yt,
    resolveRequirementsWithAI: vt,
    highlightTick: Ke,
    setParameter: gt,
    requirementValue: Xe,
    requirementMissing: Je,
    requirementReadOnly: qe,
    requirementOptions: We,
    typeInvalidRequirements: xe,
    requirementTypeInvalid: Qe,
    requirementTypeHint: et,
    canAutoFitRequirement: yt,
    autoFitRequirement: lt,
    autoFitRequirements: C,
    intent: T,
    applyPlan: B,
    resetRequirements: X,
    abortAI: ie
  } = J, de = R("up"), pe = R([]), Re = H(() => pe.value.length > 0), Ee = H({
    get: () => Re.value ? "up" : de.value,
    set: (K) => {
      de.value = K;
    }
  }), Be = H(() => Re.value ? [Xn[0]] : Xn), kt = H(() => x.value?.migrations || []), wt = H(() => x.value?.dependency?.id || x.value?.install_payload?.id || ""), Ne = Cr({ props: e, hub: n, plan: x, planCurrent: L }), {
    scan: ve,
    acknowledged: St,
    criticalConfirmed: rt,
    softFindings: ke,
    unacknowledgedSoft: Te,
    acknowledge: _t,
    acknowledgeAllSoft: Rt,
    resetScanForPlan: Xt,
    runScanNow: tt,
    skipScan: cn,
    cancelScan: Bt
  } = Ne, zt = H(() => {
    const K = E.value || De.value ? { tone: "loading" } : Z.value ? { tone: "warn", badge: String(Z.value) } : at.value.length || xe.value.length ? { tone: "danger", badge: String(at.value.length + xe.value.length) } : oe.value.length ? { tone: "ok" } : { tone: "none" }, be = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[ve.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: E.value ? { tone: "loading" } : x.value ? { tone: "none", badge: String(I.value) } : { tone: "none" },
      requirements: K,
      scan: { tone: be, badge: ve.value.findings.length ? String(ve.value.findings.length) : void 0 },
      review: kt.value.length ? { tone: "none", badge: String(kt.value.length) } : { tone: "none" }
    };
  }), Ue = R(!1), Ge = R(!1), $t = R(null), Ct = R(null), Ce = R(null), ut = R(null), pn = H(() => lo($t.value || ut.value)), At = R(""), dt = R(0);
  let ct = null, nt = null, we = 0, ot = 0, ye = 0;
  function Jt() {
    At.value = "", dt.value = 0;
    const K = Date.now();
    ct = setInterval(() => {
      dt.value = Math.floor((Date.now() - K) / 1e3);
    }, 250);
    try {
      const be = Zi("keeper.hub", (ge) => {
        const $e = zr[Ar(ge)];
        $e && (At.value = $e);
      });
      nt = typeof be == "function" ? be : null;
    } catch {
      nt = null;
    }
  }
  function Oe() {
    if (ct && (clearInterval(ct), ct = null), nt) {
      try {
        nt();
      } catch {
      }
      nt = null;
    }
  }
  function Qt() {
    const { parameters: K, requirement_bindings: be } = T(), $e = [...(e.mode === "update" ? Hn(e.installedDep?.parameters) : []).filter((N) => !K.some((ae) => ae.name === N.name || !N.name.includes(":") && ae.name.split(":").pop() === N.name)), ...K];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Ee.value,
      parameters: $e.length ? $e : void 0,
      requirement_bindings: be.length ? be : void 0
    };
  }
  function Nt(K, be) {
    const ge = ni?.toast;
    typeof ge == "function" && ge({ severity: K === "ok" ? "success" : "error", summary: be });
  }
  async function Et(K) {
    const be = x.value;
    if (!n || !e.component || !be || !L.value || Ft(be) || Z.value || De.value) return;
    const ge = ++ye, $e = () => ge === ye && e.open;
    K ? Ge.value = !0 : Ue.value = !0, $t.value = null, Ce.value = null, Ct.value = null, ut.value = null, K || Jt();
    let N = !1;
    try {
      if (!K && e.mode === "update" && e.component === co) {
        if (await po(n)) throw new Error(_i);
        if (!$e()) return;
      }
      const ae = await jn(n, be, K);
      if (!$e() || (K || await Lr(n, pe.value, {
        isCurrent: $e,
        onPhase: (pt) => {
          At.value = pt;
        }
      }), !$e())) return;
      if ($t.value = ae, !K) {
        const pt = e.mode === "update" ? "updated" : "installed";
        Nt("ok", `Module ${pt}: ${ae.dependency?.id || e.component}`), uo(), N = !0;
      }
    } catch (ae) {
      if (!$e()) return;
      bt("install:run", ae), ae instanceof Se && (Ce.value = ae.code, ut.value = ae.details), Ct.value = Pe(ae, K ? "preview failed" : "install failed"), Nt("error", Ct.value);
    } finally {
      ge === ye && (K ? Ge.value = !1 : (Ue.value = !1, Oe()));
    }
    N && t("changed");
  }
  const Le = H(() => !x.value || V.value ? "modules" : Z.value || De.value || at.value.length || xe.value.length || !L.value || Ft(x.value) ? "requirements" : ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !rt.value || Te.value.length ? "scan" : null), Ut = H(() => Ue.value || Ge.value || E.value || !x.value || !!V.value || !L.value || Z.value > 0 || De.value || ve.value.status === "scanning" || s.value === "scan" && ve.value.status === "idle"), jt = H(() => {
    if (Z.value) return `Review ${Z.value} AI suggestion${Z.value === 1 ? "" : "s"}`;
    if (De.value) return "Resolving settings…";
    if (!L.value) return "Validating settings…";
    const K = at.value.length;
    return K ? `${K} required setting${K === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), en = H(() => Ue.value || Ge.value || E.value || !x.value || !!V.value || !L.value || Z.value > 0 || De.value), It = H(() => Ue.value ? e.mode === "update" ? "Updating…" : "Installing…" : Le.value === "scan" && ve.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : Le.value === "scan" && s.value === "scan" && (ve.value.status === "warnings" || ve.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function tn() {
    if (Ut.value) return;
    const K = Le.value;
    if (K === "requirements") {
      s.value = "requirements", Ke.value++;
      return;
    }
    if (K === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !rt.value || (Rt(), Le.value)) return;
    }
    if (K === "modules") {
      s.value = "modules";
      return;
    }
    Et(!1);
  }
  function Mt() {
    if (!x.value || !L.value || Ft(x.value) || Z.value || De.value || xe.value.length) {
      s.value = "requirements", Ke.value++;
      return;
    }
    s.value = "review", Et(!0);
  }
  async function xt() {
    if (!n || !e.component) return;
    ze && (clearTimeout(ze), ze = null);
    const K = ++we;
    L.value = !1, E.value = !0, V.value = null, D.value = null, M.value = null;
    const be = Qt();
    try {
      const ge = await n.planInstall(be);
      if (K !== we || !e.open) return;
      const $e = Or(ge.requirements || []);
      if (pe.value = $e, K !== we) return;
      U.value = be, B(ge), L.value = xe.value.length === 0, Xt(ge.graph || []);
    } catch (ge) {
      if (K !== we || !e.open) return;
      bt("install:plan", ge), x.value = null, U.value = null, ve.value = fo(), V.value = Pe(ge, "failed to plan install"), ge instanceof Se && (D.value = ge.code, M.value = ge.details);
    } finally {
      K === we && (E.value = !1);
    }
  }
  let ze = null;
  function O() {
    we++, L.value = !1, ie(), k();
  }
  function k() {
    ze && clearTimeout(ze), ze = setTimeout(() => {
      xt();
    }, 350);
  }
  async function Ze() {
    if (p.value = [], !(!n || !e.component)) {
      f.value = !0;
      try {
        const K = await n.listVersions(e.component);
        p.value = K.items || [];
      } catch (K) {
        bt("install:versions", K);
      } finally {
        f.value = !1;
      }
    }
  }
  async function Gn() {
    if (w.value = "", !(!n || !e.component)) {
      A.value = !0;
      try {
        const K = await n.getReadme(e.component);
        w.value = K.content || "";
      } catch {
      } finally {
        A.value = !1;
      }
    }
  }
  function Zn() {
    we++, s.value = "overview", x.value = null, U.value = null, L.value = !1, E.value = !1, pe.value = [], Ue.value = !1, Ge.value = !1, V.value = null, D.value = null, M.value = null, Ee.value = "up", $t.value = null, Ct.value = null, Ce.value = null, ut.value = null, X(), Xt(), w.value = "", p.value = [];
  }
  async function An() {
    const K = ++ot;
    Zn(), i.value = e.mode === "update" ? "" : e.version || "", a.value = "track", await Promise.all([Ze(), Gn()]), !(!e.open || K !== ot) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await xt());
  }
  Ye(() => e.open, (K) => {
    if (K) {
      An();
      return;
    }
    ie(), Oe(), ye++, Ue.value = !1, Ge.value = !1, ot++, we++, Bt(), ze && (clearTimeout(ze), ze = null);
  }, { immediate: !0 }), Ye([i, a], () => {
    e.open && n && O();
  }, { flush: "sync" }), Ye(Ee, () => {
    e.open && n && (x.value || E.value) && O();
  }, { flush: "sync" }), vo(() => {
    ye++, ie(), Oe(), ot++, we++, Bt(), ze && clearTimeout(ze);
  });
  function Ht() {
    ie(), ye++, Ue.value = !1, Ge.value = !1, Oe(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: zt,
    blockingSection: Le,
    // version
    version: i,
    versionMode: a,
    versionOptions: v,
    versionsLoading: f,
    versionMeta: g,
    currentVersion: $,
    // overview
    readme: w,
    readmeLoading: A,
    // plan
    plan: x,
    planCurrent: L,
    planLoading: E,
    planError: V,
    planCode: D,
    planErrorDetails: M,
    directModules: d,
    transitiveModules: Q,
    planTree: m,
    planRows: y,
    moduleCount: I,
    totalSize: fe,
    badgesForNode: j,
    // requirements
    requirements: oe,
    requirementGroups: te,
    rootRequirements: ce,
    editableRequirements: st,
    transitiveRequirementCount: Ie,
    missingRequirements: at,
    boundRequirementCount: He,
    autoFitCount: Zt,
    aiResolvableCount: Dt,
    aiResolving: De,
    aiResolutionNotice: Yt,
    resolveRequirementsWithAI: vt,
    pendingSuggestions: q,
    pendingCount: Z,
    acceptSuggestions: z,
    rejectSuggestions: F,
    editSuggestions: W,
    displayValue: ee,
    highlightTick: Ke,
    setParameter: gt,
    requirementValue: Xe,
    requirementMissing: Je,
    requirementReadOnly: qe,
    requirementOptions: We,
    requirementConfiguredBy: Al,
    typeInvalidRequirements: xe,
    requirementTypeInvalid: Qe,
    requirementTypeHint: et,
    canAutoFitRequirement: yt,
    autoFitRequirement: lt,
    autoFitRequirements: C,
    // review / options
    requiredSetup: Re,
    migrationPolicy: Ee,
    migrationOptions: Be,
    migrations: kt,
    destinationId: wt,
    INSTALL_MIGRATION_OPTIONS: Xn,
    // scan
    scan: ve,
    acknowledged: St,
    criticalConfirmed: rt,
    softFindings: ke,
    unacknowledgedSoft: Te,
    acknowledge: _t,
    acknowledgeAllSoft: Rt,
    runScanNow: tt,
    skipScan: cn,
    // execution
    running: Ue,
    dryRunning: Ge,
    result: $t,
    resultError: Ct,
    resultCode: Ce,
    resultErrorDetails: ut,
    resultExecution: pn,
    executionStepLabel: yi,
    progressPhase: At,
    elapsedSec: dt,
    requirementStatusMessage: jt,
    primaryDisabled: Ut,
    previewDisabled: en,
    primaryLabel: It,
    primaryAction: tn,
    preview: Mt,
    refreshPlan: xt,
    close: Ht
  };
}
const Mr = { class: "km-2p-head-icon" }, Pr = { class: "km-2p-head-text" }, Tr = { class: "km-2p-head-title" }, Fr = { class: "km-2p-head-sub" }, Vr = { class: "km-dim km-mono" }, Dr = { class: "km-2p" }, Rr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Br = ["onClick"], Nr = { class: "km-2p-navlabel" }, Ur = { class: "km-2p-navstatus" }, jr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Hr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Kr = {
  key: 4,
  class: "km-navbadge"
}, qr = { class: "km-sec" }, Wr = { class: "km-ov-hero" }, Gr = { class: "km-ov-icon" }, Zr = { class: "km-grow km-min0" }, Yr = { class: "km-row-wrap" }, Xr = { class: "km-ov-name" }, Jr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Qr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, eu = { class: "km-ov-org km-mono" }, tu = {
  key: 0,
  class: "km-ov-desc"
}, nu = {
  key: 1,
  class: "km-hint"
}, ou = { class: "km-field" }, iu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, su = ["aria-pressed"], au = ["aria-pressed"], lu = { class: "km-hint" }, ru = { class: "km-ov-meta" }, uu = { class: "km-meta-row" }, du = {
  key: 0,
  class: "km-meta-row"
}, cu = {
  key: 1,
  class: "km-meta-row"
}, pu = ["title"], fu = {
  key: 2,
  class: "km-meta-row"
}, mu = {
  key: 3,
  class: "km-meta-row"
}, hu = {
  key: 4,
  class: "km-meta-row"
}, bu = {
  key: 5,
  class: "km-meta-row"
}, vu = {
  key: 2,
  class: "km-loading"
}, gu = {
  key: 3,
  class: "km-ov-readme"
}, yu = { class: "km-sec" }, ku = {
  key: 1,
  class: "km-msg km-msg-err"
}, wu = {
  key: 0,
  class: "km-code"
}, Su = { class: "km-sec-title" }, _u = {
  key: 0,
  class: "km-dim"
}, $u = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Cu = { class: "km-mrow-badge kx-tag-caps" }, Iu = { class: "km-mrow-name km-mono" }, xu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Ou = {
  key: 3,
  class: "km-dim km-mono"
}, Lu = {
  key: 4,
  class: "km-dim"
}, zu = { class: "km-sec" }, Au = {
  key: 1,
  class: "km-empty-inline"
}, Eu = { class: "km-sec-title" }, Mu = { class: "km-dim" }, Pu = { class: "km-req-toolbar" }, Tu = {
  key: 0,
  class: "km-code"
}, Fu = {
  key: 1,
  class: "km-code"
}, Vu = {
  key: 2,
  class: "km-mono"
}, Du = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Ru = { class: "km-grow" }, Bu = { class: "km-req-group-head" }, Nu = { class: "km-mono" }, Uu = {
  key: 0,
  class: "km-dim"
}, ju = { class: "km-req-meta" }, Hu = { class: "km-mono km-req-name" }, Ku = {
  key: 0,
  class: "km-req-flag"
}, qu = {
  key: 1,
  class: "km-chip km-mono"
}, Wu = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Gu = ["id"], Zu = ["value", "title"], Yu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Xu = { class: "km-req-foot" }, Ju = {
  key: 0,
  class: "km-req-src"
}, Qu = {
  key: 1,
  class: "km-req-invalid"
}, ed = {
  key: 2,
  class: "km-req-invalid"
}, td = {
  key: 3,
  class: "km-req-info"
}, nd = {
  key: 4,
  class: "km-req-info"
}, od = ["aria-label"], id = { class: "km-mono" }, sd = { class: "km-row-gap" }, ad = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, ld = { class: "km-code" }, rd = { key: 0 }, ud = {
  key: 4,
  class: "km-req-desc"
}, dd = { class: "km-sec" }, cd = { class: "km-sec-title" }, pd = {
  key: 0,
  class: "km-scan-run"
}, fd = {
  key: 1,
  class: "km-msg km-msg-info"
}, md = {
  key: 2,
  class: "km-scan-run"
}, hd = { class: "km-grow" }, bd = {
  key: 3,
  class: "km-empty-inline"
}, vd = {
  key: 4,
  class: "km-msg km-msg-err"
}, gd = {
  key: 5,
  class: "km-msg km-msg-info"
}, yd = {
  key: 0,
  class: "km-scan-overall"
}, kd = {
  key: 1,
  class: "km-msg km-msg-err"
}, wd = { class: "km-scan-mod-head" }, Sd = { class: "km-mono km-scan-mod-name" }, _d = { class: "km-chip" }, $d = {
  key: 0,
  class: "km-scan-mod-sum"
}, Cd = { class: "km-grow km-min0" }, Id = { class: "km-finding-head" }, xd = { class: "km-finding-title" }, Od = {
  key: 0,
  class: "km-finding-detail"
}, Ld = {
  key: 1,
  class: "km-finding-loc km-mono"
}, zd = ["onClick"], Ad = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Ed = {
  key: 2,
  class: "km-check km-mt"
}, Md = { class: "km-sec" }, Pd = { class: "km-sec-title" }, Td = { class: "km-review-grid" }, Fd = { class: "km-review-tile" }, Vd = { class: "km-review-tile" }, Dd = { class: "km-review-tile" }, Rd = { class: "km-review-tile" }, Bd = { class: "km-field" }, Nd = {
  key: 0,
  class: "km-hint"
}, Ud = {
  key: 1,
  class: "km-mig-list"
}, jd = { class: "km-mono km-trunc" }, Hd = { class: "km-chip" }, Kd = { class: "km-hint" }, qd = { class: "km-adv" }, Wd = { class: "km-adv-body" }, Gd = { class: "km-meta-row" }, Zd = { class: "km-mono" }, Yd = { class: "km-meta-row" }, Xd = { class: "km-mono" }, Jd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Qd = { class: "km-panel-title" }, ec = {
  key: 0,
  class: "km-dim"
}, tc = {
  key: 1,
  class: "km-dim"
}, nc = {
  key: 0,
  class: "km-dim"
}, oc = {
  key: 1,
  class: "km-ledger"
}, ic = { class: "km-ledger-step" }, sc = { class: "km-grow" }, ac = { class: "km-chip" }, lc = {
  key: 0,
  class: "km-ledger-msg"
}, rc = {
  key: 2,
  class: "km-msg km-msg-err"
}, uc = {
  key: 0,
  class: "km-code"
}, dc = {
  key: 0,
  class: "km-running km-2p-progress"
}, cc = { class: "km-grow km-running-label" }, pc = { class: "km-dim" }, fc = {
  key: 0,
  class: "km-foot-note"
}, mc = /* @__PURE__ */ Gt({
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
    const n = e, i = Er(n, t), a = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = H(() => n.catalogItem || { full_name: n.component, component: n.component }), f = H(() => Ln(p.value)), v = H(() => n.mode === "update" ? "Update module" : "Install module");
    function g(M) {
      const d = i.requirementOptions(M), Q = i.requirementValue(M);
      return Q && !d.some((m) => m.value === Q) ? [{ label: `${Q} (current)`, value: Q }, ...d] : d;
    }
    function S(M) {
      return `km-req-options-${me(M).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function $(M) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(M.value_source || "")] || "";
    }
    const w = R(null), A = R(!1);
    let x;
    vo(() => clearTimeout(x)), Ye(() => i.highlightTick.value, async (M, d, Q) => {
      let m = !0;
      if (Q(() => {
        m = !1;
      }), i.activeSection.value !== "requirements" || (await yn(), !m)) return;
      w.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), A.value = !0, clearTimeout(x), x = setTimeout(() => {
        A.value = !1;
      }, 1200);
    });
    function U(M) {
      return jo[M.severity].tone;
    }
    function E(M) {
      return M === "critical" || M === "error" ? "km-dot-danger" : M === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function L(M) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${M}`;
    }
    function V(M) {
      return M === "failed" || M === "rollback_failed" ? "km-ledger-bad" : M === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const D = H(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return Kn(() => {
      ti("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (M, d) => {
      const Q = Ae("wc-render-markdown");
      return l(), he(Jl, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: qt({ "--accent": f.value }),
        onClose: d[19] || (d[19] = (m) => o(i).close())
      }, {
        header: ne(() => [
          r("span", Mr, [
            h(o(_), {
              icon: o(rn)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", Pr, [
            r("span", Tr, c(v.value), 1),
            r("span", Fr, [
              P(c(o(dn)(p.value)) + " ", 1),
              r("span", Vr, c(n.component), 1)
            ])
          ])
        ]),
        footer: ne(() => [
          o(i).running.value ? (l(), u("div", dc, [
            h(o(_), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", cc, c(D.value), 1),
            r("span", pc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (l(), u(Y, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (l(), u("span", fc, [
              h(o(_), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              P(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : b("", !0),
            o(i).blockingSection.value === "requirements" ? (l(), he(o(ue), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[15] || (d[15] = (m) => o(i).autoFitRequirements())
            }, {
              default: ne(() => [
                h(o(_), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[75] || (d[75] = P(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : b("", !0),
            d[78] || (d[78] = r("span", { class: "km-grow" }, null, -1)),
            h(o(ue), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[16] || (d[16] = (m) => o(i).close())
            }, {
              default: ne(() => [...d[76] || (d[76] = [
                P("Cancel", -1)
              ])]),
              _: 1
            }),
            h(o(ue), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[17] || (d[17] = (m) => o(i).preview())
            }, {
              default: ne(() => [
                h(o(_), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: se(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[77] || (d[77] = P(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            h(o(ue), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[18] || (d[18] = (m) => o(i).primaryAction())
            }, {
              default: ne(() => [
                h(o(_), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                P(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ne(() => [
          r("div", Dr, [
            r("nav", Rr, [
              (l(), u(Y, null, re(a, (m) => r("button", {
                key: m.key,
                class: se(["km-2p-navitem", { active: o(i).activeSection.value === m.key }]),
                onClick: (y) => o(i).activeSection.value = m.key
              }, [
                h(o(_), {
                  icon: m.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", Nr, c(m.label), 1),
                r("span", Ur, [
                  o(i).sectionStatus.value[m.key].tone === "loading" ? (l(), he(o(_), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[m.key].tone === "ok" ? (l(), he(o(_), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[m.key].tone === "danger" ? (l(), u("span", jr)) : o(i).sectionStatus.value[m.key].tone === "warn" ? (l(), u("span", Hr)) : b("", !0),
                  o(i).sectionStatus.value[m.key].badge ? (l(), u("span", Kr, c(o(i).sectionStatus.value[m.key].badge), 1)) : b("", !0)
                ])
              ], 10, Br)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: w,
              class: "km-2p-main"
            }, [
              je(r("section", qr, [
                r("div", Wr, [
                  r("span", Gr, [
                    h(o(_), {
                      icon: o(rn)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Zr, [
                    r("div", Yr, [
                      r("span", Xr, c(o(dn)(p.value)), 1),
                      o(ln)(p.value) ? (l(), u("span", Jr, "app")) : b("", !0),
                      p.value.deprecated ? (l(), u("span", Qr, "deprecated")) : b("", !0)
                    ]),
                    r("div", eu, c(n.component), 1)
                  ])
                ]),
                p.value.description ? (l(), u("p", tu, c(p.value.description), 1)) : b("", !0),
                n.mode === "update" && !n.currentId ? (l(), u("p", nu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                r("div", ou, [
                  d[21] || (d[21] = r("label", { class: "km-label" }, "Version", -1)),
                  h(Uo, {
                    modelValue: o(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (m) => o(i).version.value = m),
                    items: o(i).versionOptions.value.map((m) => ({ id: m.value, title: m.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", iu, [
                    r("button", {
                      class: se(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                      "aria-pressed": o(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (m) => o(i).versionMode.value = "pin")
                    }, [
                      h(o(_), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      P(" Pin " + c(o(i).version.value || "latest"), 1)
                    ], 10, su),
                    r("button", {
                      class: se(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                      "aria-pressed": o(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (m) => o(i).versionMode.value = "track")
                    }, [
                      h(o(_), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      d[20] || (d[20] = P(" Track updates ", -1))
                    ], 10, au)
                  ]),
                  r("p", lu, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", ru, [
                  r("div", uu, [
                    h(o(_), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[22] || (d[22] = r("span", null, "Downloads", -1)),
                    r("b", null, c(o(On)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (l(), u("div", du, [
                    h(o(_), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[23] || (d[23] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : b("", !0),
                  p.value.license ? (l(), u("div", cu, [
                    h(o(_), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(o(Nn)(p.value.license)), 9, pu)
                  ])) : b("", !0),
                  p.value.type ? (l(), u("div", fu, [
                    h(o(_), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : b("", !0),
                  o(i).versionMeta.value?.entry_count ? (l(), u("div", mu, [
                    h(o(_), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "Entries", -1)),
                    r("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  o(i).versionMeta.value?.size_bytes ? (l(), u("div", hu, [
                    h(o(_), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Size", -1)),
                    r("b", null, c(o(vn)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  p.value.update_time ? (l(), u("div", bu, [
                    h(o(_), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Updated", -1)),
                    r("b", null, c(o(Rn)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                o(i).readmeLoading.value ? (l(), u("div", vu, [
                  h(o(_), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[29] || (d[29] = P(" Loading README…", -1))
                ])) : o(i).readme.value ? (l(), u("article", gu, [
                  h(Q, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [hn, o(i).activeSection.value === "overview"]
              ]),
              je(r("section", yu, [
                o(i).planLoading.value ? (l(), u(Y, { key: 0 }, [
                  d[30] || (d[30] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (l(), u(Y, null, re(4, (m) => r("div", {
                    class: "km-skel km-skel-card",
                    key: m
                  })), 64))
                ], 64)) : o(i).planError.value ? (l(), u("div", ku, [
                  o(i).planCode.value ? (l(), u("span", wu, c(o(i).planCode.value), 1)) : b("", !0),
                  P(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (l(), u(Y, { key: 2 }, [
                  r("div", Su, [
                    h(o(_), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    P(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (l(), u("span", _u, "· " + c(o(vn)(o(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[32] || (d[32] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (l(!0), u(Y, null, re(o(i).planRows.value, (m) => (l(), u("div", {
                    key: m.path || m.module,
                    class: se(["km-mrow", { "km-mrow-direct": m.direct || m.module === n.component, "km-mrow-transitive": !(m.direct || m.module === n.component) }]),
                    style: qt({ "--tree-level": m.level })
                  }, [
                    m.level > 0 ? (l(), he(o(_), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (l(), u("span", $u)),
                    r("span", Cu, c(m.direct || m.module === n.component ? "direct" : "transitive"), 1),
                    r("span", Iu, c(m.module), 1),
                    m.version ? (l(), u("span", xu, c(m.version), 1)) : b("", !0),
                    m.constraint ? (l(), u("span", Ou, c(m.constraint), 1)) : b("", !0),
                    d[31] || (d[31] = r("span", { class: "km-grow" }, null, -1)),
                    (l(!0), u(Y, null, re(o(i).badgesForNode(m), (y) => (l(), u("span", {
                      key: y.label,
                      class: se(L(y.tone))
                    }, c(y.label), 3))), 128)),
                    m.size_bytes ? (l(), u("span", Lu, c(o(vn)(m.size_bytes)), 1)) : b("", !0)
                  ], 6))), 128))
                ], 64)) : b("", !0)
              ], 512), [
                [hn, o(i).activeSection.value === "modules"]
              ]),
              je(r("section", zu, [
                o(i).planLoading.value ? (l(), u(Y, { key: 0 }, [
                  d[33] || (d[33] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (l(), u(Y, null, re(3, (m) => r("div", {
                    class: "km-skel km-skel-field",
                    key: m
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (l(), u(Y, { key: 2 }, [
                  r("div", Eu, [
                    h(o(_), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[35] || (d[35] = P(" Configuration ", -1)),
                    r("span", Mu, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", Pu, [
                    d[37] || (d[37] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (l(), he(o(ue), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[3] || (d[3] = (m) => o(i).resolveRequirementsWithAI(w.value))
                    }, {
                      default: ne(() => [
                        h(o(_), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: se(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        P(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0),
                    o(i).missingRequirements.value.length ? (l(), he(o(ue), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[4] || (d[4] = (m) => o(i).autoFitRequirements())
                    }, {
                      default: ne(() => [
                        h(o(_), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[36] || (d[36] = P(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (l(), u("div", {
                    key: 0,
                    class: se(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (l(), u("span", Tu, c(o(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    o(i).aiResolutionNotice.value.kind ? (l(), u("span", Fu, c(o(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    P(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (l(), u("pre", Vu, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  o(i).pendingCount.value ? (l(), u("div", Du, [
                    r("span", Ru, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    h(o(ue), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (m) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ne(() => [...d[38] || (d[38] = [
                        P("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    h(o(ue), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (m) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ne(() => [...d[39] || (d[39] = [
                        P("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    h(o(ue), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[7] || (d[7] = (m) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ne(() => [...d[40] || (d[40] = [
                        P("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : b("", !0),
                  (l(!0), u(Y, null, re(o(i).requirementGroups.value, (m) => (l(), u("div", {
                    key: m.module,
                    class: "km-req-group"
                  }, [
                    r("div", Bu, [
                      h(o(_), {
                        icon: m.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", Nu, c(m.module), 1),
                      m.direct ? b("", !0) : (l(), u("span", Uu, "dependency"))
                    ]),
                    (l(!0), u(Y, null, re(m.items, (y) => (l(), u("div", {
                      key: o(me)(y),
                      class: se(["km-req", { "is-missing": o(i).requirementMissing(y), "is-invalid": o(i).requirementTypeInvalid(y), "is-flash": A.value && (o(i).requirementMissing(y) || o(i).requirementTypeInvalid(y)) }])
                    }, [
                      r("div", ju, [
                        r("span", Hu, c(y.name || o(me)(y)), 1),
                        y.required || y.missing ? (l(), u("span", Ku, "required")) : b("", !0),
                        y.expected_kind ? (l(), u("span", qu, c(y.expected_kind), 1)) : b("", !0),
                        d[42] || (d[42] = r("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(y) && o(i).canAutoFitRequirement(y) ? (l(), he(o(ue), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (I) => o(i).autoFitRequirement(y)
                        }, {
                          default: ne(() => [
                            h(o(_), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[41] || (d[41] = P(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : b("", !0)
                      ]),
                      o(i).requirementReadOnly(y) ? (l(), u("div", Yu, c(o(i).requirementValue(y) || o(i).displayValue(y.default) || "not set"), 1)) : (l(), u(Y, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": y.name || o(me)(y),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(y),
                          list: g(y).length ? S(y) : void 0,
                          placeholder: o(i).displayValue(y.default) || (y.expected_kind ? `Enter ${y.expected_kind} id` : "Enter registry id or value"),
                          onInput: (I) => o(i).setParameter(y, I.target.value)
                        }, null, 40, Wu),
                        g(y).length ? (l(), u("datalist", {
                          key: 0,
                          id: S(y)
                        }, [
                          (l(!0), u(Y, null, re(g(y), (I) => (l(), u("option", {
                            key: I.value,
                            value: I.value,
                            title: I.title
                          }, c(I.label), 9, Zu))), 128))
                        ], 8, Gu)) : b("", !0)
                      ], 64)),
                      r("div", Xu, [
                        $(y) ? (l(), u("span", Ju, [
                          h(o(_), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c($(y)), 1)
                        ])) : b("", !0),
                        o(i).requirementTypeInvalid(y) ? (l(), u("span", Qu, [
                          h(o(_), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(o(i).requirementTypeHint(y)), 1)
                        ])) : y.invalid ? (l(), u("span", ed, [
                          h(o(_), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(y.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        o(i).requirementMissing(y) && !o(i).canAutoFitRequirement(y) ? (l(), u("span", td, [
                          h(o(_), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[43] || (d[43] = P(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        o(i).requirementReadOnly(y) ? (l(), u("span", nd, [
                          h(o(_), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" configured by " + c(o(i).requirementConfiguredBy(y)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(me)(y)] ? (l(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${y.name || o(me)(y)}`
                      }, [
                        r("div", id, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(me)(y)].value)), 1),
                        r("p", null, c(o(i).pendingSuggestions.value[o(me)(y)].choice_reason), 1),
                        r("div", sd, [
                          h(o(ue), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (I) => o(i).acceptSuggestions([o(me)(y)])
                          }, {
                            default: ne(() => [...d[44] || (d[44] = [
                              P("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          h(o(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (I) => o(i).rejectSuggestions([o(me)(y)])
                          }, {
                            default: ne(() => [...d[45] || (d[45] = [
                              P("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          h(o(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (I) => o(i).editSuggestions([o(me)(y)])
                          }, {
                            default: ne(() => [...d[46] || (d[46] = [
                              P("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, od)) : b("", !0),
                      y.resolution_error ? (l(), u("div", ad, [
                        r("span", ld, c(y.resolution_error.kind || y.resolution_error.code), 1),
                        P(" " + c(y.resolution_error.message) + " ", 1),
                        y.resolution_error.details ? (l(), u("pre", rd, c(JSON.stringify(y.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      y.description ? (l(), u("div", ud, c(y.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (l(), u("div", Au, [
                  h(o(_), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [hn, o(i).activeSection.value === "requirements"]
              ]),
              je(r("section", dd, [
                r("div", cd, [
                  h(o(_), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[47] || (d[47] = P(" Security scan", -1))
                ]),
                d[60] || (d[60] = r("p", { class: "km-hint" }, "An agent reviews the code of every module being installed. Heuristic, not a guarantee — review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (l(), u("div", pd, [
                  h(o(_), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[50] || (d[50] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  h(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[8] || (d[8] = (m) => o(i).skipScan())
                  }, {
                    default: ne(() => [
                      h(o(_), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[48] || (d[48] = P(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  h(o(ue), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (m) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      h(o(_), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[49] || (d[49] = P(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (l(), u("div", fd, [
                  h(o(_), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = P(" Security scan skipped. Install can continue without spending reviewer tokens. ", -1)),
                  h(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (m) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      h(o(_), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[51] || (d[51] = P(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (l(), u("div", md, [
                  h(o(_), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", hd, [
                    P("Scanning " + c(o(i).scan.value.total || "") + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "… ", 1),
                    d[53] || (d[53] = r("span", { class: "km-dim" }, "this can take a moment", -1))
                  ])
                ])) : o(i).scan.value.status === "clean" ? (l(), u("div", bd, [
                  h(o(_), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : o(i).scan.value.status === "error" ? (l(), u("div", vd, [
                  P(" Scan failed: " + c(o(i).scan.value.error) + " ", 1),
                  h(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (m) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      h(o(_), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = P(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (l(), u("div", gd, [
                  h(o(_), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[56] || (d[56] = P(" Security scan unavailable ", -1)),
                  h(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (m) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      h(o(_), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = P(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (l(), u(Y, { key: 6 }, [
                  o(i).scan.value.summary ? (l(), u("p", yd, c(o(i).scan.value.summary), 1)) : b("", !0),
                  o(i).scan.value.status === "critical" ? (l(), u("div", kd, [
                    h(o(_), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[57] || (d[57] = P(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : b("", !0),
                  (l(!0), u(Y, null, re(o(i).scan.value.modules, (m) => (l(), u("div", {
                    key: m.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", wd, [
                      r("span", {
                        class: se(["km-dot", E(m.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", Sd, [
                        P(c(m.module), 1),
                        m.version ? (l(), u(Y, { key: 0 }, [
                          P("@" + c(m.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[58] || (d[58] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", _d, c(m.status), 1)
                    ]),
                    m.summary ? (l(), u("p", $d, c(m.summary), 1)) : b("", !0),
                    (l(!0), u(Y, null, re(m.findings, (y) => (l(), u("div", {
                      key: y.id,
                      class: se(["km-finding", `km-sev-${U(y)}`])
                    }, [
                      h(o(_), {
                        icon: o(jo)[y.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", Cd, [
                        r("div", Id, [
                          r("span", xd, c(y.title), 1)
                        ]),
                        y.detail ? (l(), u("div", Od, c(y.detail), 1)) : b("", !0),
                        y.location ? (l(), u("div", Ld, c(y.location), 1)) : b("", !0),
                        y.severity !== "critical" ? (l(), u("button", {
                          key: 2,
                          class: se(["km-ack", { done: o(i).acknowledged.value.has(y.id) }]),
                          onClick: (I) => o(i).acknowledge(y)
                        }, [
                          h(o(_), {
                            icon: o(i).acknowledged.value.has(y.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          P(" " + c(o(i).acknowledged.value.has(y.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, zd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    m.findings.length ? b("", !0) : (l(), u("p", Ad, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (l(), u("label", Ed, [
                    je(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[13] || (d[13] = (m) => o(i).criticalConfirmed.value = m)
                    }, null, 512), [
                      [Wi, o(i).criticalConfirmed.value]
                    ]),
                    d[59] || (d[59] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64))
              ], 512), [
                [hn, o(i).activeSection.value === "scan"]
              ]),
              je(r("section", Md, [
                r("div", Pd, [
                  h(o(_), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = P(" Review & install", -1))
                ]),
                r("div", Td, [
                  r("div", Fd, [
                    h(o(_), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).moduleCount.value), 1),
                    d[62] || (d[62] = r("span", null, "modules", -1))
                  ]),
                  r("div", Vd, [
                    h(o(_), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[63] || (d[63] = r("span", null, "configured", -1))
                  ]),
                  r("div", Dd, [
                    h(o(_), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).migrations.value.length), 1),
                    d[64] || (d[64] = r("span", null, "migrations", -1))
                  ]),
                  r("div", Rd, [
                    h(o(_), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scan.value.findings.length), 1),
                    d[65] || (d[65] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", Bd, [
                  d[68] || (d[68] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  h(Uo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[14] || (d[14] = (m) => o(i).migrationPolicy.value = m),
                    items: o(i).migrationOptions.value.map((m) => ({ id: m.value, title: m.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (l(), u("p", Nd, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  o(i).migrations.value.length ? (l(), u("div", Ud, [
                    (l(!0), u(Y, null, re(o(i).migrations.value, (m) => (l(), u("div", {
                      key: m.id,
                      class: "km-mig-row"
                    }, [
                      h(o(_), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", jd, c(m.id), 1),
                      d[66] || (d[66] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Hd, c(m.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  r("p", Kd, [
                    h(o(_), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[67] || (d[67] = P(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", qd, [
                  d[71] || (d[71] = r("summary", null, "Advanced", -1)),
                  r("div", Wd, [
                    r("div", Gd, [
                      d[69] || (d[69] = r("span", null, "Installs as", -1)),
                      r("b", Zd, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", Yd, [
                      d[70] || (d[70] = r("span", null, "Version", -1)),
                      r("b", Xd, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (l(), u("div", Jd, [
                  r("div", Qd, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (l(), u(Y, { key: 0 }, [
                    d[72] || (d[72] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (l(), u("div", ec, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (l(), u("div", tc, "No install steps are available for this preview."))
                  ], 64)) : (l(), u(Y, { key: 1 }, [
                    d[73] || (d[73] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (l(), u("div", nc, c(o(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                o(i).resultExecution.value.length ? (l(), u("div", oc, [
                  d[74] || (d[74] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (l(!0), u(Y, null, re(o(i).resultExecution.value, (m, y) => (l(), u("div", {
                    key: `${m.step}-${y}`,
                    class: se(["km-ledger-row", V(m.status)])
                  }, [
                    r("span", ic, c(y + 1), 1),
                    r("span", sc, c(o(i).executionStepLabel(m)), 1),
                    r("span", ac, c(m.status), 1),
                    m.message ? (l(), u("span", lc, c(m.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                o(i).resultError.value ? (l(), u("div", rc, [
                  o(i).resultCode.value ? (l(), u("span", uc, c(o(i).resultCode.value), 1)) : b("", !0),
                  P(c(o(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [hn, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), hc = { class: "d-hero" }, bc = { class: "d-hero-icon" }, vc = { class: "km-grow km-min0" }, gc = { class: "km-row-wrap" }, yc = { class: "d-hero-name" }, kc = { class: "d-ver" }, wc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Sc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, _c = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, $c = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, Cc = { class: "d-hero-org" }, Ic = {
  key: 0,
  class: "d-hero-desc"
}, xc = { class: "d-hero-actions" }, Oc = ["href"], Lc = ["href"], zc = { class: "d-grid" }, Ac = { class: "d-side" }, Ec = { class: "d-block" }, Mc = { class: "d-row" }, Pc = { class: "d-row-v" }, Tc = {
  key: 0,
  class: "d-row"
}, Fc = { class: "d-row-v" }, Vc = {
  key: 1,
  class: "d-row"
}, Dc = ["title"], Rc = {
  key: 2,
  class: "d-row"
}, Bc = { class: "d-row-v" }, Nc = {
  key: 3,
  class: "d-row"
}, Uc = {
  key: 4,
  class: "d-row"
}, jc = { class: "d-row-v" }, Hc = {
  key: 5,
  class: "d-row"
}, Kc = { class: "d-row-v" }, qc = {
  key: 6,
  class: "d-row"
}, Wc = { class: "d-row-v" }, Gc = {
  key: 0,
  class: "d-block"
}, Zc = { class: "km-pills" }, Yc = {
  key: 1,
  class: "d-block"
}, Xc = { class: "km-dep-list" }, Jc = { class: "km-trunc" }, Qc = { class: "km-dim" }, ep = {
  key: 2,
  class: "d-block"
}, tp = { class: "km-pills" }, np = { class: "d-main" }, op = { class: "d-tabs" }, ip = ["disabled"], sp = {
  key: 0,
  class: "km-dim"
}, ap = { class: "d-tab-body" }, lp = {
  key: 0,
  class: "km-loading"
}, rp = {
  key: 0,
  class: "d-empty"
}, up = {
  key: 1,
  class: "rm"
}, dp = {
  key: 2,
  class: "km-stack-lg"
}, cp = { key: 0 }, pp = { class: "d-block-title d-accent" }, fp = { class: "km-dim" }, mp = { class: "km-2col" }, hp = { class: "d-field-i" }, bp = { class: "km-grow km-min0" }, vp = { class: "d-cfg-name" }, gp = {
  key: 0,
  class: "d-cfg-desc"
}, yp = { key: 1 }, kp = { class: "d-block-title" }, wp = { class: "km-2col" }, Sp = { class: "d-field-i d-field-i-req" }, _p = { class: "km-grow km-min0" }, $p = { class: "d-cfg-name" }, Cp = {
  key: 0,
  class: "d-cfg-desc"
}, Ip = { class: "d-field-i d-field-i-req" }, xp = { class: "km-grow km-min0" }, Op = { class: "d-cfg-name" }, Lp = {
  key: 0,
  class: "d-cfg-desc"
}, zp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Ap = { class: "d-block-title" }, Ep = { key: 0 }, Mp = { class: "d-sub" }, Pp = { class: "km-pills" }, Tp = {
  key: 1,
  class: "km-muted"
}, Fp = {
  key: 1,
  class: "km-muted"
}, Vp = {
  key: 2,
  class: "km-stack"
}, Dp = { class: "km-group-head" }, Rp = { class: "km-dim" }, Bp = { class: "km-2col" }, Np = { class: "d-entry-name" }, Up = { class: "d-entry-id" }, jp = {
  key: 0,
  class: "km-muted"
}, Hp = {
  key: 1,
  class: "d-vers"
}, Kp = { class: "d-ver-tag" }, qp = {
  key: 0,
  class: "km-dim"
}, Wp = {
  key: 1,
  class: "km-dim km-inline"
}, Gp = {
  key: 2,
  class: "km-dim"
}, Zp = /* @__PURE__ */ Gt({
  __name: "ModuleDetailView",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      selectedModule: n,
      selectedIsPrivate: s,
      selectedCanUpdate: i,
      selectedUpdateDisabledReason: a,
      selectedCanUninstall: p,
      selectedUninstallBlockedReason: f,
      detailUpdate: v,
      detailUninstall: g,
      detailInstall: S,
      closeDetail: $,
      versionMeta: w,
      detailTab: A,
      detailReadme: x,
      detailLoading: U,
      detailVersions: E,
      envVars: L,
      requirements: V,
      entryIcon: D,
      entryName: M,
      entryDesc: d,
      detailGroups: Q
    } = t.page, m = H(() => t.page.selected.value);
    return (y, I) => {
      const fe = Ae("wc-render-markdown");
      return l(), u("div", {
        class: "d-page",
        style: qt({ "--accent": o(n) ? o(Ln)(o(n)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: I[0] || (I[0] = //@ts-ignore
          (...j) => o($) && o($)(...j))
        }, [
          h(o(_), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          I[4] || (I[4] = P(" Back to modules ", -1))
        ]),
        r("header", hc, [
          r("div", bc, [
            h(o(_), {
              icon: o(n) ? o(rn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", vc, [
            r("div", gc, [
              r("h2", yc, c(m.value.label), 1),
              r("span", kc, c(m.value.version || "—"), 1),
              o(ln)(o(n)) ? (l(), u("span", wc, "app")) : b("", !0),
              m.value.installed ? (l(), u("span", Sc, "installed")) : b("", !0),
              o(s) ? (l(), u("span", _c, [
                h(o(_), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                I[5] || (I[5] = P(" private", -1))
              ])) : b("", !0),
              o(n)?.deprecated ? (l(), u("span", $c, "deprecated")) : b("", !0)
            ]),
            r("div", Cc, c(m.value.component), 1),
            m.value.description ? (l(), u("p", Ic, c(m.value.description), 1)) : b("", !0),
            r("div", xc, [
              m.value.installed ? (l(), u(Y, { key: 0 }, [
                o(i) ? (l(), he(o(ue), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: o(v)
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    I[6] || (I[6] = P(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (l(), he(o(ue), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(a) || void 0
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    I[7] || (I[7] = P(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(p) ? (l(), he(o(ue), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(g)
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    I[8] || (I[8] = P(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(f) ? (l(), he(o(ue), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(f)
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    I[9] || (I[9] = P(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : b("", !0)
              ], 64)) : (l(), he(o(ue), {
                key: 1,
                size: "small",
                onClick: o(S)
              }, {
                default: ne(() => [
                  h(o(_), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  I[10] || (I[10] = P(" Install ", -1))
                ]),
                _: 1
              }, 8, ["onClick"])),
              o(n)?.repository ? (l(), u("a", {
                key: 2,
                href: String(o(n).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                h(o(_), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                I[11] || (I[11] = P(" Repository", -1))
              ], 8, Oc)) : b("", !0),
              o(n)?.homepage ? (l(), u("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                h(o(_), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                I[12] || (I[12] = P(" Homepage", -1))
              ], 8, Lc)) : b("", !0)
            ])
          ])
        ]),
        r("div", zc, [
          r("aside", Ac, [
            r("section", Ec, [
              r("div", Mc, [
                h(o(_), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[13] || (I[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", Pc, c(o(On)(o(n)?.total_downloads)), 1)
              ]),
              o(n)?.favorites_count ? (l(), u("div", Tc, [
                h(o(_), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[14] || (I[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", Fc, c(o(n).favorites_count), 1)
              ])) : b("", !0),
              o(n)?.license ? (l(), u("div", Vc, [
                h(o(_), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[15] || (I[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: o(n).license
                }, c(o(Nn)(o(n).license)), 9, Dc)
              ])) : b("", !0),
              o(n)?.type ? (l(), u("div", Rc, [
                h(o(_), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[16] || (I[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", Bc, c(o(n).type), 1)
              ])) : b("", !0),
              o(s) ? (l(), u("div", Nc, [
                h(o(_), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[17] || (I[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                I[18] || (I[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : b("", !0),
              o(n)?.update_time ? (l(), u("div", Uc, [
                h(o(_), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[19] || (I[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", jc, c(o(Rn)(o(n).update_time, { maxUnit: "year" })), 1)
              ])) : b("", !0),
              o(w)?.entry_count ? (l(), u("div", Hc, [
                h(o(_), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[20] || (I[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Kc, c(o(w).entry_count), 1)
              ])) : b("", !0),
              o(w)?.size_bytes ? (l(), u("div", qc, [
                h(o(_), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                I[21] || (I[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Wc, c(o(vn)(o(w).size_bytes)), 1)
              ])) : b("", !0)
            ]),
            (o(n)?.keywords || []).length ? (l(), u("section", Gc, [
              I[22] || (I[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Zc, [
                (l(!0), u(Y, null, re(o(n).keywords, (j) => (l(), u("span", {
                  key: j,
                  class: "provides-pill"
                }, c(j), 1))), 128))
              ])
            ])) : b("", !0),
            (o(w)?.dependencies || []).length ? (l(), u("section", Yc, [
              I[23] || (I[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Xc, [
                (l(!0), u(Y, null, re(o(w).dependencies, (j, J) => (l(), u("div", {
                  key: J,
                  class: "km-dep"
                }, [
                  r("span", Jc, c(j.org) + "/" + c(j.name), 1),
                  r("span", Qc, c(j.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (o(w)?.lua_modules || []).length ? (l(), u("section", ep, [
              I[24] || (I[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", tp, [
                (l(!0), u(Y, null, re(o(w).lua_modules, (j) => (l(), u("span", {
                  key: j,
                  class: "provides-pill"
                }, c(j), 1))), 128))
              ])
            ])) : b("", !0)
          ]),
          r("main", np, [
            r("div", op, [
              r("button", {
                class: se(["d-tab", { active: o(A) === "readme" }]),
                disabled: !o(x) && !o(U),
                onClick: I[1] || (I[1] = (j) => A.value = "readme")
              }, "Readme", 10, ip),
              r("button", {
                class: se(["d-tab", { active: o(A) === "overview" }]),
                onClick: I[2] || (I[2] = (j) => A.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: se(["d-tab", { active: o(A) === "versions" }]),
                onClick: I[3] || (I[3] = (j) => A.value = "versions")
              }, [
                I[25] || (I[25] = P("Versions ", -1)),
                o(E).length ? (l(), u("span", sp, c(o(E).length), 1)) : b("", !0)
              ], 2)
            ]),
            r("div", ap, [
              o(U) ? (l(), u("div", lp, [
                h(o(_), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                I[26] || (I[26] = P(" Loading… ", -1))
              ])) : o(A) === "readme" ? (l(), u(Y, { key: 1 }, [
                o(x) ? (l(), u("article", up, [
                  h(fe, { source: o(x) }, null, 8, ["source"])
                ])) : (l(), u("div", rp, [
                  h(o(_), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  I[27] || (I[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(A) === "overview" ? (l(), u("div", dp, [
                o(L).length ? (l(), u("section", cp, [
                  r("div", pp, [
                    h(o(_), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    I[28] || (I[28] = P(" Environment ", -1)),
                    r("span", fp, c(o(L).length), 1)
                  ]),
                  I[29] || (I[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", mp, [
                    (l(!0), u(Y, null, re(o(L), (j) => (l(), u("div", {
                      key: j.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", hp, [
                        h(o(_), {
                          icon: o(D)(j, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", bp, [
                        r("span", vp, c(o(M)(j)), 1),
                        o(d)(j) ? (l(), u("span", gp, c(o(d)(j)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                o(V).length || (o(w)?.requirements || []).length ? (l(), u("section", yp, [
                  r("div", kp, [
                    h(o(_), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    I[30] || (I[30] = P(" Requires", -1))
                  ]),
                  I[31] || (I[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", wp, [
                    o(V).length ? (l(!0), u(Y, { key: 0 }, re(o(V), (j) => (l(), u("div", {
                      key: j.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", Sp, [
                        h(o(_), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", _p, [
                        r("span", $p, c(o(M)(j)), 1),
                        o(d)(j) ? (l(), u("span", Cp, c(o(d)(j)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (l(!0), u(Y, { key: 1 }, re(o(w).requirements, (j, J) => (l(), u("div", {
                      key: J,
                      class: "d-field d-field-req"
                    }, [
                      r("span", Ip, [
                        h(o(_), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", xp, [
                        r("span", Op, c(j.name), 1),
                        j.description ? (l(), u("span", Lp, c(j.description), 1)) : b("", !0),
                        j.default ? (l(), u("span", zp, "default: " + c(j.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                r("section", null, [
                  r("div", Ap, [
                    h(o(_), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    I[32] || (I[32] = P(" Provides", -1))
                  ]),
                  m.value.installed ? o(Q).length ? (l(), u("div", Vp, [
                    (l(!0), u(Y, null, re(o(Q), (j) => (l(), u("div", {
                      key: j.key
                    }, [
                      r("div", Dp, [
                        h(o(_), {
                          icon: j.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        P(" " + c(j.label) + " ", 1),
                        r("span", Rp, c(j.items.length), 1)
                      ]),
                      r("div", Bp, [
                        (l(!0), u(Y, null, re(j.items, (J) => (l(), u("div", {
                          key: J.id,
                          class: "d-entry"
                        }, [
                          r("div", Np, c(J.meta && J.meta.title || o(M)(J)), 1),
                          r("div", Up, c(J.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (l(), u("p", Fp, "No registry entries.")) : (l(), u("div", Ep, [
                    (o(w)?.entry_kinds || []).length ? (l(), u(Y, { key: 0 }, [
                      r("p", Mp, "Publishes " + c(o(w).entry_count || o(w).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", Pp, [
                        (l(!0), u(Y, null, re(o(w).entry_kinds, (j) => (l(), u("span", {
                          key: j,
                          class: "provides-pill"
                        }, c(j), 1))), 128))
                      ])
                    ], 64)) : (l(), u("p", Tp, [...I[33] || (I[33] = [
                      P("See the ", -1),
                      r("strong", null, "Readme", -1),
                      P(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (l(), u(Y, { key: 3 }, [
                o(E).length ? (l(), u("div", Hp, [
                  (l(!0), u(Y, null, re(o(E), (j) => (l(), u("div", {
                    key: j.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Kp, c(j.version), 1),
                    j.create_time ? (l(), u("span", qp, c(o(Rn)(j.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    I[34] || (I[34] = r("span", { class: "km-grow" }, null, -1)),
                    j.download_count ? (l(), u("span", Wp, [
                      h(o(_), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      P(" " + c(o(On)(j.download_count)), 1)
                    ])) : b("", !0),
                    j.size_bytes ? (l(), u("span", Gp, c(o(vn)(j.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (l(), u("p", jp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Yp = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Xp = { class: "km-first-boot-title" }, Jp = {
  key: 0,
  class: "km-first-boot-msg"
}, Qp = { class: "km-first-boot-list" }, ef = { class: "km-first-boot-name" }, tf = { class: "km-first-boot-state" }, nf = {
  key: 0,
  class: "km-first-boot-msg"
}, of = {
  key: 1,
  class: "km-first-boot-msg"
}, sf = {
  key: 2,
  class: "km-first-boot-msg"
}, af = {
  key: 3,
  class: "km-first-boot-msg"
}, qo = 3e3, lf = /* @__PURE__ */ Gt({
  __name: "FirstBootStatus",
  setup(e) {
    const t = yo(qn), n = R(null);
    let s, i = !1, a = !1, p = qo;
    const f = {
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
    async function g() {
      try {
        const S = await t.firstBootStatus();
        if (i) return;
        n.value = S;
        const $ = S.retryable === !1 && S.modules.length === 0;
        S.configured && S.status !== "completed" && !$ ? (a = !0, p = S.status === "failed" ? Math.min(3e4, p * 2) : qo, s = setTimeout(g, p)) : a && (a = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(g, p), p = Math.min(3e4, p * 2);
      }
    }
    return Kn(g), bo(() => {
      i = !0, s && clearTimeout(s);
    }), (S, $) => n.value?.configured && n.value.status !== "completed" ? (l(), u("section", Yp, [
      r("p", Xp, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (l(), u("p", Jp, c(n.value.message), 1)) : b("", !0),
      r("ul", Qp, [
        (l(!0), u(Y, null, re(n.value.modules, (w) => (l(), u("li", {
          key: w.component,
          class: "km-first-boot-item"
        }, [
          h(o(_), {
            icon: f[w.status],
            class: se(["km-i", w.status === "installing" && "spin", `km-first-boot-${w.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", ef, c(w.component), 1),
          r("span", tf, c(v[w.status]), 1),
          w.message ? (l(), u("span", nf, c(w.message), 1)) : b("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (l(), u("p", of, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (l(), u("p", sf, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (l(), u("p", af, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
    ])) : b("", !0);
  }
}), rf = { class: "km" }, uf = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, df = {
  key: 2,
  class: "km-denied"
}, cf = { class: "km-denied-box" }, pf = {
  key: 3,
  class: "km-scroll"
}, ff = {
  key: 1,
  class: "km-list"
}, mf = { class: "km-sec-bar km-sec-bar-toolbar" }, hf = { class: "km-controls" }, bf = {
  key: 0,
  class: "km-btn-count"
}, vf = { class: "km-hub-auth-panel" }, gf = { class: "km-hub-auth-row" }, yf = {
  key: 0,
  class: "km-hub-auth-meta"
}, kf = {
  key: 1,
  class: "km-hub-auth-meta"
}, wf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, Sf = { class: "km-hub-auth-org-name" }, _f = {
  key: 0,
  class: "km-hub-auth-org-role"
}, $f = { class: "km-hub-auth-hint" }, Cf = ["href"], If = { class: "km-hub-auth-actions" }, xf = {
  key: 0,
  class: "km-msg km-msg-err"
}, Of = {
  key: 1,
  class: "km-msg"
}, Lf = {
  key: 2,
  class: "km-msg km-msg-err"
}, zf = {
  key: 3,
  class: "km-loading km-center"
}, Af = { key: 0 }, Ef = { class: "hub-section-head" }, Mf = { class: "feat-grid" }, Pf = ["onClick"], Tf = { class: "feat-icon" }, Ff = { class: "feat-body" }, Vf = { class: "km-row-wrap" }, Df = { class: "feat-name" }, Rf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Bf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Nf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Uf = { class: "feat-org" }, jf = {
  key: 0,
  class: "feat-desc"
}, Hf = { class: "feat-meta" }, Kf = { class: "meta-pill" }, qf = { class: "meta-pill" }, Wf = ["title"], Gf = { class: "hub-section-head" }, Zf = { class: "hub-section-title" }, Yf = { class: "hub-section-sub" }, Xf = { class: "mod-grid" }, Jf = ["onClick"], Qf = { class: "mod-icon" }, em = { class: "mod-body" }, tm = { class: "km-row-wrap" }, nm = { class: "mod-name" }, om = { class: "mod-version" }, im = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, sm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, am = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, lm = { class: "mod-org" }, rm = {
  key: 0,
  class: "mod-desc"
}, um = { class: "mod-foot" }, dm = { class: "foot-stat" }, cm = {
  key: 0,
  class: "foot-stat"
}, pm = ["title"], fm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, mm = {
  key: 5,
  class: "km-empty"
}, hm = { class: "km-muted" }, bm = { class: "km-mono" }, vm = {
  key: 6,
  class: "km-empty"
}, gm = {
  key: 7,
  class: "km-empty"
}, ym = { class: "km-muted" }, km = { class: "km-mono" }, wm = {
  key: 0,
  class: "km-installed"
}, Sm = ["aria-expanded"], _m = { class: "km-sub" }, $m = {
  key: 0,
  class: "km-update-count"
}, Cm = {
  key: 1,
  class: "km-update-count"
}, Im = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, xm = {
  key: 1,
  class: "inst-toolbar"
}, Om = {
  key: 2,
  class: "inst-list"
}, Lm = ["onClick"], zm = { class: "inst-icon" }, Am = { class: "km-grow km-min0" }, Em = { class: "km-row-tight" }, Mm = { class: "inst-name" }, Pm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Tm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Fm = {
  key: 2,
  class: "km-chip"
}, Vm = ["title"], Dm = { class: "inst-id" }, Rm = {
  key: 0,
  class: "km-dim"
}, Bm = {
  key: 0,
  class: "inst-update-msg"
}, Nm = { class: "inst-ver" }, Um = { class: "inst-migs" }, jm = { class: "inst-actions" }, Hm = ["disabled", "aria-label", "onClick"], Km = ["disabled", "aria-label", "onClick"], qm = ["title", "aria-label"], Wm = ["aria-label", "onClick"], Gm = ["title", "aria-label"], Zm = {
  key: 3,
  class: "km-empty inst-empty"
}, Ym = { class: "km-modal-body" }, Xm = { class: "km-uninstall-target" }, Jm = { class: "km-mono" }, Qm = { class: "km-dim" }, eh = {
  key: 0,
  class: "km-msg km-msg-err"
}, th = {
  key: 0,
  class: "km-code"
}, nh = {
  key: 1,
  class: "km-mt"
}, oh = {
  key: 1,
  class: "km-msg km-msg-info"
}, ih = {
  key: 2,
  class: "km-running"
}, sh = {
  key: 3,
  class: "km-uninstall-preview"
}, ah = {
  key: 0,
  class: "km-msg"
}, lh = {
  key: 1,
  class: "km-preview-block"
}, rh = { class: "km-mono" }, uh = { class: "km-dim" }, dh = {
  key: 2,
  class: "km-preview-block"
}, ch = { class: "km-mono" }, ph = { class: "km-dim" }, fh = {
  key: 3,
  class: "km-preview-block"
}, mh = { class: "km-mono" }, hh = { class: "km-dim" }, bh = {
  key: 4,
  class: "km-ledger"
}, vh = { class: "km-ledger-step" }, gh = { class: "km-grow" }, yh = { class: "km-chip" }, kh = {
  key: 0,
  class: "km-ledger-msg"
}, wh = {
  key: 5,
  class: "km-running"
}, Sh = { class: "km-grow km-running-label" }, _h = { class: "km-dim" }, $h = /* @__PURE__ */ Gt({
  __name: "modules",
  setup(e) {
    const t = Yl(), {
      LABEL: n,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: a,
      accessDenied: p,
      statusBanner: f,
      hubConnected: v,
      hubStatus: g,
      hubToken: S,
      showTokenPanel: $,
      hubConnecting: w,
      hubError: A,
      hubOrgs: x,
      hubIdentity: U,
      hubTokenStored: E,
      hubTokenExpired: L,
      hubTokenIcon: V,
      hubTokenButtonLabel: D,
      hubExpiry: M,
      saveHubToken: d,
      clearHubToken: Q,
      selected: m,
      selectedModule: y,
      detailReadme: I,
      detailLoading: fe,
      detailTab: j,
      detailVersions: J,
      envVars: q,
      requirements: Z,
      detailGroups: z,
      versionMeta: F,
      selectedCanUpdate: W,
      selectedUpdateDisabledReason: ee,
      selectedCanUninstall: oe,
      selectedIsPrivate: te,
      selectedUninstallBlockedReason: ce,
      entryName: Ie,
      entryDesc: st,
      entryIcon: at,
      openDetail: He,
      closeDetail: Zt,
      detailInstall: Dt,
      detailUpdate: De,
      detailUninstall: Yt,
      installed: vt,
      installedFilter: Ke,
      installedKindFilter: gt,
      installedTotal: Xe,
      updateScanLoading: Je,
      updateAllRunning: qe,
      availableUpdates: We,
      installedLoading: xe,
      installedError: Qe,
      installedOpen: et,
      catalog: yt,
      catalogLoading: lt,
      catalogError: C,
      catalogInstalledTotal: T,
      visibleCatalogInstalled: B,
      browseFilter: X,
      sortBy: ie,
      availableItems: de,
      featured: pe,
      sortedItems: Re,
      visibleInstalled: Ee,
      catalogItemFor: Be,
      installedAccent: kt,
      installedIcon: wt,
      installedIsRoot: Ne,
      installedIsPrivate: ve,
      installedRole: St,
      installedUsedBy: rt,
      installedCanUpdate: ke,
      installedUpdateDisabledReason: Te,
      installedCanUninstall: _t,
      installedUninstallDisabledReason: Rt,
      installedMigrationSummary: Xt,
      updateInfoForDep: tt,
      updateStatusLabel: cn,
      updateStatusIcon: Bt,
      updateStatusBusy: zt,
      scanInstalledUpdates: Ue,
      updateInstalledDependency: Ge,
      updateAllAvailable: $t,
      refreshAll: Ct,
      installTarget: Ce,
      closeInstallDialog: ut,
      onInstallChanged: pn,
      openUpdateDialog: At,
      uninstallDialogOpen: dt,
      uninstallDep: ct,
      uninstallPolicy: nt,
      uninstallRunning: we,
      uninstallPreviewLoading: ot,
      uninstallPreview: ye,
      uninstallExecution: Jt,
      uninstallCode: Oe,
      uninstallError: Qt,
      uninstallRequiredBy: Nt,
      uninstallBlockedReason: Et,
      uninstallActionBlockedReason: Le,
      uninstallPhase: Ut,
      uninstallElapsedSec: jt,
      openUninstallDialog: en,
      previewUninstall: It,
      executionStepLabel: tn,
      runUninstall: Mt
    } = t, xt = R(null);
    return (ze, O) => (l(), u("div", rf, [
      o(f) ? (l(), u("div", {
        key: 0,
        class: se(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : b("", !0),
      o(a) ? (l(), u("div", uf, [
        h(o(_), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        O[12] || (O[12] = P(" Loading modules… ", -1))
      ])) : o(p) ? (l(), u("div", df, [
        r("div", cf, [
          h(o(_), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          O[13] || (O[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          O[14] || (O[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (l(), u("div", pf, [
        o(m) ? (l(), he(Zp, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (l(), u("div", ff, [
          h(lf),
          r("section", null, [
            r("div", mf, [
              r("div", hf, [
                h(o(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(xe) || o(lt),
                  onClick: o(Ct)
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: o(xe) || o(lt) ? "tabler:loader-2" : "tabler:refresh",
                      class: se(["km-i", (o(xe) || o(lt)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    O[15] || (O[15] = P(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                h(o(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(Je) || o(qe) || o(xe) || o(Xe) === 0,
                  onClick: o(Ue)
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: o(Je) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: se(["km-i", o(Je) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    O[16] || (O[16] = P(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                h(o(ue), {
                  size: "small",
                  disabled: o(qe) || o(Je) || o(We).length === 0,
                  onClick: o($t)
                }, {
                  default: ne(() => [
                    h(o(_), {
                      icon: o(qe) ? "tabler:loader-2" : "tabler:download",
                      class: se(["km-i", o(qe) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    O[17] || (O[17] = P(" Update all ", -1)),
                    o(We).length ? (l(), u("span", bf, c(o(We).length), 1)) : b("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                je(r("input", {
                  "onUpdate:modelValue": O[0] || (O[0] = (k) => Pt(X) ? X.value = k : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [Pn, o(X)]
                ]),
                h(o(Tn), {
                  modelValue: o(ie),
                  "onUpdate:modelValue": O[1] || (O[1] = (k) => Pt(ie) ? ie.value = k : null),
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
                  ref: xt,
                  class: "km-hub-auth"
                }, [
                  h(o(ue), {
                    size: "small",
                    severity: o(v) ? "secondary" : o(L) ? "warn" : void 0,
                    outlined: o(v) || o(L),
                    disabled: o(w),
                    onClick: O[2] || (O[2] = (k) => $.value = !o($))
                  }, {
                    default: ne(() => [
                      h(o(_), {
                        icon: o(V),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      P(" " + c(o(D)) + " ", 1),
                      h(o(_), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  h(vi, {
                    open: o($),
                    "onUpdate:open": O[5] || (O[5] = (k) => Pt($) ? $.value = k : null),
                    anchor: xt.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ne(() => [
                      r("div", vf, [
                        O[21] || (O[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        o(E) ? (l(), u("div", {
                          key: 0,
                          class: se(["km-hub-auth-active", o(L) && "is-expired"])
                        }, [
                          r("div", gf, [
                            h(o(_), {
                              icon: o(L) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: se(["km-i-sm", o(L) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              P(c(o(L) ? "Token expired" : "Token active"), 1),
                              o(U) ? (l(), u(Y, { key: 0 }, [
                                O[18] || (O[18] = P(" — ", -1)),
                                r("strong", null, c(o(U)), 1)
                              ], 64)) : b("", !0)
                            ])
                          ]),
                          o(g)?.registry ? (l(), u("div", yf, c(o(g).registry), 1)) : b("", !0),
                          o(M) ? (l(), u("div", kf, "Expires " + c(o(M)), 1)) : b("", !0),
                          o(x).length ? (l(), u("div", wf, [
                            O[19] || (O[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (l(!0), u(Y, null, re(o(x), (k) => (l(), u("div", {
                              key: k.id || k.name,
                              class: "km-hub-auth-org"
                            }, [
                              h(o(_), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", Sf, c(k.display_name || k.name), 1),
                              k.role ? (l(), u("span", _f, c(k.role), 1)) : b("", !0)
                            ]))), 128))
                          ])) : b("", !0)
                        ], 2)) : b("", !0),
                        r("p", $f, [
                          P(c(o(E) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          o(E) ? (l(), u(Y, { key: 0 }, [
                            P("create a new one")
                          ], 64)) : b("", !0),
                          r("a", {
                            href: o(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(o(E) ? "↗" : "Create one →"), 9, Cf)
                        ]),
                        je(r("input", {
                          "onUpdate:modelValue": O[3] || (O[3] = (k) => Pt(S) ? S.value = k : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: O[4] || (O[4] = Gi(
                            //@ts-ignore
                            (...k) => o(d) && o(d)(...k),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [Pn, o(S)]
                        ]),
                        r("div", If, [
                          h(o(ue), {
                            size: "small",
                            disabled: o(w),
                            onClick: o(d)
                          }, {
                            default: ne(() => [
                              h(o(_), {
                                icon: o(w) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: se(["km-i", o(w) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              P(" " + c(o(w) ? "Saving…" : o(E) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          o(E) ? (l(), he(o(ue), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: o(Q)
                          }, {
                            default: ne(() => [
                              h(o(_), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              O[20] || (O[20] = P(" Clear ", -1))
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
            o(A) ? (l(), u("div", xf, c(o(A)), 1)) : b("", !0),
            !o(v) && o(L) ? (l(), u("div", Of, "Your Wippy Hub token is expired.")) : b("", !0),
            o(C) ? (l(), u("div", Lf, c(o(C)), 1)) : b("", !0),
            o(lt) || o(xe) ? (l(), u("div", zf, [
              h(o(_), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              O[22] || (O[22] = P(" Loading modules… ", -1))
            ])) : o(de).length > 0 ? (l(), u(Y, { key: 4 }, [
              o(pe).length ? (l(), u("div", Af, [
                r("div", Ef, [
                  h(o(_), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  O[23] || (O[23] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  O[24] || (O[24] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", Mf, [
                  (l(!0), u(Y, null, re(o(pe), (k) => (l(), u("button", {
                    key: "f" + o(Un)(k),
                    class: "feat-card",
                    style: qt({ "--accent": o(Ln)(k) }),
                    onClick: (Ze) => o(He)(k)
                  }, [
                    O[26] || (O[26] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", Tf, [
                      h(o(_), {
                        icon: o(rn)(k),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Ff, [
                      r("span", Vf, [
                        r("span", Df, c(o(dn)(k)), 1),
                        o(ln)(k) ? (l(), u("span", Rf, "app")) : b("", !0),
                        o(zn)(k) ? (l(), u("span", Bf, [
                          h(o(_), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O[25] || (O[25] = P(" private", -1))
                        ])) : b("", !0),
                        k.deprecated ? (l(), u("span", Nf, "deprecated")) : b("", !0)
                      ]),
                      r("span", Uf, c(o(un)(k)), 1),
                      k.description ? (l(), u("span", jf, c(k.description), 1)) : b("", !0),
                      r("span", Hf, [
                        r("span", Kf, [
                          h(o(_), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(k.latest_version || "?"), 1)
                        ]),
                        r("span", qf, [
                          h(o(_), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(o(On)(k.total_downloads)), 1)
                        ]),
                        k.license ? (l(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: k.license
                        }, [
                          h(o(_), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(o(Nn)(k.license)), 1)
                        ], 8, Wf)) : b("", !0)
                      ])
                    ])
                  ], 12, Pf))), 128))
                ])
              ])) : b("", !0),
              r("div", {
                class: se(o(pe).length ? "km-mt-sm" : "")
              }, [
                r("div", Gf, [
                  h(o(_), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Zf, c(o(pe).length ? "All modules" : "Available"), 1),
                  r("span", Yf, c(o(de).length) + " available", 1)
                ]),
                r("div", Xf, [
                  (l(!0), u(Y, null, re(o(Re), (k) => (l(), u("button", {
                    key: o(Un)(k),
                    class: "mod-card",
                    style: qt({ "--accent": o(Ln)(k) }),
                    onClick: (Ze) => o(He)(k)
                  }, [
                    r("span", Qf, [
                      h(o(_), {
                        icon: o(rn)(k),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", em, [
                      r("span", tm, [
                        r("span", nm, c(o(dn)(k)), 1),
                        r("span", om, c(k.latest_version || "—"), 1),
                        o(ln)(k) ? (l(), u("span", im, "app")) : b("", !0),
                        o(zn)(k) ? (l(), u("span", sm, [
                          h(o(_), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O[27] || (O[27] = P(" private", -1))
                        ])) : b("", !0),
                        k.deprecated ? (l(), u("span", am, "deprecated")) : b("", !0)
                      ]),
                      r("span", lm, c(o(un)(k)), 1),
                      k.description ? (l(), u("span", rm, c(k.description), 1)) : b("", !0),
                      r("span", um, [
                        r("span", dm, [
                          h(o(_), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(o(On)(k.total_downloads)), 1)
                        ]),
                        k.favorites_count ? (l(), u("span", cm, [
                          h(o(_), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(k.favorites_count), 1)
                        ])) : b("", !0),
                        k.license ? (l(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: k.license
                        }, c(o(Nn)(k.license)), 9, pm)) : b("", !0),
                        k.update_time ? (l(), u("span", fm, c(o(Rn)(k.update_time, { maxUnit: "year" })), 1)) : b("", !0)
                      ])
                    ])
                  ], 12, Jf))), 128))
                ])
              ], 2)
            ], 64)) : !o(C) && o(yt).length === 0 ? (l(), u("div", mm, [
              h(o(_), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", hm, [
                O[28] || (O[28] = P(" No modules tagged ", -1)),
                r("code", bm, c(o(n)), 1),
                O[29] || (O[29] = P(" are published yet. ", -1))
              ])
            ])) : !o(C) && o(X) ? (l(), u("div", vm, [...O[30] || (O[30] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : o(C) ? b("", !0) : (l(), u("div", gm, [
              h(o(_), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", ym, [
                O[31] || (O[31] = P(" All ", -1)),
                r("code", km, c(o(n)), 1),
                O[32] || (O[32] = P(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          o(vt).length > 0 || o(Qe) ? (l(), u("section", wm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": o(et),
              onClick: O[6] || (O[6] = (k) => et.value = !o(et))
            }, [
              h(o(_), {
                icon: o(et) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              O[33] || (O[33] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", _m, [
                P(c(o(Ee).length), 1),
                o(Ee).length !== o(Xe) ? (l(), u(Y, { key: 0 }, [
                  P(" of " + c(o(Xe)), 1)
                ], 64)) : b("", !0),
                P(" module" + c(o(Ee).length === 1 ? "" : "s"), 1)
              ]),
              o(T) > 0 && o(T) !== o(Xe) ? (l(), u("span", $m, c(o(B)) + " of " + c(o(T)) + " hub module" + c(o(T) === 1 ? "" : "s"), 1)) : b("", !0),
              o(We).length ? (l(), u("span", Cm, c(o(We).length) + " update" + c(o(We).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, Sm),
            o(et) ? (l(), u(Y, { key: 0 }, [
              o(Qe) ? (l(), u("div", Im, c(o(Qe)), 1)) : b("", !0),
              o(vt).length > 0 ? (l(), u("div", xm, [
                je(r("input", {
                  "onUpdate:modelValue": O[7] || (O[7] = (k) => Pt(Ke) ? Ke.value = k : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [Pn, o(Ke)]
                ]),
                h(o(Tn), {
                  modelValue: o(gt),
                  "onUpdate:modelValue": O[8] || (O[8] = (k) => Pt(gt) ? gt.value = k : null),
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
              o(Ee).length > 0 ? (l(), u("div", Om, [
                (l(!0), u(Y, null, re(o(Ee), (k) => (l(), u("button", {
                  key: k.id,
                  class: "inst-row",
                  style: qt({ "--accent": o(kt)(k) }),
                  onClick: (Ze) => o(He)(k)
                }, [
                  O[35] || (O[35] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", zm, [
                    h(o(_), {
                      icon: o(wt)(k),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Am, [
                    r("div", Em, [
                      r("span", Mm, c(k.component), 1),
                      o(ln)(o(Be)(k.component)) ? (l(), u("span", Pm, "app")) : b("", !0),
                      r("span", {
                        class: se(o(Ne)(k) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(o(St)(k)), 3),
                      o(ve)(k) ? (l(), u("span", Tm, [
                        h(o(_), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        O[34] || (O[34] = P(" private", -1))
                      ])) : b("", !0),
                      k.source ? (l(), u("span", Fm, c(k.source), 1)) : b("", !0),
                      o(tt)(k) && o(tt)(k)?.status !== "current" ? (l(), u("span", {
                        key: 3,
                        class: se(["inst-update", o(tt)(k)?.status]),
                        title: o(tt)(k)?.message || ""
                      }, [
                        h(o(_), {
                          icon: o(Bt)(k),
                          class: se(["km-i-xs", o(zt)(k) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        P(" " + c(o(cn)(k)), 1)
                      ], 10, Vm)) : b("", !0)
                    ]),
                    r("div", Dm, [
                      P(c(k.id) + " ", 1),
                      o(rt)(k) ? (l(), u("span", Rm, " · " + c(o(rt)(k)), 1)) : b("", !0)
                    ]),
                    o(tt)(k)?.message ? (l(), u("div", Bm, c(o(tt)(k)?.message), 1)) : b("", !0)
                  ]),
                  r("span", Nm, c(o(ht)(k)), 1),
                  r("span", Um, c(o(Xt)(k)), 1),
                  r("div", jm, [
                    o(tt)(k)?.status === "available" || o(zt)(k) ? (l(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: o(zt)(k) || o(qe),
                      "aria-label": `Update ${k.component}`,
                      onClick: Mn((Ze) => o(Ge)(k), ["stop"])
                    }, [
                      h(o(_), {
                        icon: o(Bt)(k),
                        class: se(["km-i", o(zt)(k) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Hm)) : o(ke)(k) ? (l(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: o(qe),
                      "aria-label": `Open update planner for ${k.component}`,
                      onClick: Mn((Ze) => o(At)(k), ["stop"])
                    }, [
                      h(o(_), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Km)) : (l(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(Te)(k),
                      "aria-label": `Cannot update ${k.component}: ${o(Te)(k)}`
                    }, [
                      h(o(_), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, qm)),
                    o(_t)(k) ? (l(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${k.component}`,
                      onClick: Mn((Ze) => o(en)(k), ["stop"])
                    }, [
                      h(o(_), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Wm)) : (l(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(Rt)(k),
                      "aria-label": `Cannot uninstall ${k.component}: ${o(Rt)(k)}`
                    }, [
                      h(o(_), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Gm))
                  ]),
                  h(o(_), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Lm))), 128))
              ])) : o(vt).length > 0 ? (l(), u("div", Zm, [
                h(o(_), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                O[36] || (O[36] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : b("", !0)
            ], 64)) : b("", !0)
          ])) : b("", !0)
        ]))
      ])),
      o(Ce) ? (l(), he(mc, {
        key: 4,
        open: !0,
        mode: o(Ce).mode,
        component: o(Ce).component,
        version: o(Ce).version,
        "current-id": o(Ce).currentId,
        "catalog-item": o(Ce).catalogItem,
        "installed-dep": o(Ce).installedDep,
        onClose: o(ut),
        onChanged: o(pn)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      h(o(ai), {
        visible: o(dt),
        "onUpdate:visible": O[11] || (O[11] = (k) => Pt(dt) ? dt.value = k : null),
        modal: "",
        closable: !o(we),
        "dismissable-mask": !o(we),
        "close-on-escape": !o(we),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ne(() => [...O[37] || (O[37] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: ne(() => [
          h(o(ue), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(we),
            onClick: O[10] || (O[10] = (k) => dt.value = !1)
          }, {
            default: ne(() => [...O[50] || (O[50] = [
              P("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          h(o(ue), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(we) || o(ot),
            onClick: o(It)
          }, {
            default: ne(() => [
              h(o(_), {
                icon: o(ot) ? "tabler:loader-2" : "tabler:eye",
                class: se(["km-i", o(ot) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              O[51] || (O[51] = P(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          h(o(ue), {
            size: "small",
            severity: "danger",
            disabled: !!o(Le),
            title: o(Le) || void 0,
            onClick: o(Mt)
          }, {
            default: ne(() => [
              h(o(_), {
                icon: o(we) ? "tabler:loader-2" : "tabler:trash",
                class: se(["km-i", o(we) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              O[52] || (O[52] = P(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ne(() => [
          r("div", Ym, [
            r("p", Xm, [
              O[38] || (O[38] = P(" Uninstall ", -1)),
              r("code", Jm, c(o(ct)?.component), 1),
              r("span", Qm, "(" + c(o(ct)?.id) + ")", 1)
            ]),
            r("div", null, [
              O[39] || (O[39] = r("label", { class: "km-label" }, "Migration policy", -1)),
              h(o(Tn), {
                modelValue: o(nt),
                "onUpdate:modelValue": O[9] || (O[9] = (k) => Pt(nt) ? nt.value = k : null),
                class: "km-sort km-w-full",
                options: o(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              O[40] || (O[40] = r("p", { class: "km-req-desc" }, [
                P("Default "),
                r("code", { class: "km-mono" }, "block"),
                P(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                P(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(Qt) ? (l(), u("div", eh, [
              o(Oe) ? (l(), u("span", th, c(o(Oe)), 1)) : b("", !0),
              P(c(o(Qt)) + " ", 1),
              o(Nt).length ? (l(), u("div", nh, "required by: " + c(o(Nt).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            o(Et) ? (l(), u("div", oh, [
              O[41] || (O[41] = r("strong", null, "Uninstall blocked:", -1)),
              P(" " + c(o(Et)), 1)
            ])) : b("", !0),
            o(ot) ? (l(), u("div", ih, [
              h(o(_), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              O[42] || (O[42] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(ye) ? (l(), u("div", sh, [
              o(ye).warnings?.length ? (l(), u("div", ah, [
                (l(!0), u(Y, null, re(o(ye).warnings, (k) => (l(), u("div", { key: k }, c(k), 1))), 128))
              ])) : b("", !0),
              o(ye).removed?.length ? (l(), u("div", lh, [
                O[44] || (O[44] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (l(!0), u(Y, null, re(o(ye).removed, (k) => (l(), u("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  h(o(_), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", rh, c(k.name || k.component), 1),
                  O[43] || (O[43] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", uh, c(k.version), 1)
                ]))), 128))
              ])) : b("", !0),
              o(ye).kept?.length ? (l(), u("div", dh, [
                O[46] || (O[46] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (l(!0), u(Y, null, re(o(ye).kept, (k) => (l(), u("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  h(o(_), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", ch, c(k.name || k.component), 1),
                  O[45] || (O[45] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", ph, c(k.version), 1)
                ]))), 128))
              ])) : b("", !0),
              o(ye).kept_under_uncertainty?.length ? (l(), u("div", fh, [
                O[48] || (O[48] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (l(!0), u(Y, null, re(o(ye).kept_under_uncertainty, (k) => (l(), u("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  h(o(_), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", mh, c(k.name || k.component), 1),
                  O[47] || (O[47] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", hh, c(k.reason || k.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            o(Jt).length ? (l(), u("div", bh, [
              O[49] || (O[49] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (l(!0), u(Y, null, re(o(Jt), (k, Ze) => (l(), u("div", {
                key: `${k.step}-${Ze}`,
                class: se(["km-ledger-row", k.status === "failed" || k.status === "rollback_failed" ? "km-ledger-bad" : k.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", vh, c(Ze + 1), 1),
                r("span", gh, c(o(tn)(k)), 1),
                r("span", yh, c(k.status), 1),
                k.message ? (l(), u("span", kh, c(k.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            o(we) ? (l(), u("div", wh, [
              h(o(_), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", Sh, c(o(Ut)), 1),
              r("span", _h, c(o(jt)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), zh = {
  rootComponent: $h,
  plugins: [ji]
};
export {
  zh as mountConfig
};
//# sourceMappingURL=lazy-mount-CvTBV5CJ.js.map
