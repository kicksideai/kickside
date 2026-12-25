import { openBlock as a, createElementBlock as u, mergeProps as C, createElementVNode as m, renderSlot as M, createTextVNode as te, toDisplayString as $, resolveComponent as ce, resolveDirective as mt, withDirectives as he, createBlock as q, resolveDynamicComponent as Ke, withCtx as re, createCommentVNode as O, normalizeClass as Q, computed as V, createVNode as R, Transition as Zt, Fragment as G, ref as j, renderList as be, normalizeProps as En, createSlots as Vn, withModifiers as Se, defineComponent as gt, unref as S, withKeys as Ye, onMounted as Yt, onBeforeUnmount as Tn, vModelDynamic as Mn, nextTick as Xe, watch as Et, onUnmounted as Bn, vModelText as rt, vShow as Dn } from "vue";
import { Icon as ie } from "@iconify/vue";
import { c as Ce, B as ke, d as Xt, e as we, s as Oe, f as ye, R as yt, L as Jt, g as le, v as ze, h as jn, U as Kn, I as Vt, i as Hn, r as Qt, j as Rn, k as en, m as tn, C as _n, n as Un, S as nn, _ as Nn, x as Fe, o as Wn, z as on, p as Je, q as Me, T as Be, F as Gn, M as Tt, t as qn, w as Zn, Y as Yn, y as Xn, A as Jn, D as Qn, O as eo, $ as to, J as no, E as Le } from "./wc-runtime-P07ojyjC.js";
import { api as Ae, loadByTagName as oo } from "@wippy-fe/proxy";
import { a as Pe } from "./status-D3GQbQc5.js";
import { r as io } from "./icons-CCp8L2fU.js";
var Qe = {
  name: "SpinnerIcon",
  extends: Ce
};
function ro(e) {
  return uo(e) || so(e) || lo(e) || ao();
}
function ao() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function lo(e, t) {
  if (e) {
    if (typeof e == "string") return st(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? st(e, t) : void 0;
  }
}
function so(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function uo(e) {
  if (Array.isArray(e)) return st(e);
}
function st(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function co(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ro(t[0] || (t[0] = [m("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qe.render = co;
var po = `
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
`, fo = {
  root: function(t) {
    var n = t.props, o = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": we(n.value) && String(n.value).length === 1,
      "p-badge-dot": Xt(n.value) && !o.$slots.default,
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
}, ho = ke.extend({
  name: "badge",
  style: po,
  classes: fo
}), bo = {
  name: "BaseBadge",
  extends: Oe,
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
  style: ho,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function He(e) {
  "@babel/helpers - typeof";
  return He = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, He(e);
}
function Mt(e, t, n) {
  return (t = vo(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function vo(e) {
  var t = mo(e, "string");
  return He(t) == "symbol" ? t : t + "";
}
function mo(e, t) {
  if (He(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (He(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var rn = {
  name: "Badge",
  extends: bo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ye(Mt(Mt({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, go = ["data-p"];
function yo(e, t, n, o, r, i) {
  return a(), u("span", C({
    class: e.cx("root"),
    "data-p": i.dataP
  }, e.ptmi("root")), [M(e.$slots, "default", {}, function() {
    return [te($(e.value), 1)];
  })], 16, go);
}
rn.render = yo;
var ko = `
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
function Re(e) {
  "@babel/helpers - typeof";
  return Re = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Re(e);
}
function ge(e, t, n) {
  return (t = wo(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function wo(e) {
  var t = Co(e, "string");
  return Re(t) == "symbol" ? t : t + "";
}
function Co(e, t) {
  if (Re(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Re(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xo = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-button p-component", ge(ge(ge(ge(ge(ge(ge(ge(ge({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", ge({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Io = ke.extend({
  name: "button",
  style: ko,
  classes: xo
}), So = {
  name: "BaseButton",
  extends: Oe,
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
  style: Io,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function _e(e) {
  "@babel/helpers - typeof";
  return _e = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _e(e);
}
function ue(e, t, n) {
  return (t = Oo(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Oo(e) {
  var t = $o(e, "string");
  return _e(t) == "symbol" ? t : t + "";
}
function $o(e, t) {
  if (_e(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (_e(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ie = {
  name: "Button",
  extends: So,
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
      return C(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Xt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return ye(ue(ue(ue(ue(ue(ue(ue(ue(ue(ue({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return ye(ue(ue({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return ye(ue(ue({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Qe,
    Badge: rn
  },
  directives: {
    ripple: yt
  }
}, Lo = ["data-p"], zo = ["data-p"];
function Fo(e, t, n, o, r, i) {
  var f = ce("SpinnerIcon"), l = ce("Badge"), y = mt("ripple");
  return e.asChild ? M(e.$slots, "default", {
    key: 1,
    class: Q(e.cx("root")),
    a11yAttrs: i.a11yAttrs
  }) : he((a(), q(Ke(e.as), C({
    key: 0,
    class: e.cx("root"),
    "data-p": i.dataP
  }, i.attrs), {
    default: re(function() {
      return [M(e.$slots, "default", {}, function() {
        return [e.loading ? M(e.$slots, "loadingicon", C({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", C({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), q(f, C({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : M(e.$slots, "icon", C({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", C({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": i.dataIconP
          }, e.ptm("icon")), null, 16, Lo)) : O("", !0)];
        }), e.label ? (a(), u("span", C({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": i.dataLabelP
        }), $(e.label), 17, zo)) : O("", !0), e.badge ? (a(), q(l, {
          key: 3,
          value: e.badge,
          class: Q(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : O("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[y]]);
}
Ie.render = Fo;
const De = "data-kx-cut-title";
function Ao(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function at(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Ao(e))
    e.hasAttribute(De) || e.setAttribute(De, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(De)) {
    const o = e.getAttribute(De) ?? "";
    o ? e.setAttribute("title", o) : e.removeAttribute("title"), e.removeAttribute(De);
  }
}
const lt = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => at(e, n.text)), n.observer.observe(e)), at(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), at(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
var kt = {
  name: "TimesIcon",
  extends: Ce
};
function Po(e) {
  return Mo(e) || To(e) || Vo(e) || Eo();
}
function Eo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Vo(e, t) {
  if (e) {
    if (typeof e == "string") return dt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? dt(e, t) : void 0;
  }
}
function To(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Mo(e) {
  if (Array.isArray(e)) return dt(e);
}
function dt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Bo(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Po(t[0] || (t[0] = [m("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
kt.render = Bo;
var an = {
  name: "WindowMaximizeIcon",
  extends: Ce
};
function Do(e) {
  return Ro(e) || Ho(e) || Ko(e) || jo();
}
function jo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ko(e, t) {
  if (e) {
    if (typeof e == "string") return ut(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ut(e, t) : void 0;
  }
}
function Ho(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ro(e) {
  if (Array.isArray(e)) return ut(e);
}
function ut(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function _o(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Do(t[0] || (t[0] = [m("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
an.render = _o;
var ln = {
  name: "WindowMinimizeIcon",
  extends: Ce
};
function Uo(e) {
  return qo(e) || Go(e) || Wo(e) || No();
}
function No() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Wo(e, t) {
  if (e) {
    if (typeof e == "string") return ct(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ct(e, t) : void 0;
  }
}
function Go(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qo(e) {
  if (Array.isArray(e)) return ct(e);
}
function ct(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Zo(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Uo(t[0] || (t[0] = [m("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ln.render = Zo;
var Yo = ke.extend({
  name: "focustrap-directive"
}), Xo = jn.extend({
  style: Yo
});
function Ue(e) {
  "@babel/helpers - typeof";
  return Ue = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ue(e);
}
function Bt(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Dt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bt(Object(n), !0).forEach(function(o) {
      Jo(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bt(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function Jo(e, t, n) {
  return (t = Qo(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Qo(e) {
  var t = ei(e, "string");
  return Ue(t) == "symbol" ? t : t + "";
}
function ei(e, t) {
  if (Ue(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Ue(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ti = Xo.extend("focustrap", {
  mounted: function(t, n) {
    var o = n.value || {}, r = o.disabled;
    r || (this.createHiddenFocusableElements(t, n), this.bind(t, n), this.autoElementFocus(t, n)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, n) {
    var o = n.value || {}, r = o.disabled;
    r && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, n) {
      var o = this, r = n.value || {}, i = r.onFocusIn, f = r.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(l) {
        l.forEach(function(y) {
          if (y.type === "childList" && !t.contains(document.activeElement)) {
            var v = function(g) {
              var k = Vt(g) ? Vt(g, o.getComputedSelector(t.$_pfocustrap_focusableselector)) ? g : ze(t, o.getComputedSelector(t.$_pfocustrap_focusableselector)) : ze(g);
              return we(k) ? k : g.nextSibling && v(g.nextSibling);
            };
            le(v(y.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(l) {
        return i && i(l);
      }, t.$_pfocustrap_focusoutlistener = function(l) {
        return f && f(l);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Dt(Dt({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var o = n.value || {}, r = o.autoFocusSelector, i = r === void 0 ? "" : r, f = o.firstFocusableSelector, l = f === void 0 ? "" : f, y = o.autoFocus, v = y === void 0 ? !1 : y, b = ze(t, "[autofocus]".concat(this.getComputedSelector(i)));
      v && !b && (b = ze(t, this.getComputedSelector(l))), le(b);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, o = t.currentTarget, r = t.relatedTarget, i = r === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(r)) ? ze(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      le(i);
    },
    onLastHiddenElementFocus: function(t) {
      var n, o = t.currentTarget, r = t.relatedTarget, i = r === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(r)) ? Jt(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      le(i);
    },
    createHiddenFocusableElements: function(t, n) {
      var o = this, r = n.value || {}, i = r.tabIndex, f = i === void 0 ? 0 : i, l = r.firstFocusableSelector, y = l === void 0 ? "" : l, v = r.lastFocusableSelector, b = v === void 0 ? "" : v, g = function(F) {
        return Kn("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: F?.bind(o)
        });
      }, k = g(this.onFirstHiddenElementFocus), w = g(this.onLastHiddenElementFocus);
      k.$_pfocustrap_lasthiddenfocusableelement = w, k.$_pfocustrap_focusableselector = y, k.setAttribute("data-pc-section", "firstfocusableelement"), w.$_pfocustrap_firsthiddenfocusableelement = k, w.$_pfocustrap_focusableselector = b, w.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(k), t.append(w);
    }
  }
});
function jt() {
  Rn({
    variableName: Qt("scrollbar.width").name
  });
}
function Kt() {
  Hn({
    variableName: Qt("scrollbar.width").name
  });
}
var ni = `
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
`, oi = {
  mask: function(t) {
    var n = t.position, o = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" || n === "topleft" || n === "bottomleft" ? "flex-start" : n === "right" || n === "topright" || n === "bottomright" ? "flex-end" : "center",
      alignItems: n === "top" || n === "topleft" || n === "topright" ? "flex-start" : n === "bottom" || n === "bottomleft" || n === "bottomright" ? "flex-end" : "center",
      pointerEvents: o ? "auto" : "none"
    };
  },
  root: {
    display: "flex",
    flexDirection: "column",
    pointerEvents: "auto"
  }
}, ii = {
  mask: function(t) {
    var n = t.props, o = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], r = o.find(function(i) {
      return i === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, r ? "p-dialog-".concat(r) : ""];
  },
  root: function(t) {
    var n = t.props, o = t.instance;
    return ["p-dialog p-component", {
      "p-dialog-maximized": n.maximizable && o.maximized
    }];
  },
  header: "p-dialog-header",
  title: "p-dialog-title",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: "p-dialog-content",
  footer: "p-dialog-footer"
}, ri = ke.extend({
  name: "dialog",
  style: ni,
  classes: ii,
  inlineStyles: oi
}), ai = {
  name: "BaseDialog",
  extends: Oe,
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
  style: ri,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, sn = {
  name: "Dialog",
  extends: ai,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: V(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Fe.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Fe.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Wn(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), le(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Fe.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(t) {
      this.maskMouseDownTarget = t.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var t = function(r) {
        return r && r.querySelector("[autofocus]");
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && le(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? jt() : Kt());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && jt();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Kt();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Nn(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
        var n = "";
        for (var o in this.breakpoints)
          n += `
                        @media screen and (max-width: `.concat(o, `) {
                            .p-dialog[`).concat(this.$attrSelector, `] {
                                width: `).concat(this.breakpoints[o], ` !important;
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && nn(document.body, {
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
          var o = tn(t.container), r = _n(t.container), i = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, l = t.container.getBoundingClientRect(), y = l.left + i, v = l.top + f, b = Un(), g = getComputedStyle(t.container), k = parseFloat(g.marginLeft), w = parseFloat(g.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (y >= t.minX && y + o < b.width && (t.lastPageX = n.pageX, t.container.style.left = y - k + "px"), v >= t.minY && v + r < b.height && (t.lastPageY = n.pageY, t.container.style.top = v - w + "px")) : (t.lastPageX = n.pageX, t.container.style.left = y - k + "px", t.lastPageY = n.pageY, t.container.style.top = v - w + "px");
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
      return ye({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: yt,
    focustrap: ti
  },
  components: {
    Button: Ie,
    Portal: en,
    WindowMinimizeIcon: ln,
    WindowMaximizeIcon: an,
    TimesIcon: kt
  }
};
function Ne(e) {
  "@babel/helpers - typeof";
  return Ne = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ne(e);
}
function Ht(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Rt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ht(Object(n), !0).forEach(function(o) {
      li(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ht(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function li(e, t, n) {
  return (t = si(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function si(e) {
  var t = di(e, "string");
  return Ne(t) == "symbol" ? t : t + "";
}
function di(e, t) {
  if (Ne(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Ne(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ui = ["data-p"], ci = ["aria-labelledby", "aria-modal", "data-p"], pi = ["id"], fi = ["data-p"];
function hi(e, t, n, o, r, i) {
  var f = ce("Button"), l = ce("Portal"), y = mt("focustrap");
  return a(), q(l, {
    appendTo: e.appendTo
  }, {
    default: re(function() {
      return [r.containerVisible ? (a(), u("div", C({
        key: 0,
        ref: i.maskRef,
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        onMousedown: t[1] || (t[1] = function() {
          return i.onMaskMouseDown && i.onMaskMouseDown.apply(i, arguments);
        }),
        onMouseup: t[2] || (t[2] = function() {
          return i.onMaskMouseUp && i.onMaskMouseUp.apply(i, arguments);
        }),
        "data-p": i.dataP
      }, e.ptm("mask")), [R(Zt, C({
        name: "p-dialog",
        onEnter: i.onEnter,
        onAfterEnter: i.onAfterEnter,
        onBeforeLeave: i.onBeforeLeave,
        onLeave: i.onLeave,
        onAfterLeave: i.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: re(function() {
          return [e.visible ? he((a(), u("div", C({
            key: 0,
            ref: i.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": i.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": i.dataP
          }, e.ptmi("root")), [e.$slots.container ? M(e.$slots, "container", {
            key: 0,
            closeCallback: i.close,
            maximizeCallback: function(b) {
              return i.maximize(b);
            },
            initDragCallback: i.initDrag
          }) : (a(), u(G, {
            key: 1
          }, [e.showHeader ? (a(), u("div", C({
            key: 0,
            ref: i.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return i.initDrag && i.initDrag.apply(i, arguments);
            })
          }, e.ptm("header")), [M(e.$slots, "header", {
            class: Q(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", C({
              key: 0,
              id: i.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), $(e.header), 17, pi)) : O("", !0)];
          }), m("div", C({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? M(e.$slots, "maximizebutton", {
            key: 0,
            maximized: r.maximized,
            maximizeCallback: function(b) {
              return i.maximize(b);
            }
          }, function() {
            return [R(f, C({
              ref: i.maximizableRef,
              autofocus: r.focusableMax,
              class: e.cx("pcMaximizeButton"),
              onClick: i.maximize,
              tabindex: e.maximizable ? "0" : "-1",
              unstyled: e.unstyled
            }, e.maximizeButtonProps, {
              pt: e.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: re(function(v) {
                return [M(e.$slots, "maximizeicon", {
                  maximized: r.maximized
                }, function() {
                  return [(a(), q(Ke(i.maximizeIconComponent), C({
                    class: [v.class, r.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : O("", !0), e.closable ? M(e.$slots, "closebutton", {
            key: 1,
            closeCallback: i.close
          }, function() {
            return [R(f, C({
              ref: i.closeButtonRef,
              autofocus: r.focusableClose,
              class: e.cx("pcCloseButton"),
              onClick: i.close,
              "aria-label": i.closeAriaLabel,
              unstyled: e.unstyled
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: re(function(v) {
                return [M(e.$slots, "closeicon", {}, function() {
                  return [(a(), q(Ke(e.closeIcon ? "span" : "TimesIcon"), C({
                    class: [e.closeIcon, v.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : O("", !0)], 16)], 16)) : O("", !0), m("div", C({
            ref: i.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": i.dataP
          }, Rt(Rt({}, e.contentProps), e.ptm("content"))), [M(e.$slots, "default")], 16, fi), e.footer || e.$slots.footer ? (a(), u("div", C({
            key: 1,
            ref: i.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [M(e.$slots, "footer", {}, function() {
            return [te($(e.footer), 1)];
          })], 16)) : O("", !0)], 64))], 16, ci)), [[y, {
            disabled: !e.modal
          }]]) : O("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ui)) : O("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
sn.render = hi;
function bi({ provider: e, reauth: t, open: n, connName: o, selectedScopes: r, isCredentialProvider: i, key: f, label: l, credentialPrivateContext: y, credentialValidationError: v, emitConnected: b }) {
  const g = j(!1), k = j(""), w = j("");
  let I = null, F = null, A = null, T = "", B = "", _ = !1, L = 0, Z = !1;
  async function U(c) {
    const x = f(c);
    if (!x) return null;
    try {
      const { data: h } = await Ae.get(`/api/v1/connections?provider=${encodeURIComponent(x)}&limit=100`), D = h?.connections ?? [], N = /* @__PURE__ */ new Map();
      for (const ee of D)
        ee.component_id && N.set(ee.component_id, ee.updated_at ?? "");
      return N;
    } catch {
      return null;
    }
  }
  function P(c) {
    if (c)
      try {
        c.close();
      } catch {
      }
  }
  function z(c) {
    const x = c.data;
    !x || x.type !== "oauth_result" || !I || c.source !== I || !T || c.origin !== T || !B || x.state_token !== B || (X(!0), T = "", B = "", w.value = "", g.value = !1, x.success ? (b(), n.value = !1) : k.value = x.error || "Authorization failed");
  }
  function X(c = !1) {
    F && (clearInterval(F), F = null), _ && (window.removeEventListener("message", z), _ = !1), c && P(I), I = null;
  }
  function K(c = !0) {
    L += 1, X(c), T = "", B = "", w.value = "";
  }
  function H(c) {
    if (typeof c != "string" || !c) return "";
    try {
      const x = new URL(c, window.location.href);
      return x.protocol === "http:" || x.protocol === "https:" ? x.origin : "";
    } catch {
      return "";
    }
  }
  async function Y(c) {
    const x = e.value;
    if (!x) {
      g.value = !1, k.value = "Authorization window closed before completion.";
      return;
    }
    const h = await U(x);
    if (Z || c !== L || e.value !== x) return;
    if (!A || !h) {
      g.value = !1, w.value = "", k.value = "Authorization window closed before the app received confirmation.";
      return;
    }
    let D = !1;
    if (t()?.componentId) {
      const N = t().componentId, ee = A.get(N), me = h.get(N);
      D = me !== void 0 && (ee === void 0 || me !== ee);
    } else
      for (const [N, ee] of h.entries()) {
        const me = A.get(N);
        if (me === void 0 || ee !== me) {
          D = !0;
          break;
        }
      }
    if (D) {
      b(), n.value = !1;
      return;
    }
    g.value = !1, w.value = "", k.value = "Authorization window closed before the app received confirmation.";
  }
  function ae(c) {
    F = setInterval(() => {
      let x = !1;
      try {
        x = !I || I.closed;
      } catch {
        x = !1;
      }
      x && (X(), T = "", B = "", Y(c));
    }, 1e3);
  }
  function ne(c) {
    _ || (window.addEventListener("message", z), _ = !0), ae(c);
  }
  async function J() {
    const c = e.value;
    if (!c || g.value) return;
    if (g.value = !0, k.value = "", w.value = "", i.value) {
      const h = v();
      if (h) {
        k.value = h, g.value = !1;
        return;
      }
      try {
        const { data: D } = await Ae.post("/api/v1/connections", {
          impl_id: c.impl_id || c.id,
          name: o.value.trim() || l(c),
          private_context: y(),
          validate: !0
        });
        if (!D?.success) {
          k.value = D?.error || "Failed to save connection", g.value = !1;
          return;
        }
        b(), n.value = !1;
      } catch (D) {
        k.value = Pe(D), g.value = !1;
      }
      return;
    }
    K();
    const x = L;
    I = window.open("about:blank", "oauth_" + f(c), "width=520,height=680,menubar=no,toolbar=no,location=no,status=no");
    try {
      if (A = await U(c), Z || x !== L) return;
      const h = { name: o.value.trim() || l(c), scopes: [...r.value] }, D = t();
      D && (h.component_id = D.componentId);
      const { data: N } = await Ae.post(`/api/v1/oauth/providers/${encodeURIComponent(f(c))}/init`, h);
      if (Z || x !== L) return;
      if (!N?.success || !N.authorization_url) {
        K(), k.value = N?.error || "Failed to start authorization", g.value = !1;
        return;
      }
      const ee = H(N.redirect_uri), me = typeof N.state_token == "string" ? N.state_token : "";
      if (!ee || !me) {
        K(), k.value = "Authorization response did not include a valid callback identity", g.value = !1;
        return;
      }
      T = ee, B = me, I && !I.closed ? (ne(x), I.location.href = N.authorization_url) : (I = null, w.value = N.authorization_url, g.value = !1);
    } catch (h) {
      if (Z || x !== L) return;
      K(), k.value = Pe(h), g.value = !1;
    }
  }
  function se() {
    if (!w.value || !e.value || !T || !B) return;
    const c = window.open(
      w.value,
      "oauth_" + f(e.value),
      "width=520,height=680,menubar=no,toolbar=no,location=no,status=no"
    );
    if (!c || c.closed) {
      P(c), g.value = !1, k.value = "Popup blocked - allow popups and retry";
      return;
    }
    X(!0), I = c, w.value = "", k.value = "", g.value = !0, ne(L);
  }
  function ve() {
    Z = !0, K();
  }
  return { connecting: g, connectError: k, pendingAuthUrl: w, resetOAuthAttempt: K, doConnect: J, openBlockedPopup: se, dispose: ve };
}
var dn = {
  name: "BlankIcon",
  extends: Ce
};
function vi(e) {
  return ki(e) || yi(e) || gi(e) || mi();
}
function mi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gi(e, t) {
  if (e) {
    if (typeof e == "string") return pt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pt(e, t) : void 0;
  }
}
function yi(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ki(e) {
  if (Array.isArray(e)) return pt(e);
}
function pt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function wi(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), vi(t[0] || (t[0] = [m("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
dn.render = wi;
var un = {
  name: "CheckIcon",
  extends: Ce
};
function Ci(e) {
  return Oi(e) || Si(e) || Ii(e) || xi();
}
function xi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ii(e, t) {
  if (e) {
    if (typeof e == "string") return ft(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ft(e, t) : void 0;
  }
}
function Si(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Oi(e) {
  if (Array.isArray(e)) return ft(e);
}
function ft(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function $i(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ci(t[0] || (t[0] = [m("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
un.render = $i;
var cn = {
  name: "ChevronDownIcon",
  extends: Ce
};
function Li(e) {
  return Pi(e) || Ai(e) || Fi(e) || zi();
}
function zi() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fi(e, t) {
  if (e) {
    if (typeof e == "string") return ht(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ht(e, t) : void 0;
  }
}
function Ai(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Pi(e) {
  if (Array.isArray(e)) return ht(e);
}
function ht(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Ei(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Li(t[0] || (t[0] = [m("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
cn.render = Ei;
var pn = {
  name: "SearchIcon",
  extends: Ce
};
function Vi(e) {
  return Di(e) || Bi(e) || Mi(e) || Ti();
}
function Ti() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Mi(e, t) {
  if (e) {
    if (typeof e == "string") return bt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bt(e, t) : void 0;
  }
}
function Bi(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Di(e) {
  if (Array.isArray(e)) return bt(e);
}
function bt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function ji(e, t, n, o, r, i) {
  return a(), u("svg", C({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Vi(t[0] || (t[0] = [m("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
pn.render = ji;
var Ki = `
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
`, Hi = {
  root: "p-iconfield"
}, Ri = ke.extend({
  name: "iconfield",
  style: Ki,
  classes: Hi
}), _i = {
  name: "BaseIconField",
  extends: Oe,
  style: Ri,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, fn = {
  name: "IconField",
  extends: _i,
  inheritAttrs: !1
};
function Ui(e, t, n, o, r, i) {
  return a(), u("div", C({
    class: e.cx("root")
  }, e.ptmi("root")), [M(e.$slots, "default")], 16);
}
fn.render = Ui;
var Ni = {
  root: "p-inputicon"
}, Wi = ke.extend({
  name: "inputicon",
  classes: Ni
}), Gi = {
  name: "BaseInputIcon",
  extends: Oe,
  style: Wi,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, hn = {
  name: "InputIcon",
  extends: Gi,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function qi(e, t, n, o, r, i) {
  return a(), u("span", C({
    class: i.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [M(e.$slots, "default")], 16);
}
hn.render = qi;
var Zi = {
  name: "BaseEditableHolder",
  extends: Oe,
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
        var n, o;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (o = n.register) === null || o === void 0 ? void 0 : o.call(n, t, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(t) {
        var n, o;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (o = n.register) === null || o === void 0 ? void 0 : o.call(n, this.$formName, t)) || {};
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
      var o, r;
      this.controlled && (this.d_value = t, this.$emit("update:modelValue", t)), this.$emit("value-change", t), (o = (r = this.formField).onChange) === null || o === void 0 || o.call(r, {
        originalEvent: n,
        value: t
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var t = arguments.length, n = new Array(t), o = 0; o < t; o++)
        n[o] = arguments[o];
      return n.find(we);
    }
  },
  computed: {
    $filled: function() {
      return we(this.d_value);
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
}, bn = {
  name: "BaseInput",
  extends: Zi,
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
}, Yi = `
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
`, Xi = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": o.size === "small",
      "p-inputtext-lg p-inputfield-lg": o.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, Ji = ke.extend({
  name: "inputtext",
  style: Yi,
  classes: Xi
}), Qi = {
  name: "BaseInputText",
  extends: bn,
  style: Ji,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function We(e) {
  "@babel/helpers - typeof";
  return We = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, We(e);
}
function er(e, t, n) {
  return (t = tr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function tr(e) {
  var t = nr(e, "string");
  return We(t) == "symbol" ? t : t + "";
}
function nr(e, t) {
  if (We(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (We(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var vn = {
  name: "InputText",
  extends: Qi,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return C(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return ye(er({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, or = ["value", "name", "disabled", "aria-invalid", "data-p"];
function ir(e, t, n, o, r, i) {
  return a(), u("input", C({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": i.dataP,
    onInput: t[0] || (t[0] = function() {
      return i.onInput && i.onInput.apply(i, arguments);
    })
  }, i.attrs), null, 16, or);
}
vn.render = ir;
var rr = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, ar = `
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
`, _t = ke.extend({
  name: "virtualscroller",
  css: ar,
  style: rr
}), lr = {
  name: "BaseVirtualScroller",
  extends: Oe,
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
  style: _t,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    _t.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function Ge(e) {
  "@babel/helpers - typeof";
  return Ge = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ge(e);
}
function Ut(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function je(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ut(Object(n), !0).forEach(function(o) {
      mn(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ut(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function mn(e, t, n) {
  return (t = sr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function sr(e) {
  var t = dr(e, "string");
  return Ge(t) == "symbol" ? t : t + "";
}
function dr(e, t) {
  if (Ge(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (Ge(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var gn = {
  name: "VirtualScroller",
  extends: lr,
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
      Je(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = Me(this.element), this.defaultHeight = Be(this.element), this.defaultContentWidth = Me(this.content), this.defaultContentHeight = Be(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var n = this, o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", r = this.isBoth(), i = this.isHorizontal(), f = r ? t.every(function(P) {
        return P > -1;
      }) : t > -1;
      if (f) {
        var l = this.first, y = this.element, v = y.scrollTop, b = v === void 0 ? 0 : v, g = y.scrollLeft, k = g === void 0 ? 0 : g, w = this.calculateNumItems(), I = w.numToleratedItems, F = this.getContentPosition(), A = this.itemSize, T = function() {
          var z = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, X = arguments.length > 1 ? arguments[1] : void 0;
          return z <= X ? 0 : z;
        }, B = function(z, X, K) {
          return z * X + K;
        }, _ = function() {
          var z = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, X = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: z,
            top: X,
            behavior: o
          });
        }, L = r ? {
          rows: 0,
          cols: 0
        } : 0, Z = !1, U = !1;
        r ? (L = {
          rows: T(t[0], I[0]),
          cols: T(t[1], I[1])
        }, _(B(L.cols, A[1], F.left), B(L.rows, A[0], F.top)), U = this.lastScrollPos.top !== b || this.lastScrollPos.left !== k, Z = L.rows !== l.rows || L.cols !== l.cols) : (L = T(t, I), i ? _(B(L, A, F.left), b) : _(k, B(L, A, F.top)), U = this.lastScrollPos !== (i ? k : b), Z = L !== l), this.isRangeChanged = Z, U && (this.first = L);
      }
    },
    scrollInView: function(t, n) {
      var o = this, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var i = this.isBoth(), f = this.isHorizontal(), l = i ? t.every(function(A) {
          return A > -1;
        }) : t > -1;
        if (l) {
          var y = this.getRenderedRange(), v = y.first, b = y.viewport, g = function() {
            var T = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, B = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return o.scrollTo({
              left: T,
              top: B,
              behavior: r
            });
          }, k = n === "to-start", w = n === "to-end";
          if (k) {
            if (i)
              b.first.rows - v.rows > t[0] ? g(b.first.cols * this.itemSize[1], (b.first.rows - 1) * this.itemSize[0]) : b.first.cols - v.cols > t[1] && g((b.first.cols - 1) * this.itemSize[1], b.first.rows * this.itemSize[0]);
            else if (b.first - v > t) {
              var I = (b.first - 1) * this.itemSize;
              f ? g(I, 0) : g(0, I);
            }
          } else if (w) {
            if (i)
              b.last.rows - v.rows <= t[0] + 1 ? g(b.first.cols * this.itemSize[1], (b.first.rows + 1) * this.itemSize[0]) : b.last.cols - v.cols <= t[1] + 1 && g((b.first.cols + 1) * this.itemSize[1], b.first.rows * this.itemSize[0]);
            else if (b.last - v <= t + 1) {
              var F = (b.first + 1) * this.itemSize;
              f ? g(F, 0) : g(0, F);
            }
          }
        }
      } else
        this.scrollToIndex(t, r);
    },
    getRenderedRange: function() {
      var t = function(g, k) {
        return Math.floor(g / (k || g));
      }, n = this.first, o = 0;
      if (this.element) {
        var r = this.isBoth(), i = this.isHorizontal(), f = this.element, l = f.scrollTop, y = f.scrollLeft;
        if (r)
          n = {
            rows: t(l, this.itemSize[0]),
            cols: t(y, this.itemSize[1])
          }, o = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var v = i ? y : l;
          n = t(v, this.itemSize), o = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: o
        }
      };
    },
    calculateNumItems: function() {
      var t = this.isBoth(), n = this.isHorizontal(), o = this.itemSize, r = this.getContentPosition(), i = this.element ? this.element.offsetWidth - r.left : 0, f = this.element ? this.element.offsetHeight - r.top : 0, l = function(k, w) {
        return Math.ceil(k / (w || k));
      }, y = function(k) {
        return Math.ceil(k / 2);
      }, v = t ? {
        rows: l(f, o[0]),
        cols: l(i, o[1])
      } : l(n ? i : f, o), b = this.d_numToleratedItems || (t ? [y(v.rows), y(v.cols)] : y(v));
      return {
        numItemsInViewport: v,
        numToleratedItems: b
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), o = this.first, r = this.calculateNumItems(), i = r.numItemsInViewport, f = r.numToleratedItems, l = function(b, g, k) {
        var w = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(b + g + (b < k ? 2 : 3) * k, w);
      }, y = n ? {
        rows: l(o.rows, i.rows, f[0]),
        cols: l(o.cols, i.cols, f[1], !0)
      } : l(o, i, f);
      this.last = y, this.numItemsInViewport = i, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: i.rows
      }).map(function() {
        return Array.from({
          length: i.cols
        });
      }) : Array.from({
        length: i
      })), this.lazy && Promise.resolve().then(function() {
        var v;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: o.cols
          } : 0 : o,
          last: Math.min(t.step ? t.step : y, ((v = t.items) === null || v === void 0 ? void 0 : v.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), o = t.isHorizontal(), r = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var i = [Me(t.element), Be(t.element)], f = i[0], l = i[1];
          (n || o) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || r) && (t.element.style.height = l < t.defaultHeight ? l + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, n, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, r = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(r ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, o) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), n = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), o = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), r = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), i = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: n,
          right: o,
          top: r,
          bottom: i,
          x: n + o,
          y: r + i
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
        var n = this.isBoth(), o = this.isHorizontal(), r = this.element.parentElement, i = this.scrollWidth || "".concat(this.element.offsetWidth || r.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || r.offsetHeight, "px"), l = function(v, b) {
          return t.element.style[v] = b;
        };
        n || o ? (l("height", f), l("width", i)) : l("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var o = this.isBoth(), r = this.isHorizontal(), i = this.getContentPosition(), f = function(y, v, b) {
          var g = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = je(je({}, t.spacerStyle), mn({}, "".concat(y), (v || []).length * b + g + "px"));
        };
        o ? (f("height", n, this.itemSize[0], i.y), f("width", this.columns || n[1], this.itemSize[1], i.x)) : r ? f("width", this.columns || n, this.itemSize, i.x) : f("height", n, this.itemSize, i.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var o = this.isBoth(), r = this.isHorizontal(), i = t ? t.first : this.first, f = function(b, g) {
          return b * g;
        }, l = function() {
          var b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, g = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = je(je({}, n.contentStyle), {
            transform: "translate3d(".concat(b, "px, ").concat(g, "px, 0)")
          });
        };
        if (o)
          l(f(i.cols, this.itemSize[1]), f(i.rows, this.itemSize[0]));
        else {
          var y = f(i, this.itemSize);
          r ? l(y, 0) : l(0, y);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, o = t.target, r = this.isBoth(), i = this.isHorizontal(), f = this.getContentPosition(), l = function(H, Y) {
        return H ? H > Y ? H - Y : H : 0;
      }, y = function(H, Y) {
        return Math.floor(H / (Y || H));
      }, v = function(H, Y, ae, ne, J, se) {
        return H <= J ? J : se ? ae - ne - J : Y + J - 1;
      }, b = function(H, Y, ae, ne, J, se, ve, c) {
        if (H <= se) return 0;
        var x = Math.max(0, ve ? H < Y ? ae : H - se : H > Y ? ae : H - 2 * se), h = n.getLast(x, c);
        return x > h ? h - J : x;
      }, g = function(H, Y, ae, ne, J, se) {
        var ve = Y + ne + 2 * J;
        return H >= J && (ve += J + 1), n.getLast(ve, se);
      }, k = l(o.scrollTop, f.top), w = l(o.scrollLeft, f.left), I = r ? {
        rows: 0,
        cols: 0
      } : 0, F = this.last, A = !1, T = this.lastScrollPos;
      if (r) {
        var B = this.lastScrollPos.top <= k, _ = this.lastScrollPos.left <= w;
        if (!this.appendOnly || this.appendOnly && (B || _)) {
          var L = {
            rows: y(k, this.itemSize[0]),
            cols: y(w, this.itemSize[1])
          }, Z = {
            rows: v(L.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], B),
            cols: v(L.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], _)
          };
          I = {
            rows: b(L.rows, Z.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], B),
            cols: b(L.cols, Z.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], _, !0)
          }, F = {
            rows: g(L.rows, I.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: g(L.cols, I.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, A = I.rows !== this.first.rows || F.rows !== this.last.rows || I.cols !== this.first.cols || F.cols !== this.last.cols || this.isRangeChanged, T = {
            top: k,
            left: w
          };
        }
      } else {
        var U = i ? w : k, P = this.lastScrollPos <= U;
        if (!this.appendOnly || this.appendOnly && P) {
          var z = y(U, this.itemSize), X = v(z, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, P);
          I = b(z, X, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, P), F = g(z, I, this.last, this.numItemsInViewport, this.d_numToleratedItems), A = I !== this.first || F !== this.last || this.isRangeChanged, T = U;
        }
      }
      return {
        first: I,
        last: F,
        isRangeChanged: A,
        scrollPos: T
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), o = n.first, r = n.last, i = n.isRangeChanged, f = n.scrollPos;
      if (i) {
        var l = {
          first: o,
          last: r
        };
        if (this.setContentPosition(l), this.first = o, this.last = r, this.lastScrollPos = f, this.$emit("scroll-index-change", l), this.lazy && this.isPageChanged(o)) {
          var y, v, b = {
            first: this.step ? Math.min(this.getPageByFirst(o) * this.step, (((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0) - this.step) : o,
            last: Math.min(this.step ? (this.getPageByFirst(o) + 1) * this.step : r, ((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0)
          }, g = this.lazyLoadState.first !== b.first || this.lazyLoadState.last !== b.last;
          g && this.$emit("lazy-load", b), this.lazyLoadState = b;
        }
      }
    },
    onScroll: function(t) {
      var n = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var o = this.onScrollPositionChange(t), r = o.isRangeChanged, i = r || (this.step ? this.isPageChanged() : !1);
            i && (this.d_loading = !0);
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
        if (Je(t.element)) {
          var n = t.isBoth(), o = t.isVertical(), r = t.isHorizontal(), i = [Me(t.element), Be(t.element)], f = i[0], l = i[1], y = f !== t.defaultWidth, v = l !== t.defaultHeight, b = n ? y || v : r ? y : o ? v : !1;
          b && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = l, t.defaultContentWidth = Me(t.content), t.defaultContentHeight = Be(t.content), t.init());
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
      var n = (this.items || []).length, o = this.isBoth() ? this.first.rows + t : this.first + t;
      return {
        index: o,
        count: n,
        first: o === 0,
        last: o === n - 1,
        even: o % 2 === 0,
        odd: o % 2 !== 0
      };
    },
    getLoaderOptions: function(t, n) {
      var o = this.loaderArr.length;
      return je({
        index: t,
        count: o,
        first: t === 0,
        last: t === o - 1,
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
      this.content = t || this.content || on(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Qe
  }
}, ur = ["tabindex"];
function cr(e, t, n, o, r, i) {
  var f = ce("SpinnerIcon");
  return e.disabled ? (a(), u(G, {
    key: 1
  }, [M(e.$slots, "default"), M(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: i.loadedColumns
  })], 64)) : (a(), u("div", C({
    key: 0,
    ref: i.elementRef,
    class: i.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return i.onScroll && i.onScroll.apply(i, arguments);
    })
  }, e.ptmi("root")), [M(e.$slots, "content", {
    styleClass: i.contentClass,
    items: i.loadedItems,
    getItemOptions: i.getOptions,
    loading: r.d_loading,
    getLoaderOptions: i.getLoaderOptions,
    itemSize: e.itemSize,
    rows: i.loadedRows,
    columns: i.loadedColumns,
    contentRef: i.contentRef,
    spacerStyle: r.spacerStyle,
    contentStyle: r.contentStyle,
    vertical: i.isVertical(),
    horizontal: i.isHorizontal(),
    both: i.isBoth()
  }, function() {
    return [m("div", C({
      ref: i.contentRef,
      class: i.contentClass,
      style: r.contentStyle
    }, e.ptm("content")), [(a(!0), u(G, null, be(i.loadedItems, function(l, y) {
      return M(e.$slots, "item", {
        key: y,
        item: l,
        options: i.getOptions(y)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", C({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: r.spacerStyle
  }, e.ptm("spacer")), null, 16)) : O("", !0), !e.loaderDisabled && e.showLoader && r.d_loading ? (a(), u("div", C({
    key: 1,
    class: i.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(G, {
    key: 0
  }, be(r.loaderArr, function(l, y) {
    return M(e.$slots, "loader", {
      key: y,
      options: i.getLoaderOptions(y, i.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : O("", !0), M(e.$slots, "loadingicon", {}, function() {
    return [R(f, C({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : O("", !0)], 16, ur));
}
gn.render = cr;
var pr = `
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
`, fr = {
  root: function(t) {
    var n = t.instance, o = t.props, r = t.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": o.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": r.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": r.focused || r.overlayVisible,
      "p-select-open": r.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": o.size === "small",
      "p-select-lg p-inputfield-lg": o.size === "large"
    }];
  },
  label: function(t) {
    var n, o = t.instance, r = t.props;
    return ["p-select-label", {
      "p-placeholder": !r.editable && o.label === r.placeholder,
      "p-select-label-empty": !r.editable && !o.$slots.value && (o.label === "p-emptylabel" || ((n = o.label) === null || n === void 0 ? void 0 : n.length) === 0)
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
    var n = t.instance, o = t.props, r = t.state, i = t.option, f = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(i) && o.highlightOnSelect,
      "p-focus": r.focusedOptionIndex === f,
      "p-disabled": n.isOptionDisabled(i)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, hr = ke.extend({
  name: "select",
  style: pr,
  classes: fr
}), br = {
  name: "BaseSelect",
  extends: bn,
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
  style: hr,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function qe(e) {
  "@babel/helpers - typeof";
  return qe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, qe(e);
}
function vr(e) {
  return kr(e) || yr(e) || gr(e) || mr();
}
function mr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function gr(e, t) {
  if (e) {
    if (typeof e == "string") return vt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vt(e, t) : void 0;
  }
}
function yr(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function kr(e) {
  if (Array.isArray(e)) return vt(e);
}
function vt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Nt(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Wt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Nt(Object(n), !0).forEach(function(o) {
      xe(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Nt(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function xe(e, t, n) {
  return (t = wr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function wr(e) {
  var t = Cr(e, "string");
  return qe(t) == "symbol" ? t : t + "";
}
function Cr(e, t) {
  if (qe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (qe(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var yn = {
  name: "Select",
  extends: br,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Fe.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Le(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Le(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Le(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
    },
    getPTItemOptions: function(t, n, o, r) {
      return this.ptm(r, {
        context: {
          option: t,
          index: o,
          selected: this.isSelected(t),
          focused: this.focusedOptionIndex === this.getOptionIndex(o, n),
          disabled: this.isOptionDisabled(t)
        }
      });
    },
    isOptionDisabled: function(t) {
      return this.optionDisabled ? Le(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Le(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Le(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(o) {
        return n.isOptionGroup(o);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && le(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, o = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && le(n.$refs.focusInput);
      };
      setTimeout(function() {
        o();
      }, 0);
    },
    onFocus: function(t) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", t));
    },
    onBlur: function(t) {
      var n = this;
      setTimeout(function() {
        var o, r;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", t), (o = (r = n.formField).onBlur) === null || o === void 0 || o.call(r, t);
      }, 100);
    },
    onKeyDown: function(t) {
      var n = this;
      if (this.disabled) {
        t.preventDefault();
        return;
      }
      if (to())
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
      var o = t.metaKey || t.ctrlKey;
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
          !o && no(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && le(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var o = this.searchOptions(t, n);
      !o && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && we(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? ze(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      le(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Jt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      le(n);
    },
    onOptionSelect: function(t, n) {
      var o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var r = this.getOptionValue(n);
        this.updateModel(t, r), o && this.hide(!0);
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
      eo.emit("overlay-click", {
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
        var o = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, o), !this.overlayVisible && this.show(), t.preventDefault();
      }
    },
    onArrowLeftKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var o = t.currentTarget;
        t.shiftKey ? o.setSelectionRange(0, t.target.selectionStart) : (o.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(t, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onEndKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var o = t.currentTarget;
        if (t.shiftKey)
          o.setSelectionRange(t.target.selectionStart, o.value.length);
        else {
          var r = o.value.length;
          o.setSelectionRange(r, r), this.focusedOptionIndex = -1;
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (le(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      Fe.set("overlay", t, this.$primevue.config.zIndex.overlay), nn(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && le(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && le(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Fe.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Jn(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = tn(this.$el) + "px", Qn(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var o = n.composedPath();
        t.overlayVisible && t.overlay && !o.includes(t.$el) && !o.includes(t.overlay) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var t = this;
      this.scrollHandler || (this.scrollHandler = new Xn(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Yn() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Je(n) && (this.labelClickListener = function() {
          le(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Je(t) && t.removeEventListener("click", this.labelClickListener);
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
      return Zn(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return we(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return qn(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Tt(this.visibleOptions, function(n) {
        return t.isValidOption(n);
      });
    },
    findNextOptionIndex: function(t) {
      var n = this, o = t < this.visibleOptions.length - 1 ? this.visibleOptions.slice(t + 1).findIndex(function(r) {
        return n.isValidOption(r);
      }) : -1;
      return o > -1 ? o + t + 1 : t;
    },
    findPrevOptionIndex: function(t) {
      var n = this, o = t > 0 ? Tt(this.visibleOptions.slice(0, t), function(r) {
        return n.isValidOption(r);
      }) : -1;
      return o > -1 ? o : t;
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
      var o = this;
      this.searchValue = (this.searchValue || "") + n;
      var r = -1, i = !1;
      return we(this.searchValue) && (r = this.visibleOptions.findIndex(function(f) {
        return o.isOptionExactMatched(f);
      }), r === -1 && (r = this.visibleOptions.findIndex(function(f) {
        return o.isOptionStartsWith(f);
      })), r !== -1 && (i = !0), r === -1 && this.focusedOptionIndex === -1 && (r = this.findFirstFocusedOptionIndex()), r !== -1 && this.changeFocusedOptionIndex(t, r)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        o.searchValue = "", o.searchTimeout = null;
      }, 500), i;
    },
    changeFocusedOptionIndex: function(t, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var o = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, r = on(t.list, 'li[id="'.concat(o, '"]'));
        r ? r.scrollIntoView && r.scrollIntoView({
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
      return (t || []).reduce(function(o, r, i) {
        o.push({
          optionGroup: r,
          group: !0,
          index: i
        });
        var f = n.getOptionGroupChildren(r);
        return f && f.forEach(function(l) {
          return o.push(l);
        }), o;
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
        var o = Gn.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var r = this.options || [], i = [];
          return r.forEach(function(f) {
            var l = t.getOptionGroupChildren(f), y = l.filter(function(v) {
              return o.includes(v);
            });
            y.length > 0 && i.push(Wt(Wt({}, f), {}, xe({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", vr(y))));
          }), this.flatOptions(i);
        }
        return o;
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
      return we(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return ye(xe({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ye(xe(xe({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ye(xe({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ye(xe({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: yt
  },
  components: {
    InputText: vn,
    VirtualScroller: gn,
    Portal: en,
    InputIcon: hn,
    IconField: fn,
    TimesIcon: kt,
    ChevronDownIcon: cn,
    SpinnerIcon: Qe,
    SearchIcon: pn,
    CheckIcon: un,
    BlankIcon: dn
  }
}, xr = ["id", "data-p"], Ir = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Sr = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Or = ["data-p"], $r = ["id"], Lr = ["id"], zr = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Fr(e, t, n, o, r, i) {
  var f = ce("SpinnerIcon"), l = ce("InputText"), y = ce("SearchIcon"), v = ce("InputIcon"), b = ce("IconField"), g = ce("CheckIcon"), k = ce("BlankIcon"), w = ce("VirtualScroller"), I = ce("Portal"), F = mt("ripple");
  return a(), u("div", C({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return i.onContainerClick && i.onContainerClick.apply(i, arguments);
    }),
    "data-p": i.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", C({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: i.editableInputValue,
    placeholder: e.placeholder,
    tabindex: e.disabled ? -1 : e.tabindex,
    disabled: e.disabled,
    autocomplete: "off",
    role: "combobox",
    "aria-label": e.ariaLabel,
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": r.overlayVisible,
    "aria-controls": r.overlayVisible ? e.$id + "_list" : void 0,
    "aria-activedescendant": r.focused ? i.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return i.onFocus && i.onFocus.apply(i, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return i.onBlur && i.onBlur.apply(i, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return i.onKeyDown && i.onKeyDown.apply(i, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return i.onEditableInput && i.onEditableInput.apply(i, arguments);
    }),
    "data-p": i.labelDataP
  }, e.ptm("label")), null, 16, Ir)) : (a(), u("span", C({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (i.label === "p-emptylabel" ? void 0 : i.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": r.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": r.focused ? i.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return i.onFocus && i.onFocus.apply(i, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return i.onBlur && i.onBlur.apply(i, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return i.onKeyDown && i.onKeyDown.apply(i, arguments);
    }),
    "data-p": i.labelDataP
  }, e.ptm("label")), [M(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var A;
    return [te($(i.label === "p-emptylabel" ? " " : (A = i.label) !== null && A !== void 0 ? A : "empty"), 1)];
  })], 16, Sr)), i.isClearIconVisible ? M(e.$slots, "clearicon", {
    key: 2,
    class: Q(e.cx("clearIcon")),
    clearCallback: i.onClearClick
  }, function() {
    return [(a(), q(Ke(e.clearIcon ? "i" : "TimesIcon"), C({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: i.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : O("", !0), m("div", C({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? M(e.$slots, "loadingicon", {
    key: 0,
    class: Q(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", C({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), q(f, C({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : M(e.$slots, "dropdownicon", {
    key: 1,
    class: Q(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), q(Ke(e.dropdownIcon ? "span" : "ChevronDownIcon"), C({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": i.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), R(I, {
    appendTo: e.appendTo
  }, {
    default: re(function() {
      return [R(Zt, C({
        name: "p-anchored-overlay",
        onEnter: i.onOverlayEnter,
        onAfterEnter: i.onOverlayAfterEnter,
        onLeave: i.onOverlayLeave,
        onAfterLeave: i.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: re(function() {
          return [r.overlayVisible ? (a(), u("div", C({
            key: 0,
            ref: i.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return i.onOverlayClick && i.onOverlayClick.apply(i, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return i.onOverlayKeyDown && i.onOverlayKeyDown.apply(i, arguments);
            }),
            "data-p": i.overlayDataP
          }, e.ptm("overlay")), [m("span", C({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return i.onFirstHiddenFocus && i.onFirstHiddenFocus.apply(i, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), M(e.$slots, "header", {
            value: e.d_value,
            options: i.visibleOptions
          }), e.filter ? (a(), u("div", C({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [R(b, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: re(function() {
              return [R(l, {
                ref: "filterInput",
                type: "text",
                value: r.filterValue,
                onVnodeMounted: i.onFilterUpdated,
                onVnodeUpdated: i.onFilterUpdated,
                class: Q(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": i.focusedOptionId,
                onKeydown: i.onFilterKeyDown,
                onBlur: i.onFilterBlur,
                onInput: i.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), R(v, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: re(function() {
                  return [M(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", C({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), q(y, En(C({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), m("span", C({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), $(i.filterResultMessageText), 17)], 16)) : O("", !0), m("div", C({
            class: e.cx("listContainer"),
            style: {
              "max-height": i.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [R(w, C({
            ref: i.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: i.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: i.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Vn({
            content: re(function(A) {
              var T = A.styleClass, B = A.contentRef, _ = A.items, L = A.getItemOptions, Z = A.contentStyle, U = A.itemSize;
              return [m("ul", C({
                ref: function(z) {
                  return i.listRef(z, B);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), T],
                style: Z,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(G, null, be(_, function(P, z) {
                return a(), u(G, {
                  key: i.getOptionRenderKey(P, i.getOptionIndex(z, L))
                }, [i.isOptionGroup(P) ? (a(), u("li", C({
                  key: 0,
                  id: e.$id + "_" + i.getOptionIndex(z, L),
                  style: {
                    height: U ? U + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [M(e.$slots, "optiongroup", {
                  option: P.optionGroup,
                  index: i.getOptionIndex(z, L)
                }, function() {
                  return [m("span", C({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), $(i.getOptionGroupLabel(P.optionGroup)), 17)];
                })], 16, Lr)) : he((a(), u("li", C({
                  key: 1,
                  id: e.$id + "_" + i.getOptionIndex(z, L),
                  class: e.cx("option", {
                    option: P,
                    focusedOption: i.getOptionIndex(z, L)
                  }),
                  style: {
                    height: U ? U + "px" : void 0
                  },
                  role: "option",
                  "aria-label": i.getOptionLabel(P),
                  "aria-selected": i.isSelected(P),
                  "aria-disabled": i.isOptionDisabled(P),
                  "aria-setsize": i.ariaSetSize,
                  "aria-posinset": i.getAriaPosInset(i.getOptionIndex(z, L)),
                  onMousedown: function(K) {
                    return i.onOptionSelect(K, P);
                  },
                  onMousemove: function(K) {
                    return i.onOptionMouseMove(K, i.getOptionIndex(z, L));
                  },
                  onClick: t[8] || (t[8] = Se(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && i.isSelected(P),
                  "data-p-focused": r.focusedOptionIndex === i.getOptionIndex(z, L),
                  "data-p-disabled": i.isOptionDisabled(P)
                }, {
                  ref_for: !0
                }, i.getPTItemOptions(P, L, z, "option")), [e.checkmark ? (a(), u(G, {
                  key: 0
                }, [i.isSelected(P) ? (a(), q(g, C({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), q(k, C({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : O("", !0), M(e.$slots, "option", {
                  option: P,
                  selected: i.isSelected(P),
                  index: i.getOptionIndex(z, L)
                }, function() {
                  return [m("span", C({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), $(i.getOptionLabel(P)), 17)];
                })], 16, zr)), [[F]])], 64);
              }), 128)), r.filterValue && (!_ || _ && _.length === 0) ? (a(), u("li", C({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [M(e.$slots, "emptyfilter", {}, function() {
                return [te($(i.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", C({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [M(e.$slots, "empty", {}, function() {
                return [te($(i.emptyMessageText), 1)];
              })], 16)) : O("", !0)], 16, $r)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: re(function(A) {
              var T = A.options;
              return [M(e.$slots, "loader", {
                options: T
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), M(e.$slots, "footer", {
            value: e.d_value,
            options: i.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", C({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), $(i.emptyMessageText), 17)) : O("", !0), m("span", C({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), $(i.selectedMessageText), 17), m("span", C({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return i.onLastHiddenFocus && i.onLastHiddenFocus.apply(i, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, Or)) : O("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, xr);
}
yn.render = Fr;
const Ar = ["data-field-key"], Pr = { class: "kx-field-lbl" }, Er = {
  key: 0,
  class: "kx-field-hint-inline"
}, Vr = ["checked", "disabled", "aria-label", "aria-invalid"], Tr = ["value", "rows", "placeholder", "aria-label", "aria-invalid", "spellcheck", "disabled"], Mr = {
  key: 3,
  class: "kx-pw-wrap"
}, Br = ["value", "type", "placeholder", "aria-label", "aria-invalid", "disabled"], Dr = ["disabled", "aria-label", "aria-pressed"], jr = ["value", "type", "inputmode", "placeholder", "aria-label", "aria-invalid", "disabled"], Kr = {
  key: 5,
  class: "kx-field-help"
}, Gt = /* @__PURE__ */ gt({
  __name: "CredentialFieldRow",
  props: {
    field: {},
    modelValue: { type: [String, Boolean] },
    disabled: { type: Boolean },
    required: { type: Boolean },
    invalid: { type: Boolean },
    revealed: { type: Boolean }
  },
  emits: ["update:modelValue", "toggle-reveal", "submit"],
  setup(e, { emit: t }) {
    const n = e, o = t, r = V(() => n.field.label || n.field.key), i = V(() => n.field.type === "textarea" || n.field.multiline === !0 || n.field.key === "ca"), f = V(() => n.field.key === "ca" || n.field.key.endsWith("_json") || n.field.key.endsWith("_pem")), l = V(() => typeof n.field.rows == "number" && n.field.rows > 0 ? n.field.rows : n.field.key === "ca" ? 5 : 4);
    function y(k) {
      return typeof k == "string" ? k : k.value ?? k.label ?? "";
    }
    const v = V(() => [
      { label: "Select…", value: "" },
      ...(n.field.options || []).map((k) => ({
        label: typeof k == "string" ? k : k.label || k.value || "",
        value: y(k)
      }))
    ]), b = V(() => n.field.type === "password" ? n.revealed ? "text" : "password" : n.field.type === "url" ? "url" : n.field.type === "email" ? "email" : "text"), g = V(() => n.field.type === "number" ? "numeric" : void 0);
    return (k, w) => (a(), u("label", {
      class: "kx-field",
      "data-field-key": e.field.key
    }, [
      m("span", Pr, [
        te($(r.value) + " ", 1),
        e.required ? (a(), u("span", Er, " — required")) : O("", !0)
      ]),
      e.field.type === "select" ? (a(), q(S(yn), {
        key: 0,
        class: Q(["kx-select", { "is-invalid": e.invalid }]),
        "model-value": e.modelValue,
        options: v.value,
        "option-label": "label",
        "option-value": "value",
        disabled: e.disabled,
        "aria-label": r.value,
        "aria-invalid": e.invalid || void 0,
        "onUpdate:modelValue": w[0] || (w[0] = (I) => o("update:modelValue", I ?? ""))
      }, null, 8, ["class", "model-value", "options", "disabled", "aria-label", "aria-invalid"])) : e.field.type === "checkbox" ? (a(), u("span", {
        key: 1,
        class: Q(["kx-check", { "is-invalid": e.invalid }])
      }, [
        m("input", {
          checked: !!e.modelValue,
          type: "checkbox",
          disabled: e.disabled,
          "aria-label": r.value,
          "aria-invalid": e.invalid || void 0,
          onChange: w[1] || (w[1] = (I) => o("update:modelValue", I.target.checked))
        }, null, 40, Vr),
        m("span", null, $(e.modelValue ? "Enabled" : "Disabled"), 1)
      ], 2)) : i.value ? (a(), u("textarea", {
        key: 2,
        value: typeof e.modelValue == "string" ? e.modelValue : "",
        class: Q(["kx-input kx-textarea", { "is-mono": f.value, "is-invalid": e.invalid }]),
        rows: l.value,
        placeholder: e.field.placeholder || "",
        "aria-label": r.value,
        "aria-invalid": e.invalid || void 0,
        spellcheck: f.value ? "false" : void 0,
        disabled: e.disabled,
        onInput: w[2] || (w[2] = (I) => o("update:modelValue", I.target.value))
      }, null, 42, Tr)) : e.field.type === "password" ? (a(), u("span", Mr, [
        m("input", {
          value: typeof e.modelValue == "string" ? e.modelValue : "",
          type: b.value,
          class: Q(["kx-input kx-pw-input", { "is-invalid": e.invalid }]),
          autocomplete: "new-password",
          placeholder: e.field.placeholder || "",
          "aria-label": r.value,
          "aria-invalid": e.invalid || void 0,
          disabled: e.disabled,
          onInput: w[3] || (w[3] = (I) => o("update:modelValue", I.target.value)),
          onKeydown: w[4] || (w[4] = Ye(Se((I) => o("submit"), ["prevent"]), ["enter"]))
        }, null, 42, Br),
        m("button", {
          type: "button",
          class: "kx-pw-toggle",
          disabled: e.disabled,
          "aria-label": e.revealed ? `Hide ${r.value}` : `Show ${r.value}`,
          "aria-pressed": e.revealed,
          onClick: w[5] || (w[5] = Se((I) => o("toggle-reveal"), ["prevent"]))
        }, [
          R(S(ie), {
            icon: e.revealed ? "tabler:eye-off" : "tabler:eye",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Dr)
      ])) : (a(), u("input", {
        key: 4,
        value: typeof e.modelValue == "string" ? e.modelValue : "",
        type: b.value,
        inputmode: g.value,
        class: Q(["kx-input", { "is-invalid": e.invalid }]),
        placeholder: e.field.placeholder || "",
        "aria-label": r.value,
        "aria-invalid": e.invalid || void 0,
        disabled: e.disabled,
        onInput: w[6] || (w[6] = (I) => o("update:modelValue", I.target.value)),
        onKeydown: w[7] || (w[7] = Ye(Se((I) => o("submit"), ["prevent"]), ["enter"]))
      }, null, 42, jr)),
      e.field.help ? (a(), u("span", Kr, $(e.field.help), 1)) : O("", !0)
    ], 8, Ar));
  }
}), Hr = { class: "kx-cred-section-head" }, Rr = {
  key: 0,
  class: "kx-cred-state",
  role: "status"
}, _r = {
  key: 1,
  class: "kx-err inline",
  role: "alert"
}, Ur = {
  key: 2,
  class: "kx-cred-empty"
}, Nr = {
  key: 3,
  class: "kx-cred-list"
}, Wr = ["data-secret-key"], Gr = { class: "kx-cred-head" }, qr = { class: "kx-cred-meta" }, Zr = { class: "kx-cred-title kx-cut" }, Yr = { class: "kx-cred-actions" }, Xr = ["disabled", "aria-label", "onClick"], Jr = ["disabled", "aria-label", "onClick"], Qr = ["disabled", "aria-label", "onClick"], ea = {
  key: 0,
  class: "kx-field-help kx-cred-help"
}, ta = {
  key: 0,
  class: "kx-cred-key"
}, na = { key: 1 }, oa = {
  key: 1,
  class: "kx-cred-input-wrap"
}, ia = { class: "kx-pw-wrap" }, ra = ["onUpdate:modelValue", "type", "placeholder", "aria-label", "disabled"], aa = ["disabled", "aria-label", "aria-pressed", "onClick"], la = {
  key: 0,
  class: "kx-field-help"
}, sa = {
  key: 2,
  class: "kx-cred-clear-note"
}, da = {
  key: 4,
  class: "kx-err inline",
  role: "alert"
}, ua = {
  key: 5,
  class: "kx-cred-saved",
  role: "status"
}, ca = {
  key: 6,
  class: "kx-cred-foot"
}, qt = /* @__PURE__ */ gt({
  __name: "ConnectionCredentialsPanel",
  props: {
    componentId: {},
    schemaFields: { default: () => [] },
    disabled: { type: Boolean, default: !1 },
    standalone: { type: Boolean, default: !1 },
    hideWhenEmpty: { type: Boolean, default: !1 }
  },
  emits: ["saved", "change"],
  setup(e, { expose: t, emit: n }) {
    const o = e, r = n, i = j([]), f = j(0), l = j(!0), y = j(!1), v = j(""), b = j(""), g = j(""), k = j(null), w = V(() => o.disabled || y.value), I = V(() => i.value.some((c) => c.mode !== "keep")), F = V(() => i.value.filter((c) => c.mode !== "keep").length), A = V(() => i.value.filter((c) => c.set).length), T = V(() => i.value.length ? F.value > 0 ? `${F.value} pending ${F.value === 1 ? "change" : "changes"}` : `${A.value} of ${i.value.length} configured` : ""), B = V(() => !o.hideWhenEmpty || l.value || !!v.value || i.value.length > 0);
    function _() {
      r("change", {
        changed: I.value,
        loading: l.value,
        hasError: !!v.value,
        count: i.value.length
      });
    }
    function L(c) {
      const h = (c.split(".").pop() || c).replace(/[_-]+/g, " ").trim();
      return h ? h.charAt(0).toUpperCase() + h.slice(1) : c;
    }
    function Z(c) {
      const x = c.join(".");
      return o.schemaFields.find((h) => h.key === x);
    }
    function U(c, x) {
      let h = c;
      for (const D of x) {
        if (!h || typeof h != "object" || Array.isArray(h))
          throw new Error("Credential presence is unavailable");
        h = h[D];
      }
      if (!h || typeof h != "object" || Array.isArray(h) || typeof h.set != "boolean")
        throw new Error("Credential presence is unavailable");
      return h.set;
    }
    function P() {
      for (const c of i.value)
        c.value = "", c.revealed = !1;
    }
    async function z() {
      l.value = !0, v.value = "", b.value = "", g.value = "";
      try {
        const x = (await Ae.get(`/api/v1/connections/${encodeURIComponent(o.componentId)}`)).data;
        if (!x?.success || !Number.isInteger(x.context_revision) || !Array.isArray(x.secret_fields))
          throw new Error("Credential presence is unavailable");
        i.value = x.secret_fields.map((h) => {
          if (!h || h.type !== "string" || !Array.isArray(h.path) || !h.path.length || h.path.some((ee) => typeof ee != "string" || !ee))
            throw new Error("Credential presence is unavailable");
          const D = h.path.join("."), N = Z(h.path);
          return {
            key: D,
            path: h.path,
            label: N?.label || L(D),
            help: N?.help || "",
            set: U(x.secrets, h.path),
            mode: "keep",
            value: "",
            revealed: !1
          };
        }), f.value = x.context_revision;
      } catch (c) {
        i.value = [], v.value = Pe(c);
      } finally {
        l.value = !1, _();
      }
    }
    function X(c) {
      c.mode = "replace", c.value = "", c.revealed = !1, b.value = "", g.value = "", _(), Xe(() => {
        k.value?.querySelector(`[data-secret-key="${c.key}"] input`)?.focus();
      });
    }
    function K(c) {
      c.mode = "clear", c.value = "", c.revealed = !1, b.value = "", g.value = "", _();
    }
    function H(c) {
      c.mode = "keep", c.value = "", c.revealed = !1, b.value = "", g.value = "", _();
    }
    function Y() {
      for (const c of i.value)
        if (c.mode === "replace" && !c.value)
          return Xe(() => {
            k.value?.querySelector(`[data-secret-key="${c.key}"] input`)?.focus();
          }), `Enter a replacement for ${c.label} or keep the current value.`;
      return "";
    }
    function ae() {
      return i.value.filter((c) => c.mode !== "keep").map((c) => c.mode === "clear" ? { path: c.path, clear: !0 } : { path: c.path, value: c.value });
    }
    function ne() {
      P();
      for (const c of i.value)
        c.mode === "replace" ? c.set = !0 : c.mode === "clear" && (c.set = !1), c.mode = "keep";
      _();
    }
    async function J() {
      if (y.value || !I.value) return;
      b.value = "", g.value = "";
      const c = Y();
      if (c) {
        b.value = c;
        return;
      }
      y.value = !0;
      try {
        const { data: x } = await Ae.put(`/api/v1/connections/${encodeURIComponent(o.componentId)}`, {
          secrets: ae(),
          expected_revision: f.value
        });
        if (!x?.success) throw new Error("Credential update failed");
        ne(), await z(), g.value = "Credentials updated.", r("saved");
      } catch (x) {
        b.value = Pe(x);
      } finally {
        y.value = !1;
      }
    }
    function se(c) {
      return c.mode === "replace" ? c.set ? "Replacing" : "Setting" : c.mode === "clear" ? "Will be cleared" : c.set ? "Configured" : "Not set";
    }
    function ve(c) {
      return c.mode === "replace" ? "is-primary" : c.mode === "clear" ? "is-danger" : c.set ? "is-success" : "is-muted";
    }
    return Yt(z), Tn(P), t({
      changed: I,
      loading: l,
      loadError: v,
      revision: f,
      validate: Y,
      buildChanges: ae,
      forget: P,
      resetAfterSave: ne,
      reload: z
    }), (c, x) => B.value ? (a(), u("section", {
      key: 0,
      ref_key: "hostEl",
      ref: k,
      class: "kx-cred-section",
      "aria-label": "Encrypted credentials"
    }, [
      m("div", Hr, [
        x[1] || (x[1] = m("div", { class: "kx-field-section-lbl" }, "Credentials", -1)),
        !l.value && !v.value && T.value ? (a(), u("span", {
          key: 0,
          class: Q(["kx-cred-summary", F.value > 0 && "is-pending"])
        }, $(T.value), 3)) : O("", !0)
      ]),
      l.value ? (a(), u("div", Rr, [
        R(S(ie), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        x[2] || (x[2] = m("span", null, "Loading credential status…", -1))
      ])) : v.value ? (a(), u("div", _r, $(v.value), 1)) : i.value.length ? (a(), u("div", Nr, [
        (a(!0), u(G, null, be(i.value, (h) => (a(), u("div", {
          key: h.key,
          class: Q(["kx-cred-card", [`is-${h.mode}`]]),
          "data-secret-key": h.key
        }, [
          m("div", Gr, [
            m("div", qr, [
              m("span", Zr, $(h.label), 1),
              m("span", {
                class: Q(["kx-cred-pill", ve(h)])
              }, $(se(h)), 3)
            ]),
            m("div", Yr, [
              h.mode === "keep" ? (a(), u(G, { key: 0 }, [
                m("button", {
                  type: "button",
                  class: "kx-cred-btn",
                  disabled: w.value,
                  "aria-label": `${h.set ? "Replace" : "Set"} ${h.label}`,
                  onClick: (D) => X(h)
                }, [
                  R(S(ie), {
                    icon: "tabler:pencil",
                    "aria-hidden": "true"
                  }),
                  m("span", null, $(h.set ? "Replace" : "Set"), 1)
                ], 8, Xr),
                h.set ? (a(), u("button", {
                  key: 0,
                  type: "button",
                  class: "kx-cred-btn is-danger",
                  disabled: w.value,
                  "aria-label": `Clear ${h.label}`,
                  onClick: (D) => K(h)
                }, [
                  R(S(ie), {
                    icon: "tabler:trash",
                    "aria-hidden": "true"
                  }),
                  x[3] || (x[3] = m("span", null, "Clear", -1))
                ], 8, Jr)) : O("", !0)
              ], 64)) : (a(), u("button", {
                key: 1,
                type: "button",
                class: "kx-cred-btn",
                disabled: w.value,
                "aria-label": `Keep current ${h.label}`,
                onClick: (D) => H(h)
              }, [
                R(S(ie), {
                  icon: "tabler:arrow-back-up",
                  "aria-hidden": "true"
                }),
                x[4] || (x[4] = m("span", null, "Keep current", -1))
              ], 8, Qr))
            ])
          ]),
          (h.help || h.label.toLowerCase() !== h.key.toLowerCase()) && h.mode === "keep" ? (a(), u("p", ea, [
            h.label.toLowerCase() !== h.key.toLowerCase() ? (a(), u("code", ta, $(h.key), 1)) : O("", !0),
            h.help ? (a(), u("span", na, $(h.help), 1)) : O("", !0)
          ])) : O("", !0),
          h.mode === "replace" ? (a(), u("div", oa, [
            m("span", ia, [
              he(m("input", {
                "onUpdate:modelValue": (D) => h.value = D,
                type: h.revealed ? "text" : "password",
                autocomplete: "new-password",
                class: "kx-input kx-pw-input",
                placeholder: `Enter new ${h.label.toLowerCase()}`,
                "aria-label": `Replace ${h.key}`,
                disabled: w.value,
                onInput: x[0] || (x[0] = (D) => {
                  b.value = "", _();
                })
              }, null, 40, ra), [
                [Mn, h.value]
              ]),
              m("button", {
                type: "button",
                class: "kx-pw-toggle",
                disabled: w.value,
                "aria-label": h.revealed ? `Hide ${h.label}` : `Show ${h.label}`,
                "aria-pressed": h.revealed,
                onClick: Se((D) => h.revealed = !h.revealed, ["prevent"])
              }, [
                R(S(ie), {
                  icon: h.revealed ? "tabler:eye-off" : "tabler:eye",
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ], 8, aa)
            ]),
            h.help ? (a(), u("p", la, $(h.help), 1)) : O("", !0)
          ])) : h.mode === "clear" ? (a(), u("p", sa, " This stored value will be removed when you save. ")) : O("", !0)
        ], 10, Wr))), 128))
      ])) : (a(), u("p", Ur, " This connection does not store encrypted credentials. ")),
      b.value ? (a(), u("div", da, $(b.value), 1)) : O("", !0),
      g.value ? (a(), u("p", ua, $(g.value), 1)) : O("", !0),
      e.standalone && !l.value && !v.value && i.value.length ? (a(), u("div", ca, [
        R(S(Ie), {
          "data-action": "save-secrets",
          size: "small",
          loading: y.value,
          disabled: w.value || !I.value,
          label: y.value ? "Saving…" : "Save credentials",
          onClick: J
        }, null, 8, ["loading", "disabled", "label"])
      ])) : O("", !0)
    ], 512)) : O("", !0);
  }
}), pa = { class: "kx-modal-head-icon" }, fa = { class: "kx-modal-head-text" }, ha = { class: "kx-modal-head-title kx-cut" }, ba = { class: "kx-modal-head-sub" }, va = {
  key: 0,
  class: "kx-edit-body"
}, ma = { class: "kx-field" }, ga = ["disabled", "onKeydown"], ya = {
  key: 0,
  class: "kx-err inline",
  role: "alert"
}, ka = {
  key: 0,
  class: "kx-2p-l"
}, wa = { class: "kx-2p-l-top" }, Ca = {
  class: "kx-cat-search",
  role: "search"
}, xa = { class: "kx-2p-l-list" }, Ia = {
  key: 0,
  class: "kx-cat-empty"
}, Sa = { class: "kx-cat-grp-lbl" }, Oa = { class: "kx-cat" }, $a = ["data-provider-key", "disabled", "onClick"], La = { class: "kx-cat-ico" }, za = { class: "kx-cat-text" }, Fa = { class: "kx-cat-name" }, Aa = { class: "kx-cat-desc" }, Pa = { class: "kx-2p-r" }, Ea = { class: "kx-2p-r-head" }, Va = { class: "kx-2p-r-body" }, Ta = {
  key: 0,
  class: "kx-cfg-empty"
}, Ma = {
  key: 1,
  class: "kx-engine-stack"
}, Ba = { class: "kx-engine-wrap" }, Da = {
  key: 0,
  class: "kx-cfg-state kx-engine-state",
  role: "status"
}, ja = {
  key: 1,
  class: "kx-engine-error",
  role: "alert"
}, Ka = { class: "kx-2p-r-note" }, Ha = { class: "kx-field" }, Ra = ["disabled"], _a = {
  key: 0,
  class: "kx-field-section-lbl"
}, Ua = {
  key: 0,
  class: "kx-adv"
}, Na = ["aria-expanded"], Wa = { class: "kx-adv-meta" }, Ga = {
  key: 0,
  class: "kx-adv-badge"
}, qa = {
  key: 0,
  class: "kx-field-section-lbl"
}, Za = {
  key: 1,
  class: "kx-field"
}, Ya = { class: "kx-field-lbl kx-scopes-label" }, Xa = {
  key: 0,
  class: "kx-field-hint-inline"
}, Ja = ["checked", "disabled", "onChange"], Qa = { class: "kx-scope-txt" }, el = { class: "kx-scope-nm" }, tl = {
  key: 0,
  class: "kx-scope-desc"
}, nl = {
  key: 1,
  class: "kx-field-hint-inline kx-scopes-always"
}, ol = {
  key: 1,
  class: "kx-2p-r-state"
}, il = {
  key: 0,
  class: "kx-cfg-state warn"
}, rl = {
  key: 1,
  class: "kx-cfg-state"
}, al = {
  key: 2,
  class: "kx-err inline"
}, fl = /* @__PURE__ */ gt({
  __name: "ConnectionPicker",
  props: {
    providers: {},
    provider: {},
    reauth: {},
    editing: {}
  },
  emits: ["close", "connected"],
  setup(e, { emit: t }) {
    io();
    const n = {
      header: { class: "kx-modal-head" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-modal-foot" }
    }, o = e, r = t, i = j(!0), f = j(""), l = j(null), y = j(null);
    let v = null, b = 0;
    const g = j(!1), k = j(""), w = j(""), I = j(/* @__PURE__ */ new Set()), F = j({}), A = j({}), T = j(!1), B = j(/* @__PURE__ */ new Set()), _ = j(null), L = j(null), Z = j(null), U = j(null), P = j({ changed: !1, loading: !1, hasError: !1, count: 0 }), z = j(!1), X = `kx-adv-panel-${Math.random().toString(36).slice(2, 9)}`, K = V(() => !!o.editing), H = V(() => !!o.reauth), Y = V(() => K.value || H.value), ae = V(() => !K.value && !!(l.value && l.value.create_ui_id)), ne = V(() => !K.value && !!(l.value?.credential_schema && !l.value?.oauth_provider)), J = V(() => l.value?.credential_schema?.fields ?? []), se = V(() => K.value && w.value.trim() !== (o.editing?.name || "").trim()), ve = V(() => !K.value || z.value || P.value.loading ? !1 : se.value && w.value.trim().length > 0 || P.value.changed);
    function c(d) {
      return d.type === "checkbox" ? typeof d.default == "boolean" ? d.default : !1 : d.default === void 0 || d.default === null ? "" : String(d.default);
    }
    function x(d) {
      if (!d) return !0;
      const s = d.key || d.field;
      return s ? F.value[s] === d.equals : !1;
    }
    function h(d) {
      return x(d.visible_if);
    }
    function D(d) {
      return d.required === !0 || (d.required_if ? x(d.required_if) : !1);
    }
    function N(d) {
      const s = [];
      for (const p of d) {
        const W = (p.section ?? "").trim(), E = s[s.length - 1];
        E && E.name === W ? E.fields.push(p) : s.push({ name: W, fields: [p] });
      }
      return s;
    }
    const ee = V(() => J.value.filter(h)), me = V(() => ee.value.filter((d) => !d.advanced)), Ee = V(() => ee.value.filter((d) => !!d.advanced)), kn = V(() => N(me.value)), wn = V(() => N(Ee.value)), wt = V(
      () => Ee.value.filter((d) => F.value[d.key] !== c(d)).length
    ), pe = (d) => d.provider ?? "", de = (d) => d.title ?? d.name ?? d.oauth_provider ?? "Provider", et = (d) => d.icon || "tabler:plug", Ve = V(() => (l.value?.available_scopes ?? []).filter((d) => !Ot(l.value, d.scope))), tt = V(() => {
      const d = (l.value?.available_scopes ?? []).filter((W) => Ot(l.value, W.scope));
      if (d.some((W) => !W.name || W.name === W.scope)) return "";
      const s = [...new Set(d.map((W) => W.name.toLowerCase()))], p = s.pop();
      return s.length ? `${s.join(", ")}, and ${p}` : p ?? "";
    }), Cn = V(() => Ve.value.filter((d) => I.value.has(d.scope)).length), xn = V(() => o.editing && o.editing.icon || (l.value ? et(l.value) : "tabler:plug-connected")), Ct = V(() => o.editing ? `Edit ${o.editing.name || (l.value ? de(l.value) : "Connection")}` : l.value ? `${H.value ? "Reconnect" : "Connect"} ${de(l.value)}` : "Connect an app"), In = V(() => o.editing ? `${l.value ? de(l.value) : o.editing.provider || "Connection"} · Update name or stored credentials.` : l.value ? l.value.description || "Configure and connect this service." : "Pick a service — your agents and automations can then use it.");
    function xt(d) {
      return (d.group ?? "").trim() || "Other";
    }
    const It = V(() => {
      const d = f.value.trim().toLowerCase();
      return d ? o.providers.filter((s) => de(s).toLowerCase().includes(d) || (s.description ?? "").toLowerCase().includes(d) || pe(s).toLowerCase().includes(d) || xt(s).toLowerCase().includes(d)) : o.providers;
    }), Sn = V(() => {
      const d = /* @__PURE__ */ new Map();
      for (const s of It.value) {
        const p = xt(s);
        d.has(p) || d.set(p, []), d.get(p).push(s);
      }
      for (const s of d.values()) s.sort((p, W) => de(p).localeCompare(de(W)));
      return [...d.entries()].sort(([s], [p]) => s === "Other" ? 1 : p === "Other" ? -1 : s.localeCompare(p));
    });
    function St(d) {
      if (oe.value || l.value && pe(l.value) === pe(d)) return;
      zt(), ot(), l.value = d, w.value = "My " + de(d);
      const s = o.reauth ? o.reauth.scopes ?? [] : (d.available_scopes ?? []).filter((p) => p.preselected).map((p) => p.scope);
      I.value = /* @__PURE__ */ new Set([...d.default_scopes ?? [], ...s]), F.value = {};
      for (const p of d.credential_schema?.fields ?? [])
        F.value[p.key] = c(p);
      A.value = {}, T.value = !1, B.value = /* @__PURE__ */ new Set(), fe.value = "", nt.value = "";
    }
    function On() {
      zt(), ot(), l.value = null, A.value = {}, T.value = !1, B.value = /* @__PURE__ */ new Set(), fe.value = "";
    }
    function Ot(d, s) {
      return (d.default_scopes ?? []).includes(s);
    }
    function $n(d) {
      const s = new Set(I.value);
      s.has(d) ? s.delete(d) : s.add(d), I.value = s;
    }
    function $t(d, s) {
      if (F.value[d] = s, B.value.has(d)) {
        const p = new Set(B.value);
        p.delete(d), B.value = p;
      }
    }
    function Lt(d) {
      A.value[d] = !A.value[d];
    }
    function Ln() {
      const d = {};
      for (const s of J.value) {
        const p = F.value[s.key];
        s.type === "checkbox" ? d[s.key] = !!p : d[s.key] = p == null ? "" : String(p).trim();
      }
      return d;
    }
    function zn(d) {
      Xe(() => {
        const s = `[data-field-key="${d}"] input, [data-field-key="${d}"] textarea, [data-field-key="${d}"] select`;
        Z.value?.querySelector(s)?.focus();
      });
    }
    function Fn() {
      for (const d of ee.value) {
        const s = F.value[d.key], p = s === void 0 || s === !1 || typeof s == "string" && s.trim() === "";
        if (D(d) && p)
          return B.value = /* @__PURE__ */ new Set([d.key]), d.advanced && (T.value = !0), zn(d.key), `${d.label || d.key} is required`;
      }
      return B.value = /* @__PURE__ */ new Set(), "";
    }
    const An = bi({
      provider: l,
      reauth: () => o.reauth,
      open: i,
      connName: w,
      selectedScopes: I,
      isCredentialProvider: ne,
      key: pe,
      label: de,
      credentialPrivateContext: Ln,
      credentialValidationError: Fn,
      emitConnected: () => r("connected")
    }), {
      connecting: oe,
      connectError: fe,
      pendingAuthUrl: nt,
      resetOAuthAttempt: zt,
      doConnect: Te,
      openBlockedPopup: Ft,
      dispose: Pn
    } = An;
    async function At() {
      const d = l.value;
      if (!d || !d.create_ui_id || !y.value) return;
      const s = ++b;
      g.value = !0, k.value = "";
      try {
        if (await oo(d.create_ui_id, { timeoutMs: 8e3 }), s !== b || l.value !== d || !y.value) return;
        const p = document.createElement(d.create_ui_id);
        p.setAttribute("provider-id", pe(d)), o.reauth && p.setAttribute("component-id", o.reauth.componentId), p.addEventListener("connection-saved", Ze), p.addEventListener("oauth-result", Ze), y.value.replaceChildren(p), v = p;
      } catch (p) {
        s === b && (k.value = "Failed to load setup UI: " + Pe(p));
      } finally {
        s === b && (g.value = !1);
      }
    }
    function Ze(d) {
      const s = d.detail;
      if (s && s.success === !1) {
        fe.value = s.error || "Setup failed";
        return;
      }
      r("connected"), i.value = !1;
    }
    function ot() {
      b++, g.value = !1, k.value = "", v && (v.removeEventListener("connection-saved", Ze), v.removeEventListener("oauth-result", Ze), v.remove(), v = null);
    }
    async function Pt() {
      if (!o.editing || z.value) return;
      fe.value = "";
      const d = w.value.trim();
      if (!d) {
        fe.value = "Connection name is required.", L.value?.focus();
        return;
      }
      const s = U.value?.validate() || "";
      if (s) {
        fe.value = s;
        return;
      }
      const p = {};
      se.value && (p.name = d);
      const W = U.value?.buildChanges() ?? [];
      if (W.length > 0 && (p.secrets = W, p.expected_revision = U.value?.revision ?? 0), !!Object.keys(p).length) {
        z.value = !0;
        try {
          const { data: E } = await Ae.put(`/api/v1/connections/${encodeURIComponent(o.editing.component_id)}`, p);
          if (!E?.success) throw new Error(E?.error || "Failed to save connection");
          U.value?.resetAfterSave(), r("connected"), i.value = !1;
        } catch (E) {
          fe.value = Pe(E);
        } finally {
          z.value = !1;
        }
      }
    }
    function it() {
      Xe(() => {
        if (K.value) {
          L.value?.focus();
          return;
        }
        if (!l.value) {
          _.value?.focus();
          return;
        }
        if (ae.value) {
          At();
          return;
        }
        L.value?.focus();
      });
    }
    return Yt(() => {
      if (o.editing) {
        const s = o.editing.provider ? o.providers.find((p) => pe(p) === o.editing.provider) : void 0;
        s && (l.value = s), w.value = o.editing.name || (s ? de(s) : ""), it();
        return;
      }
      let d = !1;
      if (o.provider) {
        const s = o.providers.find((p) => pe(p) === o.provider);
        s && (d = !0, St(s), o.reauth?.name && (w.value = o.reauth.name));
      }
      d || it();
    }), Et(l, it), Bn(() => {
      Pn(), ot();
    }), Et(i, (d) => {
      d || r("close");
    }), (d, s) => (a(), q(S(sn), {
      visible: i.value,
      "onUpdate:visible": s[9] || (s[9] = (p) => i.value = p),
      modal: !0,
      "dismissable-mask": !0,
      "close-on-escape": !S(oe) && !z.value,
      closable: !S(oe) && !z.value,
      class: Q(["kx-modal", Y.value ? "kx-modal-single" : "kx-modal-2p"]),
      pt: n,
      "aria-label": Ct.value
    }, {
      header: re(() => [
        m("span", pa, [
          R(S(ie), {
            icon: xn.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        m("span", fa, [
          he((a(), u("span", ha, [
            te($(Ct.value), 1)
          ])), [
            [S(lt)]
          ]),
          he((a(), u("span", ba, [
            te($(In.value), 1)
          ])), [
            [S(lt)]
          ])
        ])
      ]),
      footer: re(() => [
        R(S(Ie), {
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: S(oe) || z.value,
          onClick: s[8] || (s[8] = (p) => i.value = !1)
        }, null, 8, ["disabled"]),
        K.value ? (a(), q(S(Ie), {
          key: 0,
          "data-action": "save-connection",
          loading: z.value,
          disabled: !ve.value,
          label: z.value ? "Saving…" : "Save changes",
          onClick: Pt
        }, null, 8, ["loading", "disabled", "label"])) : l.value && !ae.value ? (a(), q(S(Ie), {
          key: 1,
          "data-connect": "",
          loading: S(oe),
          disabled: S(oe),
          label: S(oe) ? ne.value ? "Checking…" : "Waiting…" : l.value.credential_schema?.submit_label || (H.value ? "Reconnect" : "Connect"),
          onClick: S(Te)
        }, {
          icon: re(() => [
            R(S(ie), {
              icon: "tabler:plug-connected",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }, 8, ["loading", "disabled", "label", "onClick"])) : O("", !0)
      ]),
      default: re(() => [
        K.value && e.editing ? (a(), u("div", va, [
          m("div", {
            ref_key: "formEl",
            ref: Z,
            class: "kx-form"
          }, [
            m("label", ma, [
              s[10] || (s[10] = m("span", { class: "kx-field-lbl" }, "Connection name", -1)),
              he(m("input", {
                ref_key: "nameInput",
                ref: L,
                "onUpdate:modelValue": s[0] || (s[0] = (p) => w.value = p),
                type: "text",
                class: "kx-input",
                "aria-label": "Connection name",
                disabled: z.value,
                onKeydown: Ye(Se(Pt, ["prevent"]), ["enter"])
              }, null, 40, ga), [
                [rt, w.value]
              ])
            ]),
            R(qt, {
              ref_key: "credPanel",
              ref: U,
              "component-id": e.editing.component_id,
              "schema-fields": J.value,
              disabled: z.value,
              onChange: s[1] || (s[1] = (p) => P.value = p)
            }, null, 8, ["component-id", "schema-fields", "disabled"]),
            S(fe) ? (a(), u("div", ya, $(S(fe)), 1)) : O("", !0)
          ], 512)
        ])) : (a(), u("div", {
          key: 1,
          class: Q(["kx-2p", [l.value && "picked", Y.value && "is-single"]])
        }, [
          Y.value ? O("", !0) : (a(), u("div", ka, [
            m("div", wa, [
              m("div", Ca, [
                R(S(ie), {
                  icon: "tabler:search",
                  "aria-hidden": "true"
                }),
                he(m("input", {
                  ref_key: "searchInput",
                  ref: _,
                  "onUpdate:modelValue": s[2] || (s[2] = (p) => f.value = p),
                  type: "text",
                  placeholder: "Search apps…",
                  "aria-label": "Search apps"
                }, null, 512), [
                  [rt, f.value]
                ])
              ])
            ]),
            m("div", xa, [
              It.value.length ? O("", !0) : (a(), u("div", Ia, $(f.value ? `No apps match “${f.value}”` : "No providers available. Install a provider module to add one."), 1)),
              (a(!0), u(G, null, be(Sn.value, ([p, W]) => (a(), u(G, { key: p }, [
                m("div", Sa, $(p), 1),
                m("div", Oa, [
                  (a(!0), u(G, null, be(W, (E) => (a(), u("button", {
                    key: pe(E),
                    type: "button",
                    "data-provider-key": pe(E),
                    class: Q(["kx-cat-card", { sel: l.value && pe(l.value) === pe(E) }]),
                    disabled: S(oe),
                    onClick: ($e) => St(E)
                  }, [
                    m("span", La, [
                      R(S(ie), {
                        icon: et(E),
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    m("span", za, [
                      m("span", Fa, $(de(E)), 1),
                      he((a(), u("span", Aa, [
                        te($(E.description || `Set up ${de(E)}`), 1)
                      ])), [
                        [S(lt)]
                      ])
                    ]),
                    l.value && pe(l.value) === pe(E) ? (a(), q(S(ie), {
                      key: 0,
                      icon: "tabler:check",
                      class: "kx-cat-check",
                      "aria-hidden": "true"
                    })) : O("", !0)
                  ], 10, $a))), 128))
                ])
              ], 64))), 128))
            ])
          ])),
          m("div", Pa, [
            l.value && !H.value ? (a(), q(S(Ie), {
              key: 0,
              class: "kx-2p-back",
              label: "Choose another app",
              severity: "secondary",
              text: "",
              size: "small",
              disabled: S(oe),
              onClick: On
            }, {
              icon: re(() => [
                R(S(ie), {
                  icon: "tabler:arrow-left",
                  "aria-hidden": "true"
                })
              ]),
              _: 1
            }, 8, ["disabled"])) : O("", !0),
            m("div", Ea, $(l.value ? "Configure" : ""), 1),
            m("div", Va, [
              l.value ? ae.value ? (a(), u("div", Ma, [
                m("div", Ba, [
                  m("div", {
                    ref_key: "customHost",
                    ref: y,
                    class: "kx-engine-host"
                  }, null, 512),
                  g.value ? (a(), u("div", Da, [
                    R(S(ie), {
                      icon: "tabler:loader-2",
                      class: "spin",
                      "aria-hidden": "true"
                    }),
                    s[12] || (s[12] = te(" Loading setup… ", -1))
                  ])) : k.value ? (a(), u("div", ja, [
                    m("span", null, $(k.value), 1),
                    m("button", {
                      type: "button",
                      onClick: At
                    }, "Retry")
                  ])) : O("", !0)
                ]),
                H.value && e.reauth?.componentId ? (a(), q(qt, {
                  key: 0,
                  "component-id": e.reauth.componentId,
                  "schema-fields": J.value,
                  standalone: !0,
                  "hide-when-empty": !0,
                  onSaved: s[3] || (s[3] = (p) => r("connected"))
                }, null, 8, ["component-id", "schema-fields"])) : O("", !0)
              ])) : (a(), u("div", {
                key: 2,
                ref_key: "formEl",
                ref: Z,
                class: "kx-form"
              }, [
                m("p", Ka, [
                  ne.value ? (a(), u(G, { key: 0 }, [
                    s[13] || (s[13] = te("Enter credentials for ", -1)),
                    m("strong", null, $(de(l.value)), 1),
                    s[14] || (s[14] = te(". The connection is checked before it is saved.", -1))
                  ], 64)) : H.value ? (a(), u(G, { key: 1 }, [
                    s[15] || (s[15] = te("Re-authorizing ", -1)),
                    m("strong", null, $(de(l.value)), 1),
                    s[16] || (s[16] = te(" — adjust the permissions below and reconnect to update this connection.", -1))
                  ], 64)) : (a(), u(G, { key: 2 }, [
                    s[17] || (s[17] = te("A popup opens for ", -1)),
                    m("strong", null, $(de(l.value)), 1),
                    s[18] || (s[18] = te(" authorization. Choose what to grant, then connect.", -1))
                  ], 64))
                ]),
                m("label", Ha, [
                  s[19] || (s[19] = m("span", { class: "kx-field-lbl" }, "Connection name", -1)),
                  he(m("input", {
                    ref_key: "nameInput",
                    ref: L,
                    "onUpdate:modelValue": s[4] || (s[4] = (p) => w.value = p),
                    type: "text",
                    class: "kx-input",
                    "aria-label": "Connection name",
                    disabled: S(oe),
                    onKeydown: s[5] || (s[5] = Ye(Se(
                      //@ts-ignore
                      (...p) => S(Te) && S(Te)(...p),
                      ["prevent"]
                    ), ["enter"]))
                  }, null, 40, Ra), [
                    [rt, w.value]
                  ])
                ]),
                (a(!0), u(G, null, be(kn.value, (p, W) => (a(), u(G, {
                  key: `p-${W}-${p.name}`
                }, [
                  p.name ? (a(), u("div", _a, $(p.name), 1)) : O("", !0),
                  (a(!0), u(G, null, be(p.fields, (E) => (a(), q(Gt, {
                    key: E.key,
                    field: E,
                    "model-value": F.value[E.key],
                    disabled: S(oe),
                    required: D(E),
                    invalid: B.value.has(E.key),
                    revealed: !!A.value[E.key],
                    "onUpdate:modelValue": ($e) => $t(E.key, $e),
                    onToggleReveal: ($e) => Lt(E.key),
                    onSubmit: S(Te)
                  }, null, 8, ["field", "model-value", "disabled", "required", "invalid", "revealed", "onUpdate:modelValue", "onToggleReveal", "onSubmit"]))), 128))
                ], 64))), 128)),
                Ee.value.length ? (a(), u("div", Ua, [
                  m("button", {
                    type: "button",
                    class: "kx-adv-toggle",
                    "aria-expanded": T.value,
                    "aria-controls": X,
                    onClick: s[6] || (s[6] = (p) => T.value = !T.value)
                  }, [
                    R(S(ie), {
                      icon: T.value ? "tabler:chevron-down" : "tabler:chevron-right",
                      class: "kx-adv-chev",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    s[20] || (s[20] = m("span", { class: "kx-adv-title" }, "Advanced settings", -1)),
                    m("span", Wa, $(Ee.value.length) + " " + $(Ee.value.length === 1 ? "option" : "options"), 1),
                    wt.value ? (a(), u("span", Ga, $(wt.value) + " customized", 1)) : O("", !0)
                  ], 8, Na),
                  he(m("div", {
                    id: X,
                    class: "kx-adv-body"
                  }, [
                    (a(!0), u(G, null, be(wn.value, (p, W) => (a(), u(G, {
                      key: `a-${W}-${p.name}`
                    }, [
                      p.name ? (a(), u("div", qa, $(p.name), 1)) : O("", !0),
                      (a(!0), u(G, null, be(p.fields, (E) => (a(), q(Gt, {
                        key: E.key,
                        field: E,
                        "model-value": F.value[E.key],
                        disabled: S(oe),
                        required: D(E),
                        invalid: B.value.has(E.key),
                        revealed: !!A.value[E.key],
                        "onUpdate:modelValue": ($e) => $t(E.key, $e),
                        onToggleReveal: ($e) => Lt(E.key),
                        onSubmit: S(Te)
                      }, null, 8, ["field", "model-value", "disabled", "required", "invalid", "revealed", "onUpdate:modelValue", "onToggleReveal", "onSubmit"]))), 128))
                    ], 64))), 128))
                  ], 512), [
                    [Dn, T.value]
                  ])
                ])) : O("", !0),
                !ne.value && (Ve.value.length || tt.value) ? (a(), u("div", Za, [
                  m("span", Ya, [
                    s[21] || (s[21] = te("Permissions ", -1)),
                    Ve.value.length ? (a(), u("span", Xa, "— " + $(Cn.value) + " selected", 1)) : O("", !0)
                  ]),
                  Ve.value.length ? (a(), u("div", {
                    key: 0,
                    class: Q(["kx-scopes", S(oe) && "kx-disabled"])
                  }, [
                    (a(!0), u(G, null, be(Ve.value, (p) => (a(), u("label", {
                      key: p.scope,
                      class: "kx-scope"
                    }, [
                      m("input", {
                        type: "checkbox",
                        checked: I.value.has(p.scope),
                        disabled: S(oe),
                        onChange: (W) => $n(p.scope)
                      }, null, 40, Ja),
                      m("span", Qa, [
                        m("span", el, $(p.name || p.scope), 1),
                        p.description ? (a(), u("span", tl, $(p.description), 1)) : O("", !0)
                      ])
                    ]))), 128))
                  ], 2)) : O("", !0),
                  tt.value ? (a(), u("span", nl, "Always included: " + $(tt.value), 1)) : O("", !0)
                ])) : O("", !0)
              ], 512)) : (a(), u("div", Ta, [
                R(S(ie), {
                  icon: "tabler:plug",
                  "aria-hidden": "true"
                }),
                s[11] || (s[11] = m("span", null, "Select a service on the left to set it up.", -1))
              ]))
            ]),
            l.value && !ae.value && (S(nt) || S(oe) || S(fe)) ? (a(), u("div", ol, [
              S(nt) ? (a(), u("div", il, [
                s[22] || (s[22] = m("span", null, "Your browser blocked the popup.", -1)),
                m("button", {
                  onClick: s[7] || (s[7] = //@ts-ignore
                  (...p) => S(Ft) && S(Ft)(...p))
                }, "Open authorization")
              ])) : S(oe) ? (a(), u("div", rl, [
                R(S(ie), {
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                }),
                te(" " + $(ne.value ? "Checking connection…" : "Complete sign-in in the popup window…"), 1)
              ])) : O("", !0),
              S(fe) ? (a(), u("div", al, $(S(fe)), 1)) : O("", !0)
            ])) : O("", !0)
          ])
        ], 2))
      ]),
      _: 1
    }, 8, ["visible", "close-on-escape", "closable", "class", "aria-label"]));
  }
});
export {
  fl as _,
  Ie as s,
  lt as v
};
//# sourceMappingURL=ConnectionPicker.vue_vue_type_script_setup_true_lang-BRvsm6kT.js.map
