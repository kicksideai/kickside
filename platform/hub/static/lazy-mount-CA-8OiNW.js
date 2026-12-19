import { s as Et, B as xt, a as jo, b as Xt, c as on, f as dt, R as po, L as No, d as Me, v as Yt, e as yi, U as ki, I as yo, g as wi, r as Ko, h as Si, i as qo, j as Wo, C as Ci, k as Ii, S as Go, _ as _i, x as Qt, m as $i, z as Zo, n as Tn, o as un, T as dn, F as xi, M as ko, p as Oi, q as Li, Y as zi, t as Ai, u as Mi, D as Ei, O as Ti, $ as Pi, J as Ri, w as Zt, y as Di, P as Vi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as G, createElementVNode as l, renderSlot as de, createTextVNode as L, toDisplayString as c, resolveComponent as Ae, resolveDirective as fo, withDirectives as Ke, createBlock as me, resolveDynamicComponent as mn, withCtx as ee, createCommentVNode as m, normalizeClass as ie, computed as j, createVNode as b, Transition as Yo, Fragment as Y, renderList as le, normalizeProps as Bi, createSlots as Fi, withModifiers as Ln, defineComponent as Ut, ref as V, watch as Xe, nextTick as bn, onBeforeUnmount as mo, normalizeStyle as Ft, onUnmounted as bo, onMounted as Hn, unref as n, useId as Ui, vModelText as zn, vShow as cn, vModelCheckbox as Hi, isRef as At, withKeys as ji } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Ni, m as hn, r as ct, a as Pn, b as tn, c as Rn, K as Mt, d as wo, e as Ee, f as Xn, p as Dn, g as en, i as Vn, h as So, j as Co, k as Ki, l as Bn, n as qi, o as Wi, q as Gi, t as Zi, u as Yi, v as Xo, w as nn, x as vn, y as ho, z as Xi, A as On, B as be, C as Ji, D as Qi, E as es, F as ts, G as ns, H as fn, I as gn, J as Fn, L as Jt } from "./requiredSetup-C_TW_Maw.js";
import { api as jn, loadByTagName as Jo, host as Qo, on as os } from "@wippy-fe/proxy";
var Nn = {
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
    if (typeof e == "string") return Jn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Jn(e, t) : void 0;
  }
}
function ls(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function rs(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function us(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), is(t[0] || (t[0] = [l("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Nn.render = us;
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
      "p-badge-circle": Xt(o.value) && String(o.value).length === 1,
      "p-badge-dot": jo(o.value) && !s.$slots.default,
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
}, ps = xt.extend({
  name: "badge",
  style: ds,
  classes: cs
}), fs = {
  name: "BaseBadge",
  extends: on,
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
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
}
function Io(e, t, o) {
  return (t = ms(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ms(e) {
  var t = bs(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function bs(e, t) {
  if (yn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ei = {
  name: "Badge",
  extends: fs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return dt(Io(Io({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, hs = ["data-p"];
function vs(e, t, o, s, i, r) {
  return a(), u("span", G({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [de(e.$slots, "default", {}, function() {
    return [L(c(e.value), 1)];
  })], 16, hs);
}
ei.render = vs;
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
function kn(e) {
  "@babel/helpers - typeof";
  return kn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, kn(e);
}
function ut(e, t, o) {
  return (t = ys(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ys(e) {
  var t = ks(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function ks(e, t) {
  if (kn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ws = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", ut(ut(ut(ut(ut(ut(ut(ut(ut({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", ut({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, Ss = xt.extend({
  name: "button",
  style: gs,
  classes: ws
}), Cs = {
  name: "BaseButton",
  extends: on,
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
function wn(e) {
  "@babel/helpers - typeof";
  return wn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wn(e);
}
function Te(e, t, o) {
  return (t = Is(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Is(e) {
  var t = _s(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function _s(e, t) {
  if (wn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ue = {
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
      return jo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return dt(Te(Te(Te(Te(Te(Te(Te(Te(Te(Te({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return dt(Te(Te({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return dt(Te(Te({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Nn,
    Badge: ei
  },
  directives: {
    ripple: po
  }
}, $s = ["data-p"], xs = ["data-p"];
function Os(e, t, o, s, i, r) {
  var f = Ae("SpinnerIcon"), h = Ae("Badge"), v = fo("ripple");
  return e.asChild ? de(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : Ke((a(), me(mn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: ee(function() {
      return [de(e.$slots, "default", {}, function() {
        return [e.loading ? de(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), me(f, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : de(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": r.dataIconP
          }, e.ptm("icon")), null, 16, $s)) : m("", !0)];
        }), e.label ? (a(), u("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": r.dataLabelP
        }), c(e.label), 17, xs)) : m("", !0), e.badge ? (a(), me(h, {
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
ue.render = Os;
var vo = {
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
    if (typeof e == "string") return Qn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Qn(e, t) : void 0;
  }
}
function Ms(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Es(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ts(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ls(t[0] || (t[0] = [l("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
vo.render = Ts;
var ti = {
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
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function Vs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Bs(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Fs(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ps(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ti.render = Fs;
var ni = {
  name: "WindowMinimizeIcon",
  extends: Et
};
function Us(e) {
  return Ks(e) || Ns(e) || js(e) || Hs();
}
function Hs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function js(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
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
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function qs(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Us(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ni.render = qs;
var Ws = xt.extend({
  name: "focustrap-directive"
}), Gs = yi.extend({
  style: Ws
});
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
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
      Zs(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : _o(Object(o)).forEach(function(s) {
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
  return Sn(t) == "symbol" ? t : t + "";
}
function Xs(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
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
      var s = this, i = o.value || {}, r = i.onFocusIn, f = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(h) {
        h.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var k = function(x) {
              var S = yo(x) ? yo(x, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? x : Yt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Yt(x);
              return Xt(S) ? S : x.nextSibling && k(x.nextSibling);
            };
            Me(k(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(h) {
        return r && r(h);
      }, t.$_pfocustrap_focusoutlistener = function(h) {
        return f && f(h);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: $o($o({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, r = i === void 0 ? "" : i, f = s.firstFocusableSelector, h = f === void 0 ? "" : f, v = s.autoFocus, k = v === void 0 ? !1 : v, C = Yt(t, "[autofocus]".concat(this.getComputedSelector(r)));
      k && !C && (C = Yt(t, this.getComputedSelector(h))), Me(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, r = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Yt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Me(r);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, r = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? No(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Me(r);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, r = i.tabIndex, f = r === void 0 ? 0 : r, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, k = i.lastFocusableSelector, C = k === void 0 ? "" : k, x = function(U) {
        return ki("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: U?.bind(s)
        });
      }, S = x(this.onFirstHiddenElementFocus), z = x(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = z, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), z.$_pfocustrap_firsthiddenfocusableelement = S, z.$_pfocustrap_focusableselector = C, z.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(z);
    }
  }
});
function xo() {
  Si({
    variableName: Ko("scrollbar.width").name
  });
}
function Oo() {
  wi({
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
    var o = t.props, s = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = s.find(function(r) {
      return r === o.position;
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
}, na = xt.extend({
  name: "dialog",
  style: Qs,
  classes: ta,
  inlineStyles: ea
}), oa = {
  name: "BaseDialog",
  extends: on,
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
}, oi = {
  name: "Dialog",
  extends: oa,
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
      this.modal && !this.isUnstyled && $i(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Me(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Me(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? xo() : Oo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && xo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Oo();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", _i(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Go(document.body, {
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
          var s = Wo(t.container), i = Ci(t.container), r = o.pageX - t.lastPageX, f = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + r, k = h.top + f, C = Ii(), x = getComputedStyle(t.container), S = parseFloat(x.marginLeft), z = parseFloat(x.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < C.width && (t.lastPageX = o.pageX, t.container.style.left = v - S + "px"), k >= t.minY && k + i < C.height && (t.lastPageY = o.pageY, t.container.style.top = k - z + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - S + "px", t.lastPageY = o.pageY, t.container.style.top = k - z + "px");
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
      return dt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: po,
    focustrap: Js
  },
  components: {
    Button: ue,
    Portal: qo,
    WindowMinimizeIcon: ni,
    WindowMaximizeIcon: ti,
    TimesIcon: vo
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
      ia(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Lo(Object(o)).forEach(function(s) {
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
  return Cn(t) == "symbol" ? t : t + "";
}
function aa(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var la = ["data-p"], ra = ["aria-labelledby", "aria-modal", "data-p"], ua = ["id"], da = ["data-p"];
function ca(e, t, o, s, i, r) {
  var f = Ae("Button"), h = Ae("Portal"), v = fo("focustrap");
  return a(), me(h, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [i.containerVisible ? (a(), u("div", G({
        key: 0,
        ref: r.maskRef,
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        onMousedown: t[1] || (t[1] = function() {
          return r.onMaskMouseDown && r.onMaskMouseDown.apply(r, arguments);
        }),
        onMouseup: t[2] || (t[2] = function() {
          return r.onMaskMouseUp && r.onMaskMouseUp.apply(r, arguments);
        }),
        "data-p": r.dataP
      }, e.ptm("mask")), [b(Yo, G({
        name: "p-dialog",
        onEnter: r.onEnter,
        onAfterEnter: r.onAfterEnter,
        onBeforeLeave: r.onBeforeLeave,
        onLeave: r.onLeave,
        onAfterLeave: r.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? Ke((a(), u("div", G({
            key: 0,
            ref: r.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": r.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": r.dataP
          }, e.ptmi("root")), [e.$slots.container ? de(e.$slots, "container", {
            key: 0,
            closeCallback: r.close,
            maximizeCallback: function(C) {
              return r.maximize(C);
            },
            initDragCallback: r.initDrag
          }) : (a(), u(Y, {
            key: 1
          }, [e.showHeader ? (a(), u("div", G({
            key: 0,
            ref: r.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return r.initDrag && r.initDrag.apply(r, arguments);
            })
          }, e.ptm("header")), [de(e.$slots, "header", {
            class: ie(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", G({
              key: 0,
              id: r.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ua)) : m("", !0)];
          }), l("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? de(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(C) {
              return r.maximize(C);
            }
          }, function() {
            return [b(f, G({
              ref: r.maximizableRef,
              autofocus: i.focusableMax,
              class: e.cx("pcMaximizeButton"),
              onClick: r.maximize,
              tabindex: e.maximizable ? "0" : "-1",
              unstyled: e.unstyled
            }, e.maximizeButtonProps, {
              pt: e.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: ee(function(k) {
                return [de(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), me(mn(r.maximizeIconComponent), G({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? de(e.$slots, "closebutton", {
            key: 1,
            closeCallback: r.close
          }, function() {
            return [b(f, G({
              ref: r.closeButtonRef,
              autofocus: i.focusableClose,
              class: e.cx("pcCloseButton"),
              onClick: r.close,
              "aria-label": r.closeAriaLabel,
              unstyled: e.unstyled
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: ee(function(k) {
                return [de(e.$slots, "closeicon", {}, function() {
                  return [(a(), me(mn(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : m("", !0)], 16)], 16)) : m("", !0), l("div", G({
            ref: r.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": r.dataP
          }, zo(zo({}, e.contentProps), e.ptm("content"))), [de(e.$slots, "default")], 16, da), e.footer || e.$slots.footer ? (a(), u("div", G({
            key: 1,
            ref: r.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [de(e.$slots, "footer", {}, function() {
            return [L(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, ra)), [[v, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, la)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
oi.render = ca;
var ii = {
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
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function ba(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ha(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function va(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), pa(t[0] || (t[0] = [l("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ii.render = va;
var si = {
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
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function wa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Sa(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ca(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ga(t[0] || (t[0] = [l("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Ca;
var ai = {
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
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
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
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function La(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ia(t[0] || (t[0] = [l("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ai.render = La;
var li = {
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
    if (typeof e == "string") return so(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? so(e, t) : void 0;
  }
}
function Ea(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ta(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Pa(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), za(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
li.render = Pa;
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
}, Va = xt.extend({
  name: "iconfield",
  style: Ra,
  classes: Da
}), Ba = {
  name: "BaseIconField",
  extends: on,
  style: Va,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ri = {
  name: "IconField",
  extends: Ba,
  inheritAttrs: !1
};
function Fa(e, t, o, s, i, r) {
  return a(), u("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [de(e.$slots, "default")], 16);
}
ri.render = Fa;
var Ua = {
  root: "p-inputicon"
}, Ha = xt.extend({
  name: "inputicon",
  classes: Ua
}), ja = {
  name: "BaseInputIcon",
  extends: on,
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
}, ui = {
  name: "InputIcon",
  extends: ja,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Na(e, t, o, s, i, r) {
  return a(), u("span", G({
    class: r.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [de(e.$slots, "default")], 16);
}
ui.render = Na;
var di = {
  name: "BaseInput",
  extends: Ni,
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
}, Ka = `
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
}, Wa = xt.extend({
  name: "inputtext",
  style: Ka,
  classes: qa
}), Ga = {
  name: "BaseInputText",
  extends: di,
  style: Wa,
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
function Za(e, t, o) {
  return (t = Ya(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ya(e) {
  var t = Xa(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Xa(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ci = {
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
      return G(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return dt(Za({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ja = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Qa(e, t, o, s, i, r) {
  return a(), u("input", G({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": r.dataP,
    onInput: t[0] || (t[0] = function() {
      return r.onInput && r.onInput.apply(r, arguments);
    })
  }, r.attrs), null, 16, Ja);
}
ci.render = Qa;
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
`, Ao = xt.extend({
  name: "virtualscroller",
  css: tl,
  style: el
}), nl = {
  name: "BaseVirtualScroller",
  extends: on,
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
  style: Ao,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Ao.loadCSS({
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
function pn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Mo(Object(o), !0).forEach(function(s) {
      pi(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Mo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function pi(e, t, o) {
  return (t = ol(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ol(e) {
  var t = il(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function il(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fi = {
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
      Tn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = un(this.element), this.defaultHeight = dn(this.element), this.defaultContentWidth = un(this.content), this.defaultContentHeight = dn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var o = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), r = this.isHorizontal(), f = i ? t.every(function(p) {
        return p > -1;
      }) : t > -1;
      if (f) {
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, x = v.scrollLeft, S = x === void 0 ? 0 : x, z = this.calculateNumItems(), M = z.numToleratedItems, U = this.getContentPosition(), H = this.itemSize, N = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 ? arguments[1] : void 0;
          return g <= $ ? 0 : g;
        }, O = function(g, $, pe) {
          return g * $ + pe;
        }, R = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: $,
            behavior: s
          });
        }, T = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, K = !1;
        i ? (T = {
          rows: N(t[0], M[0]),
          cols: N(t[1], M[1])
        }, R(O(T.cols, H[1], U.left), O(T.rows, H[0], U.top)), K = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = T.rows !== h.rows || T.cols !== h.cols) : (T = N(t, M), r ? R(O(T, H, U.left), C) : R(S, O(T, H, U.top)), K = this.lastScrollPos !== (r ? S : C), d = T !== h), this.isRangeChanged = d, K && (this.first = T);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var r = this.isBoth(), f = this.isHorizontal(), h = r ? t.every(function(H) {
          return H > -1;
        }) : t > -1;
        if (h) {
          var v = this.getRenderedRange(), k = v.first, C = v.viewport, x = function() {
            var N = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: N,
              top: O,
              behavior: i
            });
          }, S = o === "to-start", z = o === "to-end";
          if (S) {
            if (r)
              C.first.rows - k.rows > t[0] ? x(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && x((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var M = (C.first - 1) * this.itemSize;
              f ? x(M, 0) : x(0, M);
            }
          } else if (z) {
            if (r)
              C.last.rows - k.rows <= t[0] + 1 ? x(C.first.cols * this.itemSize[1], (C.first.rows + 1) * this.itemSize[0]) : C.last.cols - k.cols <= t[1] + 1 && x((C.first.cols + 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.last - k <= t + 1) {
              var U = (C.first + 1) * this.itemSize;
              f ? x(U, 0) : x(0, U);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(x, S) {
        return Math.floor(x / (S || x));
      }, o = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), r = this.isHorizontal(), f = this.element, h = f.scrollTop, v = f.scrollLeft;
        if (i)
          o = {
            rows: t(h, this.itemSize[0]),
            cols: t(v, this.itemSize[1])
          }, s = {
            rows: o.rows + this.numItemsInViewport.rows,
            cols: o.cols + this.numItemsInViewport.cols
          };
        else {
          var k = r ? v : h;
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), r = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, z) {
        return Math.ceil(S / (z || S));
      }, v = function(S) {
        return Math.ceil(S / 2);
      }, k = t ? {
        rows: h(f, s[0]),
        cols: h(r, s[1])
      } : h(o ? r : f, s), C = this.d_numToleratedItems || (t ? [v(k.rows), v(k.cols)] : v(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: C
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), r = i.numItemsInViewport, f = i.numToleratedItems, h = function(C, x, S) {
        var z = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + x + (C < S ? 2 : 3) * S, z);
      }, v = o ? {
        rows: h(s.rows, r.rows, f[0]),
        cols: h(s.cols, r.cols, f[1], !0)
      } : h(s, r, f);
      this.last = v, this.numItemsInViewport = r, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = o ? Array.from({
        length: r.rows
      }).map(function() {
        return Array.from({
          length: r.cols
        });
      }) : Array.from({
        length: r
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
          var r = [un(t.element), dn(t.element)], f = r[0], h = r[1];
          (o || s) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (o || i) && (t.element.style.height = h < t.defaultHeight ? h + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, o, s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, i = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(i ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((o = this.items) === null || o === void 0 ? void 0 : o.length) || 0, s) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), o = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), s = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), i = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), r = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: o,
          right: s,
          top: i,
          bottom: r,
          x: o + s,
          y: i + r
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, r = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), h = function(k, C) {
          return t.element.style[k] = C;
        };
        o || s ? (h("height", f), h("width", r)) : h("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), r = this.getContentPosition(), f = function(v, k, C) {
          var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = pn(pn({}, t.spacerStyle), pi({}, "".concat(v), (k || []).length * C + x + "px"));
        };
        s ? (f("height", o, this.itemSize[0], r.y), f("width", this.columns || o[1], this.itemSize[1], r.x)) : i ? f("width", this.columns || o, this.itemSize, r.x) : f("height", o, this.itemSize, r.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), r = t ? t.first : this.first, f = function(C, x) {
          return C * x;
        }, h = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = pn(pn({}, o.contentStyle), {
            transform: "translate3d(".concat(C, "px, ").concat(x, "px, 0)")
          });
        };
        if (s)
          h(f(r.cols, this.itemSize[1]), f(r.rows, this.itemSize[0]));
        else {
          var v = f(r, this.itemSize);
          i ? h(v, 0) : h(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var o = this, s = t.target, i = this.isBoth(), r = this.isHorizontal(), f = this.getContentPosition(), h = function(F, te) {
        return F ? F > te ? F - te : F : 0;
      }, v = function(F, te) {
        return Math.floor(F / (te || F));
      }, k = function(F, te, W, Z, ae, E) {
        return F <= ae ? ae : E ? W - Z - ae : te + ae - 1;
      }, C = function(F, te, W, Z, ae, E, B, X) {
        if (F <= E) return 0;
        var ne = Math.max(0, B ? F < te ? W : F - E : F > te ? W : F - 2 * E), J = o.getLast(ne, X);
        return ne > J ? J - ae : ne;
      }, x = function(F, te, W, Z, ae, E) {
        var B = te + Z + 2 * ae;
        return F >= ae && (B += ae + 1), o.getLast(B, E);
      }, S = h(s.scrollTop, f.top), z = h(s.scrollLeft, f.left), M = i ? {
        rows: 0,
        cols: 0
      } : 0, U = this.last, H = !1, N = this.lastScrollPos;
      if (i) {
        var O = this.lastScrollPos.top <= S, R = this.lastScrollPos.left <= z;
        if (!this.appendOnly || this.appendOnly && (O || R)) {
          var T = {
            rows: v(S, this.itemSize[0]),
            cols: v(z, this.itemSize[1])
          }, d = {
            rows: k(T.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], O),
            cols: k(T.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R)
          };
          M = {
            rows: C(T.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], O),
            cols: C(T.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R, !0)
          }, U = {
            rows: x(T.rows, M.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: x(T.cols, M.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, H = M.rows !== this.first.rows || U.rows !== this.last.rows || M.cols !== this.first.cols || U.cols !== this.last.cols || this.isRangeChanged, N = {
            top: S,
            left: z
          };
        }
      } else {
        var K = r ? z : S, p = this.lastScrollPos <= K;
        if (!this.appendOnly || this.appendOnly && p) {
          var g = v(K, this.itemSize), $ = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          M = C(g, $, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), U = x(g, M, this.last, this.numItemsInViewport, this.d_numToleratedItems), H = M !== this.first || U !== this.last || this.isRangeChanged, N = K;
        }
      }
      return {
        first: M,
        last: U,
        isRangeChanged: H,
        scrollPos: N
      };
    },
    onScrollChange: function(t) {
      var o = this.onScrollPositionChange(t), s = o.first, i = o.last, r = o.isRangeChanged, f = o.scrollPos;
      if (r) {
        var h = {
          first: s,
          last: i
        };
        if (this.setContentPosition(h), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", h), this.lazy && this.isPageChanged(s)) {
          var v, k, C = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, x = this.lazyLoadState.first !== C.first || this.lazyLoadState.last !== C.last;
          x && this.$emit("lazy-load", C), this.lazyLoadState = C;
        }
      }
    },
    onScroll: function(t) {
      var o = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var s = this.onScrollPositionChange(t), i = s.isRangeChanged, r = i || (this.step ? this.isPageChanged() : !1);
            r && (this.d_loading = !0);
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
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), r = [un(t.element), dn(t.element)], f = r[0], h = r[1], v = f !== t.defaultWidth, k = h !== t.defaultHeight, C = o ? v || k : i ? v : s ? k : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = h, t.defaultContentWidth = un(t.content), t.defaultContentHeight = dn(t.content), t.init());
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
      this.content = t || this.content || Zo(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Nn
  }
}, sl = ["tabindex"];
function al(e, t, o, s, i, r) {
  var f = Ae("SpinnerIcon");
  return e.disabled ? (a(), u(Y, {
    key: 1
  }, [de(e.$slots, "default"), de(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: r.loadedColumns
  })], 64)) : (a(), u("div", G({
    key: 0,
    ref: r.elementRef,
    class: r.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    })
  }, e.ptmi("root")), [de(e.$slots, "content", {
    styleClass: r.contentClass,
    items: r.loadedItems,
    getItemOptions: r.getOptions,
    loading: i.d_loading,
    getLoaderOptions: r.getLoaderOptions,
    itemSize: e.itemSize,
    rows: r.loadedRows,
    columns: r.loadedColumns,
    contentRef: r.contentRef,
    spacerStyle: i.spacerStyle,
    contentStyle: i.contentStyle,
    vertical: r.isVertical(),
    horizontal: r.isHorizontal(),
    both: r.isBoth()
  }, function() {
    return [l("div", G({
      ref: r.contentRef,
      class: r.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), u(Y, null, le(r.loadedItems, function(h, v) {
      return de(e.$slots, "item", {
        key: v,
        item: h,
        options: r.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", G({
    key: 1,
    class: r.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(Y, {
    key: 0
  }, le(i.loaderArr, function(h, v) {
    return de(e.$slots, "loader", {
      key: v,
      options: r.getLoaderOptions(v, r.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), de(e.$slots, "loadingicon", {}, function() {
    return [b(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, sl));
}
fi.render = al;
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
    var o = t.instance, s = t.props, i = t.state, r = t.option, f = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": o.isSelected(r) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === f,
      "p-disabled": o.isOptionDisabled(r)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, ul = xt.extend({
  name: "select",
  style: ll,
  classes: rl
}), dl = {
  name: "BaseSelect",
  extends: di,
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
function $n(e) {
  "@babel/helpers - typeof";
  return $n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $n(e);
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
    if (typeof e == "string") return ao(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ao(e, t) : void 0;
  }
}
function ml(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function bl(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Eo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function To(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Eo(Object(o), !0).forEach(function(s) {
      Bt(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Eo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Bt(e, t, o) {
  return (t = hl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function hl(e) {
  var t = vl(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function vl(e, t) {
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Qt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Zt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Zt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? Zt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? Zt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Zt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Zt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var o = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return o.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Me(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Me(o.$refs.focusInput);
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
      if (Pi())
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
          !s && Ri(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            o.$refs.filterInput && Me(o.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var o = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, o);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && Xt(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Yt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? No(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(o);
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
      Ti.emit("overlay-click", {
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (Me(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      Qt.set("overlay", t, this.$primevue.config.zIndex.overlay), Go(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && Me(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Me(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Qt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Mi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Wo(this.$el) + "px", Ei(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Ai(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !zi() && t.hide();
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
          Me(t.$refs.focusInput);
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
      return Li(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Xt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Oi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return ko(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? ko(this.visibleOptions.slice(0, t), function(i) {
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
      var i = -1, r = !1;
      return Xt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
        return s.isOptionExactMatched(f);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(f) {
        return s.isOptionStartsWith(f);
      })), i !== -1 && (r = !0), i === -1 && this.focusedOptionIndex === -1 && (i = this.findFirstFocusedOptionIndex()), i !== -1 && this.changeFocusedOptionIndex(t, i)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        s.searchValue = "", s.searchTimeout = null;
      }, 500), r;
    },
    changeFocusedOptionIndex: function(t, o) {
      this.focusedOptionIndex !== o && (this.focusedOptionIndex = o, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[o], !1));
    },
    scrollInView: function() {
      var t = this, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = Zo(t.list, 'li[id="'.concat(s, '"]'));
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
      return (t || []).reduce(function(s, i, r) {
        s.push({
          optionGroup: i,
          group: !0,
          index: r
        });
        var f = o.getOptionGroupChildren(i);
        return f && f.forEach(function(h) {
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
        var s = xi.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], r = [];
          return i.forEach(function(f) {
            var h = t.getOptionGroupChildren(f), v = h.filter(function(k) {
              return s.includes(k);
            });
            v.length > 0 && r.push(To(To({}, f), {}, Bt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", cl(v))));
          }), this.flatOptions(r);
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
      return Xt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return dt(Bt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return dt(Bt(Bt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return dt(Bt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return dt(Bt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: po
  },
  components: {
    InputText: ci,
    VirtualScroller: fi,
    Portal: qo,
    InputIcon: ui,
    IconField: ri,
    TimesIcon: vo,
    ChevronDownIcon: ai,
    SpinnerIcon: Nn,
    SearchIcon: li,
    CheckIcon: si,
    BlankIcon: ii
  }
}, gl = ["id", "data-p"], yl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], kl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], wl = ["data-p"], Sl = ["id"], Cl = ["id"], Il = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function _l(e, t, o, s, i, r) {
  var f = Ae("SpinnerIcon"), h = Ae("InputText"), v = Ae("SearchIcon"), k = Ae("InputIcon"), C = Ae("IconField"), x = Ae("CheckIcon"), S = Ae("BlankIcon"), z = Ae("VirtualScroller"), M = Ae("Portal"), U = fo("ripple");
  return a(), u("div", G({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return r.onContainerClick && r.onContainerClick.apply(r, arguments);
    }),
    "data-p": r.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", G({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: r.editableInputValue,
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
    "aria-activedescendant": i.focused ? r.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return r.onKeyDown && r.onKeyDown.apply(r, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return r.onEditableInput && r.onEditableInput.apply(r, arguments);
    }),
    "data-p": r.labelDataP
  }, e.ptm("label")), null, 16, yl)) : (a(), u("span", G({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (r.label === "p-emptylabel" ? void 0 : r.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": i.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": i.focused ? r.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return r.onKeyDown && r.onKeyDown.apply(r, arguments);
    }),
    "data-p": r.labelDataP
  }, e.ptm("label")), [de(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var H;
    return [L(c(r.label === "p-emptylabel" ? " " : (H = r.label) !== null && H !== void 0 ? H : "empty"), 1)];
  })], 16, kl)), r.isClearIconVisible ? de(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: r.onClearClick
  }, function() {
    return [(a(), me(mn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: r.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), l("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? de(e.$slots, "loadingicon", {
    key: 0,
    class: ie(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), me(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : de(e.$slots, "dropdownicon", {
    key: 1,
    class: ie(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), me(mn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": r.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), b(M, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [b(Yo, G({
        name: "p-anchored-overlay",
        onEnter: r.onOverlayEnter,
        onAfterEnter: r.onOverlayAfterEnter,
        onLeave: r.onOverlayLeave,
        onAfterLeave: r.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
          return [i.overlayVisible ? (a(), u("div", G({
            key: 0,
            ref: r.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return r.onOverlayClick && r.onOverlayClick.apply(r, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return r.onOverlayKeyDown && r.onOverlayKeyDown.apply(r, arguments);
            }),
            "data-p": r.overlayDataP
          }, e.ptm("overlay")), [l("span", G({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return r.onFirstHiddenFocus && r.onFirstHiddenFocus.apply(r, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), de(e.$slots, "header", {
            value: e.d_value,
            options: r.visibleOptions
          }), e.filter ? (a(), u("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [b(C, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [b(h, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: r.onFilterUpdated,
                onVnodeUpdated: r.onFilterUpdated,
                class: ie(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": r.focusedOptionId,
                onKeydown: r.onFilterKeyDown,
                onBlur: r.onFilterBlur,
                onInput: r.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), b(k, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [de(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), me(v, Bi(G({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), l("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(r.filterResultMessageText), 17)], 16)) : m("", !0), l("div", G({
            class: e.cx("listContainer"),
            style: {
              "max-height": r.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [b(z, G({
            ref: r.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: r.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: r.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Fi({
            content: ee(function(H) {
              var N = H.styleClass, O = H.contentRef, R = H.items, T = H.getItemOptions, d = H.contentStyle, K = H.itemSize;
              return [l("ul", G({
                ref: function(g) {
                  return r.listRef(g, O);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), N],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, le(R, function(p, g) {
                return a(), u(Y, {
                  key: r.getOptionRenderKey(p, r.getOptionIndex(g, T))
                }, [r.isOptionGroup(p) ? (a(), u("li", G({
                  key: 0,
                  id: e.$id + "_" + r.getOptionIndex(g, T),
                  style: {
                    height: K ? K + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [de(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: r.getOptionIndex(g, T)
                }, function() {
                  return [l("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(r.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Cl)) : Ke((a(), u("li", G({
                  key: 1,
                  id: e.$id + "_" + r.getOptionIndex(g, T),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: r.getOptionIndex(g, T)
                  }),
                  style: {
                    height: K ? K + "px" : void 0
                  },
                  role: "option",
                  "aria-label": r.getOptionLabel(p),
                  "aria-selected": r.isSelected(p),
                  "aria-disabled": r.isOptionDisabled(p),
                  "aria-setsize": r.ariaSetSize,
                  "aria-posinset": r.getAriaPosInset(r.getOptionIndex(g, T)),
                  onMousedown: function(pe) {
                    return r.onOptionSelect(pe, p);
                  },
                  onMousemove: function(pe) {
                    return r.onOptionMouseMove(pe, r.getOptionIndex(g, T));
                  },
                  onClick: t[8] || (t[8] = Ln(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && r.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === r.getOptionIndex(g, T),
                  "data-p-disabled": r.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, r.getPTItemOptions(p, T, g, "option")), [e.checkmark ? (a(), u(Y, {
                  key: 0
                }, [r.isSelected(p) ? (a(), me(x, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), me(S, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), de(e.$slots, "option", {
                  option: p,
                  selected: r.isSelected(p),
                  index: r.getOptionIndex(g, T)
                }, function() {
                  return [l("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(r.getOptionLabel(p)), 17)];
                })], 16, Il)), [[U]])], 64);
              }), 128)), i.filterValue && (!R || R && R.length === 0) ? (a(), u("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "emptyfilter", {}, function() {
                return [L(c(r.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "empty", {}, function() {
                return [L(c(r.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Sl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(H) {
              var N = H.options;
              return [de(e.$slots, "loader", {
                options: N
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), de(e.$slots, "footer", {
            value: e.d_value,
            options: r.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", G({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(r.emptyMessageText), 17)) : m("", !0), l("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(r.selectedMessageText), 17), l("span", G({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return r.onLastHiddenFocus && r.onLastHiddenFocus.apply(r, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, wl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, gl);
}
An.render = _l;
const $l = 2e3;
function Po(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), r = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), r), h = e.align === "right" ? e.anchor.right - f : e.anchor.left, v = Math.max(t, Math.min(h, s - t - f)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), x = k < e.requestedMaxHeight && C > k ? "above" : "below", S = x === "above" ? C : k, z = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), M = Math.min(Math.max(0, e.panelHeight ?? z), z), U = x === "above" ? e.anchor.top - o - M : e.anchor.bottom + o, H = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - H.left),
    width: Math.round(f),
    maxHeight: z,
    side: x,
    top: Math.round(U - H.top)
  };
}
const mi = /* @__PURE__ */ Ut({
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
    const o = e, s = t, i = V(null), r = V({ position: "fixed", visibility: "hidden" });
    function f() {
      const U = o.anchor, H = i.value;
      if (!U || !H) return;
      const N = U.getBoundingClientRect(), O = o.width === "anchor" ? Math.max(o.minWidth, N.width) : Math.max(o.minWidth, o.width), R = {
        anchor: N,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: O,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, T = Po(R);
      Object.assign(H.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${T.width}px`,
        maxHeight: `${T.maxHeight}px`,
        visibility: "hidden"
      });
      const d = H.getBoundingClientRect(), K = Po({
        ...R,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${K.left}px`,
        top: `${K.top}px`,
        width: `${K.width}px`,
        maxHeight: `${K.maxHeight}px`,
        "--anchored-panel-available-height": `${K.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      r.value = p;
    }
    let h = null, v = !1;
    function k() {
      v || !o.open || (v = !0, requestAnimationFrame(() => {
        v = !1, o.open && f();
      }));
    }
    function C() {
      typeof ResizeObserver > "u" || (h = new ResizeObserver(k), i.value && h.observe(i.value), o.anchor && h.observe(o.anchor));
    }
    function x() {
      h?.disconnect(), h = null, v = !1;
    }
    Xe(() => o.open, async (U) => {
      x(), U && (r.value = { position: "fixed", visibility: "hidden" }, await bn(), f(), C());
    }, { immediate: !0 });
    function S(U) {
      if (!o.open) return;
      const H = U.composedPath();
      i.value && H.includes(i.value) || o.anchor && H.includes(o.anchor) || s("update:open", !1);
    }
    function z(U) {
      !o.open || U.key !== "Escape" || (U.preventDefault(), U.stopImmediatePropagation(), s("update:open", !1));
    }
    function M() {
      o.open && f();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", z, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), mo(() => {
      x(), document.removeEventListener("click", S), document.removeEventListener("keydown", z, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (U, H) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ft(r.value)
    }, [
      de(U.$slots, "default")
    ], 4)) : m("", !0);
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
function Un(e, t) {
  const o = xl(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, r = t?.maxUnit ?? "day", f = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, x = 365 * k, S = s - o;
  if (f && S < 0) {
    const U = -S;
    return U < h ? "in <1m" : U < v ? `in ${Math.floor(U / h)}m` : U < k ? `in ${Math.floor(U / v)}h` : `in ${Math.floor(U / k)}d`;
  }
  const z = Math.max(0, S);
  if (z < h) return "just now";
  const M = i ? " ago" : "";
  return z < v ? `${Math.floor(z / h)}m${M}` : z < k ? `${Math.floor(z / v)}h${M}` : r === "year" ? z < C ? `${Math.floor(z / k)}d${M}` : z < x ? `${Math.floor(z / C)}mo${M}` : `${Math.floor(z / x)}y${M}` : `${Math.floor(z / k)}d${M}`;
}
const lo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Ol(e) {
  const t = e.meta?.type || "";
  return t && lo[t] ? t : e.kind;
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
function pt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function ro() {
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
      const r = o.used_by || [], f = o.used_by_count || r.length || 0;
      if (o.is_root !== !0 && o.transitive === !0 && f === 0) continue;
      const h = s.split("/");
      t.set(s, {
        id: s,
        namespace: h.length > 1 ? h[0] : "",
        name: h[h.length - 1] || s,
        component: s,
        version: o.version || "",
        is_root: o.is_root ?? !o.transitive,
        used_by: r,
        used_by_count: f,
        source: o.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((o) => o.installed !== !1);
}
function Ro(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((r) => r.status === "applied").length, s = t.filter((r) => r.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function El({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: r, installedCanUninstall: f, installedIsPrivate: h }) {
  const v = V(null), k = V(null), C = V(""), x = V([]), S = V(!1), z = V("readme"), M = V([]), U = j(() => x.value.filter((W) => W.kind === "env.variable")), H = j(() => x.value.filter((W) => W.kind === "ns.requirement")), N = j(() => {
    const W = {};
    for (const Z of x.value) {
      if (Z.kind === "env.variable" || Z.kind === "ns.requirement") continue;
      const ae = Ol(Z);
      (W[ae] ||= []).push(Z);
    }
    return Object.entries(W).map(([Z, ae]) => ({
      key: Z,
      label: lo[Z]?.label || Z,
      icon: lo[Z]?.icon || "tabler:point",
      items: ae
    })).sort((Z, ae) => ae.items.length - Z.items.length);
  }), O = j(() => M.value.find((W) => W.version === v.value?.version) || M.value[0]), R = j(() => v.value ? s(v.value.component) : void 0), T = j(() => !!(R.value && i(R.value))), d = j(() => R.value && !i(R.value) ? r(R.value) : ""), K = j(() => !!(R.value && f(R.value))), p = j(() => hn(k.value) || !!(R.value && h(R.value)));
  async function g(W) {
    try {
      const Z = t.value.find((B) => B.component === W);
      return Z?.entries ? Z.entries : ((await e.listDependencies({ component: W, includeMigrations: !1 })).dependencies || []).find((B) => B.component === W)?.entries || [];
    } catch (Z) {
      return pt("modules:entries", Z), [];
    }
  }
  async function $(W, Z) {
    if (Z && Z.full_name) return Z;
    const ae = o.value.find((E) => Rn(E, W));
    if (ae) return ae;
    try {
      const E = W.split("/").pop() || W, X = ((await e.browseModules({ query: E, pageSize: 50 })).items || []).find((ne) => Rn(ne, W));
      if (X) return X;
    } catch {
    }
    return { full_name: W, component: W, latest_version: "", type: "library" };
  }
  async function pe(W) {
    const Z = "component" in W && typeof W.component == "string" && !("full_name" in W) ? W.component : Pn(W), ae = s(Z), E = "full_name" in W ? W : void 0;
    v.value = {
      component: Z,
      label: E ? tn(E) : Z,
      description: E?.description || "",
      version: ae ? ct(ae) : String(E?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, k.value = E || null, C.value = "", x.value = [], M.value = [], z.value = "readme", S.value = !0;
    try {
      const [B, X, ne, J] = await Promise.all([
        $(Z, E),
        e.getReadme(Z).then((se) => se.content || "").catch(() => ""),
        ae ? g(Z) : Promise.resolve([]),
        e.listVersions(Z).then((se) => se.items || []).catch(() => [])
      ]);
      k.value = B, C.value = X, x.value = ne, M.value = J, v.value && (v.value = {
        ...v.value,
        label: tn(B),
        description: B.description || v.value.description,
        version: ae ? ct(ae) : String(B.latest_version || v.value.version)
      }), X || (z.value = "overview");
    } finally {
      S.value = !1;
    }
  }
  function F() {
    v.value = null;
  }
  async function te() {
    if (!v.value) return;
    const W = v.value.component, Z = s(W);
    v.value = {
      ...v.value,
      installed: !!Z,
      installedId: Z?.id,
      version: Z ? ct(Z) : v.value.version
    }, x.value = Z ? await g(W) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: x,
    detailLoading: S,
    detailTab: z,
    detailVersions: M,
    envVars: U,
    requirements: H,
    detailGroups: N,
    versionMeta: O,
    selectedInstalledDep: R,
    selectedCanUpdate: T,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: K,
    selectedIsPrivate: p,
    loadEntriesFor: g,
    findModule: $,
    openDetail: pe,
    closeDetail: F,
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
  function r() {
    i && (clearInterval(i), i = null);
  }
  Xe(e, (v) => {
    r(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), bo(r);
  const f = j(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = j(() => Math.floor(o.value / 1e3));
  return { phase: f, elapsedSec: h };
}
function Rl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: r, refreshAll: f, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = V(!1), x = V(null), S = V("block"), z = V(!1), M = V(!1), U = V(null), H = V([]), N = V(null), O = V(null), R = V([]), { phase: T, elapsedSec: d } = Pl(z, Tl), K = j(() => {
    const te = o.value;
    return !t.value?.installed || !te || s(te) ? "" : i(te);
  }), p = j(() => x.value ? z.value ? "Uninstall is running." : M.value ? "Waiting for uninstall preview to finish." : R.value.length > 0 ? `Still required by: ${R.value.join(", ")}. Uninstall those root modules first.` : N.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : O.value && !U.value ? O.value : U.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), g = j(() => x.value ? z.value ? "Uninstall is running." : M.value ? "Waiting for uninstall preview to finish." : R.value.length > 0 ? `Still required by: ${R.value.join(", ")}. Uninstall those root modules first.` : N.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function $(te) {
    r(te) && (x.value = te, S.value = "block", N.value = null, O.value = null, R.value = [], U.value = null, H.value = [], C.value = !0, pe());
  }
  async function pe() {
    const te = x.value;
    if (te) {
      M.value = !0, N.value = null, O.value = null, R.value = [], U.value = null, H.value = [];
      try {
        const W = await e.uninstall({ id: te.id, component: te.component, dry_run: !0, migration_policy: S.value });
        U.value = W.preview || W.payload?.preview || null, U.value || (O.value = "Uninstall preview returned no preview data.");
      } catch (W) {
        if (pt("modules:uninstall-preview", W), W instanceof Mt && (N.value = W.code, R.value = wo(W.details), W.code === "NOT_FOUND")) {
          C.value = !1, x.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await h();
          return;
        }
        O.value = Ee(W, "uninstall preview failed");
      } finally {
        M.value = !1;
      }
    }
  }
  async function F() {
    const te = x.value;
    if (!(!te || g.value)) {
      z.value = !0, N.value = null, O.value = null, H.value = [];
      try {
        const W = await e.uninstall({ id: te.id, component: te.component, migration_policy: S.value });
        H.value = Xn(W), v("ok", `Module uninstalled: ${te.id}`), k(), await f(), await h();
      } catch (W) {
        if (pt("modules:uninstall", W), W instanceof Mt && (N.value = W.code, R.value = wo(W.details), H.value = Xn(W.details), W.code === "NOT_FOUND")) {
          C.value = !1, x.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await h();
          return;
        }
        O.value = Ee(W, "uninstall failed");
      } finally {
        z.value = !1;
      }
    }
  }
  return Xe(S, () => {
    C.value && x.value && !z.value && pe();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: x,
    uninstallPolicy: S,
    uninstallRunning: z,
    uninstallPreviewLoading: M,
    uninstallPreview: U,
    uninstallExecution: H,
    uninstallCode: N,
    uninstallError: O,
    uninstallRequiredBy: R,
    uninstallPhase: T,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: K,
    uninstallBlockedReason: p,
    uninstallActionBlockedReason: g,
    openUninstallDialog: $,
    previewUninstall: pe,
    runUninstall: F
  };
}
const uo = "kickside/kickside", st = "keeper/keeper", go = "0.5.116", Dl = `>=${go}`, bi = { includeEntries: !1, includeMigrations: !1 };
function hi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Mn(e) {
  const t = hi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function vi(e) {
  return e.modules?.find((t) => t.name === st && t.installed !== !1);
}
async function co(e) {
  const t = await e.listDependencies(bi), o = vi(t);
  if (Mn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === st && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${go} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Do(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Vl(e, t) {
  const o = Dn(e), s = Dn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const r of o) {
    const f = s.filter((h) => h.name === r.name || !r.name.includes(":") && h.name.split(":").at(-1) === r.name);
    if (f.length !== 1 || i.has(f[0].name) || Do(f[0].value) !== Do(r.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const gi = `Update Keeper to ${go} or newer first, then retry the KickSide update.`;
async function Bl(e, t, o) {
  const s = t.root, i = Mn(o) ? `>=${hi(o)}` : Dl, r = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: st, version: i, parameters: Dn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = r.plans?.[0], h = f && en(f);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = r.install_payload?.dependencies, k = v?.[0], C = f?.graph?.find((S) => S.module === st)?.version, x = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!r.applicable || r.plans?.length !== 1 || v?.length !== 1 || k?.component !== st || k.id !== s.id || k.version !== i || !Vl(s.parameters, k.parameters) || !Mn(C) || f?.graph?.some((S) => S.module !== st && x.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${gi}`);
  await Vn(e, r);
  for (let S = 0; S < 12; S++) {
    try {
      const z = await e.listDependencies(bi), M = vi(z), U = await e.securityProjectionStatus();
      if (M?.version && Mn(M.version) && U.current) return M.version;
    } catch {
    }
    S < 11 && await new Promise((z) => setTimeout(z, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Fl({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: r, notifyModulesChanged: f, refreshAll: h, refreshSelectedDetail: v }) {
  const k = V({}), C = V(!1), x = V(!1), S = V(null);
  let z = !1;
  const M = j(() => t.value.filter((E) => {
    const B = T(E);
    return s(E) && i(E) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && O(B.latestVersion, ct(E));
  }));
  function U(E) {
    return (String(E || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function H(E, B) {
    const X = U(E), ne = U(B), J = Math.max(X.length, ne.length);
    for (let se = 0; se < J; se++) {
      const he = X[se] || 0, ve = ne[se] || 0;
      if (he !== ve) return he > ve ? 1 : -1;
    }
    return String(E || "").localeCompare(String(B || ""));
  }
  function N(E = []) {
    const B = E.find((X) => X.is_latest) || E[0];
    return String(B?.version || "");
  }
  function O(E, B) {
    return !!(E && B && E !== B && H(E, B) > 0);
  }
  function R(E) {
    const B = String(E || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function T(E) {
    return E?.component && k.value[E.component] || null;
  }
  function d(E, B) {
    const X = k.value[E];
    k.value = {
      ...k.value,
      [E]: {
        component: E,
        currentVersion: B.currentVersion ?? X?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? X?.latestVersion ?? "",
        status: B.status ?? X?.status ?? "current",
        message: B.message
      }
    };
  }
  function K(E) {
    const B = T(E);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(E) {
    const B = T(E)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function g(E) {
    const B = T(E)?.status;
    return B === "planning" || B === "updating";
  }
  async function $() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const E = {};
    let B = 0, X = 0;
    try {
      for (const ne of t.value) {
        if (!s(ne) || !i(ne)) continue;
        const J = ct(ne);
        try {
          const se = await e.listVersions(ne.component), he = N(se.items), ve = O(he, J) ? "available" : "current";
          ve === "available" && B++, E[ne.component] = { component: ne.component, currentVersion: J, latestVersion: he, status: ve }, k.value = { ...E };
        } catch (se) {
          X++, E[ne.component] = {
            component: ne.component,
            currentVersion: J,
            latestVersion: "",
            status: "failed",
            message: Ee(se, "version scan failed")
          }, k.value = { ...E };
        }
      }
      r("ok", `Found ${B} update${B === 1 ? "" : "s"}${X ? `, ${X} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function pe(E, B) {
    const X = E.component;
    d(X, { status: "planning", message: void 0 });
    try {
      const ne = await e.planInstall({ id: E.dependencyId, component: X, version: B, migration_policy: "up" }), J = en(ne);
      return J ? (d(X, { status: "blocked", message: J }), null) : ne;
    } catch (ne) {
      const J = Ee(ne, "update plan failed");
      return d(X, { status: "failed", message: J }), null;
    }
  }
  async function F(E) {
    const B = k.value[st]?.latestVersion;
    d(st, { currentVersion: E.active, status: "planning" });
    try {
      const X = await Bl(e, E, B);
      d(st, { status: "updated", currentVersion: X, latestVersion: X });
    } catch (X) {
      throw d(st, { status: "failed", message: Ee(X, "Keeper update failed") }), X;
    }
  }
  async function te(E) {
    if (!e || !E.component || x.value || z) return !1;
    z = !0;
    let B = !1;
    try {
      let X = T(E);
      if (!X) {
        const he = ct(E), ve = await e.listVersions(E.component), Pe = N(ve.items);
        X = {
          component: E.component,
          currentVersion: he,
          latestVersion: Pe,
          status: O(Pe, he) ? "available" : "current"
        }, d(E.component, X);
      }
      if (!X.latestVersion || !O(X.latestVersion, ct(E))) return !0;
      const ne = R(X.latestVersion), J = E.component === uo ? await co(e) : null;
      let se = await pe(E, ne);
      if (!se) return !1;
      if (J && (await F(J), B = !0, se = await pe(E, ne), !se)) {
        const he = T(E)?.message || "KickSide update paused";
        return d(E.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(E.component, { status: "updating" }), await Vn(e, se), d(E.component, {
        status: "updated",
        currentVersion: X.latestVersion,
        latestVersion: X.latestVersion
      }), B || f(), !0;
    } catch (X) {
      const ne = Ee(X, "update failed");
      return d(E.component, { status: "failed", message: B ? `Keeper was updated. ${ne}` : ne }), !1;
    } finally {
      try {
        B && (f(), await W());
      } finally {
        z = !1;
      }
    }
  }
  async function W() {
    try {
      await h(), await v();
    } catch (E) {
      r("error", `Module status could not be refreshed: ${Ee(E, "refresh failed")}`);
    }
  }
  async function Z(E, B) {
    for (const J of E) d(J.component, { status: "planning" });
    const X = await e.planBatchInstall({
      dependencies: E.map((J) => ({
        id: J.dependencyId,
        component: J.component,
        version: R(T(J).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ne = /* @__PURE__ */ new Map();
    for (const J of X.plans) {
      const se = en(J);
      se && ne.set(J.dependency?.component || "Unknown module", se);
    }
    if (!X.applicable || ne.size) {
      for (const se of E) d(se.component, {
        status: ne.has(se.component) ? "blocked" : "skipped",
        message: ne.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const J = ne.size ? [...ne].map(([se, he]) => `${se}: ${he}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: B ? `Keeper was updated. ${J}` : J,
        code: "PLAN_NOT_APPLICABLE"
      }, r("error", S.value.message), null;
    }
    if (!X.install_payload?.dependencies?.length)
      throw new Mt("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return X;
  }
  async function ae() {
    if (x.value || z || M.value.length === 0) return;
    x.value = !0, S.value = null;
    let E = [...M.value], B = !1, X = !1, ne = "plan";
    try {
      const J = E.some((ve) => ve.component === uo) ? await co(e) : null;
      let se = await Z(E, !1);
      if (!se || J && (ne = "install", await F(J), B = !0, E = E.filter((ve) => ve.component !== st), ne = "plan", se = await Z(E, !0), !se))
        return;
      const he = E.length + (B ? 1 : 0);
      for (const ve of E) d(ve.component, { status: "updating" });
      ne = "install", await Vn(e, se), X = !0;
      for (const ve of E) d(ve.component, { status: "updated" });
      r("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (J) {
      const se = Ee(J, "update failed"), he = B ? `Keeper was updated. ${se}` : se;
      for (const ve of E) d(ve.component, { status: "failed", message: he });
      S.value = {
        message: `Could not ${ne} updates. ${he}`,
        code: J instanceof Mt ? J.code : void 0
      }, r("error", he);
    } finally {
      try {
        (B || X) && f(), await W();
      } finally {
        x.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: C,
    updateAllRunning: x,
    updateAllError: S,
    availableUpdates: M,
    updateInfoForDep: T,
    updateStatusLabel: K,
    updateStatusIcon: p,
    updateStatusBusy: g,
    scanInstalledUpdates: $,
    updateInstalledDependency: te,
    updateAllAvailable: ae
  };
}
function Ul({ hub: e, loadCatalog: t }) {
  const o = V(!1), s = V(!1), i = V(!1), r = V(!1), f = V(null), h = V(""), v = V(!1), k = V(!1), C = V(null), x = j(() => f.value?.orgs || []), S = j(() => f.value?.username || f.value?.user_id || ""), z = j(() => !!f.value?.authenticated), M = j(() => !!(f.value?.authenticated && f.value?.expired)), U = j(() => i.value ? "tabler:key" : M.value ? "tabler:alert-triangle" : "tabler:key-off"), H = j(() => i.value ? "Hub token set" : M.value ? "Hub token expired" : "Set Hub token"), N = j(() => {
    const p = f.value?.expires_at;
    if (!p) return "";
    const g = new Date(p);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function O(p) {
    f.value = p?.authenticated ? p : null;
    const g = So(p);
    i.value = g, r.value = g;
  }
  async function R() {
    try {
      const { data: p } = await jn.get("/api/v1/user/me");
      o.value = !!(p?.success && p?.security?.is_admin);
    } catch (p) {
      pt("modules:auth", p), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function T() {
    try {
      const p = await e.authStatus();
      O(p);
    } catch (p) {
      pt("modules:hub-auth", p);
    }
  }
  async function d() {
    const p = h.value.trim();
    if (!p) {
      C.value = "Paste a Hub token first.";
      return;
    }
    C.value = null, k.value = !0;
    try {
      const g = await e.authenticate(p);
      O(g), So(g) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (g) {
      C.value = Ee(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function K() {
    C.value = null;
    try {
      await e.logout();
    } catch (p) {
      C.value = Ee(p, "failed to clear Hub token");
      return;
    }
    O(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubConnected: i,
    hubUsable: r,
    hubStatus: f,
    hubToken: h,
    showTokenPanel: v,
    hubConnecting: k,
    hubError: C,
    hubOrgs: x,
    hubIdentity: S,
    hubTokenStored: z,
    hubTokenExpired: M,
    hubTokenIcon: U,
    hubTokenButtonLabel: H,
    hubExpiry: N,
    applyHubAuthStatus: O,
    loadAuth: R,
    loadHubAuth: T,
    saveHubToken: d,
    clearHubToken: K
  };
}
const Hl = ["kickside", "kickside-plugin"], Vo = "kickside", jl = "https://portal.wippy.ai/account/tokens", Nl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Kl() {
  const e = ho(jn), t = V(!0), o = V(null), s = Ul({ hub: e, loadCatalog: xn }), {
    isAdmin: i,
    authLoaded: r,
    hubConnected: f,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: x,
    hubError: S,
    hubOrgs: z,
    hubIdentity: M,
    hubTokenStored: U,
    hubTokenExpired: H,
    hubTokenIcon: N,
    hubTokenButtonLabel: O,
    hubExpiry: R,
    loadAuth: T,
    loadHubAuth: d,
    saveHubToken: K,
    clearHubToken: p
  } = s, g = V([]), $ = V(""), pe = V("all"), F = V(!1), te = V(null), W = V(!0), Z = V([]), ae = V(!1), E = V(null), B = V(""), X = V("downloads"), ne = El({
    hub: e,
    installed: g,
    catalog: Z,
    installedDepFor: $t,
    installedCanUpdate: _t,
    installedUpdateDisabledReason: Wt,
    installedCanUninstall: zt,
    installedIsPrivate: Ot
  }), {
    selected: J,
    selectedModule: se,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Pe,
    detailTab: qe,
    detailVersions: Ht,
    envVars: Tt,
    requirements: Re,
    detailGroups: jt,
    versionMeta: ft,
    selectedInstalledDep: We,
    selectedCanUpdate: mt,
    selectedUpdateDisabledReason: Je,
    selectedCanUninstall: Qe,
    selectedIsPrivate: Ge,
    openDetail: at,
    closeDetail: $e,
    refreshSelectedDetail: De
  } = ne, bt = Rl({
    hub: e,
    selected: J,
    selectedInstalledDep: We,
    installedIsRoot: je,
    installedUninstallDisabledReason: qt,
    installedCanUninstall: zt,
    refreshAll: Vt,
    refreshSelectedDetail: De,
    showToast: _,
    notifyModulesChanged: ro
  }), {
    uninstallDialogOpen: Ve,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: A,
    uninstallPreviewLoading: D,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: ce,
    uninstallError: fe,
    uninstallRequiredBy: Oe,
    uninstallPhase: et,
    uninstallElapsedSec: xe,
    selectedUninstallBlockedReason: ht,
    uninstallBlockedReason: vt,
    uninstallActionBlockedReason: Be,
    openUninstallDialog: ge,
    previewUninstall: gt,
    runUninstall: yt
  } = bt, ke = Fl({
    hub: e,
    installed: g,
    installedError: te,
    installedCanUpdate: _t,
    installedIsRoot: je,
    showToast: _,
    notifyModulesChanged: ro,
    refreshAll: Vt,
    refreshSelectedDetail: De
  }), {
    updateScanLoading: Fe,
    updateAllRunning: tt,
    updateAllError: sn,
    availableUpdates: Rt,
    updateInfoForDep: Nt,
    updateStatusLabel: nt,
    updateStatusIcon: an,
    updateStatusBusy: Dt,
    scanInstalledUpdates: lt,
    updateInstalledDependency: ln,
    updateAllAvailable: Ue
  } = ke, Ze = j(() => {
    const P = /* @__PURE__ */ new Set();
    for (const re of g.value)
      if (re.installed !== !1)
        for (const Ie of Co(re)) P.add(Ie);
    return P;
  }), kt = j(() => Ki(Z.value, B.value)), Ce = j(() => kt.value.filter((P) => !Gt(P))), wt = j(() => B.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((P, re) => (re.total_downloads || 0) - (P.total_downloads || 0)).slice(0, 6)), St = j(() => new Set(wt.value.map(Bn))), rn = j(() => qi(Ce.value.filter((P) => !St.value.has(Bn(P))), X.value)), ot = j(() => g.value.filter((P) => P.installed !== !1).length), Ct = j(() => {
    const P = $.value.trim().toLowerCase(), re = pe.value, Ie = g.value.filter((_e) => _e.installed === !1 || re === "root" && !je(_e) || re === "transitive" && je(_e) || re === "local" && _e.source !== "local" ? !1 : P ? [
      _e.component,
      _e.id,
      _e.name,
      _e.namespace,
      _e.version,
      _e.source,
      Ne(_e),
      Lt(_e),
      Ro(_e),
      ct(_e)
    ].filter(Boolean).join(" ").toLowerCase().includes(P) : !0);
    return Wi(Ie, He);
  }), rt = j(() => g.value.filter((P) => P.installed !== !1 && !!He(P.component)).length), Le = j(() => Ct.value.filter((P) => !!He(P.component)).length), ze = j(() => r.value && !i.value), Se = V(null), it = j(() => Se.value !== null);
  function He(P) {
    return Z.value.find((re) => Rn(re, P));
  }
  function It(P) {
    return vn({ full_name: P.component });
  }
  function Kt(P) {
    const re = He(P.component);
    return re ? nn(re) : "tabler:package";
  }
  function Ot(P) {
    return hn(He(P.component)) || hn(P);
  }
  function je(P) {
    return Gi(P || {});
  }
  function Ne(P) {
    return Zi(P);
  }
  function Lt(P) {
    return Yi(P);
  }
  function qt(P) {
    if (je(P)) return "";
    const re = Lt(P);
    return re ? `Installed as a dependency; ${re}` : "Installed as a dependency of another module";
  }
  function _t(P) {
    return !!(P?.component && P.source !== "local");
  }
  function Wt(P) {
    return P.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function zt(P) {
    return !!(P && je(P));
  }
  function Gt(P) {
    return Co(P).some((re) => Ze.value.has(re));
  }
  function $t(P) {
    return g.value.find((re) => Rn(re, P));
  }
  function _(P, re) {
    const Ie = Qo?.toast;
    typeof Ie == "function" ? Ie({ severity: P === "ok" ? "success" : "error", summary: re }) : (o.value = { kind: P, message: re }, setTimeout(() => {
      o.value?.message === re && (o.value = null);
    }, 5e3));
  }
  function y() {
    J.value && Wn({
      full_name: J.value.component,
      latest_version: J.value.version,
      description: J.value.description
    });
  }
  function Ye() {
    const P = J.value && $t(J.value.component);
    P && _t(P) && q(P);
  }
  function Kn() {
    const P = J.value && $t(J.value.component);
    P && zt(P) && ge(P);
  }
  async function qn() {
    F.value = !0, te.value = null;
    try {
      g.value = Ml(await e.listDependencies());
    } catch (P) {
      g.value = [], pt("modules:listDependencies", P), te.value = Ee(P, "dependency graph unavailable");
    }
    F.value = !1;
  }
  async function xn() {
    ae.value = !0, E.value = null;
    try {
      Z.value = (await e.fetchAllByKeyword(Hl, 100, !0)).filter(Xi);
    } catch (P) {
      pt("modules:catalog", P), P instanceof Mt && (P.code === "UNAUTHORIZED" || P.code === "FORBIDDEN") ? h.value = !1 : E.value = Ee(P, `failed to load ${Vo} catalog`);
    } finally {
      ae.value = !1;
    }
  }
  async function Vt() {
    await Promise.all([qn(), xn()]);
  }
  function Wn(P) {
    const re = Pn(P);
    Se.value = {
      mode: "install",
      component: re,
      version: P.latest_version ? String(P.latest_version) : "",
      currentId: null,
      catalogItem: He(re) || P,
      installedDep: null
    };
  }
  function q(P) {
    _t(P) && (Se.value = {
      mode: "update",
      component: P.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: P.dependencyId || null,
      catalogItem: He(P.component) || null,
      installedDep: P
    });
  }
  function ye() {
    Se.value = null;
  }
  async function we() {
    await Vt(), await De(), ye();
  }
  return Hn(() => {
    Jo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Di(async () => {
    try {
      if (await T(), !i.value) return;
      await d(), await Vt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Vo,
    HUB_PORTAL: jl,
    UNINSTALL_MIGRATION_OPTIONS: Nl,
    initialLoading: t,
    accessDenied: ze,
    statusBanner: o,
    hubConnected: f,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: x,
    hubError: S,
    hubOrgs: z,
    hubIdentity: M,
    hubTokenStored: U,
    hubTokenExpired: H,
    hubTokenIcon: N,
    hubTokenButtonLabel: O,
    hubExpiry: R,
    selected: J,
    selectedModule: se,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Pe,
    detailTab: qe,
    detailVersions: Ht,
    envVars: Tt,
    requirements: Re,
    detailGroups: jt,
    versionMeta: ft,
    selectedCanUpdate: mt,
    selectedUpdateDisabledReason: Je,
    selectedCanUninstall: Qe,
    selectedIsPrivate: Ge,
    selectedUninstallBlockedReason: ht,
    entryName: Ll,
    entryDesc: zl,
    entryIcon: Al,
    installed: g,
    installedFilter: $,
    installedKindFilter: pe,
    installedTotal: ot,
    updateScanLoading: Fe,
    updateAllRunning: tt,
    updateAllError: sn,
    availableUpdates: Rt,
    installedLoading: F,
    installedError: te,
    installedOpen: W,
    catalog: Z,
    catalogLoading: ae,
    catalogError: E,
    catalogInstalledTotal: rt,
    visibleCatalogInstalled: Le,
    browseFilter: B,
    sortBy: X,
    availableItems: Ce,
    featured: wt,
    sortedItems: rn,
    visibleInstalled: Ct,
    catalogItemFor: He,
    installedAccent: It,
    installedIcon: Kt,
    installedIsPrivate: Ot,
    installedIsRoot: je,
    installedRole: Ne,
    installedUsedBy: Lt,
    installedCanUpdate: _t,
    installedUpdateDisabledReason: Wt,
    installedCanUninstall: zt,
    installedMigrationSummary: Ro,
    updateInfoForDep: Nt,
    updateStatusLabel: nt,
    updateStatusIcon: an,
    updateStatusBusy: Dt,
    scanInstalledUpdates: lt,
    updateInstalledDependency: ln,
    updateAllAvailable: Ue,
    installDialogOpen: it,
    installTarget: Se,
    closeInstallDialog: ye,
    onInstallChanged: we,
    uninstallDialogOpen: Ve,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: A,
    uninstallPreviewLoading: D,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: ce,
    uninstallError: fe,
    uninstallRequiredBy: Oe,
    uninstallBlockedReason: vt,
    uninstallActionBlockedReason: Be,
    uninstallPhase: et,
    uninstallElapsedSec: xe,
    previewUninstall: gt,
    executionStepLabel: Xo,
    openDetail: at,
    closeDetail: $e,
    detailInstall: y,
    detailUpdate: Ye,
    detailUninstall: Kn,
    refreshAll: Vt,
    saveHubToken: K,
    clearHubToken: p,
    openUpdateDialog: q,
    openUninstallDialog: ge,
    installedUninstallDisabledReason: qt,
    runUninstall: yt
  };
}
const ql = ["aria-label", "aria-busy"], Wl = /* @__PURE__ */ Ut({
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
    async function r() {
      await bn();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function f(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return Xe(() => o.visible, r), Hn(r), mo(() => {
      i.value?.open && i.value.close();
    }), (h, v) => (a(), u("dialog", {
      ref_key: "dialog",
      ref: i,
      autofocus: "",
      tabindex: "-1",
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: f,
      onClose: v[1] || (v[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      l("header", {
        class: ie(e.headerClass)
      }, [
        de(h.$slots, "header"),
        b(n(ue), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (k) => s("close"))
        }, {
          default: ee(() => [...v[2] || (v[2] = [
            L("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      l("div", {
        class: ie(e.contentClass)
      }, [
        de(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: ie(e.footerClass)
      }, [
        de(h.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, ql));
  }
}), Gl = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Zl = { class: "p-select-label" }, Yl = {
  key: 0,
  class: "kx-ps-val"
}, Xl = { class: "kx-ps-val-label" }, Jl = {
  key: 1,
  class: "kx-ps-ph"
}, Ql = { class: "p-select-dropdown" }, er = { class: "p-select-overlay kx-ps-panel" }, tr = {
  key: 0,
  class: "p-select-header"
}, nr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], or = ["id", "aria-label"], ir = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, sr = ["id", "aria-selected", "onClick", "onMousemove"], ar = { class: "kx-ps-opt-body" }, lr = { class: "kx-ps-opt-title" }, rr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, ur = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, dr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, cr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, pr = ["disabled"], fr = 8, Bo = /* @__PURE__ */ Ut({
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
    const o = e, s = t, i = V(null), r = V(null), f = V(!1), h = V(""), v = V(0), k = Ui(), C = j(() => o.remote || o.items.length > fr), x = j(() => o.items.some((O) => O.group)), S = j(() => {
      const O = h.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of o.items) {
        if (!o.remote && O && ![d.title, d.subtitle, d.id, d.group].some((g) => g?.toLowerCase().includes(O))) continue;
        const K = d.group || "Other", p = R.get(K);
        p ? p.push(d) : R.set(K, [d]);
      }
      let T = 0;
      return [...R.entries()].sort((d, K) => d[0].localeCompare(K[0])).map(([d, K]) => ({ group: d, items: K.map((p) => ({ item: p, index: T++ })) }));
    }), z = j(() => S.value.flatMap((O) => O.items)), M = j(() => o.items.find((O) => O.id === o.modelValue)), U = j(() => z.value[v.value] ? `${k}-${v.value}` : void 0);
    Xe(h, () => {
      v.value = 0;
    }), Xe([f, h], ([O, R]) => {
      O && o.remote && s("search", R);
    }), Xe(() => o.disabled, (O) => {
      O && (f.value = !1);
    }), Xe(f, async (O) => {
      if (!O) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, z.value.findIndex(({ item: R }) => R.id === o.modelValue)), await bn(), r.value?.focus();
    });
    function H(O) {
      o.disabled || o.loading || (s("update:modelValue", O.id), f.value = !1);
    }
    async function N(O) {
      if (O.key === "Escape" && f.value) {
        O.preventDefault(), O.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(O.key)) return;
      if (O.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (O.key === "Enter") {
        const d = z.value[v.value];
        d && H(d.item);
        return;
      }
      const R = z.value.length - 1;
      v.value = O.key === "Home" ? 0 : O.key === "End" ? R : Math.max(0, Math.min(R, v.value + (O.key === "ArrowDown" ? 1 : -1))), await bn(), i.value?.getRootNode()?.querySelector(`[id="${U.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (O, R) => (a(), u(Y, null, [
      l("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": f.value,
        "aria-controls": n(k),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: R[0] || (R[0] = (T) => f.value = !f.value),
        onKeydown: N
      }, [
        l("span", Zl, [
          M.value ? (a(), u("span", Yl, [
            M.value.icon ? (a(), me(n(w), {
              key: 0,
              icon: M.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            l("span", Xl, c(M.value.title), 1)
          ])) : (a(), u("span", Jl, c(e.placeholder || "Select…"), 1))
        ]),
        l("span", Ql, [
          b(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Gl),
      b(mi, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (T) => f.value = T),
        anchor: i.value
      }, {
        default: ee(() => [
          l("div", er, [
            C.value ? (a(), u("div", tr, [
              Ke(l("input", {
                ref_key: "search",
                ref: r,
                "onUpdate:modelValue": R[1] || (R[1] = (T) => h.value = T),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": U.value,
                onKeydown: N
              }, null, 40, nr), [
                [zn, h.value]
              ])
            ])) : m("", !0),
            l("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, le(S.value, (T) => (a(), u(Y, {
                key: T.group
              }, [
                x.value ? (a(), u("li", ir, c(T.group), 1)) : m("", !0),
                (a(!0), u(Y, null, le(T.items, ({ item: d, index: K }) => (a(), u("li", {
                  id: `${n(k)}-${K}`,
                  key: d.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": K === v.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => H(d),
                  onMousemove: (p) => v.value = K
                }, [
                  d.icon ? (a(), me(n(w), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  l("span", ar, [
                    l("span", lr, c(d.title), 1),
                    d.subtitle ? (a(), u("span", rr, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, sr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", ur, "Loading…")) : !z.value.length && !e.error ? (a(), u("li", dr, "No matches")) : m("", !0)
            ], 8, or),
            e.error ? (a(), u("div", cr, c(e.error), 1)) : m("", !0),
            e.more ? (a(), u("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (T) => s("more"))
            }, "Load more", 8, pr)) : m("", !0)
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
function mr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Fo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((o) => o.severity === "info") ? "clean" : e;
}
const Gn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function br(e) {
  return e.severity === "warning";
}
function hr(e) {
  return e.severity === "info";
}
const vr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Uo(e) {
  return vr.includes(e) ? e : "clean";
}
function gr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function yr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, x = v.outcome_code === "TIMEOUT";
    x && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = (x ? [] : v.findings || []).map((z, M) => ({
      id: `${k}#${M}`,
      module: k,
      version: C,
      severity: gr(z.severity),
      title: String(z.title || "Issue"),
      detail: z.detail ? String(z.detail) : void 0,
      location: z.location ? String(z.location) : void 0
    }));
    for (const z of S) s.push(z);
    o.push({
      module: k,
      version: C,
      status: Fo(Uo(v.status), S),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const r = typeof t.total == "number" ? t.total : o.length, f = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Fo(Uo(t.overall_status), s) : mr(s);
  return {
    status: i && h !== "critical" ? "timed_out" : h,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: o,
    findings: s,
    scanned: f,
    total: r
  };
}
const kr = "existing_short";
function wr({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: r, planCurrent: f }) {
  const h = V([]), v = V({}), k = V({}), C = j(() => {
    const I = /* @__PURE__ */ new Map();
    for (const A of h.value) {
      const D = String(A.module || "");
      I.has(D) || I.set(D, []), I.get(D).push(A);
    }
    return Array.from(I.entries()).map(([A, D]) => ({ module: A, items: D, direct: !D.every((Q) => On(Q, e.component)) })).sort((A, D) => A.direct === D.direct ? A.module.localeCompare(D.module) : A.direct ? -1 : 1);
  }), x = j(() => h.value.filter((I) => !On(I, e.component))), S = j(() => h.value.filter((I) => !J(I))), z = j(() => h.value.length - x.value.length), M = j(() => h.value.filter((I) => I.missing === !0).map(be).filter(Boolean)), U = j(() => h.value.filter((I) => !g(I.value)).length), H = j(() => Tt().length), N = V(!1), O = V(null);
  let R = null;
  const T = V(0), d = V({}), K = j(() => Object.keys(d.value).length);
  let p = 0;
  function g(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function $(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function pe(I) {
    if (I.expected_type) return I.expected_type;
    const A = [I.value, I.default, ...(I.suggestions || []).map((D) => D.value)];
    for (const D of A) {
      if (typeof D == "boolean" || typeof D == "number") return typeof D;
      if (Array.isArray(D)) return "array";
      if (D && typeof D == "object") return "object";
    }
    return "string";
  }
  function F(I, A) {
    if (typeof A != "string") return A;
    const D = A.trim(), Q = pe(I);
    if (Q === "boolean") return /^(true|false)$/.test(D) ? D === "true" : A;
    if (Q === "number" || Q === "integer") return D && Number.isFinite(Number(D)) ? Number(D) : A;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(D);
      } catch {
        return A;
      }
    return A;
  }
  function te(I, A) {
    const D = pe(I);
    return D === "array" ? Array.isArray(A) : D === "object" ? A !== null && typeof A == "object" && !Array.isArray(A) : D === "integer" ? typeof A == "number" && Number.isInteger(A) : typeof A === D && (D !== "number" || Number.isFinite(A));
  }
  function W(I) {
    const A = k.value[be(I)];
    return A !== void 0 && !g(A) && !te(I, F(I, A));
  }
  function Z(I, A) {
    const D = be(I);
    if (!D || J(I)) return;
    const Q = $(A ?? ""), oe = F(I, A ?? ""), ce = g(oe) || !te(I, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: On(I, e.component) };
    if (k.value[D] === Q && JSON.stringify(v.value[D]) === JSON.stringify(ce)) return;
    k.value = { ...k.value, [D]: Q };
    const fe = { ...v.value };
    ce ? fe[D] = ce : delete fe[D], v.value = fe, i();
  }
  function ae(I) {
    return W(I);
  }
  function E(I) {
    const A = pe(I);
    return A === "boolean" ? "expects true or false" : `expects ${A === "integer" || A === "object" || A === "array" ? "an" : "a"} ${A}`;
  }
  const B = j(() => h.value.filter(W).map(be).filter(Boolean));
  function X(I) {
    const A = k.value[be(I)];
    return A !== void 0 ? A : $(I.value);
  }
  function ne(I) {
    return I.missing === !0;
  }
  function J(I) {
    return On(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(be(I) in v.value) && !(be(I) in k.value);
  }
  function se() {
    const I = [], A = [];
    for (const [D, Q] of Object.entries(v.value))
      (Q.transitive ? A : I).push({ name: D, value: Q.value });
    return { parameters: I, requirement_bindings: A };
  }
  function he(I) {
    const A = /* @__PURE__ */ new Set(), D = [];
    for (const Q of I.suggestions || []) {
      const oe = $(Q.value).trim();
      if (!oe || A.has(oe)) continue;
      A.add(oe);
      const ce = String(Q.label || oe).trim(), fe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      D.push({ label: ce && ce !== oe ? `${ce} (${oe})` : oe, value: oe, title: fe });
    }
    return D;
  }
  function ve(I) {
    for (const A of t.value?.recommended_parameters || [])
      if (A.name === I && $(A.value).trim() !== "") return $(A.value);
    return "";
  }
  function Pe(I) {
    const A = new Set((I.suggestions || []).filter((D) => D.source === kr).map((D) => $(D.value).trim()).filter(Boolean));
    return A.size === 1 ? [...A][0] : "";
  }
  function qe(I) {
    const A = be(I);
    if (!A || J(I) || !g(X(I))) return "";
    const D = Pe(I);
    if (D) return D;
    const Q = ve(A).trim();
    if (Q) return Q;
    const oe = $(I.default).trim();
    if (oe) return oe;
    const ce = he(I).map((Oe) => Oe.value).filter(Boolean);
    if (ce.length === 1) return ce[0];
    const fe = Ht(I);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function Ht(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((A) => {
      const D = $(A.value).trim(), Q = String(A.label || "").toLowerCase(), oe = String(A.description || "").toLowerCase();
      let ce = 0;
      return D || (ce -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (ce -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (ce -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (ce += 30), (Q === "user" || Q === "member") && (ce += 20), { value: D, score: ce };
    }).filter((A) => A.value).sort((A, D) => D.score - A.score || A.value.localeCompare(D.value));
  }
  function Tt() {
    const I = [];
    for (const A of S.value) {
      if (!ne(A)) continue;
      const D = be(A), Q = qe(A);
      D && Q && I.push({ name: D, value: Q });
    }
    return I;
  }
  function Re(I) {
    return qe(I) !== "";
  }
  function jt(I) {
    const A = be(I), D = qe(I);
    if (!A || !D) {
      s.value = "requirements", T.value++;
      return;
    }
    Z(I, D);
  }
  function ft() {
    const I = Tt();
    if (!I.length) {
      s.value = "requirements", T.value++;
      return;
    }
    for (const A of I) {
      const D = h.value.find((Q) => be(Q) === A.name);
      D && Z(D, String(A.value));
    }
  }
  function We() {
    return S.value.filter((I) => g(X(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || he(I).length)).map((I) => ({ name: I.full_id || be(I) }));
  }
  const mt = j(() => We().length);
  function Je(I, A) {
    return g(A) || !te(I, A) ? !1 : !I.expected_kind || !!I.suggestions?.some((D) => D.value === A);
  }
  function Qe(I) {
    const A = { ...d.value };
    for (const D of I) {
      const Q = A[D];
      Q?.value !== void 0 && (delete A[D], Z(Q, Q.value));
    }
    return A;
  }
  async function Ge(I) {
    if (!f.value || N.value) return;
    const A = Qe(I), D = p;
    if (await r(), D !== p || !f.value) return;
    const Q = {};
    for (const oe of S.value) {
      const ce = be(oe), fe = A[ce];
      fe && g(X(oe)) && oe.expected_type === fe.expected_type && oe.expected_kind === fe.expected_kind && Je(oe, fe.value) && (Q[ce] = fe);
    }
    d.value = Q;
  }
  function at(I) {
    const A = { ...d.value };
    for (const D of I) delete A[D];
    d.value = A;
  }
  function $e(I) {
    !f.value || N.value || Qe(I);
  }
  async function De(I) {
    const A = We();
    if (!f.value || !A.length || N.value) return;
    Ve();
    const D = p, Q = new AbortController();
    R = Q, N.value = !0, O.value = null, d.value = {}, await new Promise((oe) => {
      let ce = !1, fe = !1;
      const Oe = (vt) => {
        if (ce) return;
        if (ce = !0, clearTimeout(et), Q.signal.aborted || D !== p || R !== Q) {
          oe();
          return;
        }
        R = null;
        const Be = vt && typeof vt == "object" ? vt : {};
        if (Be.success === !0) {
          const ge = new Set(A.map((ke) => ke.name)), gt = {}, yt = new Map((Be.requirements || []).map((ke) => [ke.full_id, ke]));
          h.value = h.value.map((ke) => ({
            ...ke,
            resolution_error: yt.get(ke.full_id)?.resolution_error
          }));
          for (const ke of Be.parameters || []) {
            const Fe = h.value.find((tt) => (tt.full_id || be(tt)) === ke.name || be(tt) === ke.name);
            if (!Fe || !ge.has(Fe.full_id || be(Fe)) || !Je(Fe, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              O.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            gt[be(Fe)] = { ...Fe, value: ke.value, choice_reason: ke.reason };
          }
          d.value = gt, Object.keys(gt).length ? O.value = { tone: "success", message: "Review AI suggestions before applying." } : O.value || (O.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          O.value = {
            tone: "warning",
            code: Be.code,
            kind: Be.kind,
            details: Be.details,
            message: Be.error || "AI could not resolve these settings. Choose a value manually."
          };
        N.value = !1, oe();
      }, et = setTimeout(() => {
        Oe({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        ce || (ce = !0, clearTimeout(et), oe());
      }, { once: !0 });
      const xe = o.value, ht = {
        component: xe?.component || e.component,
        ...xe?.version ? { version: xe.version } : {},
        ...xe?.id ? { current_id: xe.id } : {},
        parameters: xe?.parameters || [],
        requirement_bindings: xe?.requirement_bindings || [],
        requirements: A,
        signal: Q.signal,
        accept: () => {
          ce || (fe = !0);
        },
        respond: Oe
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: ht, bubbles: !0, composed: !0 })), fe || Oe({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function bt(I) {
    t.value = I, h.value = (I.requirements || []).filter((D) => D.name !== "required_setup" && D.short_name !== "required_setup");
    const A = new Set(h.value.map(be));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([D]) => A.has(D))), k.value = Object.fromEntries(Object.entries(k.value).filter(([D]) => {
      const Q = h.value.find((oe) => be(oe) === D);
      return Q !== void 0 && W(Q);
    }));
  }
  function Ve() {
    R?.abort(), R = null, N.value = !1, p++, d.value = {}, O.value = null;
  }
  function Pt() {
    Ve(), h.value = [], v.value = {}, k.value = {}, N.value = !1, O.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: K,
    acceptSuggestions: Ge,
    rejectSuggestions: at,
    editSuggestions: $e,
    displayValue: $,
    requirements: h,
    requirementGroups: C,
    rootRequirements: x,
    editableRequirements: S,
    transitiveRequirementCount: z,
    missingRequirements: M,
    boundRequirementCount: U,
    autoFitCount: H,
    aiResolving: N,
    aiResolutionNotice: O,
    typeInvalidRequirements: B,
    highlightTick: T,
    aiResolvableCount: mt,
    setParameter: Z,
    requirementTypeInvalid: ae,
    requirementTypeHint: E,
    requirementValue: X,
    requirementMissing: ne,
    requirementReadOnly: J,
    requirementOptions: he,
    intent: se,
    applyPlan: bt,
    recommendedValueFor: ve,
    autoFitValue: qe,
    canAutoFitRequirement: Re,
    autoFitRequirement: jt,
    autoFitRequirements: ft,
    resolveRequirementsWithAI: De,
    abortAI: Ve,
    resetRequirements: Pt
  };
}
function Zn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Sr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = V(En()), r = V(/* @__PURE__ */ new Set()), f = V(!1);
  let h = 0, v = null;
  const k = j(() => i.value.findings.filter(br)), C = j(() => i.value.findings.filter(hr)), x = j(() => k.value.filter((O) => !r.value.has(O.id)));
  function S(O) {
    const R = new Set(r.value);
    R.add(O.id), r.value = R;
  }
  function z() {
    const O = new Set(r.value);
    for (const R of k.value) O.add(R.id);
    r.value = O;
  }
  function M(O) {
    const R = O ? Zn(O) : null;
    R !== v && (h++, v = R, i.value = { ...En(), total: O?.length || 0 }, r.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function U() {
    const O = o.value?.install_payload;
    if (!t || !e.component || !s.value || !O) return;
    const R = o.value?.graph || [], T = Zn(R), d = ++h;
    r.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const K = await t.scan({ component: O.component, version: O.version });
      if (d !== h) return;
      const p = yr(K);
      if (Zn(p.modules) !== T)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (K) {
      if (d === h) {
        let p = "error", g = Ee(K, "The reviewer did not return a result.");
        K instanceof Mt && (K.code === "TIMEOUT" || K.status === 504 ? (p = "timed_out", K.code !== "TIMEOUT" && (g = "The reviewer did not respond before the deadline.")) : (K.code === "UNAVAILABLE" || K.code === "UNKNOWN" || K.code === "NETWORK" || K.status === 404 || K.status === 503) && (p = "unavailable")), i.value = { ...En(), status: p, total: R.length, error: g };
      }
    }
  }
  function H() {
    const O = o.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: O.length,
      summary: "Security scan skipped by operator."
    }, r.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function N() {
    h++;
  }
  return { scan: i, acknowledged: r, criticalConfirmed: f, softFindings: k, notes: C, unacknowledgedSoft: x, acknowledge: S, acknowledgeAllSoft: z, resetScanForPlan: M, runScanNow: U, skipScan: H, cancelScan: N };
}
const Cr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Yn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Ir(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function _r(e, t) {
  const o = ho(jn), s = V("overview"), i = V(""), r = V("pin"), f = V([]), h = V(!1), v = j(() => [
    { label: "latest", value: "" },
    ...f.value.map((q) => String(q.version || "")).filter(Boolean).map((q) => ({ label: q, value: q }))
  ]), k = j(() => f.value.find((q) => q.version === i.value) || f.value[0]);
  function C() {
    const q = i.value.trim().replace(/^>=?/, "");
    if (q)
      return r.value === "track" ? `>=${q}` : q;
  }
  const x = j(() => e.installedDep ? ct(e.installedDep) : ""), S = V(""), z = V(!1), M = V(null), U = V(null), H = V(!1), N = V(!1), O = V(null), R = V(null), T = V(null), d = j(() => (M.value?.graph || []).filter((q) => q.direct || q.module === e.component)), K = j(() => (M.value?.graph || []).filter((q) => !q.direct && q.module !== e.component)), p = j(() => Ji(M.value?.graph || [])), g = j(() => {
    const q = [], ye = (we, P) => {
      for (const re of we)
        q.push({ ...re, level: P }), ye(re.children, P + 1);
    };
    return ye(p.value, 0), q;
  }), $ = j(() => M.value?.module_count || M.value?.graph?.length || 0), pe = j(() => (M.value?.graph || []).reduce((q, ye) => q + (ye.size_bytes || 0), 0));
  function F(q) {
    return ts(q, { currentVersion: x.value, targetModule: e.component });
  }
  const te = wr({ props: e, plan: M, plannedRequest: U, activeSection: s, invalidatePlan: y, refreshPlan: $t, planCurrent: N }), {
    pendingSuggestions: W,
    pendingCount: Z,
    acceptSuggestions: ae,
    rejectSuggestions: E,
    editSuggestions: B,
    displayValue: X,
    requirements: ne,
    requirementGroups: J,
    rootRequirements: se,
    transitiveRequirementCount: he,
    editableRequirements: ve,
    missingRequirements: Pe,
    boundRequirementCount: qe,
    autoFitCount: Ht,
    aiResolvableCount: Tt,
    aiResolving: Re,
    aiResolutionNotice: jt,
    resolveRequirementsWithAI: ft,
    highlightTick: We,
    setParameter: mt,
    requirementValue: Je,
    requirementMissing: Qe,
    requirementReadOnly: Ge,
    requirementOptions: at,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: De,
    requirementTypeHint: bt,
    canAutoFitRequirement: Ve,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    intent: A,
    applyPlan: D,
    resetRequirements: Q,
    abortAI: oe
  } = te, ce = V("up"), fe = V([]), Oe = j(() => fe.value.length > 0), et = j({
    get: () => Oe.value ? "up" : ce.value,
    set: (q) => {
      ce.value = q;
    }
  }), xe = j(() => Oe.value ? [Yn[0]] : Yn), ht = j(() => M.value?.migrations || []), vt = j(() => M.value?.dependency?.id || M.value?.install_payload?.id || ""), Be = Sr({ props: e, hub: o, plan: M, planCurrent: N }), {
    scan: ge,
    acknowledged: gt,
    criticalConfirmed: yt,
    softFindings: ke,
    notes: Fe,
    unacknowledgedSoft: tt,
    acknowledge: sn,
    acknowledgeAllSoft: Rt,
    resetScanForPlan: Nt,
    runScanNow: nt,
    skipScan: an,
    cancelScan: Dt
  } = Be, lt = j(() => ge.value.findings.length - Fe.value.length), ln = j(() => {
    const q = H.value || Re.value ? { tone: "loading" } : Z.value ? { tone: "warn", badge: String(Z.value) } : Pe.value.length || $e.value.length ? { tone: "danger", badge: String(Pe.value.length + $e.value.length) } : ne.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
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
      modules: H.value ? { tone: "loading" } : O.value ? { tone: "danger" } : M.value ? { tone: "none", badge: String($.value) } : { tone: "none" },
      requirements: q,
      scan: { tone: ye, badge: lt.value ? String(lt.value) : void 0 },
      review: ht.value.length ? { tone: "none", badge: String(ht.value.length) } : { tone: "none" }
    };
  }), Ue = V(!1), Ze = V(!1), kt = V(null), Ce = V(null), wt = V(null), St = V(null), rn = j(() => Xn(kt.value || St.value)), ot = V(""), Ct = V(0);
  let rt = null, Le = null, ze = 0, Se = 0, it = 0;
  function He() {
    ot.value = "", Ct.value = 0;
    const q = Date.now();
    rt = setInterval(() => {
      Ct.value = Math.floor((Date.now() - q) / 1e3);
    }, 250);
    try {
      const ye = os("keeper.hub", (we) => {
        const P = Cr[Ir(we)];
        P && (ot.value = P);
      });
      Le = typeof ye == "function" ? ye : null;
    } catch {
      Le = null;
    }
  }
  function It() {
    if (rt && (clearInterval(rt), rt = null), Le) {
      try {
        Le();
      } catch {
      }
      Le = null;
    }
  }
  function Kt() {
    const { parameters: q, requirement_bindings: ye } = A(), P = [...(e.mode === "update" ? Dn(e.installedDep?.parameters) : []).filter((re) => !q.some((Ie) => Ie.name === re.name || !re.name.includes(":") && Ie.name.split(":").pop() === re.name)), ...q];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: et.value,
      parameters: P.length ? P : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Ot(q, ye) {
    const we = Qo?.toast;
    typeof we == "function" && we({ severity: q === "ok" ? "success" : "error", summary: ye });
  }
  async function je(q) {
    const ye = M.value;
    if (!o || !e.component || !ye || !N.value || en(ye) || Z.value || Re.value) return;
    const we = ++it, P = () => we === it && e.open;
    q ? Ze.value = !0 : Ue.value = !0, kt.value = null, wt.value = null, Ce.value = null, St.value = null, q || He();
    let re = !1;
    try {
      if (!q && e.mode === "update" && e.component === uo) {
        if (await co(o)) throw new Error(gi);
        if (!P()) return;
      }
      const Ie = await Vn(o, ye, q);
      if (!P() || (q || await ns(o, fe.value, {
        isCurrent: P,
        onPhase: (_e) => {
          ot.value = _e;
        }
      }), !P())) return;
      if (kt.value = Ie, !q) {
        const _e = e.mode === "update" ? "updated" : "installed";
        Ot("ok", `Module ${_e}: ${Ie.dependency?.id || e.component}`), ro(), re = !0;
      }
    } catch (Ie) {
      if (!P()) return;
      pt("install:run", Ie), Ie instanceof Mt && (wt.value = Ie.code, St.value = Ie.details), Ce.value = Ee(Ie, q ? "preview failed" : "install failed"), Ot("error", Ce.value);
    } finally {
      we === it && (q ? Ze.value = !1 : (Ue.value = !1, It()));
    }
    re && t("changed");
  }
  const Ne = j(() => !M.value || O.value ? "modules" : Z.value || Re.value || Pe.value.length || $e.value.length || !N.value || en(M.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !yt.value || tt.value.length ? "scan" : null), Lt = j(() => Ue.value || Ze.value || H.value || !M.value || !!O.value || !N.value || Z.value > 0 || Re.value || ge.value.status === "scanning" || s.value === "scan" && ge.value.status === "idle"), qt = j(() => {
    if (Z.value) return `Review ${Z.value} AI suggestion${Z.value === 1 ? "" : "s"}`;
    if (Re.value) return "Resolving settings…";
    if (!N.value) return "Validating settings…";
    const q = Pe.value.length;
    return q ? `${q} required setting${q === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), _t = j(() => Ue.value || Ze.value || H.value || !M.value || !!O.value || !N.value || Z.value > 0 || Re.value), Wt = j(() => Ue.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : Ne.value === "scan" && ge.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!Ne.value || Ne.value === "scan") ? Ne.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ne.value === "scan" && s.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function zt() {
    if (Lt.value) return;
    const q = Ne.value;
    if (q === "requirements") {
      s.value = "requirements", We.value++;
      return;
    }
    if (q === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !yt.value || (Rt(), Ne.value)) return;
    }
    if (q === "modules") {
      s.value = "modules";
      return;
    }
    je(!1);
  }
  function Gt() {
    if (!M.value || !N.value || en(M.value) || Z.value || Re.value || $e.value.length) {
      s.value = "requirements", We.value++;
      return;
    }
    s.value = "review", je(!0);
  }
  async function $t() {
    if (!o || !e.component) return;
    _ && (clearTimeout(_), _ = null);
    const q = ++ze;
    N.value = !1, H.value = !0, O.value = null, R.value = null, T.value = null;
    const ye = Kt();
    try {
      const we = await o.planInstall(ye);
      if (q !== ze || !e.open) return;
      const P = es(we.requirements || []);
      if (fe.value = P, q !== ze) return;
      U.value = ye, D(we), N.value = $e.value.length === 0, Nt(we.graph || []);
    } catch (we) {
      if (q !== ze || !e.open) return;
      pt("install:plan", we), M.value = null, U.value = null, ge.value = En(), O.value = Ee(we, "failed to plan install"), we instanceof Mt && (R.value = we.code, T.value = we.details);
    } finally {
      q === ze && (H.value = !1);
    }
  }
  let _ = null;
  function y() {
    ze++, N.value = !1, oe(), Ye();
  }
  function Ye() {
    _ && clearTimeout(_), _ = setTimeout(() => {
      $t();
    }, 350);
  }
  async function Kn() {
    if (f.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const q = await o.listVersions(e.component);
        f.value = q.items || [];
      } catch (q) {
        pt("install:versions", q);
      } finally {
        h.value = !1;
      }
    }
  }
  async function qn() {
    if (S.value = "", !(!o || !e.component)) {
      z.value = !0;
      try {
        const q = await o.getReadme(e.component);
        S.value = q.content || "";
      } catch {
      } finally {
        z.value = !1;
      }
    }
  }
  function xn() {
    ze++, s.value = "overview", M.value = null, U.value = null, N.value = !1, H.value = !1, fe.value = [], Ue.value = !1, Ze.value = !1, O.value = null, R.value = null, T.value = null, et.value = "up", kt.value = null, Ce.value = null, wt.value = null, St.value = null, Q(), Nt(), S.value = "", f.value = [];
  }
  async function Vt() {
    const q = ++Se;
    xn(), i.value = e.mode === "update" ? "" : e.version || "", r.value = "track", await Promise.all([Kn(), qn()]), !(!e.open || q !== Se) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await $t());
  }
  Xe(() => e.open, (q) => {
    if (q) {
      Vt();
      return;
    }
    oe(), It(), it++, Ue.value = !1, Ze.value = !1, Se++, ze++, Dt(), _ && (clearTimeout(_), _ = null);
  }, { immediate: !0 }), Xe([i, r], () => {
    e.open && o && y();
  }, { flush: "sync" }), Xe(et, () => {
    e.open && o && (M.value || H.value) && y();
  }, { flush: "sync" }), bo(() => {
    it++, oe(), It(), Se++, ze++, Dt(), _ && clearTimeout(_);
  });
  function Wn() {
    oe(), it++, Ue.value = !1, Ze.value = !1, It(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: ln,
    blockingSection: Ne,
    // version
    version: i,
    versionMode: r,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: k,
    currentVersion: x,
    // overview
    readme: S,
    readmeLoading: z,
    // plan
    plan: M,
    planCurrent: N,
    planLoading: H,
    planError: O,
    planCode: R,
    planErrorDetails: T,
    directModules: d,
    transitiveModules: K,
    planTree: p,
    planRows: g,
    moduleCount: $,
    totalSize: pe,
    badgesForNode: F,
    // requirements
    requirements: ne,
    requirementGroups: J,
    rootRequirements: se,
    editableRequirements: ve,
    transitiveRequirementCount: he,
    missingRequirements: Pe,
    boundRequirementCount: qe,
    autoFitCount: Ht,
    aiResolvableCount: Tt,
    aiResolving: Re,
    aiResolutionNotice: jt,
    resolveRequirementsWithAI: ft,
    pendingSuggestions: W,
    pendingCount: Z,
    acceptSuggestions: ae,
    rejectSuggestions: E,
    editSuggestions: B,
    displayValue: X,
    highlightTick: We,
    setParameter: mt,
    requirementValue: Je,
    requirementMissing: Qe,
    requirementReadOnly: Ge,
    requirementOptions: at,
    requirementConfiguredBy: Qi,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: De,
    requirementTypeHint: bt,
    canAutoFitRequirement: Ve,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    // review / options
    requiredSetup: Oe,
    migrationPolicy: et,
    migrationOptions: xe,
    migrations: ht,
    destinationId: vt,
    INSTALL_MIGRATION_OPTIONS: Yn,
    // scan
    scan: ge,
    acknowledged: gt,
    criticalConfirmed: yt,
    softFindings: ke,
    notes: Fe,
    scanIssueCount: lt,
    unacknowledgedSoft: tt,
    acknowledge: sn,
    acknowledgeAllSoft: Rt,
    runScanNow: nt,
    skipScan: an,
    // execution
    running: Ue,
    dryRunning: Ze,
    result: kt,
    resultError: Ce,
    resultCode: wt,
    resultErrorDetails: St,
    resultExecution: rn,
    executionStepLabel: Xo,
    progressPhase: ot,
    elapsedSec: Ct,
    requirementStatusMessage: qt,
    primaryDisabled: Lt,
    previewDisabled: _t,
    primaryLabel: Wt,
    primaryAction: zt,
    preview: Gt,
    refreshPlan: $t,
    close: Wn
  };
}
const $r = { class: "km-2p-head-icon" }, xr = { class: "km-2p-head-text" }, Or = { class: "km-2p-head-title" }, Lr = { class: "km-2p-head-sub" }, zr = { class: "km-dim km-mono" }, Ar = { class: "km-2p" }, Mr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Er = ["onClick"], Tr = { class: "km-2p-navlabel" }, Pr = { class: "km-2p-navstatus" }, Rr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Dr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Vr = {
  key: 4,
  class: "km-navbadge"
}, Br = { class: "km-sec" }, Fr = { class: "km-ov-hero" }, Ur = { class: "km-ov-icon" }, Hr = { class: "km-grow km-min0" }, jr = { class: "km-row-wrap" }, Nr = { class: "km-ov-name" }, Kr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, qr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Wr = { class: "km-ov-org km-mono" }, Gr = {
  key: 0,
  class: "km-ov-desc"
}, Zr = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, Yr = {
  key: 2,
  class: "km-hint"
}, Xr = { class: "km-field" }, Jr = { class: "km-ver-row" }, Qr = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, eu = ["aria-pressed"], tu = ["title"], nu = ["aria-pressed"], ou = { class: "km-hint" }, iu = { class: "km-ov-meta" }, su = { class: "km-meta-row" }, au = {
  key: 0,
  class: "km-meta-row"
}, lu = {
  key: 1,
  class: "km-meta-row"
}, ru = ["title"], uu = {
  key: 2,
  class: "km-meta-row"
}, du = {
  key: 3,
  class: "km-meta-row"
}, cu = {
  key: 4,
  class: "km-meta-row"
}, pu = {
  key: 5,
  class: "km-meta-row"
}, fu = {
  key: 3,
  class: "km-loading"
}, mu = {
  key: 4,
  class: "km-ov-readme"
}, bu = { class: "km-sec" }, hu = {
  key: 1,
  class: "km-msg km-msg-err"
}, vu = {
  key: 0,
  class: "km-code"
}, gu = { class: "km-sec-title" }, yu = {
  key: 0,
  class: "km-dim"
}, ku = { class: "km-mlist" }, wu = ["title"], Su = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Cu = { class: "km-mrow-badge kx-tag-caps" }, Iu = { class: "km-mrow-name km-mono" }, _u = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, $u = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, xu = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Ou = { class: "km-sec" }, Lu = {
  key: 1,
  class: "km-empty-inline"
}, zu = { class: "km-sec-title" }, Au = { class: "km-dim" }, Mu = { class: "km-req-toolbar" }, Eu = {
  key: 0,
  class: "km-code"
}, Tu = {
  key: 1,
  class: "km-code"
}, Pu = {
  key: 2,
  class: "km-mono"
}, Ru = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Du = { class: "km-grow" }, Vu = { class: "km-req-group-head" }, Bu = { class: "km-mono" }, Fu = {
  key: 0,
  class: "km-dim"
}, Uu = { class: "km-req-meta" }, Hu = { class: "km-mono km-req-name" }, ju = {
  key: 0,
  class: "km-req-flag"
}, Nu = {
  key: 1,
  class: "km-chip km-mono"
}, Ku = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], qu = ["id"], Wu = ["value", "title"], Gu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Zu = { class: "km-req-foot" }, Yu = {
  key: 0,
  class: "km-req-src"
}, Xu = {
  key: 1,
  class: "km-req-invalid"
}, Ju = {
  key: 2,
  class: "km-req-invalid"
}, Qu = {
  key: 3,
  class: "km-req-info"
}, ed = {
  key: 4,
  class: "km-req-info"
}, td = ["aria-label"], nd = { class: "km-mono" }, od = { class: "km-row-gap" }, id = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, sd = { class: "km-code" }, ad = { key: 0 }, ld = {
  key: 4,
  class: "km-req-desc"
}, rd = { class: "km-sec" }, ud = { class: "km-sec-title" }, dd = {
  key: 0,
  class: "km-scan-run"
}, cd = {
  key: 1,
  class: "km-msg km-msg-info"
}, pd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, fd = { class: "km-grow" }, md = {
  key: 3,
  class: "km-empty-inline"
}, bd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, hd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, vd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, gd = {
  key: 1,
  class: "km-scan-overall"
}, yd = {
  key: 2,
  class: "km-msg km-msg-err"
}, kd = { class: "km-scan-mod-head" }, wd = { class: "km-mono km-scan-mod-name" }, Sd = { class: "km-chip" }, Cd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Id = { class: "km-grow km-min0" }, _d = { class: "km-finding-head" }, $d = { class: "km-finding-title" }, xd = {
  key: 0,
  class: "km-finding-detail"
}, Od = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Ld = ["onClick"], zd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Ad = {
  key: 3,
  class: "km-check km-mt"
}, Md = {
  key: 7,
  class: "km-adv km-mt"
}, Ed = { class: "km-adv-body" }, Td = { class: "km-grow km-min0" }, Pd = { class: "km-finding-head" }, Rd = { class: "km-finding-title" }, Dd = {
  key: 0,
  class: "km-finding-detail"
}, Vd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Bd = { class: "km-sec" }, Fd = { class: "km-sec-title" }, Ud = { class: "km-review-grid" }, Hd = { class: "km-review-tile" }, jd = { class: "km-review-tile" }, Nd = { class: "km-review-tile" }, Kd = { class: "km-review-tile" }, qd = { class: "km-field" }, Wd = {
  key: 0,
  class: "km-hint"
}, Gd = {
  key: 1,
  class: "km-mig-list"
}, Zd = { class: "km-mono km-trunc" }, Yd = { class: "km-chip" }, Xd = { class: "km-hint" }, Jd = { class: "km-adv" }, Qd = { class: "km-adv-body" }, ec = { class: "km-meta-row" }, tc = { class: "km-mono" }, nc = { class: "km-meta-row" }, oc = { class: "km-mono" }, ic = {
  key: 0,
  class: "km-panel km-panel-ok"
}, sc = { class: "km-panel-title" }, ac = {
  key: 0,
  class: "km-dim"
}, lc = {
  key: 1,
  class: "km-dim"
}, rc = {
  key: 0,
  class: "km-dim"
}, uc = {
  key: 1,
  class: "km-ledger"
}, dc = { class: "km-ledger-step" }, cc = { class: "km-grow" }, pc = { class: "km-chip" }, fc = {
  key: 0,
  class: "km-ledger-msg"
}, mc = {
  key: 2,
  class: "km-msg km-msg-err"
}, bc = {
  key: 0,
  class: "km-code"
}, hc = {
  key: 0,
  class: "km-running km-2p-progress"
}, vc = { class: "km-grow km-running-label" }, gc = { class: "km-dim" }, yc = {
  key: 0,
  class: "km-foot-note"
}, kc = /* @__PURE__ */ Ut({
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
    const o = e, i = _r(o, t), r = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = j(() => o.catalogItem || { full_name: o.component, component: o.component }), h = j(() => vn(f.value)), v = j(() => o.mode === "update" ? "Update module" : "Install module");
    function k(T) {
      const d = i.requirementOptions(T), K = i.requirementValue(T);
      return K && !d.some((p) => p.value === K) ? [{ label: `${K} (current)`, value: K }, ...d] : d;
    }
    function C(T) {
      return `km-req-options-${be(T).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function x(T) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(T.value_source || "")] || "";
    }
    const S = V(null), z = V(!1);
    let M;
    bo(() => clearTimeout(M)), Xe(() => i.highlightTick.value, async (T, d, K) => {
      let p = !0;
      if (K(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await bn(), !p)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), z.value = !0, clearTimeout(M), M = setTimeout(() => {
        z.value = !1;
      }, 1200);
    });
    function U(T) {
      return Gn[T.severity].tone;
    }
    function H(T) {
      return T === "critical" || T === "error" ? "km-dot-danger" : T === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function N(T) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${T}`;
    }
    function O(T) {
      return T === "failed" || T === "rollback_failed" ? "km-ledger-bad" : T === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const R = j(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Hn(() => {
      Jo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (T, d) => {
      const K = Ae("wc-render-markdown");
      return a(), me(Wl, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ft({ "--accent": h.value }),
        onClose: d[22] || (d[22] = (p) => n(i).close())
      }, {
        header: ee(() => [
          l("span", $r, [
            b(n(w), {
              icon: n(nn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("span", xr, [
            l("span", Or, c(v.value), 1),
            l("span", Lr, [
              L(c(n(tn)(f.value)) + " ", 1),
              l("span", zr, c(o.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), u("div", hc, [
            b(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            l("span", vc, c(R.value), 1),
            l("span", gc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", yc, [
              b(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              L(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), me(n(ue), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => n(i).autoFitRequirements())
            }, {
              default: ee(() => [
                b(n(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = L(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = l("span", { class: "km-grow" }, null, -1)),
            b(n(ue), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => n(i).close())
            }, {
              default: ee(() => [...d[83] || (d[83] = [
                L("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), me(n(ue), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[19] || (d[19] = (p) => n(i).skipScan())
            }, {
              default: ee(() => [
                b(n(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = L(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            b(n(ue), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => n(i).preview())
            }, {
              default: ee(() => [
                b(n(w), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ie(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = L(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            b(n(ue), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => n(i).primaryAction())
            }, {
              default: ee(() => [
                b(n(w), {
                  icon: o.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                L(" " + c(n(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          l("div", Ar, [
            l("nav", Mr, [
              (a(), u(Y, null, le(r, (p) => l("button", {
                key: p.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === p.key }]),
                onClick: (g) => n(i).activeSection.value = p.key
              }, [
                b(n(w), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", Tr, c(p.label), 1),
                l("span", Pr, [
                  n(i).sectionStatus.value[p.key].tone === "loading" ? (a(), me(n(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "ok" ? (a(), me(n(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "danger" ? (a(), u("span", Rr)) : n(i).sectionStatus.value[p.key].tone === "warn" ? (a(), u("span", Dr)) : m("", !0),
                  n(i).sectionStatus.value[p.key].badge ? (a(), u("span", Vr, c(n(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, Er)), 64))
            ]),
            l("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              Ke(l("section", Br, [
                l("div", Fr, [
                  l("span", Ur, [
                    b(n(w), {
                      icon: n(nn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Hr, [
                    l("div", jr, [
                      l("span", Nr, c(n(tn)(f.value)), 1),
                      n(fn)(f.value) ? (a(), u("span", Kr, "app")) : m("", !0),
                      f.value.deprecated ? (a(), u("span", qr, "deprecated")) : m("", !0)
                    ]),
                    l("div", Wr, c(o.component), 1)
                  ])
                ]),
                f.value.description ? (a(), u("p", Gr, c(f.value.description), 1)) : m("", !0),
                n(i).planError.value && !n(i).planLoading.value ? (a(), u("div", Zr, [
                  d[23] || (d[23] = l("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  l("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => n(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", Yr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                l("div", Xr, [
                  d[26] || (d[26] = l("label", { class: "km-label" }, "Version", -1)),
                  l("div", Jr, [
                    b(Bo, {
                      modelValue: n(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => n(i).version.value = p),
                      items: n(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    l("div", Qr, [
                      l("button", {
                        class: ie(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                        "aria-pressed": n(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => n(i).versionMode.value = "pin")
                      }, [
                        b(n(w), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = L()),
                        l("span", {
                          class: "km-seg-label",
                          title: n(i).version.value || "latest"
                        }, "Pin " + c(n(i).version.value || "latest"), 9, tu)
                      ], 10, eu),
                      l("button", {
                        class: ie(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                        "aria-pressed": n(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => n(i).versionMode.value = "track")
                      }, [
                        b(n(w), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = L(" Track updates ", -1))
                      ], 10, nu)
                    ])
                  ]),
                  l("p", ou, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                l("div", iu, [
                  l("div", su, [
                    b(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = l("span", null, "Downloads", -1)),
                    l("b", null, c(n(gn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), u("div", au, [
                    b(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = l("span", null, "Favorites", -1)),
                    l("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), u("div", lu, [
                    b(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = l("span", null, "License", -1)),
                    l("b", {
                      title: f.value.license
                    }, c(n(Fn)(f.value.license)), 9, ru)
                  ])) : m("", !0),
                  f.value.type ? (a(), u("div", uu, [
                    b(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = l("span", null, "Type", -1)),
                    l("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", du, [
                    b(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = l("span", null, "Entries", -1)),
                    l("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", cu, [
                    b(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = l("span", null, "Size", -1)),
                    l("b", null, c(n(Jt)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), u("div", pu, [
                    b(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = l("span", null, "Updated", -1)),
                    l("b", null, c(n(Un)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", fu, [
                  b(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = L(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", mu, [
                  b(K, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "overview"]
              ]),
              Ke(l("section", bu, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[35] || (d[35] = l("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, le(4, (p) => l("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", hu, [
                  n(i).planCode.value ? (a(), u("span", vu, c(n(i).planCode.value), 1)) : m("", !0),
                  L(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  l("div", gu, [
                    b(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    L(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", yu, "· " + c(n(Jt)(n(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = l("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  l("div", ku, [
                    (a(!0), u(Y, null, le(n(i).planRows.value, (p) => (a(), u("div", {
                      key: p.path || p.module,
                      class: ie(["km-mrow", { "km-mrow-direct": p.direct || p.module === o.component, "km-mrow-transitive": !(p.direct || p.module === o.component) }]),
                      style: Ft({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? n(Jt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), me(n(w), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), u("span", Su)),
                      l("span", Cu, c(p.direct || p.module === o.component ? "direct" : "transitive"), 1),
                      l("span", Iu, c(p.module), 1),
                      p.version ? (a(), u("span", _u, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), u("span", $u, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = l("span", { class: "km-grow" }, null, -1)),
                      (a(!0), u(Y, null, le(n(i).badgesForNode(p), (g) => (a(), u("span", {
                        key: g.label,
                        class: ie(N(g.tone))
                      }, c(g.label), 3))), 128)),
                      p.size_bytes ? (a(), u("span", xu, c(n(Jt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, wu))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "modules"]
              ]),
              Ke(l("section", Ou, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[38] || (d[38] = l("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(Y, null, le(3, (p) => l("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), u(Y, { key: 2 }, [
                  l("div", zu, [
                    b(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = L(" Configuration ", -1)),
                    l("span", Au, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  l("div", Mu, [
                    d[42] || (d[42] = l("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), me(n(ue), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => n(i).resolveRequirementsWithAI(S.value))
                    }, {
                      default: ee(() => [
                        b(n(w), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ie(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        L(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    n(i).missingRequirements.value.length ? (a(), me(n(ue), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => n(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        b(n(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = L(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: ie(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", Eu, c(n(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", Tu, c(n(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    L(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", Pu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  n(i).pendingCount.value ? (a(), u("div", Ru, [
                    l("span", Du, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    b(n(ue), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        L("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    b(n(ue), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        L("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    b(n(ue), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[45] || (d[45] = [
                        L("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), u(Y, null, le(n(i).requirementGroups.value, (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    l("div", Vu, [
                      b(n(w), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("span", Bu, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), u("span", Fu, "dependency"))
                    ]),
                    (a(!0), u(Y, null, le(p.items, (g) => (a(), u("div", {
                      key: n(be)(g),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": z.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      l("div", Uu, [
                        l("span", Hu, c(g.name || n(be)(g)), 1),
                        g.required || g.missing ? (a(), u("span", ju, "required")) : m("", !0),
                        g.expected_kind ? (a(), u("span", Nu, c(g.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = l("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(g) && n(i).canAutoFitRequirement(g) ? (a(), me(n(ue), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: ($) => n(i).autoFitRequirement(g)
                        }, {
                          default: ee(() => [
                            b(n(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = L(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      n(i).requirementReadOnly(g) ? (a(), u("div", Gu, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
                        l("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || n(be)(g),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(g),
                          list: k(g).length ? C(g) : void 0,
                          placeholder: n(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: ($) => n(i).setParameter(g, $.target.value)
                        }, null, 40, Ku),
                        k(g).length ? (a(), u("datalist", {
                          key: 0,
                          id: C(g)
                        }, [
                          (a(!0), u(Y, null, le(k(g), ($) => (a(), u("option", {
                            key: $.value,
                            value: $.value,
                            title: $.title
                          }, c($.label), 9, Wu))), 128))
                        ], 8, qu)) : m("", !0)
                      ], 64)),
                      l("div", Zu, [
                        x(g) ? (a(), u("span", Yu, [
                          b(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(x(g)), 1)
                        ])) : m("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), u("span", Xu, [
                          b(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", Ju, [
                          b(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), u("span", Qu, [
                          b(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = L(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        n(i).requirementReadOnly(g) ? (a(), u("span", ed, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(be)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(be)(g)}`
                      }, [
                        l("div", nd, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(be)(g)].value)), 1),
                        l("p", null, c(n(i).pendingSuggestions.value[n(be)(g)].choice_reason), 1),
                        l("div", od, [
                          b(n(ue), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: ($) => n(i).acceptSuggestions([n(be)(g)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              L("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          b(n(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).rejectSuggestions([n(be)(g)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              L("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          b(n(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).editSuggestions([n(be)(g)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              L("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, td)) : m("", !0),
                      g.resolution_error ? (a(), u("div", id, [
                        l("span", sd, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        L(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", ad, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      g.description ? (a(), u("div", ld, c(g.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", Lu, [
                  b(n(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = l("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [cn, n(i).activeSection.value === "requirements"]
              ]),
              Ke(l("section", rd, [
                l("div", ud, [
                  b(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = L(" Security scan", -1))
                ]),
                d[67] || (d[67] = l("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", dd, [
                  b(n(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = l("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  b(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[9] || (d[9] = (p) => n(i).skipScan())
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = L(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  b(n(ue), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = L(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", cd, [
                  b(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = L(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  b(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = L(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", pd, [
                  b(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  l("span", fd, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", md, [
                  b(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  l("p", null, "Reviewed " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", bd, [
                  d[59] || (d[59] = l("strong", null, "Security scan failed.", -1)),
                  L(" " + c(n(i).scan.value.error) + " ", 1),
                  b(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", hd, [
                  b(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = l("strong", null, "Security scan unavailable.", -1)),
                  L(" " + c(n(i).scan.value.error) + " ", 1),
                  b(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(Y, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", vd, [
                    b(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = l("strong", null, "The security review timed out.", -1)),
                    L(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
                    b(n(ue), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => n(i).runScanNow())
                    }, {
                      default: ee(() => [
                        b(n(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = L(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", gd, c(n(i).scan.value.summary), 1)) : m("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", yd, [
                    b(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = L(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), u(Y, null, le(n(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    l("div", kd, [
                      l("span", {
                        class: ie(["km-dot", H(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      l("span", wd, [
                        L(c(p.module), 1),
                        p.version ? (a(), u(Y, { key: 0 }, [
                          L("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = l("span", { class: "km-grow" }, null, -1)),
                      l("span", Sd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), u("p", Cd, c(p.summary), 1)) : m("", !0),
                    (a(!0), u(Y, null, le(p.findings.filter((g) => g.severity !== "info"), (g) => (a(), u("div", {
                      key: g.id,
                      class: ie(["km-finding", `km-sev-${U(g)}`])
                    }, [
                      b(n(w), {
                        icon: n(Gn)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("div", Id, [
                        l("div", _d, [
                          l("span", $d, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", xd, c(g.detail), 1)) : m("", !0),
                        g.location ? (a(), u("div", Od, c(g.location), 1)) : m("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: ($) => n(i).acknowledge(g)
                        }, [
                          b(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          L(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Ld)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((g) => g.severity !== "info") ? m("", !0) : (a(), u("p", zd, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Ad, [
                    Ke(l("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => n(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Hi, n(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = l("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                n(i).notes.value.length && ["clean", "warnings", "critical"].includes(n(i).scan.value.status) ? (a(), u("details", Md, [
                  l("summary", null, "Notes (" + c(n(i).notes.value.length) + ")", 1),
                  l("div", Ed, [
                    (a(!0), u(Y, null, le(n(i).notes.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: ie(["km-finding", `km-sev-${U(p)}`])
                    }, [
                      b(n(w), {
                        icon: n(Gn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("div", Td, [
                        l("div", Pd, [
                          l("span", Rd, c(p.title), 1)
                        ]),
                        p.detail ? (a(), u("div", Dd, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), u("div", Vd, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "scan"]
              ]),
              Ke(l("section", Bd, [
                l("div", Fd, [
                  b(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = L(" Review & install", -1))
                ]),
                l("div", Ud, [
                  l("div", Hd, [
                    b(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).moduleCount.value), 1),
                    d[69] || (d[69] = l("span", null, "modules", -1))
                  ]),
                  l("div", jd, [
                    b(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[70] || (d[70] = l("span", null, "configured", -1))
                  ]),
                  l("div", Nd, [
                    b(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).migrations.value.length), 1),
                    d[71] || (d[71] = l("span", null, "migrations", -1))
                  ]),
                  l("div", Kd, [
                    b(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = l("span", null, "scan findings", -1))
                  ])
                ]),
                l("div", qd, [
                  d[75] || (d[75] = l("label", { class: "km-label" }, "Migration policy", -1)),
                  b(Bo, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => n(i).migrationPolicy.value = p),
                    items: n(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Wd, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  n(i).migrations.value.length ? (a(), u("div", Gd, [
                    (a(!0), u(Y, null, le(n(i).migrations.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      b(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      l("span", Zd, c(p.id), 1),
                      d[73] || (d[73] = l("span", { class: "km-grow" }, null, -1)),
                      l("span", Yd, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  l("p", Xd, [
                    b(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = L(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                l("details", Jd, [
                  d[78] || (d[78] = l("summary", null, "Advanced", -1)),
                  l("div", Qd, [
                    l("div", ec, [
                      d[76] || (d[76] = l("span", null, "Installs as", -1)),
                      l("b", tc, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    l("div", nc, [
                      d[77] || (d[77] = l("span", null, "Version", -1)),
                      l("b", oc, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", ic, [
                  l("div", sc, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[79] || (d[79] = l("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", ac, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", lc, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[80] || (d[80] = l("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", rc, c(n(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", uc, [
                  d[81] || (d[81] = l("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, le(n(i).resultExecution.value, (p, g) => (a(), u("div", {
                    key: `${p.step}-${g}`,
                    class: ie(["km-ledger-row", O(p.status)])
                  }, [
                    l("span", dc, c(g + 1), 1),
                    l("span", cc, c(n(i).executionStepLabel(p)), 1),
                    l("span", pc, c(p.status), 1),
                    p.message ? (a(), u("span", fc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                n(i).resultError.value ? (a(), u("div", mc, [
                  n(i).resultCode.value ? (a(), u("span", bc, c(n(i).resultCode.value), 1)) : m("", !0),
                  L(c(n(i).resultError.value), 1)
                ])) : m("", !0)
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
}), wc = { class: "d-hero" }, Sc = { class: "d-hero-icon" }, Cc = { class: "km-grow km-min0" }, Ic = { class: "km-row-wrap" }, _c = { class: "d-hero-name" }, $c = { class: "d-ver" }, xc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Oc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, Lc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, zc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, Ac = { class: "d-hero-org" }, Mc = {
  key: 0,
  class: "d-hero-desc"
}, Ec = { class: "d-hero-actions" }, Tc = ["href"], Pc = ["href"], Rc = { class: "d-grid" }, Dc = { class: "d-side" }, Vc = { class: "d-block" }, Bc = { class: "d-row" }, Fc = { class: "d-row-v" }, Uc = {
  key: 0,
  class: "d-row"
}, Hc = { class: "d-row-v" }, jc = {
  key: 1,
  class: "d-row"
}, Nc = ["title"], Kc = {
  key: 2,
  class: "d-row"
}, qc = { class: "d-row-v" }, Wc = {
  key: 3,
  class: "d-row"
}, Gc = {
  key: 4,
  class: "d-row"
}, Zc = { class: "d-row-v" }, Yc = {
  key: 5,
  class: "d-row"
}, Xc = { class: "d-row-v" }, Jc = {
  key: 6,
  class: "d-row"
}, Qc = { class: "d-row-v" }, ep = {
  key: 0,
  class: "d-block"
}, tp = { class: "km-pills" }, np = {
  key: 1,
  class: "d-block"
}, op = { class: "km-dep-list" }, ip = { class: "km-trunc" }, sp = { class: "km-dim" }, ap = {
  key: 2,
  class: "d-block"
}, lp = { class: "km-pills" }, rp = { class: "d-main" }, up = { class: "d-tabs" }, dp = ["disabled"], cp = {
  key: 0,
  class: "km-dim"
}, pp = { class: "d-tab-body" }, fp = {
  key: 0,
  class: "km-loading"
}, mp = {
  key: 0,
  class: "d-empty"
}, bp = {
  key: 1,
  class: "rm"
}, hp = {
  key: 2,
  class: "km-stack-lg"
}, vp = { key: 0 }, gp = { class: "d-block-title d-accent" }, yp = { class: "km-dim" }, kp = { class: "km-2col" }, wp = { class: "d-field-i" }, Sp = { class: "km-grow km-min0" }, Cp = { class: "d-cfg-name" }, Ip = {
  key: 0,
  class: "d-cfg-desc"
}, _p = { key: 1 }, $p = { class: "d-block-title" }, xp = { class: "km-2col" }, Op = { class: "d-field-i d-field-i-req" }, Lp = { class: "km-grow km-min0" }, zp = { class: "d-cfg-name" }, Ap = {
  key: 0,
  class: "d-cfg-desc"
}, Mp = { class: "d-field-i d-field-i-req" }, Ep = { class: "km-grow km-min0" }, Tp = { class: "d-cfg-name" }, Pp = {
  key: 0,
  class: "d-cfg-desc"
}, Rp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Dp = { class: "d-block-title" }, Vp = { key: 0 }, Bp = { class: "d-sub" }, Fp = { class: "km-pills" }, Up = {
  key: 1,
  class: "km-muted"
}, Hp = {
  key: 1,
  class: "km-muted"
}, jp = {
  key: 2,
  class: "km-stack"
}, Np = { class: "km-group-head" }, Kp = { class: "km-dim" }, qp = { class: "km-2col" }, Wp = { class: "d-entry-name" }, Gp = { class: "d-entry-id" }, Zp = {
  key: 0,
  class: "km-muted"
}, Yp = {
  key: 1,
  class: "d-vers"
}, Xp = { class: "d-ver-tag" }, Jp = {
  key: 0,
  class: "km-dim"
}, Qp = {
  key: 1,
  class: "km-dim km-inline"
}, ef = {
  key: 2,
  class: "km-dim"
}, tf = /* @__PURE__ */ Ut({
  __name: "ModuleDetailView",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      selectedModule: o,
      selectedIsPrivate: s,
      selectedCanUpdate: i,
      selectedUpdateDisabledReason: r,
      selectedCanUninstall: f,
      selectedUninstallBlockedReason: h,
      detailUpdate: v,
      detailUninstall: k,
      detailInstall: C,
      closeDetail: x,
      versionMeta: S,
      detailTab: z,
      detailReadme: M,
      detailLoading: U,
      detailVersions: H,
      envVars: N,
      requirements: O,
      entryIcon: R,
      entryName: T,
      entryDesc: d,
      detailGroups: K
    } = t.page, p = j(() => t.page.selected.value);
    return (g, $) => {
      const pe = Ae("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ft({ "--accent": n(o) ? n(vn)(n(o)) : "var(--p-primary-color)" })
      }, [
        l("button", {
          class: "d-back",
          onClick: $[0] || ($[0] = //@ts-ignore
          (...F) => n(x) && n(x)(...F))
        }, [
          b(n(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          $[4] || ($[4] = L(" Back to modules ", -1))
        ]),
        l("header", wc, [
          l("div", Sc, [
            b(n(w), {
              icon: n(o) ? n(nn)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("div", Cc, [
            l("div", Ic, [
              l("h2", _c, c(p.value.label), 1),
              l("span", $c, c(p.value.version || "—"), 1),
              n(fn)(n(o)) ? (a(), u("span", xc, "app")) : m("", !0),
              p.value.installed ? (a(), u("span", Oc, "installed")) : m("", !0),
              n(s) ? (a(), u("span", Lc, [
                b(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                $[5] || ($[5] = L(" private", -1))
              ])) : m("", !0),
              n(o)?.deprecated ? (a(), u("span", zc, "deprecated")) : m("", !0)
            ]),
            l("div", Ac, c(p.value.component), 1),
            p.value.description ? (a(), u("p", Mc, c(p.value.description), 1)) : m("", !0),
            l("div", Ec, [
              p.value.installed ? (a(), u(Y, { key: 0 }, [
                n(i) ? (a(), me(n(ue), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: n(v)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[6] || ($[6] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), me(n(ue), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(r) || void 0
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[7] || ($[7] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(f) ? (a(), me(n(ue), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: n(k)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[8] || ($[8] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(h) ? (a(), me(n(ue), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(h)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    $[9] || ($[9] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), me(n(ue), {
                key: 1,
                size: "small",
                onClick: n(C)
              }, {
                default: ee(() => [
                  b(n(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  $[10] || ($[10] = L(" Install ", -1))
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
                b(n(w), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                $[11] || ($[11] = L(" Repository", -1))
              ], 8, Tc)) : m("", !0),
              n(o)?.homepage ? (a(), u("a", {
                key: 3,
                href: String(n(o).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                b(n(w), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                $[12] || ($[12] = L(" Homepage", -1))
              ], 8, Pc)) : m("", !0)
            ])
          ])
        ]),
        l("div", Rc, [
          l("aside", Dc, [
            l("section", Vc, [
              l("div", Bc, [
                b(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[13] || ($[13] = l("span", { class: "d-row-k" }, "Downloads", -1)),
                l("span", Fc, c(n(gn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", Uc, [
                b(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[14] || ($[14] = l("span", { class: "d-row-k" }, "Favorites", -1)),
                l("span", Hc, c(n(o).favorites_count), 1)
              ])) : m("", !0),
              n(o)?.license ? (a(), u("div", jc, [
                b(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[15] || ($[15] = l("span", { class: "d-row-k" }, "License", -1)),
                l("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Fn)(n(o).license)), 9, Nc)
              ])) : m("", !0),
              n(o)?.type ? (a(), u("div", Kc, [
                b(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[16] || ($[16] = l("span", { class: "d-row-k" }, "Type", -1)),
                l("span", qc, c(n(o).type), 1)
              ])) : m("", !0),
              n(s) ? (a(), u("div", Wc, [
                b(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[17] || ($[17] = l("span", { class: "d-row-k" }, "Visibility", -1)),
                $[18] || ($[18] = l("span", { class: "d-row-v" }, "Private", -1))
              ])) : m("", !0),
              n(o)?.update_time ? (a(), u("div", Gc, [
                b(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = l("span", { class: "d-row-k" }, "Updated", -1)),
                l("span", Zc, c(n(Un)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : m("", !0),
              n(S)?.entry_count ? (a(), u("div", Yc, [
                b(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = l("span", { class: "d-row-k" }, "Entries", -1)),
                l("span", Xc, c(n(S).entry_count), 1)
              ])) : m("", !0),
              n(S)?.size_bytes ? (a(), u("div", Jc, [
                b(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = l("span", { class: "d-row-k" }, "Size", -1)),
                l("span", Qc, c(n(Jt)(n(S).size_bytes)), 1)
              ])) : m("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", ep, [
              $[22] || ($[22] = l("div", { class: "d-block-title" }, "Keywords", -1)),
              l("div", tp, [
                (a(!0), u(Y, null, le(n(o).keywords, (F) => (a(), u("span", {
                  key: F,
                  class: "provides-pill"
                }, c(F), 1))), 128))
              ])
            ])) : m("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", np, [
              $[23] || ($[23] = l("div", { class: "d-block-title" }, "Dependencies", -1)),
              l("div", op, [
                (a(!0), u(Y, null, le(n(S).dependencies, (F, te) => (a(), u("div", {
                  key: te,
                  class: "km-dep"
                }, [
                  l("span", ip, c(F.org) + "/" + c(F.name), 1),
                  l("span", sp, c(F.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", ap, [
              $[24] || ($[24] = l("div", { class: "d-block-title" }, "Lua modules", -1)),
              l("div", lp, [
                (a(!0), u(Y, null, le(n(S).lua_modules, (F) => (a(), u("span", {
                  key: F,
                  class: "provides-pill"
                }, c(F), 1))), 128))
              ])
            ])) : m("", !0)
          ]),
          l("main", rp, [
            l("div", up, [
              l("button", {
                class: ie(["d-tab", { active: n(z) === "readme" }]),
                disabled: !n(M) && !n(U),
                onClick: $[1] || ($[1] = (F) => z.value = "readme")
              }, "Readme", 10, dp),
              l("button", {
                class: ie(["d-tab", { active: n(z) === "overview" }]),
                onClick: $[2] || ($[2] = (F) => z.value = "overview")
              }, "Overview", 2),
              l("button", {
                class: ie(["d-tab", { active: n(z) === "versions" }]),
                onClick: $[3] || ($[3] = (F) => z.value = "versions")
              }, [
                $[25] || ($[25] = L("Versions ", -1)),
                n(H).length ? (a(), u("span", cp, c(n(H).length), 1)) : m("", !0)
              ], 2)
            ]),
            l("div", pp, [
              n(U) ? (a(), u("div", fp, [
                b(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                $[26] || ($[26] = L(" Loading… ", -1))
              ])) : n(z) === "readme" ? (a(), u(Y, { key: 1 }, [
                n(M) ? (a(), u("article", bp, [
                  b(pe, { source: n(M) }, null, 8, ["source"])
                ])) : (a(), u("div", mp, [
                  b(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  $[27] || ($[27] = l("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(z) === "overview" ? (a(), u("div", hp, [
                n(N).length ? (a(), u("section", vp, [
                  l("div", gp, [
                    b(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[28] || ($[28] = L(" Environment ", -1)),
                    l("span", yp, c(n(N).length), 1)
                  ]),
                  $[29] || ($[29] = l("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  l("div", kp, [
                    (a(!0), u(Y, null, le(n(N), (F) => (a(), u("div", {
                      key: F.id,
                      class: "d-field d-field-env"
                    }, [
                      l("span", wp, [
                        b(n(w), {
                          icon: n(R)(F, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      l("span", Sp, [
                        l("span", Cp, c(n(T)(F)), 1),
                        n(d)(F) ? (a(), u("span", Ip, c(n(d)(F)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                n(O).length || (n(S)?.requirements || []).length ? (a(), u("section", _p, [
                  l("div", $p, [
                    b(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[30] || ($[30] = L(" Requires", -1))
                  ]),
                  $[31] || ($[31] = l("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  l("div", xp, [
                    n(O).length ? (a(!0), u(Y, { key: 0 }, le(n(O), (F) => (a(), u("div", {
                      key: F.id,
                      class: "d-field d-field-req"
                    }, [
                      l("span", Op, [
                        b(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      l("span", Lp, [
                        l("span", zp, c(n(T)(F)), 1),
                        n(d)(F) ? (a(), u("span", Ap, c(n(d)(F)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, le(n(S).requirements, (F, te) => (a(), u("div", {
                      key: te,
                      class: "d-field d-field-req"
                    }, [
                      l("span", Mp, [
                        b(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      l("span", Ep, [
                        l("span", Tp, c(F.name), 1),
                        F.description ? (a(), u("span", Pp, c(F.description), 1)) : m("", !0),
                        F.default ? (a(), u("span", Rp, "default: " + c(F.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                l("section", null, [
                  l("div", Dp, [
                    b(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    $[32] || ($[32] = L(" Provides", -1))
                  ]),
                  p.value.installed ? n(K).length ? (a(), u("div", jp, [
                    (a(!0), u(Y, null, le(n(K), (F) => (a(), u("div", {
                      key: F.key
                    }, [
                      l("div", Np, [
                        b(n(w), {
                          icon: F.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        L(" " + c(F.label) + " ", 1),
                        l("span", Kp, c(F.items.length), 1)
                      ]),
                      l("div", qp, [
                        (a(!0), u(Y, null, le(F.items, (te) => (a(), u("div", {
                          key: te.id,
                          class: "d-entry"
                        }, [
                          l("div", Wp, c(te.meta && te.meta.title || n(T)(te)), 1),
                          l("div", Gp, c(te.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", Hp, "No registry entries.")) : (a(), u("div", Vp, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      l("p", Bp, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      l("div", Fp, [
                        (a(!0), u(Y, null, le(n(S).entry_kinds, (F) => (a(), u("span", {
                          key: F,
                          class: "provides-pill"
                        }, c(F), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", Up, [...$[33] || ($[33] = [
                      L("See the ", -1),
                      l("strong", null, "Readme", -1),
                      L(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                n(H).length ? (a(), u("div", Yp, [
                  (a(!0), u(Y, null, le(n(H), (F) => (a(), u("div", {
                    key: F.version,
                    class: "d-ver-row"
                  }, [
                    l("span", Xp, c(F.version), 1),
                    F.create_time ? (a(), u("span", Jp, c(n(Un)(F.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    $[34] || ($[34] = l("span", { class: "km-grow" }, null, -1)),
                    F.download_count ? (a(), u("span", Qp, [
                      b(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      L(" " + c(n(gn)(F.download_count)), 1)
                    ])) : m("", !0),
                    F.size_bytes ? (a(), u("span", ef, c(n(Jt)(F.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Zp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), nf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, of = { class: "km-first-boot-title" }, sf = {
  key: 0,
  class: "km-first-boot-msg"
}, af = { class: "km-first-boot-list" }, lf = { class: "km-first-boot-name" }, rf = { class: "km-first-boot-state" }, uf = {
  key: 0,
  class: "km-first-boot-msg"
}, df = {
  key: 1,
  class: "km-first-boot-msg"
}, cf = {
  key: 2,
  class: "km-first-boot-msg"
}, pf = {
  key: 3,
  class: "km-first-boot-msg"
}, Ho = 3e3, ff = /* @__PURE__ */ Ut({
  __name: "FirstBootStatus",
  setup(e) {
    const t = ho(jn), o = V(null);
    let s, i = !1, r = !1, f = Ho;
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
        const x = C.retryable === !1 && C.modules.length === 0;
        C.configured && C.status !== "completed" && !x ? (r = !0, f = C.status === "failed" ? Math.min(3e4, f * 2) : Ho, s = setTimeout(k, f)) : r && (r = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(k, f), f = Math.min(3e4, f * 2);
      }
    }
    return Hn(k), mo(() => {
      i = !0, s && clearTimeout(s);
    }), (C, x) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", nf, [
      l("p", of, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", sf, c(o.value.message), 1)) : m("", !0),
      l("ul", af, [
        (a(!0), u(Y, null, le(o.value.modules, (S) => (a(), u("li", {
          key: S.component,
          class: "km-first-boot-item"
        }, [
          b(n(w), {
            icon: h[S.status],
            class: ie(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          l("span", lf, c(S.component), 1),
          l("span", rf, c(v[S.status]), 1),
          S.message ? (a(), u("span", uf, c(S.message), 1)) : m("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", df, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", cf, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", pf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), mf = { class: "km" }, bf = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, hf = {
  key: 2,
  class: "km-denied"
}, vf = { class: "km-denied-box" }, gf = {
  key: 3,
  class: "km-scroll"
}, yf = {
  key: 1,
  class: "km-list"
}, kf = { class: "km-sec-bar km-sec-bar-toolbar" }, wf = { class: "km-controls" }, Sf = {
  key: 0,
  class: "km-btn-count"
}, Cf = { class: "km-hub-auth-panel" }, If = { class: "km-hub-auth-row" }, _f = {
  key: 0,
  class: "km-hub-auth-meta"
}, $f = {
  key: 1,
  class: "km-hub-auth-meta"
}, xf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, Of = { class: "km-hub-auth-org-name" }, Lf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, zf = { class: "km-hub-auth-hint" }, Af = ["href"], Mf = { class: "km-hub-auth-actions" }, Ef = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Tf = { key: 0 }, Pf = {
  key: 1,
  class: "km-msg km-msg-err"
}, Rf = {
  key: 2,
  class: "km-msg"
}, Df = {
  key: 3,
  class: "km-msg km-msg-err"
}, Vf = {
  key: 4,
  class: "km-loading km-center"
}, Bf = { key: 0 }, Ff = { class: "hub-section-head" }, Uf = { class: "feat-grid" }, Hf = ["onClick"], jf = { class: "feat-icon" }, Nf = { class: "feat-body" }, Kf = { class: "km-row-wrap" }, qf = { class: "feat-name" }, Wf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Gf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Zf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Yf = { class: "feat-org" }, Xf = {
  key: 0,
  class: "feat-desc"
}, Jf = { class: "feat-meta" }, Qf = { class: "meta-pill" }, em = { class: "meta-pill" }, tm = ["title"], nm = { class: "hub-section-head" }, om = { class: "hub-section-title" }, im = { class: "hub-section-sub" }, sm = { class: "mod-grid" }, am = ["onClick"], lm = { class: "mod-icon" }, rm = { class: "mod-body" }, um = { class: "km-row-wrap" }, dm = { class: "mod-name" }, cm = { class: "mod-version" }, pm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, fm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, mm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, bm = { class: "mod-org" }, hm = {
  key: 0,
  class: "mod-desc"
}, vm = { class: "mod-foot" }, gm = { class: "foot-stat" }, ym = {
  key: 0,
  class: "foot-stat"
}, km = ["title"], wm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, Sm = {
  key: 6,
  class: "km-empty"
}, Cm = { class: "km-muted" }, Im = { class: "km-mono" }, _m = {
  key: 7,
  class: "km-empty"
}, $m = {
  key: 8,
  class: "km-empty"
}, xm = { class: "km-muted" }, Om = { class: "km-mono" }, Lm = {
  key: 0,
  class: "km-installed"
}, zm = ["aria-expanded"], Am = { class: "km-sub" }, Mm = {
  key: 0,
  class: "km-update-count"
}, Em = {
  key: 1,
  class: "km-update-count"
}, Tm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Pm = {
  key: 1,
  class: "inst-toolbar"
}, Rm = {
  key: 2,
  class: "inst-list"
}, Dm = ["onClick"], Vm = { class: "inst-icon" }, Bm = { class: "km-grow km-min0" }, Fm = { class: "km-row-tight" }, Um = { class: "inst-name" }, Hm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, jm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Nm = {
  key: 2,
  class: "km-chip"
}, Km = ["title"], qm = { class: "inst-id" }, Wm = {
  key: 0,
  class: "km-dim"
}, Gm = {
  key: 0,
  class: "inst-update-msg"
}, Zm = { class: "inst-ver" }, Ym = { class: "inst-migs" }, Xm = { class: "inst-actions" }, Jm = ["disabled", "aria-label", "onClick"], Qm = ["disabled", "aria-label", "onClick"], eb = ["title", "aria-label"], tb = ["aria-label", "onClick"], nb = ["title", "aria-label"], ob = {
  key: 3,
  class: "km-empty inst-empty"
}, ib = { class: "km-modal-body" }, sb = { class: "km-uninstall-target" }, ab = { class: "km-mono" }, lb = { class: "km-dim" }, rb = {
  key: 0,
  class: "km-msg km-msg-err"
}, ub = {
  key: 0,
  class: "km-code"
}, db = {
  key: 1,
  class: "km-mt"
}, cb = {
  key: 1,
  class: "km-msg km-msg-info"
}, pb = {
  key: 2,
  class: "km-running"
}, fb = {
  key: 3,
  class: "km-uninstall-preview"
}, mb = {
  key: 0,
  class: "km-msg"
}, bb = {
  key: 1,
  class: "km-preview-block"
}, hb = { class: "km-mono" }, vb = { class: "km-dim" }, gb = {
  key: 2,
  class: "km-preview-block"
}, yb = { class: "km-mono" }, kb = { class: "km-dim" }, wb = {
  key: 3,
  class: "km-preview-block"
}, Sb = { class: "km-mono" }, Cb = { class: "km-dim" }, Ib = {
  key: 4,
  class: "km-ledger"
}, _b = { class: "km-ledger-step" }, $b = { class: "km-grow" }, xb = { class: "km-chip" }, Ob = {
  key: 0,
  class: "km-ledger-msg"
}, Lb = {
  key: 5,
  class: "km-running"
}, zb = { class: "km-grow km-running-label" }, Ab = { class: "km-dim" }, Mb = /* @__PURE__ */ Ut({
  __name: "modules",
  setup(e) {
    const t = Kl(), {
      LABEL: o,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: r,
      accessDenied: f,
      statusBanner: h,
      hubConnected: v,
      hubStatus: k,
      hubToken: C,
      showTokenPanel: x,
      hubConnecting: S,
      hubError: z,
      hubOrgs: M,
      hubIdentity: U,
      hubTokenStored: H,
      hubTokenExpired: N,
      hubTokenIcon: O,
      hubTokenButtonLabel: R,
      hubExpiry: T,
      saveHubToken: d,
      clearHubToken: K,
      selected: p,
      selectedModule: g,
      detailReadme: $,
      detailLoading: pe,
      detailTab: F,
      detailVersions: te,
      envVars: W,
      requirements: Z,
      detailGroups: ae,
      versionMeta: E,
      selectedCanUpdate: B,
      selectedUpdateDisabledReason: X,
      selectedCanUninstall: ne,
      selectedIsPrivate: J,
      selectedUninstallBlockedReason: se,
      entryName: he,
      entryDesc: ve,
      entryIcon: Pe,
      openDetail: qe,
      closeDetail: Ht,
      detailInstall: Tt,
      detailUpdate: Re,
      detailUninstall: jt,
      installed: ft,
      installedFilter: We,
      installedKindFilter: mt,
      installedTotal: Je,
      updateScanLoading: Qe,
      updateAllRunning: Ge,
      updateAllError: at,
      availableUpdates: $e,
      installedLoading: De,
      installedError: bt,
      installedOpen: Ve,
      catalog: Pt,
      catalogLoading: I,
      catalogError: A,
      catalogInstalledTotal: D,
      visibleCatalogInstalled: Q,
      browseFilter: oe,
      sortBy: ce,
      availableItems: fe,
      featured: Oe,
      sortedItems: et,
      visibleInstalled: xe,
      catalogItemFor: ht,
      installedAccent: vt,
      installedIcon: Be,
      installedIsRoot: ge,
      installedIsPrivate: gt,
      installedRole: yt,
      installedUsedBy: ke,
      installedCanUpdate: Fe,
      installedUpdateDisabledReason: tt,
      installedCanUninstall: sn,
      installedUninstallDisabledReason: Rt,
      installedMigrationSummary: Nt,
      updateInfoForDep: nt,
      updateStatusLabel: an,
      updateStatusIcon: Dt,
      updateStatusBusy: lt,
      scanInstalledUpdates: ln,
      updateInstalledDependency: Ue,
      updateAllAvailable: Ze,
      refreshAll: kt,
      installTarget: Ce,
      closeInstallDialog: wt,
      onInstallChanged: St,
      openUpdateDialog: rn,
      uninstallDialogOpen: ot,
      uninstallDep: Ct,
      uninstallPolicy: rt,
      uninstallRunning: Le,
      uninstallPreviewLoading: ze,
      uninstallPreview: Se,
      uninstallExecution: it,
      uninstallCode: He,
      uninstallError: It,
      uninstallRequiredBy: Kt,
      uninstallBlockedReason: Ot,
      uninstallActionBlockedReason: je,
      uninstallPhase: Ne,
      uninstallElapsedSec: Lt,
      openUninstallDialog: qt,
      previewUninstall: _t,
      executionStepLabel: Wt,
      runUninstall: zt
    } = t, Gt = V(null);
    return ($t, _) => (a(), u("div", mf, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: ie(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : m("", !0),
      n(r) ? (a(), u("div", bf, [
        b(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        _[12] || (_[12] = L(" Loading modules… ", -1))
      ])) : n(f) ? (a(), u("div", hf, [
        l("div", vf, [
          b(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          _[13] || (_[13] = l("p", { class: "km-denied-title" }, "Admins only", -1)),
          _[14] || (_[14] = l("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", gf, [
        n(p) ? (a(), me(tf, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", yf, [
          b(ff),
          l("section", null, [
            l("div", kf, [
              l("div", wf, [
                b(n(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(De) || n(I),
                  onClick: n(kt)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: n(De) || n(I) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(De) || n(I)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[15] || (_[15] = L(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                b(n(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Qe) || n(Ge) || n(De) || n(Je) === 0,
                  onClick: n(ln)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: n(Qe) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(Qe) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[16] || (_[16] = L(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                b(n(ue), {
                  size: "small",
                  disabled: n(Ge) || n(Qe) || n($e).length === 0,
                  onClick: n(Ze)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: n(Ge) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Ge) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[17] || (_[17] = L(" Update all ", -1)),
                    n($e).length ? (a(), u("span", Sf, c(n($e).length), 1)) : m("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Ke(l("input", {
                  "onUpdate:modelValue": _[0] || (_[0] = (y) => At(oe) ? oe.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [zn, n(oe)]
                ]),
                b(n(An), {
                  modelValue: n(ce),
                  "onUpdate:modelValue": _[1] || (_[1] = (y) => At(ce) ? ce.value = y : null),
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
                l("div", {
                  ref_key: "anchorEl",
                  ref: Gt,
                  class: "km-hub-auth"
                }, [
                  b(n(ue), {
                    size: "small",
                    severity: n(v) ? "secondary" : n(N) ? "warn" : void 0,
                    outlined: n(v) || n(N),
                    disabled: n(S),
                    onClick: _[2] || (_[2] = (y) => x.value = !n(x))
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: n(O),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      L(" " + c(n(R)) + " ", 1),
                      b(n(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  b(mi, {
                    open: n(x),
                    "onUpdate:open": _[5] || (_[5] = (y) => At(x) ? x.value = y : null),
                    anchor: Gt.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      l("div", Cf, [
                        _[21] || (_[21] = l("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(H) ? (a(), u("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(N) && "is-expired"])
                        }, [
                          l("div", If, [
                            b(n(w), {
                              icon: n(N) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ie(["km-i-sm", n(N) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            l("span", null, [
                              L(c(n(N) ? "Token expired" : "Token active"), 1),
                              n(U) ? (a(), u(Y, { key: 0 }, [
                                _[18] || (_[18] = L(" — ", -1)),
                                l("strong", null, c(n(U)), 1)
                              ], 64)) : m("", !0)
                            ])
                          ]),
                          n(k)?.registry ? (a(), u("div", _f, c(n(k).registry), 1)) : m("", !0),
                          n(T) ? (a(), u("div", $f, "Expires " + c(n(T)), 1)) : m("", !0),
                          n(M).length ? (a(), u("div", xf, [
                            _[19] || (_[19] = l("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Y, null, le(n(M), (y) => (a(), u("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              b(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              l("span", Of, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", Lf, c(y.role), 1)) : m("", !0)
                            ]))), 128))
                          ])) : m("", !0)
                        ], 2)) : m("", !0),
                        l("p", zf, [
                          L(c(n(H) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(H) ? (a(), u(Y, { key: 0 }, [
                            L("create a new one")
                          ], 64)) : m("", !0),
                          l("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(H) ? "↗" : "Create one →"), 9, Af)
                        ]),
                        Ke(l("input", {
                          "onUpdate:modelValue": _[3] || (_[3] = (y) => At(C) ? C.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: _[4] || (_[4] = ji(
                            //@ts-ignore
                            (...y) => n(d) && n(d)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [zn, n(C)]
                        ]),
                        l("div", Mf, [
                          b(n(ue), {
                            size: "small",
                            disabled: n(S),
                            onClick: n(d)
                          }, {
                            default: ee(() => [
                              b(n(w), {
                                icon: n(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ie(["km-i", n(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              L(" " + c(n(S) ? "Saving…" : n(H) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(H) ? (a(), me(n(ue), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(K)
                          }, {
                            default: ee(() => [
                              b(n(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              _[20] || (_[20] = L(" Clear ", -1))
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
            n(at) ? (a(), u("div", Ef, [
              L(c(n(at).message) + " ", 1),
              n(at).code ? (a(), u("code", Tf, "(" + c(n(at).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            n(z) ? (a(), u("div", Pf, c(n(z)), 1)) : m("", !0),
            !n(v) && n(N) ? (a(), u("div", Rf, "Your Wippy Hub token is expired.")) : m("", !0),
            n(A) ? (a(), u("div", Df, c(n(A)), 1)) : m("", !0),
            n(I) || n(De) ? (a(), u("div", Vf, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              _[22] || (_[22] = L(" Loading modules… ", -1))
            ])) : n(fe).length > 0 ? (a(), u(Y, { key: 5 }, [
              n(Oe).length ? (a(), u("div", Bf, [
                l("div", Ff, [
                  b(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  _[23] || (_[23] = l("span", { class: "hub-section-title" }, "Most popular", -1)),
                  _[24] || (_[24] = l("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                l("div", Uf, [
                  (a(!0), u(Y, null, le(n(Oe), (y) => (a(), u("button", {
                    key: "f" + n(Bn)(y),
                    class: "feat-card",
                    style: Ft({ "--accent": n(vn)(y) }),
                    onClick: (Ye) => n(qe)(y)
                  }, [
                    _[26] || (_[26] = l("span", { class: "feat-strip" }, null, -1)),
                    l("span", jf, [
                      b(n(w), {
                        icon: n(nn)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    l("span", Nf, [
                      l("span", Kf, [
                        l("span", qf, c(n(tn)(y)), 1),
                        n(fn)(y) ? (a(), u("span", Wf, "app")) : m("", !0),
                        n(hn)(y) ? (a(), u("span", Gf, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          _[25] || (_[25] = L(" private", -1))
                        ])) : m("", !0),
                        y.deprecated ? (a(), u("span", Zf, "deprecated")) : m("", !0)
                      ]),
                      l("span", Yf, c(n(Pn)(y)), 1),
                      y.description ? (a(), u("span", Xf, c(y.description), 1)) : m("", !0),
                      l("span", Jf, [
                        l("span", Qf, [
                          b(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(y.latest_version || "?"), 1)
                        ]),
                        l("span", em, [
                          b(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(gn)(y.total_downloads)), 1)
                        ]),
                        y.license ? (a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: y.license
                        }, [
                          b(n(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(Fn)(y.license)), 1)
                        ], 8, tm)) : m("", !0)
                      ])
                    ])
                  ], 12, Hf))), 128))
                ])
              ])) : m("", !0),
              l("div", {
                class: ie(n(Oe).length ? "km-mt-sm" : "")
              }, [
                l("div", nm, [
                  b(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  l("span", om, c(n(Oe).length ? "All modules" : "Available"), 1),
                  l("span", im, c(n(fe).length) + " available", 1)
                ]),
                l("div", sm, [
                  (a(!0), u(Y, null, le(n(et), (y) => (a(), u("button", {
                    key: n(Bn)(y),
                    class: "mod-card",
                    style: Ft({ "--accent": n(vn)(y) }),
                    onClick: (Ye) => n(qe)(y)
                  }, [
                    l("span", lm, [
                      b(n(w), {
                        icon: n(nn)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    l("span", rm, [
                      l("span", um, [
                        l("span", dm, c(n(tn)(y)), 1),
                        l("span", cm, c(y.latest_version || "—"), 1),
                        n(fn)(y) ? (a(), u("span", pm, "app")) : m("", !0),
                        n(hn)(y) ? (a(), u("span", fm, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          _[27] || (_[27] = L(" private", -1))
                        ])) : m("", !0),
                        y.deprecated ? (a(), u("span", mm, "deprecated")) : m("", !0)
                      ]),
                      l("span", bm, c(n(Pn)(y)), 1),
                      y.description ? (a(), u("span", hm, c(y.description), 1)) : m("", !0),
                      l("span", vm, [
                        l("span", gm, [
                          b(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(gn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", ym, [
                          b(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(y.favorites_count), 1)
                        ])) : m("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(n(Fn)(y.license)), 9, km)) : m("", !0),
                        y.update_time ? (a(), u("span", wm, c(n(Un)(y.update_time, { maxUnit: "year" })), 1)) : m("", !0)
                      ])
                    ])
                  ], 12, am))), 128))
                ])
              ], 2)
            ], 64)) : !n(A) && n(Pt).length === 0 ? (a(), u("div", Sm, [
              b(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              l("p", Cm, [
                _[28] || (_[28] = L(" No modules tagged ", -1)),
                l("code", Im, c(n(o)), 1),
                _[29] || (_[29] = L(" are published yet. ", -1))
              ])
            ])) : !n(A) && n(oe) ? (a(), u("div", _m, [..._[30] || (_[30] = [
              l("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(A) ? m("", !0) : (a(), u("div", $m, [
              b(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              l("p", xm, [
                _[31] || (_[31] = L(" All ", -1)),
                l("code", Om, c(n(o)), 1),
                _[32] || (_[32] = L(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(ft).length > 0 || n(bt) ? (a(), u("section", Lm, [
            l("button", {
              class: "km-collapse-head",
              "aria-expanded": n(Ve),
              onClick: _[6] || (_[6] = (y) => Ve.value = !n(Ve))
            }, [
              b(n(w), {
                icon: n(Ve) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              _[33] || (_[33] = l("span", { class: "km-h2" }, "Installed", -1)),
              l("span", Am, [
                L(c(n(xe).length), 1),
                n(xe).length !== n(Je) ? (a(), u(Y, { key: 0 }, [
                  L(" of " + c(n(Je)), 1)
                ], 64)) : m("", !0),
                L(" module" + c(n(xe).length === 1 ? "" : "s"), 1)
              ]),
              n(D) > 0 && n(D) !== n(Je) ? (a(), u("span", Mm, c(n(Q)) + " of " + c(n(D)) + " hub module" + c(n(D) === 1 ? "" : "s"), 1)) : m("", !0),
              n($e).length ? (a(), u("span", Em, c(n($e).length) + " update" + c(n($e).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, zm),
            n(Ve) ? (a(), u(Y, { key: 0 }, [
              n(bt) ? (a(), u("div", Tm, c(n(bt)), 1)) : m("", !0),
              n(ft).length > 0 ? (a(), u("div", Pm, [
                Ke(l("input", {
                  "onUpdate:modelValue": _[7] || (_[7] = (y) => At(We) ? We.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [zn, n(We)]
                ]),
                b(n(An), {
                  modelValue: n(mt),
                  "onUpdate:modelValue": _[8] || (_[8] = (y) => At(mt) ? mt.value = y : null),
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
              n(xe).length > 0 ? (a(), u("div", Rm, [
                (a(!0), u(Y, null, le(n(xe), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Ft({ "--accent": n(vt)(y) }),
                  onClick: (Ye) => n(qe)(y)
                }, [
                  _[35] || (_[35] = l("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  l("div", Vm, [
                    b(n(w), {
                      icon: n(Be)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Bm, [
                    l("div", Fm, [
                      l("span", Um, c(y.component), 1),
                      n(fn)(n(ht)(y.component)) ? (a(), u("span", Hm, "app")) : m("", !0),
                      l("span", {
                        class: ie(n(ge)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(yt)(y)), 3),
                      n(gt)(y) ? (a(), u("span", jm, [
                        b(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        _[34] || (_[34] = L(" private", -1))
                      ])) : m("", !0),
                      y.source ? (a(), u("span", Nm, c(y.source), 1)) : m("", !0),
                      n(nt)(y) && n(nt)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ie(["inst-update", n(nt)(y)?.status]),
                        title: n(nt)(y)?.message || ""
                      }, [
                        b(n(w), {
                          icon: n(Dt)(y),
                          class: ie(["km-i-xs", n(lt)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        L(" " + c(n(an)(y)), 1)
                      ], 10, Km)) : m("", !0)
                    ]),
                    l("div", qm, [
                      L(c(y.id) + " ", 1),
                      n(ke)(y) ? (a(), u("span", Wm, " · " + c(n(ke)(y)), 1)) : m("", !0)
                    ]),
                    n(nt)(y)?.message ? (a(), u("div", Gm, c(n(nt)(y)?.message), 1)) : m("", !0)
                  ]),
                  l("span", Zm, c(n(ct)(y)), 1),
                  l("span", Ym, c(n(Nt)(y)), 1),
                  l("div", Xm, [
                    n(nt)(y)?.status === "available" || n(lt)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: n(lt)(y) || n(Ge),
                      "aria-label": `Update ${y.component}`,
                      onClick: Ln((Ye) => n(Ue)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: n(Dt)(y),
                        class: ie(["km-i", n(lt)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Jm)) : n(Fe)(y) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Ge),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: Ln((Ye) => n(rn)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Qm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(tt)(y),
                      "aria-label": `Cannot update ${y.component}: ${n(tt)(y)}`
                    }, [
                      b(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, eb)),
                    n(sn)(y) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: Ln((Ye) => n(qt)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, tb)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Rt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${n(Rt)(y)}`
                    }, [
                      b(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, nb))
                  ]),
                  b(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Dm))), 128))
              ])) : n(ft).length > 0 ? (a(), u("div", ob, [
                b(n(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                _[36] || (_[36] = l("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      n(Ce) ? (a(), me(kc, {
        key: 4,
        open: !0,
        mode: n(Ce).mode,
        component: n(Ce).component,
        version: n(Ce).version,
        "current-id": n(Ce).currentId,
        "catalog-item": n(Ce).catalogItem,
        "installed-dep": n(Ce).installedDep,
        onClose: n(wt),
        onChanged: n(St)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      b(n(oi), {
        visible: n(ot),
        "onUpdate:visible": _[11] || (_[11] = (y) => At(ot) ? ot.value = y : null),
        modal: "",
        closable: !n(Le),
        "dismissable-mask": !n(Le),
        "close-on-escape": !n(Le),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [..._[37] || (_[37] = [
          l("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          b(n(ue), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(Le),
            onClick: _[10] || (_[10] = (y) => ot.value = !1)
          }, {
            default: ee(() => [..._[50] || (_[50] = [
              L("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          b(n(ue), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(Le) || n(ze),
            onClick: n(_t)
          }, {
            default: ee(() => [
              b(n(w), {
                icon: n(ze) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(ze) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              _[51] || (_[51] = L(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          b(n(ue), {
            size: "small",
            severity: "danger",
            disabled: !!n(je),
            title: n(je) || void 0,
            onClick: n(zt)
          }, {
            default: ee(() => [
              b(n(w), {
                icon: n(Le) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(Le) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              _[52] || (_[52] = L(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          l("div", ib, [
            l("p", sb, [
              _[38] || (_[38] = L(" Uninstall ", -1)),
              l("code", ab, c(n(Ct)?.component), 1),
              l("span", lb, "(" + c(n(Ct)?.id) + ")", 1)
            ]),
            l("div", null, [
              _[39] || (_[39] = l("label", { class: "km-label" }, "Migration policy", -1)),
              b(n(An), {
                modelValue: n(rt),
                "onUpdate:modelValue": _[9] || (_[9] = (y) => At(rt) ? rt.value = y : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              _[40] || (_[40] = l("p", { class: "km-req-desc" }, [
                L("Default "),
                l("code", { class: "km-mono" }, "block"),
                L(". Choose "),
                l("code", { class: "km-mono" }, "down"),
                L(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(It) ? (a(), u("div", rb, [
              n(He) ? (a(), u("span", ub, c(n(He)), 1)) : m("", !0),
              L(c(n(It)) + " ", 1),
              n(Kt).length ? (a(), u("div", db, "required by: " + c(n(Kt).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            n(Ot) ? (a(), u("div", cb, [
              _[41] || (_[41] = l("strong", null, "Uninstall blocked:", -1)),
              L(" " + c(n(Ot)), 1)
            ])) : m("", !0),
            n(ze) ? (a(), u("div", pb, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              _[42] || (_[42] = l("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(Se) ? (a(), u("div", fb, [
              n(Se).warnings?.length ? (a(), u("div", mb, [
                (a(!0), u(Y, null, le(n(Se).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : m("", !0),
              n(Se).removed?.length ? (a(), u("div", bb, [
                _[44] || (_[44] = l("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Y, null, le(n(Se).removed, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  b(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  l("span", hb, c(y.name || y.component), 1),
                  _[43] || (_[43] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", vb, c(y.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Se).kept?.length ? (a(), u("div", gb, [
                _[46] || (_[46] = l("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Y, null, le(n(Se).kept, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  b(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  l("span", yb, c(y.name || y.component), 1),
                  _[45] || (_[45] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", kb, c(y.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Se).kept_under_uncertainty?.length ? (a(), u("div", wb, [
                _[48] || (_[48] = l("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Y, null, le(n(Se).kept_under_uncertainty, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  b(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  l("span", Sb, c(y.name || y.component), 1),
                  _[47] || (_[47] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", Cb, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            n(it).length ? (a(), u("div", Ib, [
              _[49] || (_[49] = l("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, le(n(it), (y, Ye) => (a(), u("div", {
                key: `${y.step}-${Ye}`,
                class: ie(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                l("span", _b, c(Ye + 1), 1),
                l("span", $b, c(n(Wt)(y)), 1),
                l("span", xb, c(y.status), 1),
                y.message ? (a(), u("span", Ob, c(y.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            n(Le) ? (a(), u("div", Lb, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              l("span", zb, c(n(Ne)), 1),
              l("span", Ab, c(n(Lt)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Bb = {
  rootComponent: Mb,
  plugins: [Vi]
};
export {
  Bb as mountConfig
};
//# sourceMappingURL=lazy-mount-CA-8OiNW.js.map
