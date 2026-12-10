import { s as Mt, B as Ct, a as Bo, b as At, c as Gt, f as mt, R as ro, L as Ho, d as Me, v as en, e as bi, U as vi, I as bo, g as gi, r as Uo, h as yi, i as jo, j as No, C as ki, k as wi, S as Ko, _ as $i, x as tn, m as Si, z as qo, n as En, o as ln, T as rn, F as Ci, M as vo, p as _i, q as Ii, Y as xi, t as Oi, u as Li, D as zi, O as Ai, $ as Mi, J as Ei, w as Qt, y as Pi, P as Ti } from "./wc-runtime-Chhe4T5p.js";
import { openBlock as a, createElementBlock as u, mergeProps as Z, createElementVNode as r, renderSlot as le, createTextVNode as M, toDisplayString as c, resolveComponent as Ae, resolveDirective as uo, withDirectives as Be, createBlock as be, resolveDynamicComponent as fn, withCtx as oe, createCommentVNode as h, normalizeClass as ae, computed as q, createVNode as m, Transition as Go, Fragment as X, renderList as re, normalizeProps as Fi, createSlots as Vi, withModifiers as xn, defineComponent as Wt, ref as B, watch as qe, nextTick as mn, onBeforeUnmount as co, normalizeStyle as Kt, onUnmounted as po, onMounted as Rn, unref as o, useId as Di, vModelText as On, vShow as un, vModelCheckbox as Ri, isRef as zt, withKeys as Bi } from "vue";
import { Icon as C } from "@iconify/vue";
import { m as hn, r as ht, a as Pn, b as nn, c as Tn, K as qt, d as go, e as Ee, f as qn, i as yo, g as ko, h as Hi, j as Fn, s as Ui, k as ji, l as Ni, n as Ki, o as qi, p as Wo, q as on, t as bn, u as fo, v as Gi, w as Ln, x as fe, y as Wi, z as Zi, A as Yi, B as Xi, C as Ji, D as cn, E as vn, F as Vn, G as pn } from "./requiredSetup-B_O8Zebg.js";
import { api as Bn, loadByTagName as Zo, host as Yo, on as Qi } from "@wippy-fe/proxy";
var Hn = {
  name: "SpinnerIcon",
  extends: Mt
};
function es(e) {
  return is(e) || os(e) || ns(e) || ts();
}
function ts() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ns(e, t) {
  if (e) {
    if (typeof e == "string") return Gn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gn(e, t) : void 0;
  }
}
function os(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function is(e) {
  if (Array.isArray(e)) return Gn(e);
}
function Gn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ss(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), es(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Hn.render = ss;
var as = `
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
`, ls = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": At(n.value) && String(n.value).length === 1,
      "p-badge-dot": Bo(n.value) && !s.$slots.default,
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
}, rs = Ct.extend({
  name: "badge",
  style: as,
  classes: ls
}), us = {
  name: "BaseBadge",
  extends: Gt,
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
  style: rs,
  provide: function() {
    return {
      $pcBadge: this,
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
function wo(e, t, n) {
  return (t = ds(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ds(e) {
  var t = cs(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function cs(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Xo = {
  name: "Badge",
  extends: us,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return mt(wo(wo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ps = ["data-p"];
function fs(e, t, n, s, i, l) {
  return a(), u("span", Z({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [le(e.$slots, "default", {}, function() {
    return [M(c(e.value), 1)];
  })], 16, ps);
}
Xo.render = fs;
var ms = `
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
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
}
function ft(e, t, n) {
  return (t = hs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function hs(e) {
  var t = bs(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function bs(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var vs = {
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
}, gs = Ct.extend({
  name: "button",
  style: ms,
  classes: vs
}), ys = {
  name: "BaseButton",
  extends: Gt,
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
  style: gs,
  provide: function() {
    return {
      $pcButton: this,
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
function Fe(e, t, n) {
  return (t = ks(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ks(e) {
  var t = ws(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function ws(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ce = {
  name: "Button",
  extends: ys,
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
    SpinnerIcon: Hn,
    Badge: Xo
  },
  directives: {
    ripple: ro
  }
}, $s = ["data-p"], Ss = ["data-p"];
function Cs(e, t, n, s, i, l) {
  var p = Ae("SpinnerIcon"), b = Ae("Badge"), v = uo("ripple");
  return e.asChild ? le(e.$slots, "default", {
    key: 1,
    class: ae(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : Be((a(), be(fn(e.as), Z({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: oe(function() {
      return [le(e.$slots, "default", {}, function() {
        return [e.loading ? le(e.$slots, "loadingicon", Z({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", Z({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), be(p, Z({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : le(e.$slots, "icon", Z({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", Z({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, $s)) : h("", !0)];
        }), e.label ? (a(), u("span", Z({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Ss)) : h("", !0), e.badge ? (a(), be(b, {
          key: 3,
          value: e.badge,
          class: ae(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : h("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
ce.render = Cs;
var mo = {
  name: "TimesIcon",
  extends: Mt
};
function _s(e) {
  return Ls(e) || Os(e) || xs(e) || Is();
}
function Is() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xs(e, t) {
  if (e) {
    if (typeof e == "string") return Wn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Wn(e, t) : void 0;
  }
}
function Os(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ls(e) {
  if (Array.isArray(e)) return Wn(e);
}
function Wn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function zs(e, t, n, s, i, l) {
  return a(), u("svg", Z({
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
mo.render = zs;
var Jo = {
  name: "WindowMaximizeIcon",
  extends: Mt
};
function As(e) {
  return Ts(e) || Ps(e) || Es(e) || Ms();
}
function Ms() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Es(e, t) {
  if (e) {
    if (typeof e == "string") return Zn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zn(e, t) : void 0;
  }
}
function Ps(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ts(e) {
  if (Array.isArray(e)) return Zn(e);
}
function Zn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Fs(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), As(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Jo.render = Fs;
var Qo = {
  name: "WindowMinimizeIcon",
  extends: Mt
};
function Vs(e) {
  return Hs(e) || Bs(e) || Rs(e) || Ds();
}
function Ds() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Rs(e, t) {
  if (e) {
    if (typeof e == "string") return Yn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Yn(e, t) : void 0;
  }
}
function Bs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Hs(e) {
  if (Array.isArray(e)) return Yn(e);
}
function Yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Us(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Vs(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qo.render = Us;
var js = Ct.extend({
  name: "focustrap-directive"
}), Ns = bi.extend({
  style: js
});
function wn(e) {
  "@babel/helpers - typeof";
  return wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wn(e);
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
function So(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $o(Object(n), !0).forEach(function(s) {
      Ks(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $o(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ks(e, t, n) {
  return (t = qs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function qs(e) {
  var t = Gs(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function Gs(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ws = Ns.extend("focustrap", {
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
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(b) {
        b.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var g = function(S) {
              var O = bo(S) ? bo(S, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? S : en(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : en(S);
              return At(O) ? O : S.nextSibling && g(S.nextSibling);
            };
            Me(g(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(b) {
        return l && l(b);
      }, t.$_pfocustrap_focusoutlistener = function(b) {
        return p && p(b);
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
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, p = s.firstFocusableSelector, b = p === void 0 ? "" : p, v = s.autoFocus, g = v === void 0 ? !1 : v, y = en(t, "[autofocus]".concat(this.getComputedSelector(l)));
      g && !y && (y = en(t, this.getComputedSelector(b))), Me(y);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? en(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Me(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Ho(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Me(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, p = l === void 0 ? 0 : l, b = i.firstFocusableSelector, v = b === void 0 ? "" : b, g = i.lastFocusableSelector, y = g === void 0 ? "" : g, S = function(U) {
        return vi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: U?.bind(s)
        });
      }, O = S(this.onFirstHiddenElementFocus), E = S(this.onLastHiddenElementFocus);
      O.$_pfocustrap_lasthiddenfocusableelement = E, O.$_pfocustrap_focusableselector = v, O.setAttribute("data-pc-section", "firstfocusableelement"), E.$_pfocustrap_firsthiddenfocusableelement = O, E.$_pfocustrap_focusableselector = y, E.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(O), t.append(E);
    }
  }
});
function Co() {
  yi({
    variableName: Uo("scrollbar.width").name
  });
}
function _o() {
  gi({
    variableName: Uo("scrollbar.width").name
  });
}
var Zs = `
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
`, Ys = {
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
}, Xs = {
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
}, Js = Ct.extend({
  name: "dialog",
  style: Zs,
  classes: Xs,
  inlineStyles: Ys
}), Qs = {
  name: "BaseDialog",
  extends: Gt,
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
  style: Js,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ei = {
  name: "Dialog",
  extends: Qs,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: q(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && tn.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && tn.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Si(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Me(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && tn.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Co() : _o());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Co();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", $i(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      this.documentDragListener = function(n) {
        if (t.dragging) {
          var s = No(t.container), i = ki(t.container), l = n.pageX - t.lastPageX, p = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), v = b.left + l, g = b.top + p, y = wi(), S = getComputedStyle(t.container), O = parseFloat(S.marginLeft), E = parseFloat(S.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < y.width && (t.lastPageX = n.pageX, t.container.style.left = v - O + "px"), g >= t.minY && g + i < y.height && (t.lastPageY = n.pageY, t.container.style.top = g - E + "px")) : (t.lastPageX = n.pageX, t.container.style.left = v - O + "px", t.lastPageY = n.pageY, t.container.style.top = g - E + "px");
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
    ripple: ro,
    focustrap: Ws
  },
  components: {
    Button: ce,
    Portal: jo,
    WindowMinimizeIcon: Qo,
    WindowMaximizeIcon: Jo,
    TimesIcon: mo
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
function Io(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function xo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Io(Object(n), !0).forEach(function(s) {
      ea(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Io(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ea(e, t, n) {
  return (t = ta(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ta(e) {
  var t = na(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function na(e, t) {
  if ($n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var oa = ["data-p"], ia = ["aria-labelledby", "aria-modal", "data-p"], sa = ["id"], aa = ["data-p"];
function la(e, t, n, s, i, l) {
  var p = Ae("Button"), b = Ae("Portal"), v = uo("focustrap");
  return a(), be(b, {
    appendTo: e.appendTo
  }, {
    default: oe(function() {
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
      }, e.ptm("mask")), [m(Go, Z({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: oe(function() {
          return [e.visible ? Be((a(), u("div", Z({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? le(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(y) {
              return l.maximize(y);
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
          }, e.ptm("header")), [le(e.$slots, "header", {
            class: ae(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", Z({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, sa)) : h("", !0)];
          }), r("div", Z({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? le(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(y) {
              return l.maximize(y);
            }
          }, function() {
            return [m(p, Z({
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
              icon: oe(function(g) {
                return [le(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), be(fn(l.maximizeIconComponent), Z({
                    class: [g.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : h("", !0), e.closable ? le(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [m(p, Z({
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
              icon: oe(function(g) {
                return [le(e.$slots, "closeicon", {}, function() {
                  return [(a(), be(fn(e.closeIcon ? "span" : "TimesIcon"), Z({
                    class: [e.closeIcon, g.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : h("", !0)], 16)], 16)) : h("", !0), r("div", Z({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, xo(xo({}, e.contentProps), e.ptm("content"))), [le(e.$slots, "default")], 16, aa), e.footer || e.$slots.footer ? (a(), u("div", Z({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [le(e.$slots, "footer", {}, function() {
            return [M(c(e.footer), 1)];
          })], 16)) : h("", !0)], 64))], 16, ia)), [[v, {
            disabled: !e.modal
          }]]) : h("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, oa)) : h("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ei.render = la;
var ti = {
  name: "BlankIcon",
  extends: Mt
};
function ra(e) {
  return pa(e) || ca(e) || da(e) || ua();
}
function ua() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function da(e, t) {
  if (e) {
    if (typeof e == "string") return Xn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Xn(e, t) : void 0;
  }
}
function ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function pa(e) {
  if (Array.isArray(e)) return Xn(e);
}
function Xn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function fa(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ra(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ti.render = fa;
var ni = {
  name: "CheckIcon",
  extends: Mt
};
function ma(e) {
  return ga(e) || va(e) || ba(e) || ha();
}
function ha() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ba(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jn(e, t) : void 0;
  }
}
function va(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ga(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ya(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ma(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ni.render = ya;
var oi = {
  name: "ChevronDownIcon",
  extends: Mt
};
function ka(e) {
  return Ca(e) || Sa(e) || $a(e) || wa();
}
function wa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function $a(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qn(e, t) : void 0;
  }
}
function Sa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ca(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function _a(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ka(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
oi.render = _a;
var ii = {
  name: "SearchIcon",
  extends: Mt
};
function Ia(e) {
  return za(e) || La(e) || Oa(e) || xa();
}
function xa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Oa(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function La(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function za(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Aa(e, t, n, s, i, l) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ia(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = Aa;
var Ma = `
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
`, Ea = {
  root: "p-iconfield"
}, Pa = Ct.extend({
  name: "iconfield",
  style: Ma,
  classes: Ea
}), Ta = {
  name: "BaseIconField",
  extends: Gt,
  style: Pa,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, si = {
  name: "IconField",
  extends: Ta,
  inheritAttrs: !1
};
function Fa(e, t, n, s, i, l) {
  return a(), u("div", Z({
    class: e.cx("root")
  }, e.ptmi("root")), [le(e.$slots, "default")], 16);
}
si.render = Fa;
var Va = {
  root: "p-inputicon"
}, Da = Ct.extend({
  name: "inputicon",
  classes: Va
}), Ra = {
  name: "BaseInputIcon",
  extends: Gt,
  style: Da,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, ai = {
  name: "InputIcon",
  extends: Ra,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ba(e, t, n, s, i, l) {
  return a(), u("span", Z({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [le(e.$slots, "default")], 16);
}
ai.render = Ba;
var Ha = {
  name: "BaseEditableHolder",
  extends: Gt,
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
      return n.find(At);
    }
  },
  computed: {
    $filled: function() {
      return At(this.d_value);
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
}, li = {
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
}, Ua = `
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
}, Na = Ct.extend({
  name: "inputtext",
  style: Ua,
  classes: ja
}), Ka = {
  name: "BaseInputText",
  extends: li,
  style: Na,
  provide: function() {
    return {
      $pcInputText: this,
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
function qa(e, t, n) {
  return (t = Ga(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ga(e) {
  var t = Wa(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Wa(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ri = {
  name: "InputText",
  extends: Ka,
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
      return mt(qa({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Za = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ya(e, t, n, s, i, l) {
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
  }, l.attrs), null, 16, Za);
}
ri.render = Ya;
var Xa = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Ja = `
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
`, Oo = Ct.extend({
  name: "virtualscroller",
  css: Ja,
  style: Xa
}), Qa = {
  name: "BaseVirtualScroller",
  extends: Gt,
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
  style: Oo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Oo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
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
function Lo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function dn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Lo(Object(n), !0).forEach(function(s) {
      ui(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Lo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ui(e, t, n) {
  return (t = el(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function el(e) {
  var t = tl(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function tl(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var di = {
  name: "VirtualScroller",
  extends: Qa,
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
      En(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = ln(this.element), this.defaultHeight = rn(this.element), this.defaultContentWidth = ln(this.content), this.defaultContentHeight = rn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, v = this.element, g = v.scrollTop, y = g === void 0 ? 0 : g, S = v.scrollLeft, O = S === void 0 ? 0 : S, E = this.calculateNumItems(), T = E.numToleratedItems, U = this.getContentPosition(), z = this.itemSize, j = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 ? arguments[1] : void 0;
          return w <= L ? 0 : w;
        }, N = function(w, L, ue) {
          return w * L + ue;
        }, P = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: w,
            top: L,
            behavior: s
          });
        }, A = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, ee = !1;
        i ? (A = {
          rows: j(t[0], T[0]),
          cols: j(t[1], T[1])
        }, P(N(A.cols, z[1], U.left), N(A.rows, z[0], U.top)), ee = this.lastScrollPos.top !== y || this.lastScrollPos.left !== O, d = A.rows !== b.rows || A.cols !== b.cols) : (A = j(t, T), l ? P(N(A, z, U.left), y) : P(O, N(A, z, U.top)), ee = this.lastScrollPos !== (l ? O : y), d = A !== b), this.isRangeChanged = d, ee && (this.first = A);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), p = this.isHorizontal(), b = l ? t.every(function(z) {
          return z > -1;
        }) : t > -1;
        if (b) {
          var v = this.getRenderedRange(), g = v.first, y = v.viewport, S = function() {
            var j = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, N = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: j,
              top: N,
              behavior: i
            });
          }, O = n === "to-start", E = n === "to-end";
          if (O) {
            if (l)
              y.first.rows - g.rows > t[0] ? S(y.first.cols * this.itemSize[1], (y.first.rows - 1) * this.itemSize[0]) : y.first.cols - g.cols > t[1] && S((y.first.cols - 1) * this.itemSize[1], y.first.rows * this.itemSize[0]);
            else if (y.first - g > t) {
              var T = (y.first - 1) * this.itemSize;
              p ? S(T, 0) : S(0, T);
            }
          } else if (E) {
            if (l)
              y.last.rows - g.rows <= t[0] + 1 ? S(y.first.cols * this.itemSize[1], (y.first.rows + 1) * this.itemSize[0]) : y.last.cols - g.cols <= t[1] + 1 && S((y.first.cols + 1) * this.itemSize[1], y.first.rows * this.itemSize[0]);
            else if (y.last - g <= t + 1) {
              var U = (y.first + 1) * this.itemSize;
              p ? S(U, 0) : S(0, U);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(S, O) {
        return Math.floor(S / (O || S));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), p = this.element, b = p.scrollTop, v = p.scrollLeft;
        if (i)
          n = {
            rows: t(b, this.itemSize[0]),
            cols: t(v, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var g = l ? v : b;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, p = this.element ? this.element.offsetHeight - i.top : 0, b = function(O, E) {
        return Math.ceil(O / (E || O));
      }, v = function(O) {
        return Math.ceil(O / 2);
      }, g = t ? {
        rows: b(p, s[0]),
        cols: b(l, s[1])
      } : b(n ? l : p, s), y = this.d_numToleratedItems || (t ? [v(g.rows), v(g.cols)] : v(g));
      return {
        numItemsInViewport: g,
        numToleratedItems: y
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, p = i.numToleratedItems, b = function(y, S, O) {
        var E = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(y + S + (y < O ? 2 : 3) * O, E);
      }, v = n ? {
        rows: b(s.rows, l.rows, p[0]),
        cols: b(s.cols, l.cols, p[1], !0)
      } : b(s, l, p);
      this.last = v, this.numItemsInViewport = l, this.d_numToleratedItems = p, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: l.rows
      }).map(function() {
        return Array.from({
          length: l.cols
        });
      }) : Array.from({
        length: l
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
          var l = [ln(t.element), rn(t.element)], p = l[0], b = l[1];
          (n || s) && (t.element.style.width = p < t.defaultWidth ? p + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = b < t.defaultHeight ? b + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), p = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), b = function(g, y) {
          return t.element.style[g] = y;
        };
        n || s ? (b("height", p), b("width", l)) : b("height", p);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), p = function(v, g, y) {
          var S = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = dn(dn({}, t.spacerStyle), ui({}, "".concat(v), (g || []).length * y + S + "px"));
        };
        s ? (p("height", n, this.itemSize[0], l.y), p("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? p("width", this.columns || n, this.itemSize, l.x) : p("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, p = function(y, S) {
          return y * S;
        }, b = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, S = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = dn(dn({}, n.contentStyle), {
            transform: "translate3d(".concat(y, "px, ").concat(S, "px, 0)")
          });
        };
        if (s)
          b(p(l.cols, this.itemSize[1]), p(l.rows, this.itemSize[0]));
        else {
          var v = p(l, this.itemSize);
          i ? b(v, 0) : b(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), p = this.getContentPosition(), b = function(R, Q) {
        return R ? R > Q ? R - Q : R : 0;
      }, v = function(R, Q) {
        return Math.floor(R / (Q || R));
      }, g = function(R, Q, K, ne, _, V) {
        return R <= _ ? _ : V ? K - ne - _ : Q + _ - 1;
      }, y = function(R, Q, K, ne, _, V, W, te) {
        if (R <= V) return 0;
        var se = Math.max(0, W ? R < Q ? K : R - V : R > Q ? K : R - 2 * V), ie = n.getLast(se, te);
        return se > ie ? ie - _ : se;
      }, S = function(R, Q, K, ne, _, V) {
        var W = Q + ne + 2 * _;
        return R >= _ && (W += _ + 1), n.getLast(W, V);
      }, O = b(s.scrollTop, p.top), E = b(s.scrollLeft, p.left), T = i ? {
        rows: 0,
        cols: 0
      } : 0, U = this.last, z = !1, j = this.lastScrollPos;
      if (i) {
        var N = this.lastScrollPos.top <= O, P = this.lastScrollPos.left <= E;
        if (!this.appendOnly || this.appendOnly && (N || P)) {
          var A = {
            rows: v(O, this.itemSize[0]),
            cols: v(E, this.itemSize[1])
          }, d = {
            rows: g(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], N),
            cols: g(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P)
          };
          T = {
            rows: y(A.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], N),
            cols: y(A.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P, !0)
          }, U = {
            rows: S(A.rows, T.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: S(A.cols, T.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, z = T.rows !== this.first.rows || U.rows !== this.last.rows || T.cols !== this.first.cols || U.cols !== this.last.cols || this.isRangeChanged, j = {
            top: O,
            left: E
          };
        }
      } else {
        var ee = l ? E : O, f = this.lastScrollPos <= ee;
        if (!this.appendOnly || this.appendOnly && f) {
          var w = v(ee, this.itemSize), L = g(w, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f);
          T = y(w, L, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, f), U = S(w, T, this.last, this.numItemsInViewport, this.d_numToleratedItems), z = T !== this.first || U !== this.last || this.isRangeChanged, j = ee;
        }
      }
      return {
        first: T,
        last: U,
        isRangeChanged: z,
        scrollPos: j
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, l = n.isRangeChanged, p = n.scrollPos;
      if (l) {
        var b = {
          first: s,
          last: i
        };
        if (this.setContentPosition(b), this.first = s, this.last = i, this.lastScrollPos = p, this.$emit("scroll-index-change", b), this.lazy && this.isPageChanged(s)) {
          var v, g, y = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((g = this.items) === null || g === void 0 ? void 0 : g.length) || 0)
          }, S = this.lazyLoadState.first !== y.first || this.lazyLoadState.last !== y.last;
          S && this.$emit("lazy-load", y), this.lazyLoadState = y;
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
        if (En(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [ln(t.element), rn(t.element)], p = l[0], b = l[1], v = p !== t.defaultWidth, g = b !== t.defaultHeight, y = n ? v || g : i ? v : s ? g : !1;
          y && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = p, t.defaultHeight = b, t.defaultContentWidth = ln(t.content), t.defaultContentHeight = rn(t.content), t.init());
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
      return dn({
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
      this.content = t || this.content || qo(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Hn
  }
}, nl = ["tabindex"];
function ol(e, t, n, s, i, l) {
  var p = Ae("SpinnerIcon");
  return e.disabled ? (a(), u(X, {
    key: 1
  }, [le(e.$slots, "default"), le(e.$slots, "content", {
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
  }, e.ptmi("root")), [le(e.$slots, "content", {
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
    }, e.ptm("content")), [(a(!0), u(X, null, re(l.loadedItems, function(b, v) {
      return le(e.$slots, "item", {
        key: v,
        item: b,
        options: l.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", Z({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : h("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", Z({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(X, {
    key: 0
  }, re(i.loaderArr, function(b, v) {
    return le(e.$slots, "loader", {
      key: v,
      options: l.getLoaderOptions(v, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : h("", !0), le(e.$slots, "loadingicon", {}, function() {
    return [m(p, Z({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : h("", !0)], 16, nl));
}
di.render = ol;
var il = `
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
`, sl = {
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
}, al = Ct.extend({
  name: "select",
  style: il,
  classes: sl
}), ll = {
  name: "BaseSelect",
  extends: li,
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
  style: al,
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
function rl(e) {
  return pl(e) || cl(e) || dl(e) || ul();
}
function ul() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dl(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function cl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function pl(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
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
function Ao(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zo(Object(n), !0).forEach(function(s) {
      Nt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Nt(e, t, n) {
  return (t = fl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function fl(e) {
  var t = ml(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function ml(e, t) {
  if (_n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var zn = {
  name: "Select",
  extends: ll,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (tn.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Qt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Qt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Qt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      if (Mi())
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
          !s && Ei(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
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
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && At(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? en(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Ho(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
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
      Ai.emit("overlay-click", {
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
      tn.set("overlay", t, this.$primevue.config.zIndex.overlay), Ko(t, {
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
      tn.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Li(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = No(this.$el) + "px", zi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Oi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !xi() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && En(n) && (this.labelClickListener = function() {
          Me(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && En(t) && t.removeEventListener("click", this.labelClickListener);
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
      return Ii(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return At(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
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
      return vo(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? vo(this.visibleOptions.slice(0, t), function(i) {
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
      return At(this.searchValue) && (i = this.visibleOptions.findIndex(function(p) {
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = qo(t.list, 'li[id="'.concat(s, '"]'));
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
        return p && p.forEach(function(b) {
          return s.push(b);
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
        var s = Ci.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(p) {
            var b = t.getOptionGroupChildren(p), v = b.filter(function(g) {
              return s.includes(g);
            });
            v.length > 0 && l.push(Ao(Ao({}, p), {}, Nt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", rl(v))));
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
      return At(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return mt(Nt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return mt(Nt(Nt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return mt(Nt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return mt(Nt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: ro
  },
  components: {
    InputText: ri,
    VirtualScroller: di,
    Portal: jo,
    InputIcon: ai,
    IconField: si,
    TimesIcon: mo,
    ChevronDownIcon: oi,
    SpinnerIcon: Hn,
    SearchIcon: ii,
    CheckIcon: ni,
    BlankIcon: ti
  }
}, hl = ["id", "data-p"], bl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], vl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], gl = ["data-p"], yl = ["id"], kl = ["id"], wl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function $l(e, t, n, s, i, l) {
  var p = Ae("SpinnerIcon"), b = Ae("InputText"), v = Ae("SearchIcon"), g = Ae("InputIcon"), y = Ae("IconField"), S = Ae("CheckIcon"), O = Ae("BlankIcon"), E = Ae("VirtualScroller"), T = Ae("Portal"), U = uo("ripple");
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
  }, e.ptm("label")), null, 16, bl)) : (a(), u("span", Z({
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
  }, e.ptm("label")), [le(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var z;
    return [M(c(l.label === "p-emptylabel" ? " " : (z = l.label) !== null && z !== void 0 ? z : "empty"), 1)];
  })], 16, vl)), l.isClearIconVisible ? le(e.$slots, "clearicon", {
    key: 2,
    class: ae(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), be(fn(e.clearIcon ? "i" : "TimesIcon"), Z({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : h("", !0), r("div", Z({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? le(e.$slots, "loadingicon", {
    key: 0,
    class: ae(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", Z({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), be(p, Z({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : le(e.$slots, "dropdownicon", {
    key: 1,
    class: ae(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), be(fn(e.dropdownIcon ? "span" : "ChevronDownIcon"), Z({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), m(T, {
    appendTo: e.appendTo
  }, {
    default: oe(function() {
      return [m(Go, Z({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: oe(function() {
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
          }), null, 16), le(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), u("div", Z({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [m(y, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: oe(function() {
              return [m(b, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: l.onFilterUpdated,
                onVnodeUpdated: l.onFilterUpdated,
                class: ae(e.cx("pcFilter")),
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), m(g, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: oe(function() {
                  return [le(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", Z({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), be(v, Fi(Z({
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
          }), c(l.filterResultMessageText), 17)], 16)) : h("", !0), r("div", Z({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [m(E, Z({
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
            content: oe(function(z) {
              var j = z.styleClass, N = z.contentRef, P = z.items, A = z.getItemOptions, d = z.contentStyle, ee = z.itemSize;
              return [r("ul", Z({
                ref: function(w) {
                  return l.listRef(w, N);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), j],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(X, null, re(P, function(f, w) {
                return a(), u(X, {
                  key: l.getOptionRenderKey(f, l.getOptionIndex(w, A))
                }, [l.isOptionGroup(f) ? (a(), u("li", Z({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(w, A),
                  style: {
                    height: ee ? ee + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [le(e.$slots, "optiongroup", {
                  option: f.optionGroup,
                  index: l.getOptionIndex(w, A)
                }, function() {
                  return [r("span", Z({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(f.optionGroup)), 17)];
                })], 16, kl)) : Be((a(), u("li", Z({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(w, A),
                  class: e.cx("option", {
                    option: f,
                    focusedOption: l.getOptionIndex(w, A)
                  }),
                  style: {
                    height: ee ? ee + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(f),
                  "aria-selected": l.isSelected(f),
                  "aria-disabled": l.isOptionDisabled(f),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(w, A)),
                  onMousedown: function(ue) {
                    return l.onOptionSelect(ue, f);
                  },
                  onMousemove: function(ue) {
                    return l.onOptionMouseMove(ue, l.getOptionIndex(w, A));
                  },
                  onClick: t[8] || (t[8] = xn(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(f),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(w, A),
                  "data-p-disabled": l.isOptionDisabled(f)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(f, A, w, "option")), [e.checkmark ? (a(), u(X, {
                  key: 0
                }, [l.isSelected(f) ? (a(), be(S, Z({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), be(O, Z({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : h("", !0), le(e.$slots, "option", {
                  option: f,
                  selected: l.isSelected(f),
                  index: l.getOptionIndex(w, A)
                }, function() {
                  return [r("span", Z({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(f)), 17)];
                })], 16, wl)), [[U]])], 64);
              }), 128)), i.filterValue && (!P || P && P.length === 0) ? (a(), u("li", Z({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [le(e.$slots, "emptyfilter", {}, function() {
                return [M(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", Z({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [le(e.$slots, "empty", {}, function() {
                return [M(c(l.emptyMessageText), 1)];
              })], 16)) : h("", !0)], 16, yl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: oe(function(z) {
              var j = z.options;
              return [le(e.$slots, "loader", {
                options: j
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), le(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", Z({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : h("", !0), r("span", Z({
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
          }), null, 16)], 16, gl)) : h("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, hl);
}
zn.render = $l;
const Sl = 2e3;
function Mo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), p = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - p : e.anchor.left, v = Math.max(t, Math.min(b, s - t - p)), g = Math.max(0, i - e.anchor.bottom - n - t), y = Math.max(0, e.anchor.top - n - t), S = g < e.requestedMaxHeight && y > g ? "above" : "below", O = S === "above" ? y : g, E = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), O)), T = Math.min(Math.max(0, e.panelHeight ?? E), E), U = S === "above" ? e.anchor.top - n - T : e.anchor.bottom + n, z = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - z.left),
    width: Math.round(p),
    maxHeight: E,
    side: S,
    top: Math.round(U - z.top)
  };
}
const ci = /* @__PURE__ */ Wt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Sl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = B(null), l = B({ position: "fixed", visibility: "hidden" });
    function p() {
      const U = n.anchor, z = i.value;
      if (!U || !z) return;
      const j = U.getBoundingClientRect(), N = n.width === "anchor" ? Math.max(n.minWidth, j.width) : Math.max(n.minWidth, n.width), P = {
        anchor: j,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: N,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, A = Mo(P);
      Object.assign(z.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${A.width}px`,
        maxHeight: `${A.maxHeight}px`,
        visibility: "hidden"
      });
      const d = z.getBoundingClientRect(), ee = Mo({
        ...P,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), f = {
        position: "fixed",
        left: `${ee.left}px`,
        top: `${ee.top}px`,
        width: `${ee.width}px`,
        maxHeight: `${ee.maxHeight}px`,
        "--anchored-panel-available-height": `${ee.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      l.value = f;
    }
    let b = null, v = !1;
    function g() {
      v || !n.open || (v = !0, requestAnimationFrame(() => {
        v = !1, n.open && p();
      }));
    }
    function y() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(g), i.value && b.observe(i.value), n.anchor && b.observe(n.anchor));
    }
    function S() {
      b?.disconnect(), b = null, v = !1;
    }
    qe(() => n.open, async (U) => {
      S(), U && (l.value = { position: "fixed", visibility: "hidden" }, await mn(), p(), y());
    }, { immediate: !0 });
    function O(U) {
      if (!n.open) return;
      const z = U.composedPath();
      i.value && z.includes(i.value) || n.anchor && z.includes(n.anchor) || s("update:open", !1);
    }
    function E(U) {
      !n.open || U.key !== "Escape" || (U.preventDefault(), U.stopImmediatePropagation(), s("update:open", !1));
    }
    function T() {
      n.open && p();
    }
    return document.addEventListener("click", O), document.addEventListener("keydown", E, !0), window.addEventListener("resize", T), window.addEventListener("scroll", T, !0), co(() => {
      S(), document.removeEventListener("click", O), document.removeEventListener("keydown", E, !0), window.removeEventListener("resize", T), window.removeEventListener("scroll", T, !0);
    }), (U, z) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Kt(l.value)
    }, [
      le(U.$slots, "default")
    ], 4)) : h("", !0);
  }
});
function Cl(e) {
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
function Dn(e, t) {
  const n = Cl(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", p = t?.future ?? !1, b = 6e4, v = 60 * b, g = 24 * v, y = 30 * g, S = 365 * g, O = s - n;
  if (p && O < 0) {
    const U = -O;
    return U < b ? "in <1m" : U < v ? `in ${Math.floor(U / b)}m` : U < g ? `in ${Math.floor(U / v)}h` : `in ${Math.floor(U / g)}d`;
  }
  const E = Math.max(0, O);
  if (E < b) return "just now";
  const T = i ? " ago" : "";
  return E < v ? `${Math.floor(E / b)}m${T}` : E < g ? `${Math.floor(E / v)}h${T}` : l === "year" ? E < y ? `${Math.floor(E / g)}d${T}` : E < S ? `${Math.floor(E / y)}mo${T}` : `${Math.floor(E / S)}y${T}` : `${Math.floor(E / g)}d${T}`;
}
const no = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function _l(e) {
  const t = e.meta?.type || "";
  return t && no[t] ? t : e.kind;
}
function Il(e) {
  return String(e.id).split(":").pop() || e.id;
}
function xl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Ol(e, t) {
  return String(e.meta?.icon || t);
}
function ot(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function oo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Ll(e) {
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
      const b = s.split("/");
      t.set(s, {
        id: s,
        namespace: b.length > 1 ? b[0] : "",
        name: b[b.length - 1] || s,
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
function Eo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function zl({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: p, installedIsPrivate: b }) {
  const v = B(null), g = B(null), y = B(""), S = B([]), O = B(!1), E = B("readme"), T = B([]), U = q(() => S.value.filter((K) => K.kind === "env.variable")), z = q(() => S.value.filter((K) => K.kind === "ns.requirement")), j = q(() => {
    const K = {};
    for (const ne of S.value) {
      if (ne.kind === "env.variable" || ne.kind === "ns.requirement") continue;
      const _ = _l(ne);
      (K[_] ||= []).push(ne);
    }
    return Object.entries(K).map(([ne, _]) => ({
      key: ne,
      label: no[ne]?.label || ne,
      icon: no[ne]?.icon || "tabler:point",
      items: _
    })).sort((ne, _) => _.items.length - ne.items.length);
  }), N = q(() => T.value.find((K) => K.version === v.value?.version) || T.value[0]), P = q(() => v.value ? s(v.value.component) : void 0), A = q(() => !!(P.value && i(P.value))), d = q(() => P.value && !i(P.value) ? l(P.value) : ""), ee = q(() => !!(P.value && p(P.value))), f = q(() => hn(g.value) || !!(P.value && b(P.value)));
  async function w(K) {
    try {
      const ne = t.value.find((W) => W.component === K);
      return ne?.entries ? ne.entries : ((await e.listDependencies({ component: K, includeMigrations: !1 })).dependencies || []).find((W) => W.component === K)?.entries || [];
    } catch (ne) {
      return ot("modules:entries", ne), [];
    }
  }
  async function L(K, ne) {
    if (ne && ne.full_name) return ne;
    const _ = n.value.find((V) => Tn(V, K));
    if (_) return _;
    try {
      const V = K.split("/").pop() || K, te = ((await e.browseModules({ query: V, pageSize: 50 })).items || []).find((se) => Tn(se, K));
      if (te) return te;
    } catch {
    }
    return { full_name: K, component: K, latest_version: "", type: "library" };
  }
  async function ue(K) {
    const ne = "component" in K && typeof K.component == "string" && !("full_name" in K) ? K.component : Pn(K), _ = s(ne), V = "full_name" in K ? K : void 0;
    v.value = {
      component: ne,
      label: V ? nn(V) : ne,
      description: V?.description || "",
      version: _ ? ht(_) : String(V?.latest_version || ""),
      installed: !!_,
      installedId: _?.id
    }, g.value = V || null, y.value = "", S.value = [], T.value = [], E.value = "readme", O.value = !0;
    try {
      const [W, te, se, ie] = await Promise.all([
        L(ne, V),
        e.getReadme(ne).then((pe) => pe.content || "").catch(() => ""),
        _ ? w(ne) : Promise.resolve([]),
        e.listVersions(ne).then((pe) => pe.items || []).catch(() => [])
      ]);
      g.value = W, y.value = te, S.value = se, T.value = ie, v.value && (v.value = {
        ...v.value,
        label: nn(W),
        description: W.description || v.value.description,
        version: _ ? ht(_) : String(W.latest_version || v.value.version)
      }), te || (E.value = "overview");
    } finally {
      O.value = !1;
    }
  }
  function R() {
    v.value = null;
  }
  async function Q() {
    if (!v.value) return;
    const K = v.value.component, ne = s(K);
    v.value = {
      ...v.value,
      installed: !!ne,
      installedId: ne?.id,
      version: ne ? ht(ne) : v.value.version
    }, S.value = ne ? await w(K) : [];
  }
  return {
    selected: v,
    selectedModule: g,
    detailReadme: y,
    detailEntries: S,
    detailLoading: O,
    detailTab: E,
    detailVersions: T,
    envVars: U,
    requirements: z,
    detailGroups: j,
    versionMeta: N,
    selectedInstalledDep: P,
    selectedCanUpdate: A,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: ee,
    selectedIsPrivate: f,
    loadEntriesFor: w,
    findModule: L,
    openDetail: ue,
    closeDetail: R,
    refreshSelectedDetail: Q
  };
}
const Al = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Ml(e, t) {
  const n = B(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  qe(e, (v) => {
    l(), v ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), po(l);
  const p = q(() => t.find((v) => n.value < v.until)?.label || t[t.length - 1].label), b = q(() => Math.floor(n.value / 1e3));
  return { phase: p, elapsedSec: b };
}
function El({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: p, refreshSelectedDetail: b, showToast: v, notifyModulesChanged: g }) {
  const y = B(!1), S = B(null), O = B("block"), E = B(!1), T = B(!1), U = B(null), z = B([]), j = B(null), N = B(null), P = B([]), { phase: A, elapsedSec: d } = Ml(E, Al), ee = q(() => {
    const Q = n.value;
    return !t.value?.installed || !Q || s(Q) ? "" : i(Q);
  }), f = q(() => S.value ? E.value ? "Uninstall is running." : T.value ? "Waiting for uninstall preview to finish." : P.value.length > 0 ? `Still required by: ${P.value.join(", ")}. Uninstall those root modules first.` : j.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : N.value && !U.value ? N.value : U.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), w = q(() => S.value ? E.value ? "Uninstall is running." : T.value ? "Waiting for uninstall preview to finish." : P.value.length > 0 ? `Still required by: ${P.value.join(", ")}. Uninstall those root modules first.` : j.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function L(Q) {
    l(Q) && (S.value = Q, O.value = "block", j.value = null, N.value = null, P.value = [], U.value = null, z.value = [], y.value = !0, ue());
  }
  async function ue() {
    const Q = S.value;
    if (Q) {
      T.value = !0, j.value = null, N.value = null, P.value = [], U.value = null, z.value = [];
      try {
        const K = await e.uninstall({ id: Q.id, component: Q.component, dry_run: !0, migration_policy: O.value });
        U.value = K.preview || K.payload?.preview || null, U.value || (N.value = "Uninstall preview returned no preview data.");
      } catch (K) {
        if (ot("modules:uninstall-preview", K), K instanceof qt && (j.value = K.code, P.value = go(K.details), K.code === "NOT_FOUND")) {
          y.value = !1, S.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await b();
          return;
        }
        N.value = Ee(K, "uninstall preview failed");
      } finally {
        T.value = !1;
      }
    }
  }
  async function R() {
    const Q = S.value;
    if (!(!Q || w.value)) {
      E.value = !0, j.value = null, N.value = null, z.value = [];
      try {
        const K = await e.uninstall({ id: Q.id, component: Q.component, migration_policy: O.value });
        z.value = qn(K), v("ok", `Module uninstalled: ${Q.id}`), g(), await p(), await b();
      } catch (K) {
        if (ot("modules:uninstall", K), K instanceof qt && (j.value = K.code, P.value = go(K.details), z.value = qn(K.details), K.code === "NOT_FOUND")) {
          y.value = !1, S.value = null, v("ok", "Module already removed; refreshed installed modules"), await p(), await b();
          return;
        }
        N.value = Ee(K, "uninstall failed");
      } finally {
        E.value = !1;
      }
    }
  }
  return qe(O, () => {
    y.value && S.value && !E.value && ue();
  }), {
    uninstallDialogOpen: y,
    uninstallDep: S,
    uninstallPolicy: O,
    uninstallRunning: E,
    uninstallPreviewLoading: T,
    uninstallPreview: U,
    uninstallExecution: z,
    uninstallCode: j,
    uninstallError: N,
    uninstallRequiredBy: P,
    uninstallPhase: A,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: ee,
    uninstallBlockedReason: f,
    uninstallActionBlockedReason: w,
    openUninstallDialog: L,
    previewUninstall: ue,
    runUninstall: R
  };
}
const An = "kickside/kickside", nt = "keeper/keeper", ho = "0.5.116", Pl = `>=${ho}`, pi = { includeEntries: !1, includeMigrations: !1 };
function fi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Mn(e) {
  const t = fi(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function mi(e) {
  return e.modules?.find((t) => t.name === nt && t.installed !== !1);
}
async function io(e) {
  const t = await e.listDependencies(pi), n = mi(t);
  if (Mn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === nt && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${ho} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function so(e) {
  const t = e.missing_requirements || [], n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !1 ? "Update plan cannot be applied" : null;
}
function ao(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
function Po(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function Tl(e, t) {
  const n = ao(e), s = ao(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const p = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (p.length !== 1 || i.has(p[0].name) || Po(p[0].value) !== Po(l.value)) return !1;
    i.add(p[0].name);
  }
  return !0;
}
const hi = `Update Keeper to ${ho} or newer first, then retry the KickSide update.`;
async function Fl(e, t, n) {
  const s = t.root, i = Mn(n) ? `>=${fi(n)}` : Pl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: nt, version: i, parameters: ao(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), p = l.plans?.[0], b = p && so(p);
  if (b) throw new Error(`Keeper: ${b}`);
  const v = l.install_payload?.dependencies, g = v?.[0], y = p?.graph?.find((E) => E.module === nt)?.version, S = new Map(t.state.modules?.map((E) => [E.name, E.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || g?.component !== nt || g.id !== s.id || g.version !== i || !Tl(s.parameters, g.parameters) || !Mn(y) || p?.graph?.some((E) => E.module !== nt && S.get(E.module) !== E.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${hi}`);
  if ((await e.install(l.install_payload)).success !== !0)
    throw new Error("Keeper did not confirm the prerequisite install. Check the installed modules before retrying.");
  for (let E = 0; E < 12; E++) {
    try {
      const T = await e.listDependencies(pi), U = mi(T), z = await e.securityProjectionStatus();
      if (U?.version && Mn(U.version) && z.current) return U.version;
    } catch {
    }
    E < 11 && await new Promise((T) => setTimeout(T, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Vl({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: p, refreshAll: b, refreshSelectedDetail: v }) {
  const g = B({}), y = B(!1), S = B(!1);
  let O = !1;
  const E = q(() => t.value.filter((_) => {
    const V = P(_);
    return s(_) && i(_) && V && ["available", "failed", "blocked", "skipped"].includes(V.status) && j(V.latestVersion, ht(_));
  }));
  function T(_) {
    return (String(_ || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function U(_, V) {
    const W = T(_), te = T(V), se = Math.max(W.length, te.length);
    for (let ie = 0; ie < se; ie++) {
      const pe = W[ie] || 0, we = te[ie] || 0;
      if (pe !== we) return pe > we ? 1 : -1;
    }
    return String(_ || "").localeCompare(String(V || ""));
  }
  function z(_ = []) {
    const V = _.find((W) => W.is_latest) || _[0];
    return String(V?.version || "");
  }
  function j(_, V) {
    return !!(_ && V && _ !== V && U(_, V) > 0);
  }
  function N(_) {
    const V = String(_ || "").trim().replace(/^[>=<~^]+v?/, "");
    return V ? `>=${V}` : ">=v0.0.0";
  }
  function P(_) {
    return _?.component && g.value[_.component] || null;
  }
  function A(_, V) {
    const W = g.value[_];
    g.value = {
      ...g.value,
      [_]: {
        component: _,
        currentVersion: V.currentVersion ?? W?.currentVersion ?? "",
        latestVersion: V.latestVersion ?? W?.latestVersion ?? "",
        status: V.status ?? W?.status ?? "current",
        message: V.message
      }
    };
  }
  function d(_) {
    const V = P(_);
    return V ? V.status === "available" ? `${V.currentVersion || "?"} → ${V.latestVersion || "?"}` : V.status === "queued" ? "queued" : V.status === "skipped" ? "skipped" : V.status === "planning" ? "planning" : V.status === "updating" ? "updating" : V.status === "updated" ? "updated" : V.status === "blocked" ? "blocked" : V.status === "failed" ? "failed" : "" : "";
  }
  function ee(_) {
    const V = P(_)?.status;
    return V === "planning" || V === "updating" ? "tabler:loader-2" : V === "updated" ? "tabler:check" : V === "queued" ? "tabler:clock" : V === "skipped" ? "tabler:player-skip-forward" : V === "blocked" ? "tabler:lock" : V === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function f(_) {
    const V = P(_)?.status;
    return V === "planning" || V === "updating";
  }
  async function w() {
    if (!e || y.value) return;
    y.value = !0, n.value = null;
    const _ = {};
    let V = 0, W = 0;
    try {
      for (const te of t.value) {
        if (!s(te) || !i(te)) continue;
        const se = ht(te);
        try {
          const ie = await e.listVersions(te.component), pe = z(ie.items), we = j(pe, se) ? "available" : "current";
          we === "available" && V++, _[te.component] = { component: te.component, currentVersion: se, latestVersion: pe, status: we }, g.value = { ..._ };
        } catch (ie) {
          W++, _[te.component] = {
            component: te.component,
            currentVersion: se,
            latestVersion: "",
            status: "failed",
            message: Ee(ie, "version scan failed")
          }, g.value = { ..._ };
        }
      }
      l("ok", `Found ${V} update${V === 1 ? "" : "s"}${W ? `, ${W} failed` : ""}`);
    } finally {
      y.value = !1;
    }
  }
  async function L(_, V) {
    A(_, { status: "planning", message: void 0 });
    try {
      const W = await e.planInstall({ component: _, version: V, run_migrations: !0 }), te = _ === An ? so(W) : W.missing_requirements?.length ? `Missing required settings: ${W.missing_requirements.join(", ")}` : null;
      return te ? (A(_, { status: "blocked", message: te }), null) : W;
    } catch (W) {
      const te = Ee(W, "update plan failed");
      return A(_, { status: "failed", message: te }), null;
    }
  }
  async function ue(_) {
    const V = g.value[nt]?.latestVersion;
    A(nt, { currentVersion: _.active, status: "planning" });
    try {
      const W = await Fl(e, _, V);
      A(nt, { status: "updated", currentVersion: W, latestVersion: W });
    } catch (W) {
      throw A(nt, { status: "failed", message: Ee(W, "Keeper update failed") }), W;
    }
  }
  async function R(_) {
    if (!e || !_.component || S.value || O) return !1;
    O = !0;
    let V = !1;
    try {
      let W = P(_);
      if (!W) {
        const pe = ht(_), we = await e.listVersions(_.component), He = z(we.items);
        W = {
          component: _.component,
          currentVersion: pe,
          latestVersion: He,
          status: j(He, pe) ? "available" : "current"
        }, A(_.component, W);
      }
      if (!W.latestVersion || !j(W.latestVersion, ht(_))) return !0;
      const te = N(W.latestVersion), se = _.component === An ? await io(e) : null;
      let ie = await L(_.component, te);
      if (!ie) return !1;
      if (se && (await ue(se), V = !0, ie = await L(_.component, te), !ie)) {
        const pe = P(_)?.message || "KickSide update paused";
        return A(_.component, { message: `Keeper was updated. ${pe}` }), !1;
      }
      return A(_.component, { status: "updating" }), await e.install({
        ...ie.install_payload,
        component: _.component,
        version: te,
        run_migrations: !0,
        migration_policy: "up"
      }), A(_.component, {
        status: "updated",
        currentVersion: W.latestVersion,
        latestVersion: W.latestVersion
      }), V || p(), !0;
    } catch (W) {
      const te = Ee(W, "update failed");
      return A(_.component, { status: "failed", message: V ? `Keeper was updated. ${te}` : te }), !1;
    } finally {
      try {
        V && (p(), await Q());
      } finally {
        O = !1;
      }
    }
  }
  async function Q() {
    try {
      await b(), await v();
    } catch (_) {
      l("error", `Module status could not be refreshed: ${Ee(_, "refresh failed")}`);
    }
  }
  async function K(_, V) {
    for (const se of _) A(se.component, { status: "planning" });
    const W = await e.planBatchInstall({
      dependencies: _.map((se) => ({
        id: se.dependencyId,
        component: se.component,
        version: N(P(se).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), te = /* @__PURE__ */ new Map();
    for (const se of W.plans) {
      const ie = so(se);
      ie && te.set(se.dependency?.component || "Unknown module", ie);
    }
    if (!W.applicable || te.size) {
      for (const ie of _) A(ie.component, {
        status: te.has(ie.component) ? "blocked" : "skipped",
        message: te.get(ie.component) || "Batch not applied because its plan is blocked"
      });
      const se = te.size ? [...te].map(([ie, pe]) => `${ie}: ${pe}`).join(". ") : V ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return l("error", V ? `Keeper was updated. ${se}` : se), null;
    }
    if (!W.install_payload?.dependencies?.length) throw new Error("Update plan returned no install payload");
    return W.install_payload;
  }
  async function ne() {
    if (S.value || O || E.value.length === 0) return;
    S.value = !0;
    let _ = [...E.value], V = !1, W = !1;
    try {
      const te = _.some((pe) => pe.component === An) ? await io(e) : null;
      let se = await K(_, !1);
      if (!se || te && (await ue(te), V = !0, _ = _.filter((pe) => pe.component !== nt), se = await K(_, !0), !se))
        return;
      const ie = _.length + (V ? 1 : 0);
      for (const pe of _) A(pe.component, { status: "updating" });
      await e.install(se), W = !0;
      for (const pe of _) A(pe.component, { status: "updated" });
      l("ok", `Updated ${ie} module${ie === 1 ? "" : "s"}`);
    } catch (te) {
      const se = Ee(te, "update failed"), ie = V ? `Keeper was updated. ${se}` : se;
      for (const pe of _) A(pe.component, { status: "failed", message: ie });
      l("error", ie);
    } finally {
      try {
        (V || W) && p(), await Q();
      } finally {
        S.value = !1;
      }
    }
  }
  return {
    updateScan: g,
    updateScanLoading: y,
    updateAllRunning: S,
    availableUpdates: E,
    updateInfoForDep: P,
    updateStatusLabel: d,
    updateStatusIcon: ee,
    updateStatusBusy: f,
    scanInstalledUpdates: w,
    updateInstalledDependency: R,
    updateAllAvailable: ne
  };
}
function Dl({ hub: e, loadCatalog: t }) {
  const n = B(!1), s = B(!1), i = B(!1), l = B(!1), p = B(null), b = B(""), v = B(!1), g = B(!1), y = B(null), S = q(() => p.value?.orgs || []), O = q(() => p.value?.username || p.value?.user_id || ""), E = q(() => !!p.value?.authenticated), T = q(() => !!(p.value?.authenticated && p.value?.expired)), U = q(() => i.value ? "tabler:key" : T.value ? "tabler:alert-triangle" : "tabler:key-off"), z = q(() => i.value ? "Hub token set" : T.value ? "Hub token expired" : "Set Hub token"), j = q(() => {
    const f = p.value?.expires_at;
    if (!f) return "";
    const w = new Date(f);
    return isNaN(w.getTime()) ? "" : w.toLocaleDateString();
  });
  function N(f) {
    p.value = f?.authenticated ? f : null;
    const w = yo(f);
    i.value = w, l.value = w;
  }
  async function P() {
    try {
      const { data: f } = await Bn.get("/api/v1/user/me");
      n.value = !!(f?.success && f?.security?.is_admin);
    } catch (f) {
      ot("modules:auth", f), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function A() {
    try {
      const f = await e.authStatus();
      N(f);
    } catch (f) {
      ot("modules:hub-auth", f);
    }
  }
  async function d() {
    const f = b.value.trim();
    if (!f) {
      y.value = "Paste a Hub token first.";
      return;
    }
    y.value = null, g.value = !0;
    try {
      const w = await e.authenticate(f);
      N(w), yo(w) ? (b.value = "", v.value = !1, await t()) : y.value = "That token is invalid or expired.";
    } catch (w) {
      y.value = Ee(w, "failed to save Hub token");
    } finally {
      g.value = !1;
    }
  }
  async function ee() {
    y.value = null;
    try {
      await e.logout();
    } catch (f) {
      y.value = Ee(f, "failed to clear Hub token");
      return;
    }
    N(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: p,
    hubToken: b,
    showTokenPanel: v,
    hubConnecting: g,
    hubError: y,
    hubOrgs: S,
    hubIdentity: O,
    hubTokenStored: E,
    hubTokenExpired: T,
    hubTokenIcon: U,
    hubTokenButtonLabel: z,
    hubExpiry: j,
    applyHubAuthStatus: N,
    loadAuth: P,
    loadHubAuth: A,
    saveHubToken: d,
    clearHubToken: ee
  };
}
const Rl = ["kickside", "kickside-plugin"], To = "kickside", Bl = "https://portal.wippy.ai/account/tokens", Hl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Ul() {
  const e = fo(Bn), t = B(!0), n = B(null), s = Dl({ hub: e, loadCatalog: In }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: p,
    hubUsable: b,
    hubStatus: v,
    hubToken: g,
    showTokenPanel: y,
    hubConnecting: S,
    hubError: O,
    hubOrgs: E,
    hubIdentity: T,
    hubTokenStored: U,
    hubTokenExpired: z,
    hubTokenIcon: j,
    hubTokenButtonLabel: N,
    hubExpiry: P,
    loadAuth: A,
    loadHubAuth: d,
    saveHubToken: ee,
    clearHubToken: f
  } = s, w = B([]), L = B(""), ue = B("all"), R = B(!1), Q = B(null), K = B(!0), ne = B([]), _ = B(!1), V = B(null), W = B(""), te = B("downloads"), se = zl({
    hub: e,
    installed: w,
    catalog: ne,
    installedDepFor: Le,
    installedCanUpdate: $t,
    installedUpdateDisabledReason: Jt,
    installedCanUninstall: Lt,
    installedIsPrivate: Ot
  }), {
    selected: ie,
    selectedModule: pe,
    detailReadme: we,
    detailEntries: He,
    detailLoading: Ge,
    detailTab: bt,
    detailVersions: Et,
    envVars: Pt,
    requirements: _e,
    detailGroups: Zt,
    versionMeta: it,
    selectedInstalledDep: We,
    selectedCanUpdate: vt,
    selectedUpdateDisabledReason: st,
    selectedCanUninstall: Ze,
    selectedIsPrivate: Ue,
    openDetail: Ve,
    closeDetail: Ie,
    refreshSelectedDetail: Ye
  } = se, Xe = El({
    hub: e,
    selected: ie,
    selectedInstalledDep: We,
    installedIsRoot: Oe,
    installedUninstallDisabledReason: Xt,
    installedCanUninstall: Lt,
    refreshAll: Ut,
    refreshSelectedDetail: Ye,
    showToast: x,
    notifyModulesChanged: oo
  }), {
    uninstallDialogOpen: Tt,
    uninstallDep: at,
    uninstallPolicy: Je,
    uninstallRunning: je,
    uninstallPreviewLoading: Ft,
    uninstallPreview: $,
    uninstallExecution: I,
    uninstallCode: D,
    uninstallError: H,
    uninstallRequiredBy: Y,
    uninstallPhase: J,
    uninstallElapsedSec: me,
    selectedUninstallBlockedReason: Se,
    uninstallBlockedReason: lt,
    uninstallActionBlockedReason: Vt,
    openUninstallDialog: ve,
    previewUninstall: De,
    runUninstall: rt
  } = Xe, gt = Vl({
    hub: e,
    installed: w,
    installedError: Q,
    installedCanUpdate: $t,
    installedIsRoot: Oe,
    showToast: x,
    notifyModulesChanged: oo,
    refreshAll: Ut,
    refreshSelectedDetail: Ye
  }), {
    updateScanLoading: yt,
    updateAllRunning: ke,
    availableUpdates: Pe,
    updateInfoForDep: ut,
    updateStatusLabel: Qe,
    updateStatusIcon: sn,
    updateStatusBusy: Dt,
    scanInstalledUpdates: _t,
    updateInstalledDependency: Re,
    updateAllAvailable: Ne
  } = gt, kt = q(() => {
    const F = /* @__PURE__ */ new Set();
    for (const de of w.value)
      if (de.installed !== !1)
        for (const jt of ko(de)) F.add(jt);
    return F;
  }), wt = q(() => Hi(ne.value, W.value)), Ce = q(() => wt.value.filter((F) => !St(F))), dt = q(() => W.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((F, de) => (de.total_downloads || 0) - (F.total_downloads || 0)).slice(0, 6)), an = q(() => new Set(dt.value.map(Fn))), It = q(() => Ui(Ce.value.filter((F) => !an.value.has(Fn(F))), te.value)), ct = q(() => w.value.filter((F) => F.installed !== !1).length), pt = q(() => {
    const F = L.value.trim().toLowerCase(), de = ue.value, jt = w.value.filter((Te) => Te.installed === !1 || de === "root" && !Oe(Te) || de === "transitive" && Oe(Te) || de === "local" && Te.source !== "local" ? !1 : F ? [
      Te.component,
      Te.id,
      Te.name,
      Te.namespace,
      Te.version,
      Te.source,
      Bt(Te),
      Ht(Te),
      Eo(Te),
      ht(Te)
    ].filter(Boolean).join(" ").toLowerCase().includes(F) : !0);
    return ji(jt, xe);
  }), et = q(() => w.value.filter((F) => F.installed !== !1 && !!xe(F.component)).length), $e = q(() => pt.value.filter((F) => !!xe(F.component)).length), tt = q(() => l.value && !i.value), ye = B(null), Yt = q(() => ye.value !== null);
  function xe(F) {
    return ne.value.find((de) => Tn(de, F));
  }
  function xt(F) {
    return bn({ full_name: F.component });
  }
  function Rt(F) {
    const de = xe(F.component);
    return de ? on(de) : "tabler:package";
  }
  function Ot(F) {
    return hn(xe(F.component)) || hn(F);
  }
  function Oe(F) {
    return Ni(F || {});
  }
  function Bt(F) {
    return Ki(F);
  }
  function Ht(F) {
    return qi(F);
  }
  function Xt(F) {
    if (Oe(F)) return "";
    const de = Ht(F);
    return de ? `Installed as a dependency; ${de}` : "Installed as a dependency of another module";
  }
  function $t(F) {
    return !!(F?.component && F.source !== "local");
  }
  function Jt(F) {
    return F.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Lt(F) {
    return !!(F && Oe(F));
  }
  function St(F) {
    return ko(F).some((de) => kt.value.has(de));
  }
  function Le(F) {
    return w.value.find((de) => Tn(de, F));
  }
  function x(F, de) {
    const jt = Yo?.toast;
    typeof jt == "function" ? jt({ severity: F === "ok" ? "success" : "error", summary: de }) : (n.value = { kind: F, message: de }, setTimeout(() => {
      n.value?.message === de && (n.value = null);
    }, 5e3));
  }
  function k() {
    ie.value && G({
      full_name: ie.value.component,
      latest_version: ie.value.version,
      description: ie.value.description
    });
  }
  function Ke() {
    const F = ie.value && Le(ie.value.component);
    F && $t(F) && ge(F);
  }
  function Un() {
    const F = ie.value && Le(ie.value.component);
    F && Lt(F) && ve(F);
  }
  async function jn() {
    R.value = !0, Q.value = null;
    try {
      w.value = Ll(await e.listDependencies());
    } catch (F) {
      w.value = [], ot("modules:listDependencies", F), Q.value = Ee(F, "dependency graph unavailable");
    }
    R.value = !1;
  }
  async function In() {
    _.value = !0, V.value = null;
    try {
      ne.value = (await e.fetchAllByKeyword(Rl, 100, !0)).filter(Gi);
    } catch (F) {
      ot("modules:catalog", F), F instanceof qt && (F.code === "UNAUTHORIZED" || F.code === "FORBIDDEN") ? b.value = !1 : V.value = Ee(F, `failed to load ${To} catalog`);
    } finally {
      _.value = !1;
    }
  }
  async function Ut() {
    await Promise.all([jn(), In()]);
  }
  function G(F) {
    const de = Pn(F);
    ye.value = {
      mode: "install",
      component: de,
      version: F.latest_version ? String(F.latest_version) : "",
      currentId: null,
      catalogItem: xe(de) || F,
      installedDep: null
    };
  }
  function ge(F) {
    $t(F) && (ye.value = {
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
  function he() {
    ye.value = null;
  }
  async function ze() {
    await Ut(), await Ye(), he();
  }
  return Rn(() => {
    Zo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Pi(async () => {
    try {
      if (await A(), !i.value) return;
      await d(), await Ut();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: To,
    HUB_PORTAL: Bl,
    UNINSTALL_MIGRATION_OPTIONS: Hl,
    initialLoading: t,
    accessDenied: tt,
    statusBanner: n,
    hubConnected: p,
    hubStatus: v,
    hubToken: g,
    showTokenPanel: y,
    hubConnecting: S,
    hubError: O,
    hubOrgs: E,
    hubIdentity: T,
    hubTokenStored: U,
    hubTokenExpired: z,
    hubTokenIcon: j,
    hubTokenButtonLabel: N,
    hubExpiry: P,
    selected: ie,
    selectedModule: pe,
    detailReadme: we,
    detailEntries: He,
    detailLoading: Ge,
    detailTab: bt,
    detailVersions: Et,
    envVars: Pt,
    requirements: _e,
    detailGroups: Zt,
    versionMeta: it,
    selectedCanUpdate: vt,
    selectedUpdateDisabledReason: st,
    selectedCanUninstall: Ze,
    selectedIsPrivate: Ue,
    selectedUninstallBlockedReason: Se,
    entryName: Il,
    entryDesc: xl,
    entryIcon: Ol,
    installed: w,
    installedFilter: L,
    installedKindFilter: ue,
    installedTotal: ct,
    updateScanLoading: yt,
    updateAllRunning: ke,
    availableUpdates: Pe,
    installedLoading: R,
    installedError: Q,
    installedOpen: K,
    catalog: ne,
    catalogLoading: _,
    catalogError: V,
    catalogInstalledTotal: et,
    visibleCatalogInstalled: $e,
    browseFilter: W,
    sortBy: te,
    availableItems: Ce,
    featured: dt,
    sortedItems: It,
    visibleInstalled: pt,
    catalogItemFor: xe,
    installedAccent: xt,
    installedIcon: Rt,
    installedIsPrivate: Ot,
    installedIsRoot: Oe,
    installedRole: Bt,
    installedUsedBy: Ht,
    installedCanUpdate: $t,
    installedUpdateDisabledReason: Jt,
    installedCanUninstall: Lt,
    installedMigrationSummary: Eo,
    updateInfoForDep: ut,
    updateStatusLabel: Qe,
    updateStatusIcon: sn,
    updateStatusBusy: Dt,
    scanInstalledUpdates: _t,
    updateInstalledDependency: Re,
    updateAllAvailable: Ne,
    installDialogOpen: Yt,
    installTarget: ye,
    closeInstallDialog: he,
    onInstallChanged: ze,
    uninstallDialogOpen: Tt,
    uninstallDep: at,
    uninstallPolicy: Je,
    uninstallRunning: je,
    uninstallPreviewLoading: Ft,
    uninstallPreview: $,
    uninstallExecution: I,
    uninstallCode: D,
    uninstallError: H,
    uninstallRequiredBy: Y,
    uninstallBlockedReason: lt,
    uninstallActionBlockedReason: Vt,
    uninstallPhase: J,
    uninstallElapsedSec: me,
    previewUninstall: De,
    executionStepLabel: Wo,
    openDetail: Ve,
    closeDetail: Ie,
    detailInstall: k,
    detailUpdate: Ke,
    detailUninstall: Un,
    refreshAll: Ut,
    saveHubToken: ee,
    clearHubToken: f,
    openUpdateDialog: ge,
    openUninstallDialog: ve,
    installedUninstallDisabledReason: Xt,
    runUninstall: rt
  };
}
const jl = ["aria-label", "aria-busy"], Nl = /* @__PURE__ */ Wt({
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
    const n = e, s = t, i = B(null);
    async function l() {
      await mn();
      const b = i.value;
      b && (n.visible && !b.open ? b.showModal() : !n.visible && b.open && b.close());
    }
    function p(b) {
      b.preventDefault(), n.busy || s("close");
    }
    return qe(() => n.visible, l), Rn(l), co(() => {
      i.value?.open && i.value.close();
    }), (b, v) => (a(), u("dialog", {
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
        class: ae(e.headerClass)
      }, [
        le(b.$slots, "header"),
        m(o(ce), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (g) => s("close"))
        }, {
          default: oe(() => [...v[2] || (v[2] = [
            M("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      r("div", {
        class: ae(e.contentClass)
      }, [
        le(b.$slots, "default")
      ], 2),
      b.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: ae(e.footerClass)
      }, [
        le(b.$slots, "footer")
      ], 2)) : h("", !0)
    ], 40, jl));
  }
}), Kl = ["aria-expanded", "aria-controls", "aria-label", "disabled"], ql = { class: "p-select-label" }, Gl = {
  key: 0,
  class: "kx-ps-val"
}, Wl = { class: "kx-ps-val-label" }, Zl = {
  key: 1,
  class: "kx-ps-ph"
}, Yl = { class: "p-select-dropdown" }, Xl = { class: "p-select-overlay kx-ps-panel" }, Jl = { class: "p-select-header" }, Ql = ["aria-label", "aria-controls", "aria-activedescendant"], er = ["id", "aria-label"], tr = {
  class: "p-select-option-group",
  role: "presentation"
}, nr = ["id", "aria-selected", "onClick", "onMousemove"], or = { class: "kx-ps-opt-body" }, ir = { class: "kx-ps-opt-title" }, sr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, ar = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, lr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, rr = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, ur = ["disabled"], Fo = /* @__PURE__ */ Wt({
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
    const n = e, s = t, i = B(null), l = B(null), p = B(!1), b = B(""), v = B(0), g = Di(), y = q(() => {
      const z = b.value.trim().toLowerCase(), j = /* @__PURE__ */ new Map();
      for (const P of n.items) {
        if (!n.remote && z && ![P.title, P.subtitle, P.id, P.group].some((ee) => ee?.toLowerCase().includes(z))) continue;
        const A = P.group || "Other", d = j.get(A);
        d ? d.push(P) : j.set(A, [P]);
      }
      let N = 0;
      return [...j.entries()].sort((P, A) => P[0].localeCompare(A[0])).map(([P, A]) => ({ group: P, items: A.map((d) => ({ item: d, index: N++ })) }));
    }), S = q(() => y.value.flatMap((z) => z.items)), O = q(() => n.items.find((z) => z.id === n.modelValue)), E = q(() => S.value[v.value] ? `${g}-${v.value}` : void 0);
    qe(b, () => {
      v.value = 0;
    }), qe([p, b], ([z, j]) => {
      z && n.remote && s("search", j);
    }), qe(() => n.disabled, (z) => {
      z && (p.value = !1);
    }), qe(p, async (z) => {
      if (!z) {
        i.value?.focus();
        return;
      }
      b.value = "", v.value = Math.max(0, S.value.findIndex(({ item: j }) => j.id === n.modelValue)), await mn(), l.value?.focus();
    });
    function T(z) {
      n.disabled || n.loading || (s("update:modelValue", z.id), p.value = !1);
    }
    async function U(z) {
      if (z.key === "Escape" && p.value) {
        z.preventDefault(), z.stopPropagation(), p.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(z.key)) return;
      if (z.preventDefault(), !p.value) {
        p.value = !0;
        return;
      }
      if (z.key === "Enter") {
        const P = S.value[v.value];
        P && T(P.item);
        return;
      }
      const j = S.value.length - 1;
      v.value = z.key === "Home" ? 0 : z.key === "End" ? j : Math.max(0, Math.min(j, v.value + (z.key === "ArrowDown" ? 1 : -1))), await mn(), i.value?.getRootNode()?.querySelector(`[id="${E.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (z, j) => (a(), u(X, null, [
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
        onClick: j[0] || (j[0] = (N) => p.value = !p.value),
        onKeydown: U
      }, [
        r("span", ql, [
          O.value ? (a(), u("span", Gl, [
            m(o(C), {
              icon: O.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", Wl, c(O.value.title), 1)
          ])) : (a(), u("span", Zl, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", Yl, [
          m(o(C), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Kl),
      m(ci, {
        open: p.value,
        "onUpdate:open": j[3] || (j[3] = (N) => p.value = N),
        anchor: i.value
      }, {
        default: oe(() => [
          r("div", Xl, [
            r("div", Jl, [
              Be(r("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": j[1] || (j[1] = (N) => b.value = N),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(g),
                "aria-activedescendant": E.value,
                onKeydown: U
              }, null, 40, Ql), [
                [On, b.value]
              ])
            ]),
            r("ul", {
              id: o(g),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(X, null, re(y.value, (N) => (a(), u(X, {
                key: N.group
              }, [
                r("li", tr, c(N.group), 1),
                (a(!0), u(X, null, re(N.items, ({ item: P, index: A }) => (a(), u("li", {
                  id: `${o(g)}-${A}`,
                  key: P.id,
                  class: ae(["p-select-option kx-ps-option", { "p-select-option-selected": P.id === e.modelValue, "p-focus": A === v.value }]),
                  role: "option",
                  "aria-selected": P.id === e.modelValue,
                  onClick: (d) => T(P),
                  onMousemove: (d) => v.value = A
                }, [
                  m(o(C), {
                    icon: P.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", or, [
                    r("span", ir, c(P.title), 1),
                    P.subtitle ? (a(), u("span", sr, c(P.subtitle), 1)) : h("", !0)
                  ])
                ], 42, nr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", ar, "Loading…")) : !S.value.length && !e.error ? (a(), u("li", lr, "No matches")) : h("", !0)
            ], 8, er),
            e.error ? (a(), u("div", rr, c(e.error), 1)) : h("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: j[2] || (j[2] = (N) => s("more"))
            }, "Load more", 8, ur)) : h("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function lo() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function dr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.length > 0 ? "warnings" : "clean";
}
const Vo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function cr(e) {
  return e.severity !== "critical";
}
const pr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Do(e) {
  return pr.includes(e) ? e : "clean";
}
function fr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function mr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  for (const b of t.modules || []) {
    const v = String(b.module || ""), g = b.version ? String(b.version) : void 0, y = (b.findings || []).map((S, O) => ({
      id: `${v}#${O}`,
      module: v,
      version: g,
      severity: fr(S.severity),
      title: String(S.title || "Issue"),
      detail: S.detail ? String(S.detail) : void 0,
      location: S.location ? String(S.location) : void 0
    }));
    for (const S of y) s.push(S);
    n.push({
      module: v,
      version: g,
      status: Do(b.status),
      summary: b.summary ? String(b.summary) : void 0,
      findings: y
    });
  }
  const i = typeof t.total == "number" ? t.total : n.length, l = typeof t.scanned == "number" ? t.scanned : n.length;
  return {
    status: t.overall_status ? Do(t.overall_status) : dr(s),
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    modules: n,
    findings: s,
    scanned: l,
    total: i
  };
}
function hr({ props: e, hub: t, plan: n, activeSection: s, versionArg: i, requirementPayload: l, invalidatePlan: p, refreshPlan: b, planCurrent: v }) {
  const g = B([]), y = B({}), S = B({}), O = q(() => {
    const $ = /* @__PURE__ */ new Map();
    for (const I of g.value) {
      const D = String(I.module || "");
      $.has(D) || $.set(D, []), $.get(D).push(I);
    }
    return Array.from($.entries()).map(([I, D]) => ({ module: I, items: D, direct: !D.every((H) => Ln(H, e.component)) })).sort((I, D) => I.direct === D.direct ? I.module.localeCompare(D.module) : I.direct ? -1 : 1);
  }), E = q(() => g.value.filter(($) => !Ln($, e.component))), T = q(() => g.value.filter(($) => !we($))), U = q(() => g.value.length - E.value.length), z = q(() => {
    const $ = [];
    for (const I of g.value) {
      const D = fe(I);
      !D || !I.required && !I.missing || R(y.value[D]) && $.push(D);
    }
    return $;
  }), j = q(() => g.value.filter(($) => !R(y.value[fe($)])).length), N = q(() => it().length), P = B(!1), A = B(null);
  let d = null;
  const ee = B(0), f = B({}), w = q(() => Object.keys(f.value).length);
  let L = 0;
  const ue = /* @__PURE__ */ new Set();
  function R($) {
    return $ == null || $ === "" || typeof $ == "string" && !$.trim() || Array.isArray($) && $.length === 0 || typeof $ == "object" && Object.keys($).length === 0;
  }
  function Q($) {
    return $ == null ? "" : typeof $ == "object" ? JSON.stringify($) : String($);
  }
  function K($) {
    if ($.expected_type) return $.expected_type;
    const I = [$.value, $.default, ...($.suggestions || []).map((D) => D.value)];
    for (const D of I) {
      if (typeof D == "boolean" || typeof D == "number") return typeof D;
      if (Array.isArray(D)) return "array";
      if (D && typeof D == "object") return "object";
    }
    return "string";
  }
  function ne($, I) {
    if (typeof I != "string") return I;
    const D = I.trim(), H = K($);
    if (H === "boolean") return /^(true|false)$/.test(D) ? D === "true" : I;
    if (H === "number" || H === "integer") return D && Number.isFinite(Number(D)) ? Number(D) : I;
    if (H === "array" || H === "object")
      try {
        return JSON.parse(D);
      } catch {
        return I;
      }
    return I;
  }
  function _($, I) {
    const D = K($);
    return D === "array" ? Array.isArray(I) : D === "object" ? I !== null && typeof I == "object" && !Array.isArray(I) : D === "integer" ? typeof I == "number" && Number.isInteger(I) : typeof I === D && (D !== "number" || Number.isFinite(I));
  }
  function V($, I) {
    const D = fe($);
    if (!D || we($)) return;
    const H = ne($, I ?? "");
    JSON.stringify(y.value[D]) !== JSON.stringify(H) && (ue.add(D), y.value = { ...y.value, [D]: H }, p());
  }
  function W($) {
    const I = y.value[fe($)];
    return !we($) && !R(I) && !_($, I);
  }
  function te($) {
    const I = K($);
    return I === "boolean" ? "expects true or false" : `expects ${I === "integer" || I === "object" || I === "array" ? "an" : "a"} ${I}`;
  }
  const se = q(() => g.value.filter(W).map(fe).filter(Boolean));
  function ie($) {
    return Q(y.value[fe($)]);
  }
  function pe($) {
    return ($.required || $.missing) === !0 && R(y.value[fe($)]);
  }
  function we($) {
    return Ln($, e.component) && $.missing !== !0 && $.value_source !== "provided" && $.value_source !== "provided_bare" && !ue.has(fe($));
  }
  function He($) {
    const I = /* @__PURE__ */ new Set(), D = [];
    for (const H of $.suggestions || []) {
      const Y = Q(H.value).trim();
      if (!Y || I.has(Y)) continue;
      I.add(Y);
      const J = String(H.label || Y).trim(), me = [H.kind, H.source, H.description].filter(Boolean).map(String).join(" | ");
      D.push({ label: J && J !== Y ? `${J} (${Y})` : Y, value: Y, title: me });
    }
    return D;
  }
  function Ge() {
    const $ = {}, I = (H, Y) => {
      if (H = String(H || "").trim(), !H) return;
      $[H] = Y;
      const J = H.includes(":") && H.split(":").pop() || "";
      J && $[J] === void 0 && ($[J] = $[H]);
    }, D = e.installedDep?.parameters;
    if (Array.isArray(D))
      for (const H of D)
        I(H.name, H.value);
    else if (D && typeof D == "object")
      for (const [H, Y] of Object.entries(D)) I(H, Y);
    return $;
  }
  async function bt() {
    if (S.value = {}, !!t)
      try {
        const $ = await t.listDependencies({ includeEntries: !1, includeMigrations: !1 }), I = {}, D = (H, Y) => {
          H = String(H || "").trim();
          const J = String(Y ?? "").trim();
          if (!H || !J || I[H] !== void 0) return;
          I[H] = Y;
          const me = H.includes(":") && H.split(":").pop() || "";
          me && I[me] === void 0 && (I[me] = I[H]);
        };
        for (const H of $.dependencies || []) {
          const Y = H.parameters;
          if (Array.isArray(Y))
            for (const J of Y) D(J.name, J.value);
          else if (Y && typeof Y == "object")
            for (const [J, me] of Object.entries(Y)) D(J, me);
        }
        S.value = I;
      } catch ($) {
        ot("install:dependency-parameters", $);
      }
  }
  function Et($) {
    for (const I of n.value?.recommended_parameters || [])
      if (I.name === $ && Q(I.value).trim() !== "") return Q(I.value);
    return "";
  }
  function Pt($) {
    const I = [
      fe($),
      String($.parameter_name || ""),
      String($.full_id || ""),
      String($.name || ""),
      String($.short_name || "")
    ].map((D) => D.trim()).filter(Boolean);
    for (const D of I) {
      const H = Q(S.value[D]).trim();
      if (H) return H;
      const Y = D.includes(":") && D.split(":").pop() || "";
      if (Y) {
        const J = Q(S.value[Y]).trim();
        if (J) return J;
      }
    }
    return "";
  }
  function _e($) {
    const I = fe($);
    if (!I || we($) || String(y.value[I] ?? "").trim()) return "";
    const H = Et(I).trim();
    if (H) return H;
    const Y = Pt($);
    if (Y) return Y;
    const J = Q($.default).trim();
    if (J) return J;
    const me = He($).map((lt) => lt.value).filter(Boolean);
    if (me.length === 1) return me[0];
    const Se = Zt($);
    return Se.length && Se[0].score > 0 && (Se.length === 1 || Se[0].score > Se[1].score) ? Se[0].value : "";
  }
  function Zt($) {
    return String($.expected_kind || "").trim() !== "security.scope" ? [] : ($.suggestions || []).map((I) => {
      const D = Q(I.value).trim(), H = String(I.label || "").toLowerCase(), Y = String(I.description || "").toLowerCase();
      let J = 0;
      return D || (J -= 1e3), (H.includes("system") || Y.includes("system") || Y.includes("internal")) && (J -= 50), (H.includes("admin") || Y.includes("full access") || Y.includes("assign sparingly")) && (J -= 50), (Y.includes("signed-in") || Y.includes("authenticated")) && (J += 30), (H === "user" || H === "member") && (J += 20), { value: D, score: J };
    }).filter((I) => I.value).sort((I, D) => D.score - I.score || I.value.localeCompare(D.value));
  }
  function it() {
    const $ = [];
    for (const I of T.value) {
      if (!pe(I)) continue;
      const D = fe(I), H = _e(I);
      D && H && $.push({ name: D, value: H });
    }
    return $;
  }
  function We($) {
    return _e($) !== "";
  }
  function vt($) {
    const I = fe($), D = _e($);
    if (!I || !D) {
      s.value = "requirements", ee.value++;
      return;
    }
    V($, D);
  }
  function st() {
    const $ = it();
    if (!$.length) {
      s.value = "requirements", ee.value++;
      return;
    }
    for (const I of $) {
      const D = g.value.find((H) => fe(H) === I.name);
      D && V(D, String(I.value));
    }
  }
  function Ze() {
    return T.value.filter(($) => R(y.value[fe($)]) && ($.missing || $.value_source === "conflict" || $.expected_type || He($).length)).map(($) => ({ name: $.full_id || fe($) }));
  }
  const Ue = q(() => Ze().length);
  function Ve($, I) {
    return R(I) || !_($, I) ? !1 : !$.expected_kind || !!$.suggestions?.some((D) => D.value === I);
  }
  function Ie($) {
    const I = { ...f.value }, D = { ...y.value };
    for (const H of $) {
      const Y = I[H];
      Y?.value !== void 0 && (D[H] = Y.value, ue.add(H), delete I[H]);
    }
    return y.value = D, p(), I;
  }
  async function Ye($) {
    if (!v.value || P.value) return;
    const I = Ie($), D = L;
    if (await b(), D !== L || !v.value) return;
    const H = {};
    for (const Y of T.value) {
      const J = fe(Y), me = I[J];
      me && R(y.value[J]) && Y.expected_type === me.expected_type && Y.expected_kind === me.expected_kind && Ve(Y, me.value) && (H[J] = me);
    }
    f.value = H;
  }
  function Xe($) {
    const I = { ...f.value };
    for (const D of $) delete I[D];
    f.value = I;
  }
  function Tt($) {
    !v.value || P.value || Ie($);
  }
  async function at($) {
    const I = Ze();
    if (!v.value || !I.length || P.value) return;
    je();
    const D = L, H = new AbortController();
    d = H, P.value = !0, A.value = null, f.value = {}, await new Promise((Y) => {
      let J = !1, me = !1;
      const Se = (ve) => {
        if (J) return;
        if (J = !0, clearTimeout(lt), H.signal.aborted || D !== L || d !== H) {
          Y();
          return;
        }
        d = null;
        const De = ve && typeof ve == "object" ? ve : {};
        if (De.success === !0) {
          const rt = new Set(I.map((ke) => ke.name)), gt = {}, yt = new Map((De.requirements || []).map((ke) => [ke.full_id, ke]));
          g.value = g.value.map((ke) => ({
            ...ke,
            resolution_error: yt.get(ke.full_id)?.resolution_error
          }));
          for (const ke of De.parameters || []) {
            const Pe = g.value.find((ut) => (ut.full_id || fe(ut)) === ke.name || fe(ut) === ke.name);
            if (!Pe || !rt.has(Pe.full_id || fe(Pe)) || !Ve(Pe, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              A.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            gt[fe(Pe)] = { ...Pe, value: ke.value, choice_reason: ke.reason };
          }
          f.value = gt, Object.keys(gt).length ? A.value = { tone: "success", message: "Review AI suggestions before applying." } : A.value || (A.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          A.value = {
            tone: "warning",
            code: De.code,
            kind: De.kind,
            details: De.details,
            message: De.error || "AI could not resolve these settings. Choose a value manually."
          };
        P.value = !1, Y();
      }, lt = setTimeout(() => {
        Se({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), H.abort();
      }, 2e4);
      H.signal.addEventListener("abort", () => {
        J || (J = !0, clearTimeout(lt), Y());
      }, { once: !0 });
      const Vt = {
        component: e.component,
        ...i() ? { version: i() } : {},
        ...e.mode === "update" && e.currentId ? { current_id: e.currentId } : {},
        ...l(),
        requirements: I,
        signal: H.signal,
        accept: () => {
          J || (me = !0);
        },
        respond: Se
      };
      $?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: Vt, bubbles: !0, composed: !0 })), me || Se({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function Je($, I) {
    n.value = $, g.value = ($.requirements || []).filter((Y) => Y.name !== "required_setup" && Y.short_name !== "required_setup");
    const D = Ge(), H = {};
    for (const Y of g.value) {
      const J = fe(Y);
      if (!J) continue;
      const me = String(Y.name || Y.short_name || J.split(":").pop() || "");
      H[J] = (ue.has(J) ? I[J] : R(I[J]) ? void 0 : I[J]) ?? D[J] ?? D[me] ?? S.value[J] ?? S.value[me] ?? Y.value ?? Y.default ?? "";
    }
    y.value = H;
    for (const Y of ue)
      Y in H || ue.delete(Y);
  }
  function je() {
    d?.abort(), d = null, P.value = !1, L++, f.value = {}, A.value = null;
  }
  function Ft() {
    je(), g.value = [], y.value = {}, ue.clear(), S.value = {}, P.value = !1, A.value = null;
  }
  return {
    pendingSuggestions: f,
    pendingCount: w,
    acceptSuggestions: Ye,
    rejectSuggestions: Xe,
    editSuggestions: Tt,
    displayValue: Q,
    requirements: g,
    parameterValues: y,
    installedParameterHints: S,
    requirementGroups: O,
    rootRequirements: E,
    editableRequirements: T,
    transitiveRequirementCount: U,
    missingRequirements: z,
    boundRequirementCount: j,
    autoFitCount: N,
    aiResolving: P,
    aiResolutionNotice: A,
    typeInvalidRequirements: se,
    highlightTick: ee,
    aiResolvableCount: Ue,
    setParameter: V,
    requirementTypeInvalid: W,
    requirementTypeHint: te,
    requirementValue: ie,
    requirementMissing: pe,
    requirementReadOnly: we,
    requirementOptions: He,
    loadInstalledParameterHints: bt,
    applyPlan: Je,
    recommendedValueFor: Et,
    hintedValueFor: Pt,
    autoFitValue: _e,
    canAutoFitRequirement: We,
    autoFitRequirement: vt,
    autoFitRequirements: st,
    resolveRequirementsWithAI: at,
    abortAI: je,
    resetRequirements: Ft
  };
}
function Nn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function br({ props: e, hub: t, plan: n, planCurrent: s, versionArg: i }) {
  const l = B(lo()), p = B(/* @__PURE__ */ new Set()), b = B(!1);
  let v = 0, g = null;
  const y = q(() => l.value.findings.filter(cr)), S = q(() => y.value.filter((N) => !p.value.has(N.id)));
  function O(N) {
    const P = new Set(p.value);
    P.add(N.id), p.value = P;
  }
  function E() {
    const N = new Set(p.value);
    for (const P of y.value) N.add(P.id);
    p.value = N;
  }
  function T(N) {
    const P = N ? Nn(N) : null;
    P !== g && (v++, g = P, l.value = { ...lo(), total: N?.length || 0 }, p.value = /* @__PURE__ */ new Set(), b.value = !1);
  }
  async function U() {
    if (!t || !e.component || !s.value) return;
    const N = n.value?.graph || [], P = Nn(N), A = ++v;
    p.value = /* @__PURE__ */ new Set(), b.value = !1, l.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: N.length };
    try {
      const d = await t.scan({ component: e.component, version: i() });
      if (A !== v) return;
      const ee = mr(d);
      if (Nn(ee.modules) !== P)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      l.value = ee;
    } catch (d) {
      if (A === v) {
        const ee = d instanceof qt && (d.status === 404 || d.code === "UNKNOWN" || d.code === "NETWORK");
        l.value = ee ? { status: "unavailable", modules: [], findings: [], scanned: 0, total: N.length, error: "Security scan unavailable" } : { status: "error", modules: [], findings: [], scanned: 0, total: N.length, error: Ee(d, "scan failed") };
      }
    }
  }
  function z() {
    const N = n.value?.graph || [];
    v++, l.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: N.length,
      summary: "Security scan skipped by operator."
    }, p.value = /* @__PURE__ */ new Set(), b.value = !1;
  }
  function j() {
    v++;
  }
  return { scan: l, acknowledged: p, criticalConfirmed: b, softFindings: y, unacknowledgedSoft: S, acknowledge: O, acknowledgeAllSoft: E, resetScanForPlan: T, runScanNow: U, skipScan: z, cancelScan: j };
}
const vr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Kn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function gr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function yr(e, t) {
  const n = fo(Bn), s = B("overview"), i = B(""), l = B("pin"), p = B([]), b = B(!1), v = q(() => [
    { label: "latest", value: "" },
    ...p.value.map((G) => String(G.version || "")).filter(Boolean).map((G) => ({ label: G, value: G }))
  ]), g = q(() => p.value.find((G) => G.version === i.value) || p.value[0]);
  function y() {
    const G = i.value.trim().replace(/^>=?/, "");
    if (G)
      return l.value === "track" ? `>=${G}` : G;
  }
  const S = q(() => e.installedDep ? ht(e.installedDep) : ""), O = B(""), E = B(!1), T = B(null), U = B(!1), z = B(!1), j = B(null), N = B(null), P = B(null), A = q(() => (T.value?.graph || []).filter((G) => G.direct || G.module === e.component)), d = q(() => (T.value?.graph || []).filter((G) => !G.direct && G.module !== e.component)), ee = q(() => Wi(T.value?.graph || [])), f = q(() => {
    const G = [], ge = (he, ze) => {
      for (const F of he)
        G.push({ ...F, level: ze }), ge(F.children, ze + 1);
    };
    return ge(ee.value, 0), G;
  }), w = q(() => T.value?.module_count || T.value?.graph?.length || 0), L = q(() => (T.value?.graph || []).reduce((G, ge) => G + (ge.size_bytes || 0), 0));
  function ue(G) {
    return Xi(G, { currentVersion: S.value, targetModule: e.component });
  }
  const R = hr({ props: e, hub: n, plan: T, activeSection: s, versionArg: y, requirementPayload: xt, invalidatePlan: x, refreshPlan: St, planCurrent: z }), {
    pendingSuggestions: Q,
    pendingCount: K,
    acceptSuggestions: ne,
    rejectSuggestions: _,
    editSuggestions: V,
    displayValue: W,
    requirements: te,
    requirementGroups: se,
    rootRequirements: ie,
    transitiveRequirementCount: pe,
    parameterValues: we,
    editableRequirements: He,
    missingRequirements: Ge,
    boundRequirementCount: bt,
    autoFitCount: Et,
    aiResolvableCount: Pt,
    aiResolving: _e,
    aiResolutionNotice: Zt,
    resolveRequirementsWithAI: it,
    highlightTick: We,
    setParameter: vt,
    requirementValue: st,
    requirementMissing: Ze,
    requirementReadOnly: Ue,
    requirementOptions: Ve,
    typeInvalidRequirements: Ie,
    requirementTypeInvalid: Ye,
    requirementTypeHint: Xe,
    canAutoFitRequirement: Tt,
    autoFitRequirement: at,
    autoFitRequirements: Je,
    loadInstalledParameterHints: je,
    applyPlan: Ft,
    resetRequirements: $,
    abortAI: I
  } = R, D = B("up"), H = B([]), Y = q(() => H.value.length > 0), J = q({
    get: () => Y.value ? "up" : D.value,
    set: (G) => {
      D.value = G;
    }
  }), me = q(() => Y.value ? [Kn[0]] : Kn), Se = q(() => T.value?.migrations || []), lt = q(() => T.value?.dependency?.id || T.value?.install_payload?.id || ""), Vt = br({ props: e, hub: n, plan: T, planCurrent: z, versionArg: y }), {
    scan: ve,
    acknowledged: De,
    criticalConfirmed: rt,
    softFindings: gt,
    unacknowledgedSoft: yt,
    acknowledge: ke,
    acknowledgeAllSoft: Pe,
    resetScanForPlan: ut,
    runScanNow: Qe,
    skipScan: sn,
    cancelScan: Dt
  } = Vt, _t = q(() => {
    const G = U.value || _e.value ? { tone: "loading" } : K.value ? { tone: "warn", badge: String(K.value) } : Ge.value.length || Ie.value.length ? { tone: "danger", badge: String(Ge.value.length + Ie.value.length) } : te.value.length ? { tone: "ok" } : { tone: "none" }, ge = {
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
      modules: U.value ? { tone: "loading" } : T.value ? { tone: "none", badge: String(w.value) } : { tone: "none" },
      requirements: G,
      scan: { tone: ge, badge: ve.value.findings.length ? String(ve.value.findings.length) : void 0 },
      review: Se.value.length ? { tone: "none", badge: String(Se.value.length) } : { tone: "none" }
    };
  }), Re = B(!1), Ne = B(!1), kt = B(null), wt = B(null), Ce = B(null), dt = B(null), an = q(() => qn(kt.value || dt.value)), It = B(""), ct = B(0);
  let pt = null, et = null, $e = 0, tt = 0, ye = 0;
  function Yt() {
    It.value = "", ct.value = 0;
    const G = Date.now();
    pt = setInterval(() => {
      ct.value = Math.floor((Date.now() - G) / 1e3);
    }, 250);
    try {
      const ge = Qi("keeper.hub", (he) => {
        const ze = vr[gr(he)];
        ze && (It.value = ze);
      });
      et = typeof ge == "function" ? ge : null;
    } catch {
      et = null;
    }
  }
  function xe() {
    if (pt && (clearInterval(pt), pt = null), et) {
      try {
        et();
      } catch {
      }
      et = null;
    }
  }
  function xt() {
    const G = [], ge = [];
    for (const he of He.value) {
      const ze = fe(he);
      if (!ze) continue;
      const F = we.value[ze], de = typeof F == "string" ? F.trim() : F;
      if (de == null || de === "") continue;
      (Ln(he, e.component) ? ge : G).push({ name: ze, value: de });
    }
    return {
      parameters: G.length ? G : void 0,
      requirement_bindings: ge.length ? ge : void 0
    };
  }
  function Rt(G, ge) {
    const he = Yo?.toast;
    typeof he == "function" && he({ severity: G === "ok" ? "success" : "error", summary: ge });
  }
  async function Ot(G) {
    if (!n || !e.component || !z.value || T.value?.applicable === !1 || K.value || _e.value) return;
    const ge = ++ye, he = () => ge === ye && e.open;
    G ? Ne.value = !0 : Re.value = !0, kt.value = null, Ce.value = null, wt.value = null, dt.value = null, G || Yt();
    let ze = !1;
    try {
      if (!G && e.mode === "update" && e.component === An) {
        if (await io(n)) throw new Error(hi);
        if (!he()) return;
      }
      const F = await n.install({
        component: e.component,
        version: y(),
        id: e.mode === "update" && e.currentId ? e.currentId : void 0,
        dry_run: G || void 0,
        migration_policy: J.value,
        ...xt()
      });
      if (!he()) return;
      if (F.success !== !0) throw new qt("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, F);
      if (G || await Ji(n, H.value, {
        isCurrent: he,
        onPhase: (de) => {
          It.value = de;
        }
      }), !he()) return;
      if (kt.value = F, !G) {
        const de = e.mode === "update" ? "updated" : "installed";
        Rt("ok", `Module ${de}: ${F.dependency?.id || e.component}`), oo(), ze = !0;
      }
    } catch (F) {
      if (!he()) return;
      ot("install:run", F), F instanceof qt && (Ce.value = F.code, dt.value = F.details), wt.value = Ee(F, G ? "preview failed" : "install failed"), Rt("error", wt.value);
    } finally {
      ge === ye && (G ? Ne.value = !1 : (Re.value = !1, xe()));
    }
    ze && t("changed");
  }
  const Oe = q(() => !T.value || j.value ? "modules" : K.value || _e.value || Ge.value.length || Ie.value.length || !z.value || T.value.applicable === !1 || te.value.some((G) => G.invalid) ? "requirements" : ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !rt.value || yt.value.length ? "scan" : null), Bt = q(() => Re.value || Ne.value || U.value || !T.value || !!j.value || !z.value || K.value > 0 || _e.value || ve.value.status === "scanning" || s.value === "scan" && ve.value.status === "idle"), Ht = q(() => {
    if (K.value) return `Review ${K.value} AI suggestion${K.value === 1 ? "" : "s"}`;
    if (_e.value) return "Resolving settings…";
    if (!z.value) return "Validating settings…";
    const G = Ge.value.length;
    return G ? `${G} required setting${G === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Xt = q(() => Re.value || Ne.value || U.value || !T.value || !!j.value || !z.value || K.value > 0 || _e.value), $t = q(() => Re.value ? e.mode === "update" ? "Updating…" : "Installing…" : Oe.value === "scan" && ve.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : Oe.value === "scan" && s.value === "scan" && (ve.value.status === "warnings" || ve.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Jt() {
    if (Bt.value) return;
    const G = Oe.value;
    if (G === "requirements") {
      s.value = "requirements", We.value++;
      return;
    }
    if (G === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ve.value.status === "idle" || ve.value.status === "scanning" || ve.value.status === "critical" && !rt.value || (Pe(), Oe.value)) return;
    }
    if (G === "modules") {
      s.value = "modules";
      return;
    }
    Ot(!1);
  }
  function Lt() {
    if (!z.value || T.value?.applicable === !1 || K.value || _e.value || te.value.some((G) => G.invalid) || Ge.value.length || Ie.value.length) {
      s.value = "requirements", We.value++;
      return;
    }
    s.value = "review", Ot(!0);
  }
  async function St() {
    if (!n || !e.component) return;
    Le && (clearTimeout(Le), Le = null);
    const G = ++$e;
    z.value = !1, U.value = !0, j.value = null, N.value = null, P.value = null;
    const ge = { ...we.value };
    try {
      const he = await n.planInstall({
        component: e.component,
        version: y(),
        id: e.mode === "update" && e.currentId ? e.currentId : void 0,
        run_migrations: J.value === "up",
        ...xt()
      });
      if (G !== $e || !e.open) return;
      const ze = Yi(he.requirements || []);
      H.value = ze, Ft(he, ge), z.value = !0, ut(he.graph || []);
    } catch (he) {
      if (G !== $e || !e.open) return;
      ot("install:plan", he), T.value = null, ve.value = lo(), j.value = Ee(he, "failed to plan install"), he instanceof qt && (N.value = he.code, P.value = he.details);
    } finally {
      G === $e && (U.value = !1);
    }
  }
  let Le = null;
  function x() {
    $e++, z.value = !1, I(), k();
  }
  function k() {
    Le && clearTimeout(Le), Le = setTimeout(() => {
      St();
    }, 350);
  }
  async function Ke() {
    if (p.value = [], !(!n || !e.component)) {
      b.value = !0;
      try {
        const G = await n.listVersions(e.component);
        p.value = G.items || [];
      } catch (G) {
        ot("install:versions", G);
      } finally {
        b.value = !1;
      }
    }
  }
  async function Un() {
    if (O.value = "", !(!n || !e.component)) {
      E.value = !0;
      try {
        const G = await n.getReadme(e.component);
        O.value = G.content || "";
      } catch {
      } finally {
        E.value = !1;
      }
    }
  }
  function jn() {
    $e++, s.value = "overview", T.value = null, z.value = !1, H.value = [], Re.value = !1, Ne.value = !1, j.value = null, N.value = null, P.value = null, J.value = "up", kt.value = null, wt.value = null, Ce.value = null, dt.value = null, $(), ut(), O.value = "", p.value = [];
  }
  async function In() {
    const G = ++tt;
    jn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Ke(), Un(), je()]), !(!e.open || G !== tt) && (e.mode === "update" && !i.value && p.value.length && (i.value = String(p.value[0].version || "")), await St());
  }
  qe(() => e.open, (G) => {
    if (G) {
      In();
      return;
    }
    I(), xe(), ye++, Re.value = !1, Ne.value = !1, tt++, $e++, Dt(), Le && (clearTimeout(Le), Le = null);
  }, { immediate: !0 }), qe([i, l], () => {
    e.open && n && x();
  }, { flush: "sync" }), qe(J, () => {
    e.open && n && T.value && x();
  }, { flush: "sync" }), po(() => {
    ye++, I(), xe(), tt++, $e++, Dt(), Le && clearTimeout(Le);
  });
  function Ut() {
    I(), ye++, Re.value = !1, Ne.value = !1, xe(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: _t,
    blockingSection: Oe,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: b,
    versionMeta: g,
    currentVersion: S,
    // overview
    readme: O,
    readmeLoading: E,
    // plan
    plan: T,
    planCurrent: z,
    planLoading: U,
    planError: j,
    planCode: N,
    planErrorDetails: P,
    directModules: A,
    transitiveModules: d,
    planTree: ee,
    planRows: f,
    moduleCount: w,
    totalSize: L,
    badgesForNode: ue,
    // requirements
    requirements: te,
    requirementGroups: se,
    rootRequirements: ie,
    editableRequirements: He,
    transitiveRequirementCount: pe,
    parameterValues: we,
    missingRequirements: Ge,
    boundRequirementCount: bt,
    autoFitCount: Et,
    aiResolvableCount: Pt,
    aiResolving: _e,
    aiResolutionNotice: Zt,
    resolveRequirementsWithAI: it,
    pendingSuggestions: Q,
    pendingCount: K,
    acceptSuggestions: ne,
    rejectSuggestions: _,
    editSuggestions: V,
    displayValue: W,
    highlightTick: We,
    setParameter: vt,
    requirementValue: st,
    requirementMissing: Ze,
    requirementReadOnly: Ue,
    requirementOptions: Ve,
    requirementConfiguredBy: Zi,
    typeInvalidRequirements: Ie,
    requirementTypeInvalid: Ye,
    requirementTypeHint: Xe,
    canAutoFitRequirement: Tt,
    autoFitRequirement: at,
    autoFitRequirements: Je,
    // review / options
    requiredSetup: Y,
    migrationPolicy: J,
    migrationOptions: me,
    migrations: Se,
    destinationId: lt,
    INSTALL_MIGRATION_OPTIONS: Kn,
    // scan
    scan: ve,
    acknowledged: De,
    criticalConfirmed: rt,
    softFindings: gt,
    unacknowledgedSoft: yt,
    acknowledge: ke,
    acknowledgeAllSoft: Pe,
    runScanNow: Qe,
    skipScan: sn,
    // execution
    running: Re,
    dryRunning: Ne,
    result: kt,
    resultError: wt,
    resultCode: Ce,
    resultErrorDetails: dt,
    resultExecution: an,
    executionStepLabel: Wo,
    progressPhase: It,
    elapsedSec: ct,
    requirementStatusMessage: Ht,
    primaryDisabled: Bt,
    previewDisabled: Xt,
    primaryLabel: $t,
    primaryAction: Jt,
    preview: Lt,
    refreshPlan: St,
    close: Ut
  };
}
const kr = { class: "km-2p-head-icon" }, wr = { class: "km-2p-head-text" }, $r = { class: "km-2p-head-title" }, Sr = { class: "km-2p-head-sub" }, Cr = { class: "km-dim km-mono" }, _r = { class: "km-2p" }, Ir = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, xr = ["onClick"], Or = { class: "km-2p-navlabel" }, Lr = { class: "km-2p-navstatus" }, zr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Ar = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Mr = {
  key: 4,
  class: "km-navbadge"
}, Er = { class: "km-sec" }, Pr = { class: "km-ov-hero" }, Tr = { class: "km-ov-icon" }, Fr = { class: "km-grow km-min0" }, Vr = { class: "km-row-wrap" }, Dr = { class: "km-ov-name" }, Rr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Br = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Hr = { class: "km-ov-org km-mono" }, Ur = {
  key: 0,
  class: "km-ov-desc"
}, jr = {
  key: 1,
  class: "km-hint"
}, Nr = { class: "km-field" }, Kr = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, qr = ["aria-pressed"], Gr = ["aria-pressed"], Wr = { class: "km-hint" }, Zr = { class: "km-ov-meta" }, Yr = { class: "km-meta-row" }, Xr = {
  key: 0,
  class: "km-meta-row"
}, Jr = {
  key: 1,
  class: "km-meta-row"
}, Qr = ["title"], eu = {
  key: 2,
  class: "km-meta-row"
}, tu = {
  key: 3,
  class: "km-meta-row"
}, nu = {
  key: 4,
  class: "km-meta-row"
}, ou = {
  key: 5,
  class: "km-meta-row"
}, iu = {
  key: 2,
  class: "km-loading"
}, su = {
  key: 3,
  class: "km-ov-readme"
}, au = { class: "km-sec" }, lu = {
  key: 1,
  class: "km-msg km-msg-err"
}, ru = {
  key: 0,
  class: "km-code"
}, uu = { class: "km-sec-title" }, du = {
  key: 0,
  class: "km-dim"
}, cu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, pu = { class: "km-mrow-badge kx-tag-caps" }, fu = { class: "km-mrow-name km-mono" }, mu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, hu = {
  key: 3,
  class: "km-dim km-mono"
}, bu = {
  key: 4,
  class: "km-dim"
}, vu = { class: "km-sec" }, gu = {
  key: 1,
  class: "km-empty-inline"
}, yu = { class: "km-sec-title" }, ku = { class: "km-dim" }, wu = { class: "km-req-toolbar" }, $u = {
  key: 0,
  class: "km-code"
}, Su = {
  key: 1,
  class: "km-code"
}, Cu = {
  key: 2,
  class: "km-mono"
}, _u = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Iu = { class: "km-grow" }, xu = { class: "km-req-group-head" }, Ou = { class: "km-mono" }, Lu = {
  key: 0,
  class: "km-dim"
}, zu = { class: "km-req-meta" }, Au = { class: "km-mono km-req-name" }, Mu = {
  key: 0,
  class: "km-req-flag"
}, Eu = {
  key: 1,
  class: "km-chip km-mono"
}, Pu = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Tu = ["id"], Fu = ["value", "title"], Vu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Du = { class: "km-req-foot" }, Ru = {
  key: 0,
  class: "km-req-src"
}, Bu = {
  key: 1,
  class: "km-req-invalid"
}, Hu = {
  key: 2,
  class: "km-req-invalid"
}, Uu = {
  key: 3,
  class: "km-req-info"
}, ju = {
  key: 4,
  class: "km-req-info"
}, Nu = ["aria-label"], Ku = { class: "km-mono" }, qu = { class: "km-row-gap" }, Gu = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Wu = { class: "km-code" }, Zu = { key: 0 }, Yu = {
  key: 4,
  class: "km-req-desc"
}, Xu = { class: "km-sec" }, Ju = { class: "km-sec-title" }, Qu = {
  key: 0,
  class: "km-scan-run"
}, ed = {
  key: 1,
  class: "km-msg km-msg-info"
}, td = {
  key: 2,
  class: "km-scan-run"
}, nd = { class: "km-grow" }, od = {
  key: 3,
  class: "km-empty-inline"
}, id = {
  key: 4,
  class: "km-msg km-msg-err"
}, sd = {
  key: 5,
  class: "km-msg km-msg-info"
}, ad = {
  key: 0,
  class: "km-scan-overall"
}, ld = {
  key: 1,
  class: "km-msg km-msg-err"
}, rd = { class: "km-scan-mod-head" }, ud = { class: "km-mono km-scan-mod-name" }, dd = { class: "km-chip" }, cd = {
  key: 0,
  class: "km-scan-mod-sum"
}, pd = { class: "km-grow km-min0" }, fd = { class: "km-finding-head" }, md = { class: "km-finding-title" }, hd = {
  key: 0,
  class: "km-finding-detail"
}, bd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, vd = ["onClick"], gd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, yd = {
  key: 2,
  class: "km-check km-mt"
}, kd = { class: "km-sec" }, wd = { class: "km-sec-title" }, $d = { class: "km-review-grid" }, Sd = { class: "km-review-tile" }, Cd = { class: "km-review-tile" }, _d = { class: "km-review-tile" }, Id = { class: "km-review-tile" }, xd = { class: "km-field" }, Od = {
  key: 0,
  class: "km-hint"
}, Ld = {
  key: 1,
  class: "km-mig-list"
}, zd = { class: "km-mono km-trunc" }, Ad = { class: "km-chip" }, Md = { class: "km-hint" }, Ed = { class: "km-adv" }, Pd = { class: "km-adv-body" }, Td = { class: "km-meta-row" }, Fd = { class: "km-mono" }, Vd = { class: "km-meta-row" }, Dd = { class: "km-mono" }, Rd = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Bd = { class: "km-panel-title" }, Hd = {
  key: 0,
  class: "km-dim"
}, Ud = {
  key: 1,
  class: "km-dim"
}, jd = {
  key: 0,
  class: "km-dim"
}, Nd = {
  key: 1,
  class: "km-ledger"
}, Kd = { class: "km-ledger-step" }, qd = { class: "km-grow" }, Gd = { class: "km-chip" }, Wd = {
  key: 0,
  class: "km-ledger-msg"
}, Zd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Yd = {
  key: 0,
  class: "km-code"
}, Xd = {
  key: 0,
  class: "km-running km-2p-progress"
}, Jd = { class: "km-grow km-running-label" }, Qd = { class: "km-dim" }, ec = {
  key: 0,
  class: "km-foot-note"
}, tc = /* @__PURE__ */ Wt({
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
    const n = e, i = yr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], p = q(() => n.catalogItem || { full_name: n.component, component: n.component }), b = q(() => bn(p.value)), v = q(() => n.mode === "update" ? "Update module" : "Install module");
    function g(A) {
      const d = i.requirementOptions(A), ee = i.requirementValue(A);
      return ee && !d.some((f) => f.value === ee) ? [{ label: `${ee} (current)`, value: ee }, ...d] : d;
    }
    function y(A) {
      return `km-req-options-${fe(A).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function S(A) {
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
    const O = B(null), E = B(!1);
    let T;
    po(() => clearTimeout(T)), qe(() => i.highlightTick.value, async (A, d, ee) => {
      let f = !0;
      if (ee(() => {
        f = !1;
      }), i.activeSection.value !== "requirements" || (await mn(), !f)) return;
      O.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), E.value = !0, clearTimeout(T), T = setTimeout(() => {
        E.value = !1;
      }, 1200);
    });
    function U(A) {
      return Vo[A.severity].tone;
    }
    function z(A) {
      return A === "critical" || A === "error" ? "km-dot-danger" : A === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function j(A) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${A}`;
    }
    function N(A) {
      return A === "failed" || A === "rollback_failed" ? "km-ledger-bad" : A === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const P = q(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return Rn(() => {
      Zo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (A, d) => {
      const ee = Ae("wc-render-markdown");
      return a(), be(Nl, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Kt({ "--accent": b.value }),
        onClose: d[19] || (d[19] = (f) => o(i).close())
      }, {
        header: oe(() => [
          r("span", kr, [
            m(o(C), {
              icon: o(on)(p.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", wr, [
            r("span", $r, c(v.value), 1),
            r("span", Sr, [
              M(c(o(nn)(p.value)) + " ", 1),
              r("span", Cr, c(n.component), 1)
            ])
          ])
        ]),
        footer: oe(() => [
          o(i).running.value ? (a(), u("div", Xd, [
            m(o(C), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", Jd, c(P.value), 1),
            r("span", Qd, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(X, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), u("span", ec, [
              m(o(C), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              M(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : h("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), be(o(ce), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[15] || (d[15] = (f) => o(i).autoFitRequirements())
            }, {
              default: oe(() => [
                m(o(C), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[75] || (d[75] = M(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : h("", !0),
            d[78] || (d[78] = r("span", { class: "km-grow" }, null, -1)),
            m(o(ce), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[16] || (d[16] = (f) => o(i).close())
            }, {
              default: oe(() => [...d[76] || (d[76] = [
                M("Cancel", -1)
              ])]),
              _: 1
            }),
            m(o(ce), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[17] || (d[17] = (f) => o(i).preview())
            }, {
              default: oe(() => [
                m(o(C), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ae(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[77] || (d[77] = M(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            m(o(ce), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[18] || (d[18] = (f) => o(i).primaryAction())
            }, {
              default: oe(() => [
                m(o(C), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                M(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: oe(() => [
          r("div", _r, [
            r("nav", Ir, [
              (a(), u(X, null, re(l, (f) => r("button", {
                key: f.key,
                class: ae(["km-2p-navitem", { active: o(i).activeSection.value === f.key }]),
                onClick: (w) => o(i).activeSection.value = f.key
              }, [
                m(o(C), {
                  icon: f.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", Or, c(f.label), 1),
                r("span", Lr, [
                  o(i).sectionStatus.value[f.key].tone === "loading" ? (a(), be(o(C), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[f.key].tone === "ok" ? (a(), be(o(C), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[f.key].tone === "danger" ? (a(), u("span", zr)) : o(i).sectionStatus.value[f.key].tone === "warn" ? (a(), u("span", Ar)) : h("", !0),
                  o(i).sectionStatus.value[f.key].badge ? (a(), u("span", Mr, c(o(i).sectionStatus.value[f.key].badge), 1)) : h("", !0)
                ])
              ], 10, xr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: O,
              class: "km-2p-main"
            }, [
              Be(r("section", Er, [
                r("div", Pr, [
                  r("span", Tr, [
                    m(o(C), {
                      icon: o(on)(p.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Fr, [
                    r("div", Vr, [
                      r("span", Dr, c(o(nn)(p.value)), 1),
                      o(cn)(p.value) ? (a(), u("span", Rr, "app")) : h("", !0),
                      p.value.deprecated ? (a(), u("span", Br, "deprecated")) : h("", !0)
                    ]),
                    r("div", Hr, c(n.component), 1)
                  ])
                ]),
                p.value.description ? (a(), u("p", Ur, c(p.value.description), 1)) : h("", !0),
                n.mode === "update" && !n.currentId ? (a(), u("p", jr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : h("", !0),
                r("div", Nr, [
                  d[21] || (d[21] = r("label", { class: "km-label" }, "Version", -1)),
                  m(Fo, {
                    modelValue: o(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (f) => o(i).version.value = f),
                    items: o(i).versionOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", Kr, [
                    r("button", {
                      class: ae(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                      "aria-pressed": o(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (f) => o(i).versionMode.value = "pin")
                    }, [
                      m(o(C), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      M(" Pin " + c(o(i).version.value || "latest"), 1)
                    ], 10, qr),
                    r("button", {
                      class: ae(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                      "aria-pressed": o(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (f) => o(i).versionMode.value = "track")
                    }, [
                      m(o(C), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      d[20] || (d[20] = M(" Track updates ", -1))
                    ], 10, Gr)
                  ]),
                  r("p", Wr, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", Zr, [
                  r("div", Yr, [
                    m(o(C), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[22] || (d[22] = r("span", null, "Downloads", -1)),
                    r("b", null, c(o(vn)(p.value.total_downloads)), 1)
                  ]),
                  p.value.favorites_count ? (a(), u("div", Xr, [
                    m(o(C), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[23] || (d[23] = r("span", null, "Favorites", -1)),
                    r("b", null, c(p.value.favorites_count), 1)
                  ])) : h("", !0),
                  p.value.license ? (a(), u("div", Jr, [
                    m(o(C), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "License", -1)),
                    r("b", {
                      title: p.value.license
                    }, c(o(Vn)(p.value.license)), 9, Qr)
                  ])) : h("", !0),
                  p.value.type ? (a(), u("div", eu, [
                    m(o(C), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Type", -1)),
                    r("b", null, c(p.value.type), 1)
                  ])) : h("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), u("div", tu, [
                    m(o(C), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "Entries", -1)),
                    r("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : h("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), u("div", nu, [
                    m(o(C), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Size", -1)),
                    r("b", null, c(o(pn)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : h("", !0),
                  p.value.update_time ? (a(), u("div", ou, [
                    m(o(C), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Updated", -1)),
                    r("b", null, c(o(Dn)(p.value.update_time, { maxUnit: "year" })), 1)
                  ])) : h("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), u("div", iu, [
                  m(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[29] || (d[29] = M(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), u("article", su, [
                  m(ee, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : h("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "overview"]
              ]),
              Be(r("section", au, [
                o(i).planLoading.value ? (a(), u(X, { key: 0 }, [
                  d[30] || (d[30] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(X, null, re(4, (f) => r("div", {
                    class: "km-skel km-skel-card",
                    key: f
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), u("div", lu, [
                  o(i).planCode.value ? (a(), u("span", ru, c(o(i).planCode.value), 1)) : h("", !0),
                  M(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), u(X, { key: 2 }, [
                  r("div", uu, [
                    m(o(C), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    M(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), u("span", du, "· " + c(o(pn)(o(i).totalSize.value)), 1)) : h("", !0)
                  ]),
                  d[32] || (d[32] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(X, null, re(o(i).planRows.value, (f) => (a(), u("div", {
                    key: f.path || f.module,
                    class: ae(["km-mrow", { "km-mrow-direct": f.direct || f.module === n.component, "km-mrow-transitive": !(f.direct || f.module === n.component) }]),
                    style: Kt({ "--tree-level": f.level })
                  }, [
                    f.level > 0 ? (a(), be(o(C), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", cu)),
                    r("span", pu, c(f.direct || f.module === n.component ? "direct" : "transitive"), 1),
                    r("span", fu, c(f.module), 1),
                    f.version ? (a(), u("span", mu, c(f.version), 1)) : h("", !0),
                    f.constraint ? (a(), u("span", hu, c(f.constraint), 1)) : h("", !0),
                    d[31] || (d[31] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(X, null, re(o(i).badgesForNode(f), (w) => (a(), u("span", {
                      key: w.label,
                      class: ae(j(w.tone))
                    }, c(w.label), 3))), 128)),
                    f.size_bytes ? (a(), u("span", bu, c(o(pn)(f.size_bytes)), 1)) : h("", !0)
                  ], 6))), 128))
                ], 64)) : h("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "modules"]
              ]),
              Be(r("section", vu, [
                o(i).planLoading.value ? (a(), u(X, { key: 0 }, [
                  d[33] || (d[33] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(X, null, re(3, (f) => r("div", {
                    class: "km-skel km-skel-field",
                    key: f
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), u(X, { key: 2 }, [
                  r("div", yu, [
                    m(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[35] || (d[35] = M(" Configuration ", -1)),
                    r("span", ku, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", wu, [
                    d[37] || (d[37] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), be(o(ce), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[3] || (d[3] = (f) => o(i).resolveRequirementsWithAI(O.value))
                    }, {
                      default: oe(() => [
                        m(o(C), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ae(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        M(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : h("", !0),
                    o(i).missingRequirements.value.length ? (a(), be(o(ce), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[4] || (d[4] = (f) => o(i).autoFitRequirements())
                    }, {
                      default: oe(() => [
                        m(o(C), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[36] || (d[36] = M(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : h("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: ae(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), u("span", $u, c(o(i).aiResolutionNotice.value.code), 1)) : h("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), u("span", Su, c(o(i).aiResolutionNotice.value.kind), 1)) : h("", !0),
                    M(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), u("pre", Cu, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : h("", !0)
                  ], 2)) : h("", !0),
                  o(i).pendingCount.value ? (a(), u("div", _u, [
                    r("span", Iu, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    m(o(ce), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (f) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: oe(() => [...d[38] || (d[38] = [
                        M("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    m(o(ce), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (f) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: oe(() => [...d[39] || (d[39] = [
                        M("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    m(o(ce), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[7] || (d[7] = (f) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: oe(() => [...d[40] || (d[40] = [
                        M("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : h("", !0),
                  (a(!0), u(X, null, re(o(i).requirementGroups.value, (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-req-group"
                  }, [
                    r("div", xu, [
                      m(o(C), {
                        icon: f.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", Ou, c(f.module), 1),
                      f.direct ? h("", !0) : (a(), u("span", Lu, "dependency"))
                    ]),
                    (a(!0), u(X, null, re(f.items, (w) => (a(), u("div", {
                      key: o(fe)(w),
                      class: ae(["km-req", { "is-missing": o(i).requirementMissing(w), "is-invalid": o(i).requirementTypeInvalid(w), "is-flash": E.value && (o(i).requirementMissing(w) || o(i).requirementTypeInvalid(w)) }])
                    }, [
                      r("div", zu, [
                        r("span", Au, c(w.name || o(fe)(w)), 1),
                        w.required || w.missing ? (a(), u("span", Mu, "required")) : h("", !0),
                        w.expected_kind ? (a(), u("span", Eu, c(w.expected_kind), 1)) : h("", !0),
                        d[42] || (d[42] = r("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(w) && o(i).canAutoFitRequirement(w) ? (a(), be(o(ce), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (L) => o(i).autoFitRequirement(w)
                        }, {
                          default: oe(() => [
                            m(o(C), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[41] || (d[41] = M(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : h("", !0)
                      ]),
                      o(i).requirementReadOnly(w) ? (a(), u("div", Vu, c(o(i).requirementValue(w) || o(i).displayValue(w.default) || "not set"), 1)) : (a(), u(X, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": w.name || o(fe)(w),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(w),
                          list: g(w).length ? y(w) : void 0,
                          placeholder: o(i).displayValue(w.default) || (w.expected_kind ? `Enter ${w.expected_kind} id` : "Enter registry id or value"),
                          onInput: (L) => o(i).setParameter(w, L.target.value)
                        }, null, 40, Pu),
                        g(w).length ? (a(), u("datalist", {
                          key: 0,
                          id: y(w)
                        }, [
                          (a(!0), u(X, null, re(g(w), (L) => (a(), u("option", {
                            key: L.value,
                            value: L.value,
                            title: L.title
                          }, c(L.label), 9, Fu))), 128))
                        ], 8, Tu)) : h("", !0)
                      ], 64)),
                      r("div", Du, [
                        S(w) ? (a(), u("span", Ru, [
                          m(o(C), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(S(w)), 1)
                        ])) : h("", !0),
                        o(i).requirementTypeInvalid(w) ? (a(), u("span", Bu, [
                          m(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(o(i).requirementTypeHint(w)), 1)
                        ])) : w.invalid ? (a(), u("span", Hu, [
                          m(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(w.invalid_reason || "invalid value"), 1)
                        ])) : h("", !0),
                        o(i).requirementMissing(w) && !o(i).canAutoFitRequirement(w) ? (a(), u("span", Uu, [
                          m(o(C), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[43] || (d[43] = M(" choose a value to continue ", -1))
                        ])) : h("", !0),
                        o(i).requirementReadOnly(w) ? (a(), u("span", ju, [
                          m(o(C), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" configured by " + c(o(i).requirementConfiguredBy(w)) + "; install it directly to override ", 1)
                        ])) : h("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(fe)(w)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${w.name || o(fe)(w)}`
                      }, [
                        r("div", Ku, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(fe)(w)].value)), 1),
                        r("p", null, c(o(i).pendingSuggestions.value[o(fe)(w)].choice_reason), 1),
                        r("div", qu, [
                          m(o(ce), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (L) => o(i).acceptSuggestions([o(fe)(w)])
                          }, {
                            default: oe(() => [...d[44] || (d[44] = [
                              M("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          m(o(ce), {
                            size: "small",
                            severity: "secondary",
                            onClick: (L) => o(i).rejectSuggestions([o(fe)(w)])
                          }, {
                            default: oe(() => [...d[45] || (d[45] = [
                              M("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          m(o(ce), {
                            size: "small",
                            severity: "secondary",
                            onClick: (L) => o(i).editSuggestions([o(fe)(w)])
                          }, {
                            default: oe(() => [...d[46] || (d[46] = [
                              M("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Nu)) : h("", !0),
                      w.resolution_error ? (a(), u("div", Gu, [
                        r("span", Wu, c(w.resolution_error.kind || w.resolution_error.code), 1),
                        M(" " + c(w.resolution_error.message) + " ", 1),
                        w.resolution_error.details ? (a(), u("pre", Zu, c(JSON.stringify(w.resolution_error.details, null, 2)), 1)) : h("", !0)
                      ])) : h("", !0),
                      w.description ? (a(), u("div", Yu, c(w.description), 1)) : h("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", gu, [
                  m(o(C), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [un, o(i).activeSection.value === "requirements"]
              ]),
              Be(r("section", Xu, [
                r("div", Ju, [
                  m(o(C), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[47] || (d[47] = M(" Security scan", -1))
                ]),
                d[60] || (d[60] = r("p", { class: "km-hint" }, "An agent reviews the code of every module being installed. Heuristic, not a guarantee — review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), u("div", Qu, [
                  m(o(C), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[50] || (d[50] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  m(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[8] || (d[8] = (f) => o(i).skipScan())
                  }, {
                    default: oe(() => [
                      m(o(C), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[48] || (d[48] = M(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  m(o(ce), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (f) => o(i).runScanNow())
                  }, {
                    default: oe(() => [
                      m(o(C), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[49] || (d[49] = M(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), u("div", ed, [
                  m(o(C), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = M(" Security scan skipped. Install can continue without spending reviewer tokens. ", -1)),
                  m(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (f) => o(i).runScanNow())
                  }, {
                    default: oe(() => [
                      m(o(C), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[51] || (d[51] = M(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), u("div", td, [
                  m(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", nd, [
                    M("Scanning " + c(o(i).scan.value.total || "") + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "… ", 1),
                    d[53] || (d[53] = r("span", { class: "km-dim" }, "this can take a moment", -1))
                  ])
                ])) : o(i).scan.value.status === "clean" ? (a(), u("div", od, [
                  m(o(C), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "No issues found across " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + ".", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), u("div", id, [
                  M(" Scan failed: " + c(o(i).scan.value.error) + " ", 1),
                  m(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (f) => o(i).runScanNow())
                  }, {
                    default: oe(() => [
                      m(o(C), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = M(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), u("div", sd, [
                  m(o(C), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[56] || (d[56] = M(" Security scan unavailable ", -1)),
                  m(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (f) => o(i).runScanNow())
                  }, {
                    default: oe(() => [
                      m(o(C), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = M(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(X, { key: 6 }, [
                  o(i).scan.value.summary ? (a(), u("p", ad, c(o(i).scan.value.summary), 1)) : h("", !0),
                  o(i).scan.value.status === "critical" ? (a(), u("div", ld, [
                    m(o(C), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[57] || (d[57] = M(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : h("", !0),
                  (a(!0), u(X, null, re(o(i).scan.value.modules, (f) => (a(), u("div", {
                    key: f.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", rd, [
                      r("span", {
                        class: ae(["km-dot", z(f.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", ud, [
                        M(c(f.module), 1),
                        f.version ? (a(), u(X, { key: 0 }, [
                          M("@" + c(f.version), 1)
                        ], 64)) : h("", !0)
                      ]),
                      d[58] || (d[58] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", dd, c(f.status), 1)
                    ]),
                    f.summary ? (a(), u("p", cd, c(f.summary), 1)) : h("", !0),
                    (a(!0), u(X, null, re(f.findings, (w) => (a(), u("div", {
                      key: w.id,
                      class: ae(["km-finding", `km-sev-${U(w)}`])
                    }, [
                      m(o(C), {
                        icon: o(Vo)[w.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", pd, [
                        r("div", fd, [
                          r("span", md, c(w.title), 1)
                        ]),
                        w.detail ? (a(), u("div", hd, c(w.detail), 1)) : h("", !0),
                        w.location ? (a(), u("div", bd, c(w.location), 1)) : h("", !0),
                        w.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ae(["km-ack", { done: o(i).acknowledged.value.has(w.id) }]),
                          onClick: (L) => o(i).acknowledge(w)
                        }, [
                          m(o(C), {
                            icon: o(i).acknowledged.value.has(w.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          M(" " + c(o(i).acknowledged.value.has(w.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, vd)) : h("", !0)
                      ])
                    ], 2))), 128)),
                    f.findings.length ? h("", !0) : (a(), u("p", gd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), u("label", yd, [
                    Be(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[13] || (d[13] = (f) => o(i).criticalConfirmed.value = f)
                    }, null, 512), [
                      [Ri, o(i).criticalConfirmed.value]
                    ]),
                    d[59] || (d[59] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : h("", !0)
                ], 64))
              ], 512), [
                [un, o(i).activeSection.value === "scan"]
              ]),
              Be(r("section", kd, [
                r("div", wd, [
                  m(o(C), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = M(" Review & install", -1))
                ]),
                r("div", $d, [
                  r("div", Sd, [
                    m(o(C), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).moduleCount.value), 1),
                    d[62] || (d[62] = r("span", null, "modules", -1))
                  ]),
                  r("div", Cd, [
                    m(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[63] || (d[63] = r("span", null, "configured", -1))
                  ]),
                  r("div", _d, [
                    m(o(C), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(o(i).migrations.value.length), 1),
                    d[64] || (d[64] = r("span", null, "migrations", -1))
                  ]),
                  r("div", Id, [
                    m(o(C), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scan.value.findings.length), 1),
                    d[65] || (d[65] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", xd, [
                  d[68] || (d[68] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  m(Fo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[14] || (d[14] = (f) => o(i).migrationPolicy.value = f),
                    items: o(i).migrationOptions.value.map((f) => ({ id: f.value, title: f.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), u("p", Od, "This module requires setup. Installation completes after migrations and setup pass verification.")) : h("", !0),
                  o(i).migrations.value.length ? (a(), u("div", Ld, [
                    (a(!0), u(X, null, re(o(i).migrations.value, (f) => (a(), u("div", {
                      key: f.id,
                      class: "km-mig-row"
                    }, [
                      m(o(C), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", zd, c(f.id), 1),
                      d[66] || (d[66] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Ad, c(f.status), 1)
                    ]))), 128))
                  ])) : h("", !0),
                  r("p", Md, [
                    m(o(C), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[67] || (d[67] = M(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Ed, [
                  d[71] || (d[71] = r("summary", null, "Advanced", -1)),
                  r("div", Pd, [
                    r("div", Td, [
                      d[69] || (d[69] = r("span", null, "Installs as", -1)),
                      r("b", Fd, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", Vd, [
                      d[70] || (d[70] = r("span", null, "Version", -1)),
                      r("b", Dd, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), u("div", Rd, [
                  r("div", Bd, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), u(X, { key: 0 }, [
                    d[72] || (d[72] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), u("div", Hd, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", Ud, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(X, { key: 1 }, [
                    d[73] || (d[73] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), u("div", jd, c(o(i).result.value.apply.message), 1)) : h("", !0)
                  ], 64))
                ])) : h("", !0),
                o(i).resultExecution.value.length ? (a(), u("div", Nd, [
                  d[74] || (d[74] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(X, null, re(o(i).resultExecution.value, (f, w) => (a(), u("div", {
                    key: `${f.step}-${w}`,
                    class: ae(["km-ledger-row", N(f.status)])
                  }, [
                    r("span", Kd, c(w + 1), 1),
                    r("span", qd, c(o(i).executionStepLabel(f)), 1),
                    r("span", Gd, c(f.status), 1),
                    f.message ? (a(), u("span", Wd, c(f.message), 1)) : h("", !0)
                  ], 2))), 128))
                ])) : h("", !0),
                o(i).resultError.value ? (a(), u("div", Zd, [
                  o(i).resultCode.value ? (a(), u("span", Yd, c(o(i).resultCode.value), 1)) : h("", !0),
                  M(c(o(i).resultError.value), 1)
                ])) : h("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), nc = { class: "d-hero" }, oc = { class: "d-hero-icon" }, ic = { class: "km-grow km-min0" }, sc = { class: "km-row-wrap" }, ac = { class: "d-hero-name" }, lc = { class: "d-ver" }, rc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, uc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, dc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, cc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, pc = { class: "d-hero-org" }, fc = {
  key: 0,
  class: "d-hero-desc"
}, mc = { class: "d-hero-actions" }, hc = ["href"], bc = ["href"], vc = { class: "d-grid" }, gc = { class: "d-side" }, yc = { class: "d-block" }, kc = { class: "d-row" }, wc = { class: "d-row-v" }, $c = {
  key: 0,
  class: "d-row"
}, Sc = { class: "d-row-v" }, Cc = {
  key: 1,
  class: "d-row"
}, _c = ["title"], Ic = {
  key: 2,
  class: "d-row"
}, xc = { class: "d-row-v" }, Oc = {
  key: 3,
  class: "d-row"
}, Lc = {
  key: 4,
  class: "d-row"
}, zc = { class: "d-row-v" }, Ac = {
  key: 5,
  class: "d-row"
}, Mc = { class: "d-row-v" }, Ec = {
  key: 6,
  class: "d-row"
}, Pc = { class: "d-row-v" }, Tc = {
  key: 0,
  class: "d-block"
}, Fc = { class: "km-pills" }, Vc = {
  key: 1,
  class: "d-block"
}, Dc = { class: "km-dep-list" }, Rc = { class: "km-trunc" }, Bc = { class: "km-dim" }, Hc = {
  key: 2,
  class: "d-block"
}, Uc = { class: "km-pills" }, jc = { class: "d-main" }, Nc = { class: "d-tabs" }, Kc = ["disabled"], qc = {
  key: 0,
  class: "km-dim"
}, Gc = { class: "d-tab-body" }, Wc = {
  key: 0,
  class: "km-loading"
}, Zc = {
  key: 0,
  class: "d-empty"
}, Yc = {
  key: 1,
  class: "rm"
}, Xc = {
  key: 2,
  class: "km-stack-lg"
}, Jc = { key: 0 }, Qc = { class: "d-block-title d-accent" }, ep = { class: "km-dim" }, tp = { class: "km-2col" }, np = { class: "d-field-i" }, op = { class: "km-grow km-min0" }, ip = { class: "d-cfg-name" }, sp = {
  key: 0,
  class: "d-cfg-desc"
}, ap = { key: 1 }, lp = { class: "d-block-title" }, rp = { class: "km-2col" }, up = { class: "d-field-i d-field-i-req" }, dp = { class: "km-grow km-min0" }, cp = { class: "d-cfg-name" }, pp = {
  key: 0,
  class: "d-cfg-desc"
}, fp = { class: "d-field-i d-field-i-req" }, mp = { class: "km-grow km-min0" }, hp = { class: "d-cfg-name" }, bp = {
  key: 0,
  class: "d-cfg-desc"
}, vp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, gp = { class: "d-block-title" }, yp = { key: 0 }, kp = { class: "d-sub" }, wp = { class: "km-pills" }, $p = {
  key: 1,
  class: "km-muted"
}, Sp = {
  key: 1,
  class: "km-muted"
}, Cp = {
  key: 2,
  class: "km-stack"
}, _p = { class: "km-group-head" }, Ip = { class: "km-dim" }, xp = { class: "km-2col" }, Op = { class: "d-entry-name" }, Lp = { class: "d-entry-id" }, zp = {
  key: 0,
  class: "km-muted"
}, Ap = {
  key: 1,
  class: "d-vers"
}, Mp = { class: "d-ver-tag" }, Ep = {
  key: 0,
  class: "km-dim"
}, Pp = {
  key: 1,
  class: "km-dim km-inline"
}, Tp = {
  key: 2,
  class: "km-dim"
}, Fp = /* @__PURE__ */ Wt({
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
      selectedUninstallBlockedReason: b,
      detailUpdate: v,
      detailUninstall: g,
      detailInstall: y,
      closeDetail: S,
      versionMeta: O,
      detailTab: E,
      detailReadme: T,
      detailLoading: U,
      detailVersions: z,
      envVars: j,
      requirements: N,
      entryIcon: P,
      entryName: A,
      entryDesc: d,
      detailGroups: ee
    } = t.page, f = q(() => t.page.selected.value);
    return (w, L) => {
      const ue = Ae("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Kt({ "--accent": o(n) ? o(bn)(o(n)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: L[0] || (L[0] = //@ts-ignore
          (...R) => o(S) && o(S)(...R))
        }, [
          m(o(C), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          L[4] || (L[4] = M(" Back to modules ", -1))
        ]),
        r("header", nc, [
          r("div", oc, [
            m(o(C), {
              icon: o(n) ? o(on)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", ic, [
            r("div", sc, [
              r("h2", ac, c(f.value.label), 1),
              r("span", lc, c(f.value.version || "—"), 1),
              o(cn)(o(n)) ? (a(), u("span", rc, "app")) : h("", !0),
              f.value.installed ? (a(), u("span", uc, "installed")) : h("", !0),
              o(s) ? (a(), u("span", dc, [
                m(o(C), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                L[5] || (L[5] = M(" private", -1))
              ])) : h("", !0),
              o(n)?.deprecated ? (a(), u("span", cc, "deprecated")) : h("", !0)
            ]),
            r("div", pc, c(f.value.component), 1),
            f.value.description ? (a(), u("p", fc, c(f.value.description), 1)) : h("", !0),
            r("div", mc, [
              f.value.installed ? (a(), u(X, { key: 0 }, [
                o(i) ? (a(), be(o(ce), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: o(v)
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[6] || (L[6] = M(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), be(o(ce), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[7] || (L[7] = M(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(p) ? (a(), be(o(ce), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(g)
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[8] || (L[8] = M(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(b) ? (a(), be(o(ce), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(b)
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[9] || (L[9] = M(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : h("", !0)
              ], 64)) : (a(), be(o(ce), {
                key: 1,
                size: "small",
                onClick: o(y)
              }, {
                default: oe(() => [
                  m(o(C), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  L[10] || (L[10] = M(" Install ", -1))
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
                m(o(C), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                L[11] || (L[11] = M(" Repository", -1))
              ], 8, hc)) : h("", !0),
              o(n)?.homepage ? (a(), u("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                m(o(C), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                L[12] || (L[12] = M(" Homepage", -1))
              ], 8, bc)) : h("", !0)
            ])
          ])
        ]),
        r("div", vc, [
          r("aside", gc, [
            r("section", yc, [
              r("div", kc, [
                m(o(C), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[13] || (L[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", wc, c(o(vn)(o(n)?.total_downloads)), 1)
              ]),
              o(n)?.favorites_count ? (a(), u("div", $c, [
                m(o(C), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[14] || (L[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", Sc, c(o(n).favorites_count), 1)
              ])) : h("", !0),
              o(n)?.license ? (a(), u("div", Cc, [
                m(o(C), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[15] || (L[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: o(n).license
                }, c(o(Vn)(o(n).license)), 9, _c)
              ])) : h("", !0),
              o(n)?.type ? (a(), u("div", Ic, [
                m(o(C), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[16] || (L[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", xc, c(o(n).type), 1)
              ])) : h("", !0),
              o(s) ? (a(), u("div", Oc, [
                m(o(C), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[17] || (L[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                L[18] || (L[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : h("", !0),
              o(n)?.update_time ? (a(), u("div", Lc, [
                m(o(C), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[19] || (L[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", zc, c(o(Dn)(o(n).update_time, { maxUnit: "year" })), 1)
              ])) : h("", !0),
              o(O)?.entry_count ? (a(), u("div", Ac, [
                m(o(C), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[20] || (L[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Mc, c(o(O).entry_count), 1)
              ])) : h("", !0),
              o(O)?.size_bytes ? (a(), u("div", Ec, [
                m(o(C), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[21] || (L[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Pc, c(o(pn)(o(O).size_bytes)), 1)
              ])) : h("", !0)
            ]),
            (o(n)?.keywords || []).length ? (a(), u("section", Tc, [
              L[22] || (L[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Fc, [
                (a(!0), u(X, null, re(o(n).keywords, (R) => (a(), u("span", {
                  key: R,
                  class: "provides-pill"
                }, c(R), 1))), 128))
              ])
            ])) : h("", !0),
            (o(O)?.dependencies || []).length ? (a(), u("section", Vc, [
              L[23] || (L[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", Dc, [
                (a(!0), u(X, null, re(o(O).dependencies, (R, Q) => (a(), u("div", {
                  key: Q,
                  class: "km-dep"
                }, [
                  r("span", Rc, c(R.org) + "/" + c(R.name), 1),
                  r("span", Bc, c(R.version_constraint), 1)
                ]))), 128))
              ])
            ])) : h("", !0),
            (o(O)?.lua_modules || []).length ? (a(), u("section", Hc, [
              L[24] || (L[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", Uc, [
                (a(!0), u(X, null, re(o(O).lua_modules, (R) => (a(), u("span", {
                  key: R,
                  class: "provides-pill"
                }, c(R), 1))), 128))
              ])
            ])) : h("", !0)
          ]),
          r("main", jc, [
            r("div", Nc, [
              r("button", {
                class: ae(["d-tab", { active: o(E) === "readme" }]),
                disabled: !o(T) && !o(U),
                onClick: L[1] || (L[1] = (R) => E.value = "readme")
              }, "Readme", 10, Kc),
              r("button", {
                class: ae(["d-tab", { active: o(E) === "overview" }]),
                onClick: L[2] || (L[2] = (R) => E.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: ae(["d-tab", { active: o(E) === "versions" }]),
                onClick: L[3] || (L[3] = (R) => E.value = "versions")
              }, [
                L[25] || (L[25] = M("Versions ", -1)),
                o(z).length ? (a(), u("span", qc, c(o(z).length), 1)) : h("", !0)
              ], 2)
            ]),
            r("div", Gc, [
              o(U) ? (a(), u("div", Wc, [
                m(o(C), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                L[26] || (L[26] = M(" Loading… ", -1))
              ])) : o(E) === "readme" ? (a(), u(X, { key: 1 }, [
                o(T) ? (a(), u("article", Yc, [
                  m(ue, { source: o(T) }, null, 8, ["source"])
                ])) : (a(), u("div", Zc, [
                  m(o(C), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  L[27] || (L[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(E) === "overview" ? (a(), u("div", Xc, [
                o(j).length ? (a(), u("section", Jc, [
                  r("div", Qc, [
                    m(o(C), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    L[28] || (L[28] = M(" Environment ", -1)),
                    r("span", ep, c(o(j).length), 1)
                  ]),
                  L[29] || (L[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", tp, [
                    (a(!0), u(X, null, re(o(j), (R) => (a(), u("div", {
                      key: R.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", np, [
                        m(o(C), {
                          icon: o(P)(R, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", op, [
                        r("span", ip, c(o(A)(R)), 1),
                        o(d)(R) ? (a(), u("span", sp, c(o(d)(R)), 1)) : h("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : h("", !0),
                o(N).length || (o(O)?.requirements || []).length ? (a(), u("section", ap, [
                  r("div", lp, [
                    m(o(C), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    L[30] || (L[30] = M(" Requires", -1))
                  ]),
                  L[31] || (L[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", rp, [
                    o(N).length ? (a(!0), u(X, { key: 0 }, re(o(N), (R) => (a(), u("div", {
                      key: R.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", up, [
                        m(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", dp, [
                        r("span", cp, c(o(A)(R)), 1),
                        o(d)(R) ? (a(), u("span", pp, c(o(d)(R)), 1)) : h("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(X, { key: 1 }, re(o(O).requirements, (R, Q) => (a(), u("div", {
                      key: Q,
                      class: "d-field d-field-req"
                    }, [
                      r("span", fp, [
                        m(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", mp, [
                        r("span", hp, c(R.name), 1),
                        R.description ? (a(), u("span", bp, c(R.description), 1)) : h("", !0),
                        R.default ? (a(), u("span", vp, "default: " + c(R.default), 1)) : h("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : h("", !0),
                r("section", null, [
                  r("div", gp, [
                    m(o(C), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    L[32] || (L[32] = M(" Provides", -1))
                  ]),
                  f.value.installed ? o(ee).length ? (a(), u("div", Cp, [
                    (a(!0), u(X, null, re(o(ee), (R) => (a(), u("div", {
                      key: R.key
                    }, [
                      r("div", _p, [
                        m(o(C), {
                          icon: R.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        M(" " + c(R.label) + " ", 1),
                        r("span", Ip, c(R.items.length), 1)
                      ]),
                      r("div", xp, [
                        (a(!0), u(X, null, re(R.items, (Q) => (a(), u("div", {
                          key: Q.id,
                          class: "d-entry"
                        }, [
                          r("div", Op, c(Q.meta && Q.meta.title || o(A)(Q)), 1),
                          r("div", Lp, c(Q.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", Sp, "No registry entries.")) : (a(), u("div", yp, [
                    (o(O)?.entry_kinds || []).length ? (a(), u(X, { key: 0 }, [
                      r("p", kp, "Publishes " + c(o(O).entry_count || o(O).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", wp, [
                        (a(!0), u(X, null, re(o(O).entry_kinds, (R) => (a(), u("span", {
                          key: R,
                          class: "provides-pill"
                        }, c(R), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", $p, [...L[33] || (L[33] = [
                      M("See the ", -1),
                      r("strong", null, "Readme", -1),
                      M(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(X, { key: 3 }, [
                o(z).length ? (a(), u("div", Ap, [
                  (a(!0), u(X, null, re(o(z), (R) => (a(), u("div", {
                    key: R.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Mp, c(R.version), 1),
                    R.create_time ? (a(), u("span", Ep, c(o(Dn)(R.create_time, { maxUnit: "year" })), 1)) : h("", !0),
                    L[34] || (L[34] = r("span", { class: "km-grow" }, null, -1)),
                    R.download_count ? (a(), u("span", Pp, [
                      m(o(C), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      M(" " + c(o(vn)(R.download_count)), 1)
                    ])) : h("", !0),
                    R.size_bytes ? (a(), u("span", Tp, c(o(pn)(R.size_bytes)), 1)) : h("", !0)
                  ]))), 128))
                ])) : (a(), u("p", zp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Vp = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Dp = { class: "km-first-boot-title" }, Rp = {
  key: 0,
  class: "km-first-boot-msg"
}, Bp = { class: "km-first-boot-list" }, Hp = { class: "km-first-boot-name" }, Up = { class: "km-first-boot-state" }, jp = {
  key: 0,
  class: "km-first-boot-msg"
}, Np = {
  key: 1,
  class: "km-first-boot-msg"
}, Kp = {
  key: 2,
  class: "km-first-boot-msg"
}, qp = {
  key: 3,
  class: "km-first-boot-msg"
}, Ro = 3e3, Gp = /* @__PURE__ */ Wt({
  __name: "FirstBootStatus",
  setup(e) {
    const t = fo(Bn), n = B(null);
    let s, i = !1, l = !1, p = Ro;
    const b = {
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
        const y = await t.firstBootStatus();
        if (i) return;
        n.value = y;
        const S = y.retryable === !1 && y.modules.length === 0;
        y.configured && y.status !== "completed" && !S ? (l = !0, p = y.status === "failed" ? Math.min(3e4, p * 2) : Ro, s = setTimeout(g, p)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(g, p), p = Math.min(3e4, p * 2);
      }
    }
    return Rn(g), co(() => {
      i = !0, s && clearTimeout(s);
    }), (y, S) => n.value?.configured && n.value.status !== "completed" ? (a(), u("section", Vp, [
      r("p", Dp, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (a(), u("p", Rp, c(n.value.message), 1)) : h("", !0),
      r("ul", Bp, [
        (a(!0), u(X, null, re(n.value.modules, (O) => (a(), u("li", {
          key: O.component,
          class: "km-first-boot-item"
        }, [
          m(o(C), {
            icon: b[O.status],
            class: ae(["km-i", O.status === "installing" && "spin", `km-first-boot-${O.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", Hp, c(O.component), 1),
          r("span", Up, c(v[O.status]), 1),
          O.message ? (a(), u("span", jp, c(O.message), 1)) : h("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (a(), u("p", Np, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (a(), u("p", Kp, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (a(), u("p", qp, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : h("", !0)
    ])) : h("", !0);
  }
}), Wp = { class: "km" }, Zp = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, Yp = {
  key: 2,
  class: "km-denied"
}, Xp = { class: "km-denied-box" }, Jp = {
  key: 3,
  class: "km-scroll"
}, Qp = {
  key: 1,
  class: "km-list"
}, ef = { class: "km-sec-bar km-sec-bar-toolbar" }, tf = { class: "km-controls" }, nf = {
  key: 0,
  class: "km-btn-count"
}, of = { class: "km-hub-auth-panel" }, sf = { class: "km-hub-auth-row" }, af = {
  key: 0,
  class: "km-hub-auth-meta"
}, lf = {
  key: 1,
  class: "km-hub-auth-meta"
}, rf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, uf = { class: "km-hub-auth-org-name" }, df = {
  key: 0,
  class: "km-hub-auth-org-role"
}, cf = { class: "km-hub-auth-hint" }, pf = ["href"], ff = { class: "km-hub-auth-actions" }, mf = {
  key: 0,
  class: "km-msg km-msg-err"
}, hf = {
  key: 1,
  class: "km-msg"
}, bf = {
  key: 2,
  class: "km-msg km-msg-err"
}, vf = {
  key: 3,
  class: "km-loading km-center"
}, gf = { key: 0 }, yf = { class: "hub-section-head" }, kf = { class: "feat-grid" }, wf = ["onClick"], $f = { class: "feat-icon" }, Sf = { class: "feat-body" }, Cf = { class: "km-row-wrap" }, _f = { class: "feat-name" }, If = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, xf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Of = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Lf = { class: "feat-org" }, zf = {
  key: 0,
  class: "feat-desc"
}, Af = { class: "feat-meta" }, Mf = { class: "meta-pill" }, Ef = { class: "meta-pill" }, Pf = ["title"], Tf = { class: "hub-section-head" }, Ff = { class: "hub-section-title" }, Vf = { class: "hub-section-sub" }, Df = { class: "mod-grid" }, Rf = ["onClick"], Bf = { class: "mod-icon" }, Hf = { class: "mod-body" }, Uf = { class: "km-row-wrap" }, jf = { class: "mod-name" }, Nf = { class: "mod-version" }, Kf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, qf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Gf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Wf = { class: "mod-org" }, Zf = {
  key: 0,
  class: "mod-desc"
}, Yf = { class: "mod-foot" }, Xf = { class: "foot-stat" }, Jf = {
  key: 0,
  class: "foot-stat"
}, Qf = ["title"], em = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, tm = {
  key: 5,
  class: "km-empty"
}, nm = { class: "km-muted" }, om = { class: "km-mono" }, im = {
  key: 6,
  class: "km-empty"
}, sm = {
  key: 7,
  class: "km-empty"
}, am = { class: "km-muted" }, lm = { class: "km-mono" }, rm = {
  key: 0,
  class: "km-installed"
}, um = ["aria-expanded"], dm = { class: "km-sub" }, cm = {
  key: 0,
  class: "km-update-count"
}, pm = {
  key: 1,
  class: "km-update-count"
}, fm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, mm = {
  key: 1,
  class: "inst-toolbar"
}, hm = {
  key: 2,
  class: "inst-list"
}, bm = ["onClick"], vm = { class: "inst-icon" }, gm = { class: "km-grow km-min0" }, ym = { class: "km-row-tight" }, km = { class: "inst-name" }, wm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, $m = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Sm = {
  key: 2,
  class: "km-chip"
}, Cm = ["title"], _m = { class: "inst-id" }, Im = {
  key: 0,
  class: "km-dim"
}, xm = {
  key: 0,
  class: "inst-update-msg"
}, Om = { class: "inst-ver" }, Lm = { class: "inst-migs" }, zm = { class: "inst-actions" }, Am = ["disabled", "aria-label", "onClick"], Mm = ["disabled", "aria-label", "onClick"], Em = ["title", "aria-label"], Pm = ["aria-label", "onClick"], Tm = ["title", "aria-label"], Fm = {
  key: 3,
  class: "km-empty inst-empty"
}, Vm = { class: "km-modal-body" }, Dm = { class: "km-uninstall-target" }, Rm = { class: "km-mono" }, Bm = { class: "km-dim" }, Hm = {
  key: 0,
  class: "km-msg km-msg-err"
}, Um = {
  key: 0,
  class: "km-code"
}, jm = {
  key: 1,
  class: "km-mt"
}, Nm = {
  key: 1,
  class: "km-msg km-msg-info"
}, Km = {
  key: 2,
  class: "km-running"
}, qm = {
  key: 3,
  class: "km-uninstall-preview"
}, Gm = {
  key: 0,
  class: "km-msg"
}, Wm = {
  key: 1,
  class: "km-preview-block"
}, Zm = { class: "km-mono" }, Ym = { class: "km-dim" }, Xm = {
  key: 2,
  class: "km-preview-block"
}, Jm = { class: "km-mono" }, Qm = { class: "km-dim" }, eh = {
  key: 3,
  class: "km-preview-block"
}, th = { class: "km-mono" }, nh = { class: "km-dim" }, oh = {
  key: 4,
  class: "km-ledger"
}, ih = { class: "km-ledger-step" }, sh = { class: "km-grow" }, ah = { class: "km-chip" }, lh = {
  key: 0,
  class: "km-ledger-msg"
}, rh = {
  key: 5,
  class: "km-running"
}, uh = { class: "km-grow km-running-label" }, dh = { class: "km-dim" }, ch = /* @__PURE__ */ Wt({
  __name: "modules",
  setup(e) {
    const t = Ul(), {
      LABEL: n,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: l,
      accessDenied: p,
      statusBanner: b,
      hubConnected: v,
      hubStatus: g,
      hubToken: y,
      showTokenPanel: S,
      hubConnecting: O,
      hubError: E,
      hubOrgs: T,
      hubIdentity: U,
      hubTokenStored: z,
      hubTokenExpired: j,
      hubTokenIcon: N,
      hubTokenButtonLabel: P,
      hubExpiry: A,
      saveHubToken: d,
      clearHubToken: ee,
      selected: f,
      selectedModule: w,
      detailReadme: L,
      detailLoading: ue,
      detailTab: R,
      detailVersions: Q,
      envVars: K,
      requirements: ne,
      detailGroups: _,
      versionMeta: V,
      selectedCanUpdate: W,
      selectedUpdateDisabledReason: te,
      selectedCanUninstall: se,
      selectedIsPrivate: ie,
      selectedUninstallBlockedReason: pe,
      entryName: we,
      entryDesc: He,
      entryIcon: Ge,
      openDetail: bt,
      closeDetail: Et,
      detailInstall: Pt,
      detailUpdate: _e,
      detailUninstall: Zt,
      installed: it,
      installedFilter: We,
      installedKindFilter: vt,
      installedTotal: st,
      updateScanLoading: Ze,
      updateAllRunning: Ue,
      availableUpdates: Ve,
      installedLoading: Ie,
      installedError: Ye,
      installedOpen: Xe,
      catalog: Tt,
      catalogLoading: at,
      catalogError: Je,
      catalogInstalledTotal: je,
      visibleCatalogInstalled: Ft,
      browseFilter: $,
      sortBy: I,
      availableItems: D,
      featured: H,
      sortedItems: Y,
      visibleInstalled: J,
      catalogItemFor: me,
      installedAccent: Se,
      installedIcon: lt,
      installedIsRoot: Vt,
      installedIsPrivate: ve,
      installedRole: De,
      installedUsedBy: rt,
      installedCanUpdate: gt,
      installedUpdateDisabledReason: yt,
      installedCanUninstall: ke,
      installedUninstallDisabledReason: Pe,
      installedMigrationSummary: ut,
      updateInfoForDep: Qe,
      updateStatusLabel: sn,
      updateStatusIcon: Dt,
      updateStatusBusy: _t,
      scanInstalledUpdates: Re,
      updateInstalledDependency: Ne,
      updateAllAvailable: kt,
      refreshAll: wt,
      installTarget: Ce,
      closeInstallDialog: dt,
      onInstallChanged: an,
      openUpdateDialog: It,
      uninstallDialogOpen: ct,
      uninstallDep: pt,
      uninstallPolicy: et,
      uninstallRunning: $e,
      uninstallPreviewLoading: tt,
      uninstallPreview: ye,
      uninstallExecution: Yt,
      uninstallCode: xe,
      uninstallError: xt,
      uninstallRequiredBy: Rt,
      uninstallBlockedReason: Ot,
      uninstallActionBlockedReason: Oe,
      uninstallPhase: Bt,
      uninstallElapsedSec: Ht,
      openUninstallDialog: Xt,
      previewUninstall: $t,
      executionStepLabel: Jt,
      runUninstall: Lt
    } = t, St = B(null);
    return (Le, x) => (a(), u("div", Wp, [
      o(b) ? (a(), u("div", {
        key: 0,
        class: ae(["km-banner", o(b).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(b).message), 3)) : h("", !0),
      o(l) ? (a(), u("div", Zp, [
        m(o(C), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = M(" Loading modules… ", -1))
      ])) : o(p) ? (a(), u("div", Yp, [
        r("div", Xp, [
          m(o(C), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", Jp, [
        o(f) ? (a(), be(Fp, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), u("div", Qp, [
          m(Gp),
          r("section", null, [
            r("div", ef, [
              r("div", tf, [
                m(o(ce), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(Ie) || o(at),
                  onClick: o(wt)
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: o(Ie) || o(at) ? "tabler:loader-2" : "tabler:refresh",
                      class: ae(["km-i", (o(Ie) || o(at)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = M(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(o(ce), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(Ze) || o(Ue) || o(Ie) || o(st) === 0,
                  onClick: o(Re)
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: o(Ze) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ae(["km-i", o(Ze) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = M(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(o(ce), {
                  size: "small",
                  disabled: o(Ue) || o(Ze) || o(Ve).length === 0,
                  onClick: o(kt)
                }, {
                  default: oe(() => [
                    m(o(C), {
                      icon: o(Ue) ? "tabler:loader-2" : "tabler:download",
                      class: ae(["km-i", o(Ue) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = M(" Update all ", -1)),
                    o(Ve).length ? (a(), u("span", nf, c(o(Ve).length), 1)) : h("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Be(r("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (k) => zt($) ? $.value = k : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [On, o($)]
                ]),
                m(o(zn), {
                  modelValue: o(I),
                  "onUpdate:modelValue": x[1] || (x[1] = (k) => zt(I) ? I.value = k : null),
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
                  ref: St,
                  class: "km-hub-auth"
                }, [
                  m(o(ce), {
                    size: "small",
                    severity: o(v) ? "secondary" : o(j) ? "warn" : void 0,
                    outlined: o(v) || o(j),
                    disabled: o(O),
                    onClick: x[2] || (x[2] = (k) => S.value = !o(S))
                  }, {
                    default: oe(() => [
                      m(o(C), {
                        icon: o(N),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      M(" " + c(o(P)) + " ", 1),
                      m(o(C), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  m(ci, {
                    open: o(S),
                    "onUpdate:open": x[5] || (x[5] = (k) => zt(S) ? S.value = k : null),
                    anchor: St.value,
                    align: "right",
                    width: 300
                  }, {
                    default: oe(() => [
                      r("div", of, [
                        x[21] || (x[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        o(z) ? (a(), u("div", {
                          key: 0,
                          class: ae(["km-hub-auth-active", o(j) && "is-expired"])
                        }, [
                          r("div", sf, [
                            m(o(C), {
                              icon: o(j) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ae(["km-i-sm", o(j) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              M(c(o(j) ? "Token expired" : "Token active"), 1),
                              o(U) ? (a(), u(X, { key: 0 }, [
                                x[18] || (x[18] = M(" — ", -1)),
                                r("strong", null, c(o(U)), 1)
                              ], 64)) : h("", !0)
                            ])
                          ]),
                          o(g)?.registry ? (a(), u("div", af, c(o(g).registry), 1)) : h("", !0),
                          o(A) ? (a(), u("div", lf, "Expires " + c(o(A)), 1)) : h("", !0),
                          o(T).length ? (a(), u("div", rf, [
                            x[19] || (x[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(X, null, re(o(T), (k) => (a(), u("div", {
                              key: k.id || k.name,
                              class: "km-hub-auth-org"
                            }, [
                              m(o(C), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", uf, c(k.display_name || k.name), 1),
                              k.role ? (a(), u("span", df, c(k.role), 1)) : h("", !0)
                            ]))), 128))
                          ])) : h("", !0)
                        ], 2)) : h("", !0),
                        r("p", cf, [
                          M(c(o(z) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          o(z) ? (a(), u(X, { key: 0 }, [
                            M("create a new one")
                          ], 64)) : h("", !0),
                          r("a", {
                            href: o(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(o(z) ? "↗" : "Create one →"), 9, pf)
                        ]),
                        Be(r("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (k) => zt(y) ? y.value = k : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Bi(
                            //@ts-ignore
                            (...k) => o(d) && o(d)(...k),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [On, o(y)]
                        ]),
                        r("div", ff, [
                          m(o(ce), {
                            size: "small",
                            disabled: o(O),
                            onClick: o(d)
                          }, {
                            default: oe(() => [
                              m(o(C), {
                                icon: o(O) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ae(["km-i", o(O) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              M(" " + c(o(O) ? "Saving…" : o(z) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          o(z) ? (a(), be(o(ce), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: o(ee)
                          }, {
                            default: oe(() => [
                              m(o(C), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              x[20] || (x[20] = M(" Clear ", -1))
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
            o(E) ? (a(), u("div", mf, c(o(E)), 1)) : h("", !0),
            !o(v) && o(j) ? (a(), u("div", hf, "Your Wippy Hub token is expired.")) : h("", !0),
            o(Je) ? (a(), u("div", bf, c(o(Je)), 1)) : h("", !0),
            o(at) || o(Ie) ? (a(), u("div", vf, [
              m(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[22] || (x[22] = M(" Loading modules… ", -1))
            ])) : o(D).length > 0 ? (a(), u(X, { key: 4 }, [
              o(H).length ? (a(), u("div", gf, [
                r("div", yf, [
                  m(o(C), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[23] || (x[23] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[24] || (x[24] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", kf, [
                  (a(!0), u(X, null, re(o(H), (k) => (a(), u("button", {
                    key: "f" + o(Fn)(k),
                    class: "feat-card",
                    style: Kt({ "--accent": o(bn)(k) }),
                    onClick: (Ke) => o(bt)(k)
                  }, [
                    x[26] || (x[26] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", $f, [
                      m(o(C), {
                        icon: o(on)(k),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Sf, [
                      r("span", Cf, [
                        r("span", _f, c(o(nn)(k)), 1),
                        o(cn)(k) ? (a(), u("span", If, "app")) : h("", !0),
                        o(hn)(k) ? (a(), u("span", xf, [
                          m(o(C), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[25] || (x[25] = M(" private", -1))
                        ])) : h("", !0),
                        k.deprecated ? (a(), u("span", Of, "deprecated")) : h("", !0)
                      ]),
                      r("span", Lf, c(o(Pn)(k)), 1),
                      k.description ? (a(), u("span", zf, c(k.description), 1)) : h("", !0),
                      r("span", Af, [
                        r("span", Mf, [
                          m(o(C), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(k.latest_version || "?"), 1)
                        ]),
                        r("span", Ef, [
                          m(o(C), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(o(vn)(k.total_downloads)), 1)
                        ]),
                        k.license ? (a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: k.license
                        }, [
                          m(o(C), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(o(Vn)(k.license)), 1)
                        ], 8, Pf)) : h("", !0)
                      ])
                    ])
                  ], 12, wf))), 128))
                ])
              ])) : h("", !0),
              r("div", {
                class: ae(o(H).length ? "km-mt-sm" : "")
              }, [
                r("div", Tf, [
                  m(o(C), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", Ff, c(o(H).length ? "All modules" : "Available"), 1),
                  r("span", Vf, c(o(D).length) + " available", 1)
                ]),
                r("div", Df, [
                  (a(!0), u(X, null, re(o(Y), (k) => (a(), u("button", {
                    key: o(Fn)(k),
                    class: "mod-card",
                    style: Kt({ "--accent": o(bn)(k) }),
                    onClick: (Ke) => o(bt)(k)
                  }, [
                    r("span", Bf, [
                      m(o(C), {
                        icon: o(on)(k),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Hf, [
                      r("span", Uf, [
                        r("span", jf, c(o(nn)(k)), 1),
                        r("span", Nf, c(k.latest_version || "—"), 1),
                        o(cn)(k) ? (a(), u("span", Kf, "app")) : h("", !0),
                        o(hn)(k) ? (a(), u("span", qf, [
                          m(o(C), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[27] || (x[27] = M(" private", -1))
                        ])) : h("", !0),
                        k.deprecated ? (a(), u("span", Gf, "deprecated")) : h("", !0)
                      ]),
                      r("span", Wf, c(o(Pn)(k)), 1),
                      k.description ? (a(), u("span", Zf, c(k.description), 1)) : h("", !0),
                      r("span", Yf, [
                        r("span", Xf, [
                          m(o(C), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(o(vn)(k.total_downloads)), 1)
                        ]),
                        k.favorites_count ? (a(), u("span", Jf, [
                          m(o(C), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          M(" " + c(k.favorites_count), 1)
                        ])) : h("", !0),
                        k.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: k.license
                        }, c(o(Vn)(k.license)), 9, Qf)) : h("", !0),
                        k.update_time ? (a(), u("span", em, c(o(Dn)(k.update_time, { maxUnit: "year" })), 1)) : h("", !0)
                      ])
                    ])
                  ], 12, Rf))), 128))
                ])
              ], 2)
            ], 64)) : !o(Je) && o(Tt).length === 0 ? (a(), u("div", tm, [
              m(o(C), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", nm, [
                x[28] || (x[28] = M(" No modules tagged ", -1)),
                r("code", om, c(o(n)), 1),
                x[29] || (x[29] = M(" are published yet. ", -1))
              ])
            ])) : !o(Je) && o($) ? (a(), u("div", im, [...x[30] || (x[30] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : o(Je) ? h("", !0) : (a(), u("div", sm, [
              m(o(C), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", am, [
                x[31] || (x[31] = M(" All ", -1)),
                r("code", lm, c(o(n)), 1),
                x[32] || (x[32] = M(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          o(it).length > 0 || o(Ye) ? (a(), u("section", rm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": o(Xe),
              onClick: x[6] || (x[6] = (k) => Xe.value = !o(Xe))
            }, [
              m(o(C), {
                icon: o(Xe) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[33] || (x[33] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", dm, [
                M(c(o(J).length), 1),
                o(J).length !== o(st) ? (a(), u(X, { key: 0 }, [
                  M(" of " + c(o(st)), 1)
                ], 64)) : h("", !0),
                M(" module" + c(o(J).length === 1 ? "" : "s"), 1)
              ]),
              o(je) > 0 && o(je) !== o(st) ? (a(), u("span", cm, c(o(Ft)) + " of " + c(o(je)) + " hub module" + c(o(je) === 1 ? "" : "s"), 1)) : h("", !0),
              o(Ve).length ? (a(), u("span", pm, c(o(Ve).length) + " update" + c(o(Ve).length === 1 ? "" : "s"), 1)) : h("", !0)
            ], 8, um),
            o(Xe) ? (a(), u(X, { key: 0 }, [
              o(Ye) ? (a(), u("div", fm, c(o(Ye)), 1)) : h("", !0),
              o(it).length > 0 ? (a(), u("div", mm, [
                Be(r("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (k) => zt(We) ? We.value = k : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [On, o(We)]
                ]),
                m(o(zn), {
                  modelValue: o(vt),
                  "onUpdate:modelValue": x[8] || (x[8] = (k) => zt(vt) ? vt.value = k : null),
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
              o(J).length > 0 ? (a(), u("div", hm, [
                (a(!0), u(X, null, re(o(J), (k) => (a(), u("button", {
                  key: k.id,
                  class: "inst-row",
                  style: Kt({ "--accent": o(Se)(k) }),
                  onClick: (Ke) => o(bt)(k)
                }, [
                  x[35] || (x[35] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", vm, [
                    m(o(C), {
                      icon: o(lt)(k),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", gm, [
                    r("div", ym, [
                      r("span", km, c(k.component), 1),
                      o(cn)(o(me)(k.component)) ? (a(), u("span", wm, "app")) : h("", !0),
                      r("span", {
                        class: ae(o(Vt)(k) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(o(De)(k)), 3),
                      o(ve)(k) ? (a(), u("span", $m, [
                        m(o(C), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[34] || (x[34] = M(" private", -1))
                      ])) : h("", !0),
                      k.source ? (a(), u("span", Sm, c(k.source), 1)) : h("", !0),
                      o(Qe)(k) && o(Qe)(k)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ae(["inst-update", o(Qe)(k)?.status]),
                        title: o(Qe)(k)?.message || ""
                      }, [
                        m(o(C), {
                          icon: o(Dt)(k),
                          class: ae(["km-i-xs", o(_t)(k) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        M(" " + c(o(sn)(k)), 1)
                      ], 10, Cm)) : h("", !0)
                    ]),
                    r("div", _m, [
                      M(c(k.id) + " ", 1),
                      o(rt)(k) ? (a(), u("span", Im, " · " + c(o(rt)(k)), 1)) : h("", !0)
                    ]),
                    o(Qe)(k)?.message ? (a(), u("div", xm, c(o(Qe)(k)?.message), 1)) : h("", !0)
                  ]),
                  r("span", Om, c(o(ht)(k)), 1),
                  r("span", Lm, c(o(ut)(k)), 1),
                  r("div", zm, [
                    o(Qe)(k)?.status === "available" || o(_t)(k) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: o(_t)(k) || o(Ue),
                      "aria-label": `Update ${k.component}`,
                      onClick: xn((Ke) => o(Ne)(k), ["stop"])
                    }, [
                      m(o(C), {
                        icon: o(Dt)(k),
                        class: ae(["km-i", o(_t)(k) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Am)) : o(gt)(k) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: o(Ue),
                      "aria-label": `Open update planner for ${k.component}`,
                      onClick: xn((Ke) => o(It)(k), ["stop"])
                    }, [
                      m(o(C), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Mm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(yt)(k),
                      "aria-label": `Cannot update ${k.component}: ${o(yt)(k)}`
                    }, [
                      m(o(C), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Em)),
                    o(ke)(k) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${k.component}`,
                      onClick: xn((Ke) => o(Xt)(k), ["stop"])
                    }, [
                      m(o(C), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Pm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: o(Pe)(k),
                      "aria-label": `Cannot uninstall ${k.component}: ${o(Pe)(k)}`
                    }, [
                      m(o(C), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Tm))
                  ]),
                  m(o(C), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, bm))), 128))
              ])) : o(it).length > 0 ? (a(), u("div", Fm, [
                m(o(C), {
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
      o(Ce) ? (a(), be(tc, {
        key: 4,
        open: !0,
        mode: o(Ce).mode,
        component: o(Ce).component,
        version: o(Ce).version,
        "current-id": o(Ce).currentId,
        "catalog-item": o(Ce).catalogItem,
        "installed-dep": o(Ce).installedDep,
        onClose: o(dt),
        onChanged: o(an)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : h("", !0),
      m(o(ei), {
        visible: o(ct),
        "onUpdate:visible": x[11] || (x[11] = (k) => zt(ct) ? ct.value = k : null),
        modal: "",
        closable: !o($e),
        "dismissable-mask": !o($e),
        "close-on-escape": !o($e),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: oe(() => [...x[37] || (x[37] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: oe(() => [
          m(o(ce), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o($e),
            onClick: x[10] || (x[10] = (k) => ct.value = !1)
          }, {
            default: oe(() => [...x[50] || (x[50] = [
              M("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          m(o(ce), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o($e) || o(tt),
            onClick: o($t)
          }, {
            default: oe(() => [
              m(o(C), {
                icon: o(tt) ? "tabler:loader-2" : "tabler:eye",
                class: ae(["km-i", o(tt) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[51] || (x[51] = M(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          m(o(ce), {
            size: "small",
            severity: "danger",
            disabled: !!o(Oe),
            title: o(Oe) || void 0,
            onClick: o(Lt)
          }, {
            default: oe(() => [
              m(o(C), {
                icon: o($e) ? "tabler:loader-2" : "tabler:trash",
                class: ae(["km-i", o($e) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = M(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: oe(() => [
          r("div", Vm, [
            r("p", Dm, [
              x[38] || (x[38] = M(" Uninstall ", -1)),
              r("code", Rm, c(o(pt)?.component), 1),
              r("span", Bm, "(" + c(o(pt)?.id) + ")", 1)
            ]),
            r("div", null, [
              x[39] || (x[39] = r("label", { class: "km-label" }, "Migration policy", -1)),
              m(o(zn), {
                modelValue: o(et),
                "onUpdate:modelValue": x[9] || (x[9] = (k) => zt(et) ? et.value = k : null),
                class: "km-sort km-w-full",
                options: o(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              x[40] || (x[40] = r("p", { class: "km-req-desc" }, [
                M("Default "),
                r("code", { class: "km-mono" }, "block"),
                M(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                M(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(xt) ? (a(), u("div", Hm, [
              o(xe) ? (a(), u("span", Um, c(o(xe)), 1)) : h("", !0),
              M(c(o(xt)) + " ", 1),
              o(Rt).length ? (a(), u("div", jm, "required by: " + c(o(Rt).join(", ")), 1)) : h("", !0)
            ])) : h("", !0),
            o(Ot) ? (a(), u("div", Nm, [
              x[41] || (x[41] = r("strong", null, "Uninstall blocked:", -1)),
              M(" " + c(o(Ot)), 1)
            ])) : h("", !0),
            o(tt) ? (a(), u("div", Km, [
              m(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[42] || (x[42] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(ye) ? (a(), u("div", qm, [
              o(ye).warnings?.length ? (a(), u("div", Gm, [
                (a(!0), u(X, null, re(o(ye).warnings, (k) => (a(), u("div", { key: k }, c(k), 1))), 128))
              ])) : h("", !0),
              o(ye).removed?.length ? (a(), u("div", Wm, [
                x[44] || (x[44] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(X, null, re(o(ye).removed, (k) => (a(), u("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  m(o(C), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", Zm, c(k.name || k.component), 1),
                  x[43] || (x[43] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Ym, c(k.version), 1)
                ]))), 128))
              ])) : h("", !0),
              o(ye).kept?.length ? (a(), u("div", Xm, [
                x[46] || (x[46] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(X, null, re(o(ye).kept, (k) => (a(), u("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  m(o(C), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", Jm, c(k.name || k.component), 1),
                  x[45] || (x[45] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", Qm, c(k.version), 1)
                ]))), 128))
              ])) : h("", !0),
              o(ye).kept_under_uncertainty?.length ? (a(), u("div", eh, [
                x[48] || (x[48] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(X, null, re(o(ye).kept_under_uncertainty, (k) => (a(), u("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  m(o(C), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", th, c(k.name || k.component), 1),
                  x[47] || (x[47] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", nh, c(k.reason || k.version), 1)
                ]))), 128))
              ])) : h("", !0)
            ])) : h("", !0),
            o(Yt).length ? (a(), u("div", oh, [
              x[49] || (x[49] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(X, null, re(o(Yt), (k, Ke) => (a(), u("div", {
                key: `${k.step}-${Ke}`,
                class: ae(["km-ledger-row", k.status === "failed" || k.status === "rollback_failed" ? "km-ledger-bad" : k.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", ih, c(Ke + 1), 1),
                r("span", sh, c(o(Jt)(k)), 1),
                r("span", ah, c(k.status), 1),
                k.message ? (a(), u("span", lh, c(k.message), 1)) : h("", !0)
              ], 2))), 128))
            ])) : h("", !0),
            o($e) ? (a(), u("div", rh, [
              m(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", uh, c(o(Bt)), 1),
              r("span", dh, c(o(Ht)) + "s", 1)
            ])) : h("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), gh = {
  rootComponent: ch,
  plugins: [Ti]
};
export {
  gh as mountConfig
};
//# sourceMappingURL=lazy-mount-cqO-wh6Y.js.map
