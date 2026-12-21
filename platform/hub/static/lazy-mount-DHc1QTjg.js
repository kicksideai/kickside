import { s as ht, B as dt, a as Go, b as Kt, c as Zt, f as ot, R as mo, L as Zo, d as Te, v as Nt, e as $i, U as xi, I as So, g as Oi, r as Yo, h as Li, i as Xo, j as Jo, C as zi, k as Ai, S as Qo, _ as Ei, x as Wt, m as Mi, z as ei, n as zn, o as nn, T as on, F as Ti, M as Co, p as Pi, q as Ri, Y as Di, t as Vi, u as Bi, D as Fi, O as Hi, $ as Ui, J as ji, w as jt, y as Ni, P as Ki } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as Z, createElementVNode as u, renderSlot as ce, createTextVNode as $, toDisplayString as c, resolveComponent as Oe, resolveDirective as bo, withDirectives as ve, createBlock as le, resolveDynamicComponent as rn, withCtx as ee, createCommentVNode as m, normalizeClass as ne, computed as K, createVNode as h, Transition as ti, Fragment as X, renderList as pe, normalizeProps as qi, createSlots as ni, withModifiers as Tt, defineComponent as qe, unref as o, ref as D, watch as Ue, nextTick as Pt, onMounted as yn, onBeforeUnmount as Vn, normalizeStyle as Rt, onUnmounted as vo, useId as Wi, vModelText as oi, vShow as sn, vModelCheckbox as Gi, withKeys as Zi, isRef as vt } from "vue";
import { Icon as I } from "@iconify/vue";
import { s as Yi, m as An, r as it, a as ho, b as un, c as En, K as st, e as Pe, d as Qn, f as Xi, p as Mn, g as Gt, i as Tn, h as Io, j as _o, k as Ji, l as Pn, n as Qi, o as es, q as ts, t as ns, u as os, v as ii, w as dn, x as Bn, y as go, z as is, A as _n, B as be, C as ss, D as as, E as ls, F as rs, G as us, H as Fn, I as Rn, J as yo, L as qt } from "./requiredSetup-QpdBD0J6.js";
import { api as Hn, loadByTagName as si, host as ai, on as ds } from "@wippy-fe/proxy";
var Un = {
  name: "SpinnerIcon",
  extends: ht
};
function cs(e) {
  return bs(e) || ms(e) || fs(e) || ps();
}
function ps() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fs(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function ms(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function bs(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function vs(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), cs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Un.render = vs;
var hs = `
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
`, gs = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Kt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Go(n.value) && !s.$slots.default,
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
}, ys = dt.extend({
  name: "badge",
  style: hs,
  classes: gs
}), ks = {
  name: "BaseBadge",
  extends: Zt,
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
  style: ys,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function cn(e) {
  "@babel/helpers - typeof";
  return cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, cn(e);
}
function $o(e, t, n) {
  return (t = ws(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ws(e) {
  var t = Ss(e, "string");
  return cn(t) == "symbol" ? t : t + "";
}
function Ss(e, t) {
  if (cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var li = {
  name: "Badge",
  extends: ks,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ot($o($o({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Cs = ["data-p"];
function Is(e, t, n, s, i, l) {
  return a(), r("span", Z({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [ce(e.$slots, "default", {}, function() {
    return [$(c(e.value), 1)];
  })], 16, Cs);
}
li.render = Is;
var _s = `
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
function pn(e) {
  "@babel/helpers - typeof";
  return pn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, pn(e);
}
function nt(e, t, n) {
  return (t = $s(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function $s(e) {
  var t = xs(e, "string");
  return pn(t) == "symbol" ? t : t + "";
}
function xs(e, t) {
  if (pn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (pn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Os = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", nt(nt(nt(nt(nt(nt(nt(nt(nt({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", nt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Ls = dt.extend({
  name: "button",
  style: _s,
  classes: Os
}), zs = {
  name: "BaseButton",
  extends: Zt,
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
  style: Ls,
  provide: function() {
    return {
      $pcButton: this,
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
function Be(e, t, n) {
  return (t = As(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function As(e) {
  var t = Es(e, "string");
  return fn(t) == "symbol" ? t : t + "";
}
function Es(e, t) {
  if (fn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (fn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var de = {
  name: "Button",
  extends: zs,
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
      return Go(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return ot(Be(Be(Be(Be(Be(Be(Be(Be(Be(Be({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return ot(Be(Be({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return ot(Be(Be({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Un,
    Badge: li
  },
  directives: {
    ripple: mo
  }
}, Ms = ["data-p"], Ts = ["data-p"];
function Ps(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), b = Oe("Badge"), v = bo("ripple");
  return e.asChild ? ce(e.$slots, "default", {
    key: 1,
    class: ne(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : ve((a(), le(rn(e.as), Z({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [ce(e.$slots, "default", {}, function() {
        return [e.loading ? ce(e.$slots, "loadingicon", Z({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", Z({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), le(f, Z({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ce(e.$slots, "icon", Z({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", Z({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Ms)) : m("", !0)];
        }), e.label ? (a(), r("span", Z({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Ts)) : m("", !0), e.badge ? (a(), le(b, {
          key: 3,
          value: e.badge,
          class: ne(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
de.render = Ps;
var ko = {
  name: "TimesIcon",
  extends: ht
};
function Rs(e) {
  return Fs(e) || Bs(e) || Vs(e) || Ds();
}
function Ds() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Vs(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function Bs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Fs(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Hs(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Rs(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ko.render = Hs;
var ri = {
  name: "WindowMaximizeIcon",
  extends: ht
};
function Us(e) {
  return qs(e) || Ks(e) || Ns(e) || js();
}
function js() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ns(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function Ks(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qs(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ws(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Us(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ri.render = Ws;
var ui = {
  name: "WindowMinimizeIcon",
  extends: ht
};
function Gs(e) {
  return Js(e) || Xs(e) || Ys(e) || Zs();
}
function Zs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ys(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function Xs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Js(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Qs(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Gs(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = Qs;
var ea = dt.extend({
  name: "focustrap-directive"
}), ta = $i.extend({
  style: ea
});
function mn(e) {
  "@babel/helpers - typeof";
  return mn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mn(e);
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
      na(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function na(e, t, n) {
  return (t = oa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function oa(e) {
  var t = ia(e, "string");
  return mn(t) == "symbol" ? t : t + "";
}
function ia(e, t) {
  if (mn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (mn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var sa = ta.extend("focustrap", {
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
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(b) {
        b.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var g = function(x) {
              var C = So(x) ? So(x, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? x : Nt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Nt(x);
              return Kt(C) ? C : x.nextSibling && g(x.nextSibling);
            };
            Te(g(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(b) {
        return l && l(b);
      }, t.$_pfocustrap_focusoutlistener = function(b) {
        return f && f(b);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Oo(Oo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, v = s.autoFocus, g = v === void 0 ? !1 : v, S = Nt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      g && !S && (S = Nt(t, this.getComputedSelector(b))), Te(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Nt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Te(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Zo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Te(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, v = b === void 0 ? "" : b, g = i.lastFocusableSelector, S = g === void 0 ? "" : g, x = function(E) {
        return xi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: E?.bind(s)
        });
      }, C = x(this.onFirstHiddenElementFocus), k = x(this.onLastHiddenElementFocus);
      C.$_pfocustrap_lasthiddenfocusableelement = k, C.$_pfocustrap_focusableselector = v, C.setAttribute("data-pc-section", "firstfocusableelement"), k.$_pfocustrap_firsthiddenfocusableelement = C, k.$_pfocustrap_focusableselector = S, k.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(C), t.append(k);
    }
  }
});
function Lo() {
  Li({
    variableName: Yo("scrollbar.width").name
  });
}
function zo() {
  Oi({
    variableName: Yo("scrollbar.width").name
  });
}
var aa = `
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
`, la = {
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
}, ra = {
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
}, ua = dt.extend({
  name: "dialog",
  style: aa,
  classes: ra,
  inlineStyles: la
}), da = {
  name: "BaseDialog",
  extends: Zt,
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
  style: ua,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, di = {
  name: "Dialog",
  extends: da,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Wt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Wt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Mi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Te(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Wt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Te(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Lo() : zo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Lo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && zo();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Ei(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Qo(document.body, {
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
          var s = Jo(t.container), i = zi(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), v = b.left + l, g = b.top + f, S = Ai(), x = getComputedStyle(t.container), C = parseFloat(x.marginLeft), k = parseFloat(x.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = v - C + "px"), g >= t.minY && g + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = g - k + "px")) : (t.lastPageX = n.pageX, t.container.style.left = v - C + "px", t.lastPageY = n.pageY, t.container.style.top = g - k + "px");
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
      return ot({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: mo,
    focustrap: sa
  },
  components: {
    Button: de,
    Portal: Xo,
    WindowMinimizeIcon: ui,
    WindowMaximizeIcon: ri,
    TimesIcon: ko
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
function Eo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ao(Object(n), !0).forEach(function(s) {
      ca(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ao(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ca(e, t, n) {
  return (t = pa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function pa(e) {
  var t = fa(e, "string");
  return bn(t) == "symbol" ? t : t + "";
}
function fa(e, t) {
  if (bn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (bn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ma = ["data-p"], ba = ["aria-labelledby", "aria-modal", "data-p"], va = ["id"], ha = ["data-p"];
function ga(e, t, n, s, i, l) {
  var f = Oe("Button"), b = Oe("Portal"), v = bo("focustrap");
  return a(), le(b, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [i.containerVisible ? (a(), r("div", Z({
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
      }, e.ptm("mask")), [h(ti, Z({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? ve((a(), r("div", Z({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? ce(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(S) {
              return l.maximize(S);
            },
            initDragCallback: l.initDrag
          }) : (a(), r(X, {
            key: 1
          }, [e.showHeader ? (a(), r("div", Z({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [ce(e.$slots, "header", {
            class: ne(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", Z({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, va)) : m("", !0)];
          }), u("div", Z({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ce(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return l.maximize(S);
            }
          }, function() {
            return [h(f, Z({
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
              icon: ee(function(g) {
                return [ce(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), le(rn(l.maximizeIconComponent), Z({
                    class: [g.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? ce(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [h(f, Z({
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
              icon: ee(function(g) {
                return [ce(e.$slots, "closeicon", {}, function() {
                  return [(a(), le(rn(e.closeIcon ? "span" : "TimesIcon"), Z({
                    class: [e.closeIcon, g.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : m("", !0)], 16)], 16)) : m("", !0), u("div", Z({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Eo(Eo({}, e.contentProps), e.ptm("content"))), [ce(e.$slots, "default")], 16, ha), e.footer || e.$slots.footer ? (a(), r("div", Z({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ce(e.$slots, "footer", {}, function() {
            return [$(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, ba)), [[v, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ma)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
di.render = ga;
var ci = {
  name: "BlankIcon",
  extends: ht
};
function ya(e) {
  return Ca(e) || Sa(e) || wa(e) || ka();
}
function ka() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wa(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function Sa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ca(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ia(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ya(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ci.render = Ia;
var pi = {
  name: "CheckIcon",
  extends: ht
};
function _a(e) {
  return La(e) || Oa(e) || xa(e) || $a();
}
function $a() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xa(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function Oa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function La(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function za(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), _a(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
pi.render = za;
var fi = {
  name: "ChevronDownIcon",
  extends: ht
};
function Aa(e) {
  return Pa(e) || Ta(e) || Ma(e) || Ea();
}
function Ea() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ma(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function Ta(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Pa(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ra(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Aa(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
fi.render = Ra;
var mi = {
  name: "SearchIcon",
  extends: ht
};
function Da(e) {
  return Ha(e) || Fa(e) || Ba(e) || Va();
}
function Va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ba(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function Fa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ha(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ua(e, t, n, s, i, l) {
  return a(), r("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Da(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mi.render = Ua;
var ja = `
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
`, Na = {
  root: "p-iconfield"
}, Ka = dt.extend({
  name: "iconfield",
  style: ja,
  classes: Na
}), qa = {
  name: "BaseIconField",
  extends: Zt,
  style: Ka,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, bi = {
  name: "IconField",
  extends: qa,
  inheritAttrs: !1
};
function Wa(e, t, n, s, i, l) {
  return a(), r("div", Z({
    class: e.cx("root")
  }, e.ptmi("root")), [ce(e.$slots, "default")], 16);
}
bi.render = Wa;
var Ga = {
  root: "p-inputicon"
}, Za = dt.extend({
  name: "inputicon",
  classes: Ga
}), Ya = {
  name: "BaseInputIcon",
  extends: Zt,
  style: Za,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, vi = {
  name: "InputIcon",
  extends: Ya,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Xa(e, t, n, s, i, l) {
  return a(), r("span", Z({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ce(e.$slots, "default")], 16);
}
vi.render = Xa;
var hi = {
  name: "BaseInput",
  extends: Yi,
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
}, Ja = `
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
`, Qa = {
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
}, el = dt.extend({
  name: "inputtext",
  style: Ja,
  classes: Qa
}), tl = {
  name: "BaseInputText",
  extends: hi,
  style: el,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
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
function nl(e, t, n) {
  return (t = ol(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ol(e) {
  var t = il(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function il(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var gi = {
  name: "InputText",
  extends: tl,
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
      return ot(nl({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, sl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function al(e, t, n, s, i, l) {
  return a(), r("input", Z({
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
  }, l.attrs), null, 16, sl);
}
gi.render = al;
var ll = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, rl = `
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
`, Mo = dt.extend({
  name: "virtualscroller",
  css: rl,
  style: ll
}), ul = {
  name: "BaseVirtualScroller",
  extends: Zt,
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
  style: Mo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Mo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function hn(e) {
  "@babel/helpers - typeof";
  return hn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, hn(e);
}
function To(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function an(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? To(Object(n), !0).forEach(function(s) {
      yi(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : To(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function yi(e, t, n) {
  return (t = dl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function dl(e) {
  var t = cl(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function cl(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ki = {
  name: "VirtualScroller",
  extends: ul,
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
      zn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = nn(this.element), this.defaultHeight = on(this.element), this.defaultContentWidth = nn(this.content), this.defaultContentHeight = on(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, v = this.element, g = v.scrollTop, S = g === void 0 ? 0 : g, x = v.scrollLeft, C = x === void 0 ? 0 : x, k = this.calculateNumItems(), w = k.numToleratedItems, E = this.getContentPosition(), j = this.itemSize, q = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 ? arguments[1] : void 0;
          return y <= O ? 0 : y;
        }, A = function(y, O, me) {
          return y * O + me;
        }, R = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: y,
            top: O,
            behavior: s
          });
        }, z = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, V = !1;
        i ? (z = {
          rows: q(t[0], w[0]),
          cols: q(t[1], w[1])
        }, R(A(z.cols, j[1], E.left), A(z.rows, j[0], E.top)), V = this.lastScrollPos.top !== S || this.lastScrollPos.left !== C, d = z.rows !== b.rows || z.cols !== b.cols) : (z = q(t, w), l ? R(A(z, j, E.left), S) : R(C, A(z, j, E.top)), V = this.lastScrollPos !== (l ? C : S), d = z !== b), this.isRangeChanged = d, V && (this.first = z);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(j) {
          return j > -1;
        }) : t > -1;
        if (b) {
          var v = this.getRenderedRange(), g = v.first, S = v.viewport, x = function() {
            var q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: q,
              top: A,
              behavior: i
            });
          }, C = n === "to-start", k = n === "to-end";
          if (C) {
            if (l)
              S.first.rows - g.rows > t[0] ? x(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - g.cols > t[1] && x((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - g > t) {
              var w = (S.first - 1) * this.itemSize;
              f ? x(w, 0) : x(0, w);
            }
          } else if (k) {
            if (l)
              S.last.rows - g.rows <= t[0] + 1 ? x(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - g.cols <= t[1] + 1 && x((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - g <= t + 1) {
              var E = (S.first + 1) * this.itemSize;
              f ? x(E, 0) : x(0, E);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(x, C) {
        return Math.floor(x / (C || x));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, b = f.scrollTop, v = f.scrollLeft;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, b = function(C, k) {
        return Math.ceil(C / (k || C));
      }, v = function(C) {
        return Math.ceil(C / 2);
      }, g = t ? {
        rows: b(f, s[0]),
        cols: b(l, s[1])
      } : b(n ? l : f, s), S = this.d_numToleratedItems || (t ? [v(g.rows), v(g.cols)] : v(g));
      return {
        numItemsInViewport: g,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(S, x, C) {
        var k = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + x + (S < C ? 2 : 3) * C, k);
      }, v = n ? {
        rows: b(s.rows, l.rows, f[0]),
        cols: b(s.cols, l.cols, f[1], !0)
      } : b(s, l, f);
      this.last = v, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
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
          var l = [nn(t.element), on(t.element)], f = l[0], b = l[1];
          (n || s) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = b < t.defaultHeight ? b + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), b = function(g, S) {
          return t.element.style[g] = S;
        };
        n || s ? (b("height", f), b("width", l)) : b("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(v, g, S) {
          var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = an(an({}, t.spacerStyle), yi({}, "".concat(v), (g || []).length * S + x + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, x) {
          return S * x;
        }, b = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = an(an({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(x, "px, 0)")
          });
        };
        if (s)
          b(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var v = f(l, this.itemSize);
          i ? b(v, 0) : b(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(N, ue) {
        return N ? N > ue ? N - ue : N : 0;
      }, v = function(N, ue) {
        return Math.floor(N / (ue || N));
      }, g = function(N, ue, G, H, se, M) {
        return N <= se ? se : M ? G - H - se : ue + se - 1;
      }, S = function(N, ue, G, H, se, M, F, J) {
        if (N <= M) return 0;
        var Y = Math.max(0, F ? N < ue ? G : N - M : N > ue ? G : N - 2 * M), te = n.getLast(Y, J);
        return Y > te ? te - se : Y;
      }, x = function(N, ue, G, H, se, M) {
        var F = ue + H + 2 * se;
        return N >= se && (F += se + 1), n.getLast(F, M);
      }, C = b(s.scrollTop, f.top), k = b(s.scrollLeft, f.left), w = i ? {
        rows: 0,
        cols: 0
      } : 0, E = this.last, j = !1, q = this.lastScrollPos;
      if (i) {
        var A = this.lastScrollPos.top <= C, R = this.lastScrollPos.left <= k;
        if (!this.appendOnly || this.appendOnly && (A || R)) {
          var z = {
            rows: v(C, this.itemSize[0]),
            cols: v(k, this.itemSize[1])
          }, d = {
            rows: g(z.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: g(z.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R)
          };
          w = {
            rows: S(z.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: S(z.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R, !0)
          }, E = {
            rows: x(z.rows, w.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: x(z.cols, w.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, j = w.rows !== this.first.rows || E.rows !== this.last.rows || w.cols !== this.first.cols || E.cols !== this.last.cols || this.isRangeChanged, q = {
            top: C,
            left: k
          };
        }
      } else {
        var V = l ? k : C, p = this.lastScrollPos <= V;
        if (!this.appendOnly || this.appendOnly && p) {
          var y = v(V, this.itemSize), O = g(y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          w = S(y, O, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), E = x(y, w, this.last, this.numItemsInViewport, this.d_numToleratedItems), j = w !== this.first || E !== this.last || this.isRangeChanged, q = V;
        }
      }
      return {
        first: w,
        last: E,
        isRangeChanged: j,
        scrollPos: q
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, l = n.isRangeChanged, f = n.scrollPos;
      if (l) {
        var b = {
          first: s,
          last: i
        };
        if (this.setContentPosition(b), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", b), this.lazy && this.isPageChanged(s)) {
          var v, g, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((g = this.items) === null || g === void 0 ? void 0 : g.length) || 0)
          }, x = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          x && this.$emit("lazy-load", S), this.lazyLoadState = S;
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
        if (zn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [nn(t.element), on(t.element)], f = l[0], b = l[1], v = f !== t.defaultWidth, g = b !== t.defaultHeight, S = n ? v || g : i ? v : s ? g : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = nn(t.content), t.defaultContentHeight = on(t.content), t.init());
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
      return an({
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
      this.content = t || this.content || ei(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Un
  }
}, pl = ["tabindex"];
function fl(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon");
  return e.disabled ? (a(), r(X, {
    key: 1
  }, [ce(e.$slots, "default"), ce(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), r("div", Z({
    key: 0,
    ref: l.elementRef,
    class: l.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return l.onScroll && l.onScroll.apply(l, arguments);
    })
  }, e.ptmi("root")), [ce(e.$slots, "content", {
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
    return [u("div", Z({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), r(X, null, pe(l.loadedItems, function(b, v) {
      return ce(e.$slots, "item", {
        key: v,
        item: b,
        options: l.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", Z({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", Z({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(X, {
    key: 0
  }, pe(i.loaderArr, function(b, v) {
    return ce(e.$slots, "loader", {
      key: v,
      options: l.getLoaderOptions(v, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), ce(e.$slots, "loadingicon", {}, function() {
    return [h(f, Z({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, pl));
}
ki.render = fl;
var ml = `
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
`, bl = {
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
}, vl = dt.extend({
  name: "select",
  style: ml,
  classes: bl
}), hl = {
  name: "BaseSelect",
  extends: hi,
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
  style: vl,
  provide: function() {
    return {
      $pcSelect: this,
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
function gl(e) {
  return Sl(e) || wl(e) || kl(e) || yl();
}
function yl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function kl(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function wl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Sl(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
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
function Ro(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Po(Object(n), !0).forEach(function(s) {
      Mt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Po(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Mt(e, t, n) {
  return (t = Cl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Cl(e) {
  var t = Il(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function Il(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xn = {
  name: "Select",
  extends: hl,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Wt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? jt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? jt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? jt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? jt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return jt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return jt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Te(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Te(n.$refs.focusInput);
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
      if (Ui())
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
          !s && ji(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && Te(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Kt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Nt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Te(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Zo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Te(n);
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
      Hi.emit("overlay-click", {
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Te(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      Wt.set("overlay", t, this.$primevue.config.zIndex.overlay), Qo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Te(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Te(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Wt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Bi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Jo(this.$el) + "px", Fi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Vi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Di() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && zn(n) && (this.labelClickListener = function() {
          Te(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && zn(t) && t.removeEventListener("click", this.labelClickListener);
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
      return Ri(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Kt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Pi(this.d_value, this.getOptionValue(t), this.equalityKey);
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
      return Kt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = ei(t.list, 'li[id="'.concat(s, '"]'));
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
        return f && f.forEach(function(b) {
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
        var s = Ti.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), v = b.filter(function(g) {
              return s.includes(g);
            });
            v.length > 0 && l.push(Ro(Ro({}, f), {}, Mt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", gl(v))));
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
      return Kt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return ot(Mt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ot(Mt(Mt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ot(Mt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ot(Mt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: mo
  },
  components: {
    InputText: gi,
    VirtualScroller: ki,
    Portal: Xo,
    InputIcon: vi,
    IconField: bi,
    TimesIcon: ko,
    ChevronDownIcon: fi,
    SpinnerIcon: Un,
    SearchIcon: mi,
    CheckIcon: pi,
    BlankIcon: ci
  }
}, _l = ["id", "data-p"], $l = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], xl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Ol = ["data-p"], Ll = ["id"], zl = ["id"], Al = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function El(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), b = Oe("InputText"), v = Oe("SearchIcon"), g = Oe("InputIcon"), S = Oe("IconField"), x = Oe("CheckIcon"), C = Oe("BlankIcon"), k = Oe("VirtualScroller"), w = Oe("Portal"), E = bo("ripple");
  return a(), r("div", Z({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), r("input", Z({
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
  }, e.ptm("label")), null, 16, $l)) : (a(), r("span", Z({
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
  }, e.ptm("label")), [ce(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var j;
    return [$(c(l.label === "p-emptylabel" ? " " : (j = l.label) !== null && j !== void 0 ? j : "empty"), 1)];
  })], 16, xl)), l.isClearIconVisible ? ce(e.$slots, "clearicon", {
    key: 2,
    class: ne(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), le(rn(e.clearIcon ? "i" : "TimesIcon"), Z({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", Z({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ce(e.$slots, "loadingicon", {
    key: 0,
    class: ne(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", Z({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), le(f, Z({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ce(e.$slots, "dropdownicon", {
    key: 1,
    class: ne(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), le(rn(e.dropdownIcon ? "span" : "ChevronDownIcon"), Z({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), h(w, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [h(ti, Z({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
          return [i.overlayVisible ? (a(), r("div", Z({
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
          }, e.ptm("overlay")), [u("span", Z({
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
          }), null, 16), ce(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), r("div", Z({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [h(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [h(b, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: l.onFilterUpdated,
                onVnodeUpdated: l.onFilterUpdated,
                class: ne(e.cx("pcFilter")),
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), h(g, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [ce(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", Z({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), le(v, qi(Z({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), u("span", Z({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : m("", !0), u("div", Z({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [h(k, Z({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), ni({
            content: ee(function(j) {
              var q = j.styleClass, A = j.contentRef, R = j.items, z = j.getItemOptions, d = j.contentStyle, V = j.itemSize;
              return [u("ul", Z({
                ref: function(y) {
                  return l.listRef(y, A);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), q],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(X, null, pe(R, function(p, y) {
                return a(), r(X, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(y, z))
                }, [l.isOptionGroup(p) ? (a(), r("li", Z({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(y, z),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ce(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(y, z)
                }, function() {
                  return [u("span", Z({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, zl)) : ve((a(), r("li", Z({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(y, z),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(y, z)
                  }),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(y, z)),
                  onMousedown: function(me) {
                    return l.onOptionSelect(me, p);
                  },
                  onMousemove: function(me) {
                    return l.onOptionMouseMove(me, l.getOptionIndex(y, z));
                  },
                  onClick: t[8] || (t[8] = Tt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(y, z),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, z, y, "option")), [e.checkmark ? (a(), r(X, {
                  key: 0
                }, [l.isSelected(p) ? (a(), le(x, Z({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), le(C, Z({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ce(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(y, z)
                }, function() {
                  return [u("span", Z({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Al)), [[E]])], 64);
              }), 128)), i.filterValue && (!R || R && R.length === 0) ? (a(), r("li", Z({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "emptyfilter", {}, function() {
                return [$(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", Z({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "empty", {}, function() {
                return [$(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Ll)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(j) {
              var q = j.options;
              return [ce(e.$slots, "loader", {
                options: q
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ce(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), r("span", Z({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : m("", !0), u("span", Z({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), u("span", Z({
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
          }), null, 16)], 16, Ol)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, _l);
}
xn.render = El;
const Ml = ["role"], Tl = { class: "kx-empty-title" }, Pl = {
  key: 0,
  class: "kx-empty-sub"
}, $n = /* @__PURE__ */ qe({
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
        class: ne(["kx-empty-ico", e.tone])
      }, [
        h(o(I), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", Tl, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Pl, [
        ce(t.$slots, "hint", {}, () => [
          $(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), le(o(de), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, ni({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: ee(({ class: s }) => [
            h(o(I), {
              icon: e.ctaIcon,
              class: ne(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ], 8, Ml));
  }
}), Rl = ["disabled", "onClick"], Dl = /* @__PURE__ */ qe({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = D(null), l = D(null), f = D({ left: "0px", top: "0px", visibility: "hidden" });
    let b = null;
    function v() {
      const k = i.value?.getBoundingClientRect(), w = l.value?.getBoundingClientRect();
      if (!k || !w) return;
      const E = Math.max(0, Math.min(n.x - k.left, k.width - w.width)), j = Math.max(0, Math.min(n.y - k.top, k.height - w.height));
      f.value = { left: `${E}px`, top: `${j}px`, visibility: "visible" };
    }
    function g() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(k) {
      const w = g();
      if (!w.length) return;
      const E = w.indexOf(document.activeElement), j = k === "first" ? 0 : k === "last" ? w.length - 1 : (E + k + w.length) % w.length;
      w[j]?.focus();
    }
    function x(k) {
      k.key === "ArrowDown" ? (k.preventDefault(), S(1)) : k.key === "ArrowUp" ? (k.preventDefault(), S(-1)) : k.key === "Home" ? (k.preventDefault(), S("first")) : k.key === "End" ? (k.preventDefault(), S("last")) : k.key === "Escape" ? (k.preventDefault(), k.stopPropagation(), s("close")) : k.key === "Tab" && (k.preventDefault(), S(k.shiftKey ? -1 : 1));
    }
    function C(k) {
      k.action(), s("close");
    }
    return Ue(() => [n.x, n.y], () => {
      Pt(v);
    }), yn(() => {
      b = document.activeElement instanceof HTMLElement ? document.activeElement : null, Pt(() => {
        v(), S("first");
      }), window.addEventListener("resize", v);
    }), Vn(() => {
      window.removeEventListener("resize", v), b?.focus?.();
    }), (k, w) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: w[2] || (w[2] = (E) => s("close")),
      onContextmenu: w[3] || (w[3] = Tt((E) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: Rt(f.value),
        onClick: w[0] || (w[0] = Tt(() => {
        }, ["stop"])),
        onContextmenu: w[1] || (w[1] = Tt(() => {
        }, ["prevent", "stop"])),
        onKeydown: x
      }, [
        (a(!0), r(X, null, pe(e.items, (E, j) => (a(), r("button", {
          key: j,
          type: "button",
          role: "menuitem",
          class: ne(["kx-ctx-item", { danger: E.danger }]),
          disabled: E.disabled,
          onClick: (q) => C(E)
        }, c(E.label), 11, Rl))), 128))
      ], 36)
    ], 544));
  }
}), Vl = { class: "kx-search" }, Bl = ["aria-label", "value", "placeholder"], Do = /* @__PURE__ */ qe({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Vl, [
      h(o(I), {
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
      }, null, 40, Bl),
      e.modelValue ? (a(), r("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => n("update:modelValue", ""))
      }, [
        h(o(I), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : m("", !0)
    ]));
  }
}), ln = "data-kx-cut-title";
function Fl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Zn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Fl(e))
    e.hasAttribute(ln) || e.setAttribute(ln, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(ln)) {
    const s = e.getAttribute(ln) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(ln);
  }
}
const Ie = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Zn(e, n.text)), n.observer.observe(e)), Zn(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Zn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Hl = 2e3;
function Vo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, v = Math.max(t, Math.min(b, s - t - f)), g = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), x = g < e.requestedMaxHeight && S > g ? "above" : "below", C = x === "above" ? S : g, k = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), C)), w = Math.min(Math.max(0, e.panelHeight ?? k), k), E = x === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, j = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - j.left),
    width: Math.round(f),
    maxHeight: k,
    side: x,
    top: Math.round(E - j.top)
  };
}
const wi = /* @__PURE__ */ qe({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Hl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = D(null), l = D({ position: "fixed", visibility: "hidden" });
    function f() {
      const E = n.anchor, j = i.value;
      if (!E || !j) return;
      const q = E.getBoundingClientRect(), A = n.width === "anchor" ? Math.max(n.minWidth, q.width) : Math.max(n.minWidth, n.width), R = {
        anchor: q,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: A,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, z = Vo(R);
      Object.assign(j.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${z.width}px`,
        maxHeight: `${z.maxHeight}px`,
        visibility: "hidden"
      });
      const d = j.getBoundingClientRect(), V = Vo({
        ...R,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${V.left}px`,
        top: `${V.top}px`,
        width: `${V.width}px`,
        maxHeight: `${V.maxHeight}px`,
        "--anchored-panel-available-height": `${V.maxHeight}px`,
        margin: "0",
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      l.value = p;
    }
    let b = null, v = !1;
    function g() {
      v || !n.open || (v = !0, requestAnimationFrame(() => {
        v = !1, n.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(g), i.value && b.observe(i.value), n.anchor && b.observe(n.anchor));
    }
    function x() {
      b?.disconnect(), b = null, v = !1;
    }
    Ue(() => n.open, async (E) => {
      x(), E && (l.value = { position: "fixed", visibility: "hidden" }, await Pt(), f(), S());
    }, { immediate: !0 });
    function C(E) {
      if (!n.open) return;
      const j = E.composedPath();
      i.value && j.includes(i.value) || n.anchor && j.includes(n.anchor) || s("update:open", !1);
    }
    function k(E) {
      !n.open || E.key !== "Escape" || (E.preventDefault(), E.stopImmediatePropagation(), s("update:open", !1));
    }
    function w() {
      n.open && f();
    }
    return document.addEventListener("click", C), document.addEventListener("keydown", k, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), Vn(() => {
      x(), document.removeEventListener("click", C), document.removeEventListener("keydown", k, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (E, j) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Rt(l.value)
    }, [
      ce(E.$slots, "default")
    ], 4)) : m("", !0);
  }
}), uo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Ul(e) {
  const t = e.meta?.type || "";
  return t && uo[t] ? t : e.kind;
}
function jl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Nl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Kl(e, t) {
  return String(e.meta?.icon || t);
}
function at(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function co() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function ql(e) {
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
      const b = s.split("/");
      t.set(s, {
        id: s,
        namespace: b.length > 1 ? b[0] : "",
        name: b[b.length - 1] || s,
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
function Bo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Wl({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const v = D(null), g = D(null), S = D(""), x = D([]), C = D(!1), k = D("readme"), w = D([]), E = K(() => x.value.filter((G) => G.kind === "env.variable")), j = K(() => x.value.filter((G) => G.kind === "ns.requirement")), q = K(() => {
    const G = {};
    for (const H of x.value) {
      if (H.kind === "env.variable" || H.kind === "ns.requirement") continue;
      const se = Ul(H);
      (G[se] ||= []).push(H);
    }
    return Object.entries(G).map(([H, se]) => ({
      key: H,
      label: uo[H]?.label || H,
      icon: uo[H]?.icon || "tabler:point",
      items: se
    })).sort((H, se) => se.items.length - H.items.length);
  }), A = K(() => w.value.find((G) => G.version === v.value?.version) || w.value[0]), R = K(() => v.value ? s(v.value.component) : void 0), z = K(() => !!(R.value && i(R.value))), d = K(() => R.value && !i(R.value) ? l(R.value) : ""), V = K(() => !!(R.value && f(R.value))), p = K(() => An(g.value) || !!(R.value && b(R.value)));
  async function y(G) {
    try {
      const H = t.value.find((F) => F.component === G);
      return H?.entries ? H.entries : ((await e.listDependencies({ component: G, includeMigrations: !1 })).dependencies || []).find((F) => F.component === G)?.entries || [];
    } catch (H) {
      return at("modules:entries", H), [];
    }
  }
  async function O(G, H) {
    if (H && H.full_name) return H;
    const se = n.value.find((M) => En(M, G));
    if (se) return se;
    try {
      const M = G.split("/").pop() || G, J = ((await e.browseModules({ query: M, pageSize: 50 })).items || []).find((Y) => En(Y, G));
      if (J) return J;
    } catch {
    }
    return { full_name: G, component: G, latest_version: "", type: "library" };
  }
  async function me(G) {
    const H = "component" in G && typeof G.component == "string" && !("full_name" in G) ? G.component : ho(G), se = s(H), M = "full_name" in G ? G : void 0;
    v.value = {
      component: H,
      label: M ? un(M) : H,
      description: M?.description || "",
      version: se ? it(se) : String(M?.latest_version || ""),
      installed: !!se,
      installedId: se?.id
    }, g.value = M || null, S.value = "", x.value = [], w.value = [], k.value = "readme", C.value = !0;
    try {
      const [F, J, Y, te] = await Promise.all([
        O(H, M),
        e.getReadme(H).then((ae) => ae.content || "").catch(() => ""),
        se ? y(H) : Promise.resolve([]),
        e.listVersions(H).then((ae) => ae.items || []).catch(() => [])
      ]);
      g.value = F, S.value = J, x.value = Y, w.value = te, v.value && (v.value = {
        ...v.value,
        label: un(F),
        description: F.description || v.value.description,
        version: se ? it(se) : String(F.latest_version || v.value.version)
      }), J || (k.value = "overview");
    } finally {
      C.value = !1;
    }
  }
  function N() {
    v.value = null;
  }
  async function ue() {
    if (!v.value) return;
    const G = v.value.component, H = s(G);
    v.value = {
      ...v.value,
      installed: !!H,
      installedId: H?.id,
      version: H ? it(H) : v.value.version
    }, x.value = H ? await y(G) : [];
  }
  return {
    selected: v,
    selectedModule: g,
    detailReadme: S,
    detailEntries: x,
    detailLoading: C,
    detailTab: k,
    detailVersions: w,
    envVars: E,
    requirements: j,
    detailGroups: q,
    versionMeta: A,
    selectedInstalledDep: R,
    selectedCanUpdate: z,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: V,
    selectedIsPrivate: p,
    loadEntriesFor: y,
    findModule: O,
    openDetail: me,
    closeDetail: N,
    refreshSelectedDetail: ue
  };
}
const Gl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Zl(e, t) {
  const n = D(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Ue(e, (v) => {
    l(), v ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), vo(l);
  const f = K(() => t.find((v) => n.value < v.until)?.label || t[t.length - 1].label), b = K(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function Fo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function Yl({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: v, notifyModulesChanged: g }) {
  const S = D(!1), x = D(null), C = D("block"), k = D(!1), w = D(!1), E = D(null), j = D(null), q = D([]), A = D(null), R = D(null), z = D([]), { phase: d, elapsedSec: V } = Zl(k, Gl), p = K(() => {
    const G = n.value;
    return !t.value?.installed || !G || s(G) ? "" : i(G);
  }), y = K(() => x.value ? k.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : z.value.length > 0 ? `Still required by: ${z.value.join(", ")}. Uninstall those root modules first.` : j.value ? Fo(j.value) : R.value && !E.value ? R.value : E.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), O = K(() => x.value ? k.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : z.value.length > 0 ? `Still required by: ${z.value.join(", ")}. Uninstall those root modules first.` : j.value ? Fo(j.value) : "" : "No module selected.");
  async function me(G) {
    l(G) && (x.value = G, C.value = "block", A.value = null, R.value = null, z.value = [], E.value = null, j.value = null, q.value = [], S.value = !0, N());
  }
  async function N() {
    const G = x.value;
    if (G) {
      w.value = !0, A.value = null, R.value = null, z.value = [], E.value = null, j.value = null, q.value = [];
      try {
        const H = await e.uninstall({ id: G.id, component: G.component, dry_run: !0, migration_policy: C.value });
        E.value = H.preview || H.payload?.preview || null, j.value = H.applicable === !1 ? H.blocked ?? null : null, !E.value && !j.value && (R.value = "Uninstall preview returned no preview data.");
      } catch (H) {
        if (H instanceof st && H.code === "NOT_FOUND") {
          S.value = !1, x.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        at("modules:uninstall-preview", H), H instanceof st && (A.value = H.code), R.value = Pe(H, "uninstall preview failed");
      } finally {
        w.value = !1;
      }
    }
  }
  async function ue() {
    const G = x.value;
    if (!(!G || O.value)) {
      k.value = !0, A.value = null, R.value = null, q.value = [];
      try {
        const H = await e.uninstall({ id: G.id, component: G.component, migration_policy: C.value });
        q.value = Qn(H), v("ok", `Module uninstalled: ${G.id}`), g(), await f(), await b();
      } catch (H) {
        if (at("modules:uninstall", H), H instanceof st && (A.value = H.code, z.value = Xi(H.details), q.value = Qn(H.details), H.code === "NOT_FOUND")) {
          S.value = !1, x.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        R.value = Pe(H, "uninstall failed");
      } finally {
        k.value = !1;
      }
    }
  }
  return Ue(C, () => {
    S.value && x.value && !k.value && N();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: x,
    uninstallPolicy: C,
    uninstallRunning: k,
    uninstallPreviewLoading: w,
    uninstallPreview: E,
    uninstallExecution: q,
    uninstallCode: A,
    uninstallError: R,
    uninstallRequiredBy: z,
    uninstallPhase: d,
    uninstallElapsedSec: V,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: y,
    uninstallActionBlockedReason: O,
    openUninstallDialog: me,
    previewUninstall: N,
    runUninstall: ue
  };
}
const po = "kickside/kickside", We = "keeper/keeper", wo = "0.5.116", Xl = `>=${wo}`, Si = { includeEntries: !1, includeMigrations: !1 };
function Ci(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function On(e) {
  const t = Ci(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function Ii(e) {
  return e.modules?.find((t) => t.name === We && t.installed !== !1);
}
async function fo(e) {
  const t = await e.listDependencies(Si), n = Ii(t);
  if (On(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === We && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${wo} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Ho(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function Jl(e, t) {
  const n = Mn(e), s = Mn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Ho(f[0].value) !== Ho(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const _i = `Update Keeper to ${wo} or newer first, then retry the KickSide update.`;
async function Ql(e, t, n) {
  const s = t.root, i = On(n) ? `>=${Ci(n)}` : Xl, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: We, version: i, parameters: Mn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && Gt(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const v = l.install_payload?.dependencies, g = v?.[0], S = f?.graph?.find((C) => C.module === We)?.version, x = new Map(t.state.modules?.map((C) => [C.name, C.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || g?.component !== We || g.id !== s.id || g.version !== i || !Jl(s.parameters, g.parameters) || !On(S) || f?.graph?.some((C) => C.module !== We && x.get(C.module) !== C.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${_i}`);
  await Tn(e, l);
  for (let C = 0; C < 12; C++) {
    try {
      const k = await e.listDependencies(Si), w = Ii(k), E = await e.securityProjectionStatus();
      if (w?.version && On(w.version) && E.current) return w.version;
    } catch {
    }
    C < 11 && await new Promise((k) => setTimeout(k, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function er({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: v }) {
  const g = D({}), S = D(!1), x = D(!1), C = D(null);
  let k = !1;
  const w = K(() => t.value.filter((M) => {
    const F = z(M);
    return s(M) && i(M) && F && ["available", "failed", "blocked", "skipped"].includes(F.status) && A(F.latestVersion, it(M));
  }));
  function E(M) {
    return (String(M || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function j(M, F) {
    const J = E(M), Y = E(F), te = Math.max(J.length, Y.length);
    for (let ae = 0; ae < te; ae++) {
      const he = J[ae] || 0, ge = Y[ae] || 0;
      if (he !== ge) return he > ge ? 1 : -1;
    }
    return String(M || "").localeCompare(String(F || ""));
  }
  function q(M = []) {
    const F = M.find((J) => J.is_latest) || M[0];
    return String(F?.version || "");
  }
  function A(M, F) {
    return !!(M && F && M !== F && j(M, F) > 0);
  }
  function R(M) {
    const F = String(M || "").trim().replace(/^[>=<~^]+v?/, "");
    return F ? `>=${F}` : ">=v0.0.0";
  }
  function z(M) {
    return M?.component && g.value[M.component] || null;
  }
  function d(M, F) {
    const J = g.value[M];
    g.value = {
      ...g.value,
      [M]: {
        component: M,
        currentVersion: F.currentVersion ?? J?.currentVersion ?? "",
        latestVersion: F.latestVersion ?? J?.latestVersion ?? "",
        status: F.status ?? J?.status ?? "current",
        message: F.message
      }
    };
  }
  function V(M) {
    const F = z(M);
    return F ? F.status === "available" ? `${F.currentVersion || "?"} → ${F.latestVersion || "?"}` : F.status === "queued" ? "queued" : F.status === "skipped" ? "skipped" : F.status === "planning" ? "planning" : F.status === "updating" ? "updating" : F.status === "updated" ? "updated" : F.status === "blocked" ? "blocked" : F.status === "failed" ? "failed" : "" : "";
  }
  function p(M) {
    const F = z(M)?.status;
    return F === "planning" || F === "updating" ? "tabler:loader-2" : F === "updated" ? "tabler:check" : F === "queued" ? "tabler:clock" : F === "skipped" ? "tabler:player-skip-forward" : F === "blocked" ? "tabler:lock" : F === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function y(M) {
    const F = z(M)?.status;
    return F === "planning" || F === "updating";
  }
  async function O() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const M = {};
    let F = 0, J = 0;
    try {
      for (const Y of t.value) {
        if (!s(Y) || !i(Y)) continue;
        const te = it(Y);
        try {
          const ae = await e.listVersions(Y.component), he = q(ae.items), ge = A(he, te) ? "available" : "current";
          ge === "available" && F++, M[Y.component] = { component: Y.component, currentVersion: te, latestVersion: he, status: ge }, g.value = { ...M };
        } catch (ae) {
          J++, M[Y.component] = {
            component: Y.component,
            currentVersion: te,
            latestVersion: "",
            status: "failed",
            message: Pe(ae, "version scan failed")
          }, g.value = { ...M };
        }
      }
      l("ok", `Found ${F} update${F === 1 ? "" : "s"}${J ? `, ${J} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function me(M, F) {
    const J = M.component;
    d(J, { status: "planning", message: void 0 });
    try {
      const Y = await e.planInstall({ id: M.dependencyId, component: J, version: F, migration_policy: "up" }), te = Gt(Y);
      return te ? (d(J, { status: "blocked", message: te }), null) : Y;
    } catch (Y) {
      const te = Pe(Y, "update plan failed");
      return d(J, { status: "failed", message: te }), null;
    }
  }
  async function N(M) {
    const F = g.value[We]?.latestVersion;
    d(We, { currentVersion: M.active, status: "planning" });
    try {
      const J = await Ql(e, M, F);
      d(We, { status: "updated", currentVersion: J, latestVersion: J });
    } catch (J) {
      throw d(We, { status: "failed", message: Pe(J, "Keeper update failed") }), J;
    }
  }
  async function ue(M) {
    if (!e || !M.component || x.value || k) return !1;
    k = !0;
    let F = !1;
    try {
      let J = z(M);
      if (!J) {
        const he = it(M), ge = await e.listVersions(M.component), Re = q(ge.items);
        J = {
          component: M.component,
          currentVersion: he,
          latestVersion: Re,
          status: A(Re, he) ? "available" : "current"
        }, d(M.component, J);
      }
      if (!J.latestVersion || !A(J.latestVersion, it(M))) return !0;
      const Y = R(J.latestVersion), te = M.component === po ? await fo(e) : null;
      let ae = await me(M, Y);
      if (!ae) return !1;
      if (te && (await N(te), F = !0, ae = await me(M, Y), !ae)) {
        const he = z(M)?.message || "KickSide update paused";
        return d(M.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(M.component, { status: "updating" }), await Tn(e, ae), d(M.component, {
        status: "updated",
        currentVersion: J.latestVersion,
        latestVersion: J.latestVersion
      }), F || f(), !0;
    } catch (J) {
      const Y = Pe(J, "update failed");
      return d(M.component, { status: "failed", message: F ? `Keeper was updated. ${Y}` : Y }), !1;
    } finally {
      try {
        F && (f(), await G());
      } finally {
        k = !1;
      }
    }
  }
  async function G() {
    try {
      await b(), await v();
    } catch (M) {
      l("error", `Module status could not be refreshed: ${Pe(M, "refresh failed")}`);
    }
  }
  async function H(M, F) {
    for (const te of M) d(te.component, { status: "planning" });
    const J = await e.planBatchInstall({
      dependencies: M.map((te) => ({
        id: te.dependencyId,
        component: te.component,
        version: R(z(te).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), Y = /* @__PURE__ */ new Map();
    for (const te of J.plans) {
      const ae = Gt(te);
      ae && Y.set(te.dependency?.component || "Unknown module", ae);
    }
    if (!J.applicable || Y.size) {
      for (const ae of M) d(ae.component, {
        status: Y.has(ae.component) ? "blocked" : "skipped",
        message: Y.get(ae.component) || "Batch not applied because its plan is blocked"
      });
      const te = Y.size ? [...Y].map(([ae, he]) => `${ae}: ${he}`).join(". ") : F ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return C.value = {
        message: F ? `Keeper was updated. ${te}` : te,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", C.value.message), null;
    }
    if (!J.install_payload?.dependencies?.length)
      throw new st("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return J;
  }
  async function se() {
    if (x.value || k || w.value.length === 0) return;
    x.value = !0, C.value = null;
    let M = [...w.value], F = !1, J = !1, Y = "plan";
    try {
      const te = M.some((ge) => ge.component === po) ? await fo(e) : null;
      let ae = await H(M, !1);
      if (!ae || te && (Y = "install", await N(te), F = !0, M = M.filter((ge) => ge.component !== We), Y = "plan", ae = await H(M, !0), !ae))
        return;
      const he = M.length + (F ? 1 : 0);
      for (const ge of M) d(ge.component, { status: "updating" });
      Y = "install", await Tn(e, ae), J = !0;
      for (const ge of M) d(ge.component, { status: "updated" });
      l("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (te) {
      const ae = Pe(te, "update failed"), he = F ? `Keeper was updated. ${ae}` : ae;
      for (const ge of M) d(ge.component, { status: "failed", message: he });
      C.value = {
        message: `Could not ${Y} updates. ${he}`,
        code: te instanceof st ? te.code : void 0
      }, l("error", he);
    } finally {
      try {
        (F || J) && f(), await G();
      } finally {
        x.value = !1;
      }
    }
  }
  return {
    updateScan: g,
    updateScanLoading: S,
    updateAllRunning: x,
    updateAllError: C,
    availableUpdates: w,
    updateInfoForDep: z,
    updateStatusLabel: V,
    updateStatusIcon: p,
    updateStatusBusy: y,
    scanInstalledUpdates: O,
    updateInstalledDependency: ue,
    updateAllAvailable: se
  };
}
function tr({ hub: e, loadCatalog: t }) {
  const n = D(!1), s = D(!1), i = D(!1), l = D(!1), f = D(null), b = D(""), v = D(!1), g = D(!1), S = D(null), x = K(() => f.value?.orgs || []), C = K(() => f.value?.username || f.value?.user_id || ""), k = K(() => !!f.value?.authenticated), w = K(() => !!(f.value?.authenticated && f.value?.expired)), E = K(() => k.value ? "Hub token" : "Set Hub token"), j = K(() => {
    const V = f.value?.expires_at;
    if (!V) return "";
    const p = new Date(V);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function q(V) {
    f.value = V?.authenticated ? V : null;
    const p = Io(V);
    i.value = p, l.value = p;
  }
  async function A() {
    try {
      const { data: V } = await Hn.get("/api/v1/user/me");
      n.value = !!(V?.success && V?.security?.is_admin);
    } catch (V) {
      at("modules:auth", V), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function R() {
    try {
      const V = await e.authStatus();
      q(V);
    } catch (V) {
      at("modules:hub-auth", V);
    }
  }
  async function z() {
    const V = b.value.trim();
    if (!V) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, g.value = !0;
    try {
      const p = await e.authenticate(V);
      q(p), Io(p) ? (b.value = "", v.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (p) {
      S.value = Pe(p, "failed to save Hub token");
    } finally {
      g.value = !1;
    }
  }
  async function d() {
    S.value = null;
    try {
      await e.logout();
    } catch (V) {
      S.value = Pe(V, "failed to clear Hub token");
      return;
    }
    q(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: f,
    hubToken: b,
    showTokenPanel: v,
    hubConnecting: g,
    hubError: S,
    hubOrgs: x,
    hubIdentity: C,
    hubTokenStored: k,
    hubTokenExpired: w,
    hubTokenActionLabel: E,
    hubExpiry: j,
    applyHubAuthStatus: q,
    loadAuth: A,
    loadHubAuth: R,
    saveHubToken: z,
    clearHubToken: d
  };
}
const nr = ["kickside", "kickside-plugin"], Uo = "kickside", or = "https://portal.wippy.ai/account/tokens", ir = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", sr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function ar() {
  const e = go(Hn), t = D(!0), n = D(null), s = tr({ hub: e, loadCatalog: Sn }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: v,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: x,
    hubError: C,
    hubOrgs: k,
    hubIdentity: w,
    hubTokenStored: E,
    hubTokenExpired: j,
    hubTokenActionLabel: q,
    hubExpiry: A,
    loadAuth: R,
    loadHubAuth: z,
    saveHubToken: d,
    clearHubToken: V
  } = s, p = D([]), y = D(""), O = D("all"), me = D(!1), N = D(null), ue = D(!0), G = D([]), H = D(!1), se = D(null), M = D(""), F = D("downloads"), J = Wl({
    hub: e,
    installed: p,
    catalog: G,
    installedDepFor: en,
    installedCanUpdate: zt,
    installedUpdateDisabledReason: wn,
    installedCanUninstall: Ut,
    installedIsPrivate: kn
  }), {
    selected: Y,
    selectedModule: te,
    detailReadme: ae,
    detailEntries: he,
    detailLoading: ge,
    detailTab: Re,
    detailVersions: Ge,
    envVars: ct,
    requirements: pt,
    detailGroups: Le,
    versionMeta: gt,
    selectedInstalledDep: ft,
    selectedCanUpdate: Ze,
    selectedUpdateDisabledReason: je,
    selectedCanUninstall: mt,
    selectedIsPrivate: lt,
    openDetail: Ye,
    closeDetail: bt,
    refreshSelectedDetail: De
  } = J, yt = Yl({
    hub: e,
    selected: Y,
    selectedInstalledDep: ft,
    installedIsRoot: tt,
    installedUninstallDisabledReason: Qt,
    installedCanUninstall: Ut,
    refreshAll: Et,
    refreshSelectedDetail: De,
    showToast: At,
    notifyModulesChanged: co
  }), {
    uninstallDialogOpen: kt,
    uninstallDep: ze,
    uninstallPolicy: wt,
    uninstallRunning: _,
    uninstallPreviewLoading: T,
    uninstallPreview: B,
    uninstallExecution: Q,
    uninstallCode: oe,
    uninstallError: re,
    uninstallRequiredBy: fe,
    uninstallPhase: Se,
    uninstallElapsedSec: Ne,
    selectedUninstallBlockedReason: Ve,
    uninstallBlockedReason: Xe,
    uninstallActionBlockedReason: Je,
    openUninstallDialog: Ae,
    previewUninstall: ke,
    runUninstall: rt
  } = yt, ut = er({
    hub: e,
    installed: p,
    installedError: N,
    installedCanUpdate: zt,
    installedIsRoot: tt,
    showToast: At,
    notifyModulesChanged: co,
    refreshAll: Et,
    refreshSelectedDetail: De
  }), {
    updateScanLoading: Ce,
    updateAllRunning: Fe,
    updateAllError: Qe,
    availableUpdates: Yt,
    updateInfoForDep: St,
    updateStatusLabel: Ct,
    updateStatusIcon: It,
    updateStatusBusy: et,
    scanInstalledUpdates: Dt,
    updateInstalledDependency: _t,
    updateAllAvailable: $t
  } = ut, _e = K(() => {
    const P = /* @__PURE__ */ new Set();
    for (const ie of p.value)
      if (ie.installed !== !1)
        for (const xe of _o(ie)) P.add(xe);
    return P;
  }), U = K(() => Ji(G.value, M.value)), L = K(() => U.value.filter((P) => !Kn(P))), $e = K(() => M.value.trim() || L.value.length < 7 ? [] : [...L.value].sort((P, ie) => (ie.total_downloads || 0) - (P.total_downloads || 0)).slice(0, 6)), Vt = K(() => new Set($e.value.map(Pn))), xt = K(() => Qi(L.value.filter((P) => !Vt.value.has(Pn(P))), F.value)), jn = K(() => p.value.filter((P) => P.installed !== !1).length), Ot = K(() => {
    const P = y.value.trim().toLowerCase(), ie = O.value, xe = p.value.filter((ye) => ye.installed === !1 || ie === "root" && !tt(ye) || ie === "transitive" && tt(ye) || ie === "local" && ye.source !== "local" ? !1 : P ? [
      ye.component,
      ye.id,
      ye.name,
      ye.namespace,
      ye.version,
      ye.source,
      Jt(ye),
      Ke(ye),
      Bo(ye),
      it(ye)
    ].filter(Boolean).join(" ").toLowerCase().includes(P) : !0);
    return es(xe, Me);
  }), Xt = K(() => p.value.filter((P) => P.installed !== !1 && !!Me(P.component)).length), Bt = K(() => Ot.value.filter((P) => !!Me(P.component)).length), Lt = K(() => l.value && !i.value), Ee = D(null), Ft = K(() => Ee.value !== null);
  function Me(P) {
    return G.value.find((ie) => En(ie, P));
  }
  function Nn(P) {
    return Bn({ full_name: P.component });
  }
  function Ht(P) {
    const ie = Me(P.component);
    return ie ? dn(ie) : "tabler:package";
  }
  function kn(P) {
    return An(Me(P.component)) || An(P);
  }
  function tt(P) {
    return ts(P || {});
  }
  function Jt(P) {
    return ns(P);
  }
  function Ke(P) {
    return os(P);
  }
  function Qt(P) {
    if (tt(P)) return "";
    const ie = Ke(P);
    return ie ? `Installed as a dependency; ${ie}` : "Installed as a dependency of another module";
  }
  function zt(P) {
    return !!(P?.component && P.source !== "local");
  }
  function wn(P) {
    return P.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Ut(P) {
    return !!(P && tt(P));
  }
  function Kn(P) {
    return _o(P).some((ie) => _e.value.has(ie));
  }
  function en(P) {
    return p.value.find((ie) => En(ie, P));
  }
  function At(P, ie) {
    const xe = ai?.toast;
    typeof xe == "function" ? xe({ severity: P === "ok" ? "success" : "error", summary: ie }) : (n.value = { kind: P, message: ie }, setTimeout(() => {
      n.value?.message === ie && (n.value = null);
    }, 5e3));
  }
  function He() {
    Y.value && Gn({
      full_name: Y.value.component,
      latest_version: Y.value.version,
      description: Y.value.description
    });
  }
  function tn() {
    const P = Y.value && en(Y.value.component);
    P && zt(P) && Cn(P);
  }
  function qn() {
    const P = Y.value && en(Y.value.component);
    P && Ut(P) && Ae(P);
  }
  async function Wn() {
    me.value = !0, N.value = null;
    try {
      p.value = ql(await e.listDependencies());
    } catch (P) {
      p.value = [], at("modules:listDependencies", P), N.value = Pe(P, "dependency graph unavailable");
    }
    me.value = !1;
  }
  async function Sn() {
    H.value = !0, se.value = null;
    try {
      G.value = (await e.fetchAllByKeyword(nr, 100, !0)).filter(is);
    } catch (P) {
      P instanceof st && (P.code === "UNAUTHORIZED" || P.code === "FORBIDDEN") ? b.value = !1 : P instanceof st && P.status === 503 ? se.value = ir : (at("modules:catalog", P), se.value = Pe(P, `failed to load ${Uo} catalog`));
    } finally {
      H.value = !1;
    }
  }
  async function Et() {
    await Promise.all([Wn(), Sn()]);
  }
  function Gn(P) {
    const ie = ho(P);
    Ee.value = {
      mode: "install",
      component: ie,
      version: P.latest_version ? String(P.latest_version) : "",
      currentId: null,
      catalogItem: Me(ie) || P,
      installedDep: null
    };
  }
  function Cn(P) {
    zt(P) && (Ee.value = {
      mode: "update",
      component: P.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: P.dependencyId || null,
      catalogItem: Me(P.component) || null,
      installedDep: P
    });
  }
  function W() {
    Ee.value = null;
  }
  async function we() {
    await Et(), await De(), W();
  }
  return yn(() => {
    si("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ni(async () => {
    try {
      if (await R(), !i.value) return;
      await z(), await Et();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Uo,
    HUB_PORTAL: or,
    UNINSTALL_MIGRATION_OPTIONS: sr,
    initialLoading: t,
    accessDenied: Lt,
    statusBanner: n,
    hubConnected: f,
    hubStatus: v,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: x,
    hubError: C,
    hubOrgs: k,
    hubIdentity: w,
    hubTokenStored: E,
    hubTokenExpired: j,
    hubTokenActionLabel: q,
    hubExpiry: A,
    selected: Y,
    selectedModule: te,
    detailReadme: ae,
    detailEntries: he,
    detailLoading: ge,
    detailTab: Re,
    detailVersions: Ge,
    envVars: ct,
    requirements: pt,
    detailGroups: Le,
    versionMeta: gt,
    selectedCanUpdate: Ze,
    selectedUpdateDisabledReason: je,
    selectedCanUninstall: mt,
    selectedIsPrivate: lt,
    selectedUninstallBlockedReason: Ve,
    entryName: jl,
    entryDesc: Nl,
    entryIcon: Kl,
    installed: p,
    installedFilter: y,
    installedKindFilter: O,
    installedTotal: jn,
    updateScanLoading: Ce,
    updateAllRunning: Fe,
    updateAllError: Qe,
    availableUpdates: Yt,
    installedLoading: me,
    installedError: N,
    installedOpen: ue,
    catalog: G,
    catalogLoading: H,
    catalogError: se,
    catalogInstalledTotal: Xt,
    visibleCatalogInstalled: Bt,
    browseFilter: M,
    sortBy: F,
    availableItems: L,
    featured: $e,
    sortedItems: xt,
    visibleInstalled: Ot,
    catalogItemFor: Me,
    installedAccent: Nn,
    installedIcon: Ht,
    installedIsPrivate: kn,
    installedIsRoot: tt,
    installedRole: Jt,
    installedUsedBy: Ke,
    installedCanUpdate: zt,
    installedUpdateDisabledReason: wn,
    installedCanUninstall: Ut,
    installedMigrationSummary: Bo,
    updateInfoForDep: St,
    updateStatusLabel: Ct,
    updateStatusIcon: It,
    updateStatusBusy: et,
    scanInstalledUpdates: Dt,
    updateInstalledDependency: _t,
    updateAllAvailable: $t,
    installDialogOpen: Ft,
    installTarget: Ee,
    closeInstallDialog: W,
    onInstallChanged: we,
    uninstallDialogOpen: kt,
    uninstallDep: ze,
    uninstallPolicy: wt,
    uninstallRunning: _,
    uninstallPreviewLoading: T,
    uninstallPreview: B,
    uninstallExecution: Q,
    uninstallCode: oe,
    uninstallError: re,
    uninstallRequiredBy: fe,
    uninstallBlockedReason: Xe,
    uninstallActionBlockedReason: Je,
    uninstallPhase: Se,
    uninstallElapsedSec: Ne,
    previewUninstall: ke,
    executionStepLabel: ii,
    openDetail: Ye,
    closeDetail: bt,
    detailInstall: He,
    detailUpdate: tn,
    detailUninstall: qn,
    refreshAll: Et,
    saveHubToken: d,
    clearHubToken: V,
    openUpdateDialog: Cn,
    openUninstallDialog: Ae,
    installedUninstallDisabledReason: Qt,
    runUninstall: rt
  };
}
const lr = ["aria-label", "aria-busy"], rr = /* @__PURE__ */ qe({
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
      await Pt();
      const b = i.value;
      b && (n.visible && !b.open ? b.showModal() : !n.visible && b.open && b.close());
    }
    function f(b) {
      b.preventDefault(), n.busy || s("close");
    }
    return Ue(() => n.visible, l), yn(l), Vn(() => {
      i.value?.open && i.value.close();
    }), (b, v) => (a(), r("dialog", {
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
      u("header", {
        class: ne(e.headerClass)
      }, [
        ce(b.$slots, "header"),
        h(o(de), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (g) => s("close"))
        }, {
          default: ee(() => [...v[2] || (v[2] = [
            $("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: ne(e.contentClass)
      }, [
        ce(b.$slots, "default")
      ], 2),
      b.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: ne(e.footerClass)
      }, [
        ce(b.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, lr));
  }
}), ur = ["aria-expanded", "aria-controls", "aria-label", "disabled"], dr = { class: "p-select-label" }, cr = {
  key: 0,
  class: "kx-ps-val"
}, pr = { class: "kx-ps-val-label" }, fr = {
  key: 1,
  class: "kx-ps-ph"
}, mr = { class: "p-select-dropdown" }, br = { class: "p-select-overlay kx-ps-panel" }, vr = {
  key: 0,
  class: "p-select-header"
}, hr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], gr = ["id", "aria-label"], yr = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, kr = ["id", "aria-selected", "onClick", "onMousemove"], wr = { class: "kx-ps-opt-body" }, Sr = { class: "kx-ps-opt-title" }, Cr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Ir = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, _r = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, $r = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, xr = ["disabled"], Or = 8, jo = /* @__PURE__ */ qe({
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
    const n = e, s = t, i = D(null), l = D(null), f = D(!1), b = D(""), v = D(0), g = Wi(), S = K(() => n.remote || n.items.length > Or), x = K(() => n.items.some((A) => A.group)), C = K(() => {
      const A = b.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && A && ![d.title, d.subtitle, d.id, d.group].some((y) => y?.toLowerCase().includes(A))) continue;
        const V = d.group || "Other", p = R.get(V);
        p ? p.push(d) : R.set(V, [d]);
      }
      let z = 0;
      return [...R.entries()].sort((d, V) => d[0].localeCompare(V[0])).map(([d, V]) => ({ group: d, items: V.map((p) => ({ item: p, index: z++ })) }));
    }), k = K(() => C.value.flatMap((A) => A.items)), w = K(() => n.items.find((A) => A.id === n.modelValue)), E = K(() => k.value[v.value] ? `${g}-${v.value}` : void 0);
    Ue(b, () => {
      v.value = 0;
    }), Ue([f, b], ([A, R]) => {
      A && n.remote && s("search", R);
    }), Ue(() => n.disabled, (A) => {
      A && (f.value = !1);
    }), Ue(f, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      b.value = "", v.value = Math.max(0, k.value.findIndex(({ item: R }) => R.id === n.modelValue)), await Pt(), l.value?.focus();
    });
    function j(A) {
      n.disabled || n.loading || (s("update:modelValue", A.id), f.value = !1);
    }
    async function q(A) {
      if (A.key === "Escape" && f.value) {
        A.preventDefault(), A.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(A.key)) return;
      if (A.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (A.key === "Enter") {
        const d = k.value[v.value];
        d && j(d.item);
        return;
      }
      const R = k.value.length - 1;
      v.value = A.key === "Home" ? 0 : A.key === "End" ? R : Math.max(0, Math.min(R, v.value + (A.key === "ArrowDown" ? 1 : -1))), await Pt(), i.value?.getRootNode()?.querySelector(`[id="${E.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (A, R) => (a(), r(X, null, [
      u("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": f.value,
        "aria-controls": o(g),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: R[0] || (R[0] = (z) => f.value = !f.value),
        onKeydown: q
      }, [
        u("span", dr, [
          w.value ? (a(), r("span", cr, [
            w.value.icon ? (a(), le(o(I), {
              key: 0,
              icon: w.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", pr, c(w.value.title), 1)
          ])) : (a(), r("span", fr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", mr, [
          h(o(I), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, ur),
      h(wi, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (z) => f.value = z),
        anchor: i.value
      }, {
        default: ee(() => [
          u("div", br, [
            S.value ? (a(), r("div", vr, [
              ve(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": R[1] || (R[1] = (z) => b.value = z),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(g),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": E.value,
                onKeydown: q
              }, null, 40, hr), [
                [oi, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(g),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(X, null, pe(C.value, (z) => (a(), r(X, {
                key: z.group
              }, [
                x.value ? (a(), r("li", yr, c(z.group), 1)) : m("", !0),
                (a(!0), r(X, null, pe(z.items, ({ item: d, index: V }) => (a(), r("li", {
                  id: `${o(g)}-${V}`,
                  key: d.id,
                  class: ne(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": V === v.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => j(d),
                  onMousemove: (p) => v.value = V
                }, [
                  d.icon ? (a(), le(o(I), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", wr, [
                    u("span", Sr, c(d.title), 1),
                    d.subtitle ? (a(), r("span", Cr, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, kr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", Ir, "Loading…")) : !k.value.length && !e.error ? (a(), r("li", _r, "No matches")) : m("", !0)
            ], 8, gr),
            e.error ? (a(), r("div", $r, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (z) => s("more"))
            }, "Load more", 8, xr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Lr(e) {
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
  const n = Lr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, v = 60 * b, g = 24 * v, S = 30 * g, x = 365 * g, C = s - n;
  if (f && C < 0) {
    const E = -C;
    return E < b ? "in <1m" : E < v ? `in ${Math.floor(E / b)}m` : E < g ? `in ${Math.floor(E / v)}h` : `in ${Math.floor(E / g)}d`;
  }
  const k = Math.max(0, C);
  if (k < b) return "just now";
  const w = i ? " ago" : "";
  return k < v ? `${Math.floor(k / b)}m${w}` : k < g ? `${Math.floor(k / v)}h${w}` : l === "year" ? k < S ? `${Math.floor(k / g)}d${w}` : k < x ? `${Math.floor(k / S)}mo${w}` : `${Math.floor(k / x)}y${w}` : `${Math.floor(k / g)}d${w}`;
}
function Ln() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function zr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function No(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const Yn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Ar(e) {
  return e.severity === "warning";
}
function Er(e) {
  return e.severity === "info";
}
const Mr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Ko(e) {
  return Mr.includes(e) ? e : "clean";
}
function Tr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Pr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const g = String(v.module || ""), S = v.version ? String(v.version) : void 0, x = v.outcome_code === "TIMEOUT";
    x && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const C = (x ? [] : v.findings || []).map((k, w) => ({
      id: `${g}#${w}`,
      module: g,
      version: S,
      severity: Tr(k.severity),
      title: String(k.title || "Issue"),
      detail: k.detail ? String(k.detail) : void 0,
      location: k.location ? String(k.location) : void 0
    }));
    for (const k of C) s.push(k);
    n.push({
      module: g,
      version: S,
      status: No(Ko(v.status), C),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: C
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, b = t.overall_status ? No(Ko(t.overall_status), s) : zr(s);
  return {
    status: i && b !== "critical" ? "timed_out" : b,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: n,
    findings: s,
    scanned: f,
    total: l
  };
}
const Rr = "existing_short";
function Dr({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const b = D([]), v = D({}), g = D({}), S = K(() => {
    const _ = /* @__PURE__ */ new Map();
    for (const T of b.value) {
      const B = String(T.module || "");
      _.has(B) || _.set(B, []), _.get(B).push(T);
    }
    return Array.from(_.entries()).map(([T, B]) => ({ module: T, items: B, direct: !B.every((Q) => _n(Q, e.component)) })).sort((T, B) => T.direct === B.direct ? T.module.localeCompare(B.module) : T.direct ? -1 : 1);
  }), x = K(() => b.value.filter((_) => !_n(_, e.component))), C = K(() => b.value.filter((_) => !te(_))), k = K(() => b.value.length - x.value.length), w = K(() => b.value.filter((_) => _.missing === !0).map(be).filter(Boolean)), E = K(() => b.value.filter((_) => !y(_.value)).length), j = K(() => pt().length), q = D(!1), A = D(null);
  let R = null;
  const z = D(0), d = D({}), V = K(() => Object.keys(d.value).length);
  let p = 0;
  function y(_) {
    return _ == null || typeof _ == "string" && !_.trim();
  }
  function O(_) {
    return _ == null ? "" : typeof _ == "object" ? JSON.stringify(_) : String(_);
  }
  function me(_) {
    if (_.expected_type) return _.expected_type;
    const T = [_.value, _.default, ...(_.suggestions || []).map((B) => B.value)];
    for (const B of T) {
      if (typeof B == "boolean" || typeof B == "number") return typeof B;
      if (Array.isArray(B)) return "array";
      if (B && typeof B == "object") return "object";
    }
    return "string";
  }
  function N(_, T) {
    if (typeof T != "string") return T;
    const B = T.trim(), Q = me(_);
    if (Q === "boolean") return /^(true|false)$/.test(B) ? B === "true" : T;
    if (Q === "number" || Q === "integer") return B && Number.isFinite(Number(B)) ? Number(B) : T;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(B);
      } catch {
        return T;
      }
    return T;
  }
  function ue(_, T) {
    const B = me(_);
    return B === "array" ? Array.isArray(T) : B === "object" ? T !== null && typeof T == "object" && !Array.isArray(T) : B === "integer" ? typeof T == "number" && Number.isInteger(T) : typeof T === B && (B !== "number" || Number.isFinite(T));
  }
  function G(_) {
    const T = g.value[be(_)];
    return T !== void 0 && !y(T) && !ue(_, N(_, T));
  }
  function H(_, T) {
    const B = be(_);
    if (!B || te(_)) return;
    const Q = O(T ?? ""), oe = N(_, T ?? ""), re = y(oe) || !ue(_, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: _n(_, e.component) };
    if (g.value[B] === Q && JSON.stringify(v.value[B]) === JSON.stringify(re)) return;
    g.value = { ...g.value, [B]: Q };
    const fe = { ...v.value };
    re ? fe[B] = re : delete fe[B], v.value = fe, i();
  }
  function se(_) {
    return G(_);
  }
  function M(_) {
    const T = me(_);
    return T === "boolean" ? "expects true or false" : `expects ${T === "integer" || T === "object" || T === "array" ? "an" : "a"} ${T}`;
  }
  const F = K(() => b.value.filter(G).map(be).filter(Boolean));
  function J(_) {
    const T = g.value[be(_)];
    return T !== void 0 ? T : O(_.value);
  }
  function Y(_) {
    return _.missing === !0;
  }
  function te(_) {
    return _n(_, e.component) && _.missing !== !0 && _.value_source !== "provided" && _.value_source !== "provided_bare" && !(be(_) in v.value) && !(be(_) in g.value);
  }
  function ae() {
    const _ = [], T = [];
    for (const [B, Q] of Object.entries(v.value))
      (Q.transitive ? T : _).push({ name: B, value: Q.value });
    return { parameters: _, requirement_bindings: T };
  }
  function he(_) {
    const T = /* @__PURE__ */ new Set(), B = [];
    for (const Q of _.suggestions || []) {
      const oe = O(Q.value).trim();
      if (!oe || T.has(oe)) continue;
      T.add(oe);
      const re = String(Q.label || oe).trim(), fe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      B.push({ label: re && re !== oe ? `${re} (${oe})` : oe, value: oe, title: fe });
    }
    return B;
  }
  function ge(_) {
    for (const T of t.value?.recommended_parameters || [])
      if (T.name === _ && O(T.value).trim() !== "") return O(T.value);
    return "";
  }
  function Re(_) {
    const T = new Set((_.suggestions || []).filter((B) => B.source === Rr).map((B) => O(B.value).trim()).filter(Boolean));
    return T.size === 1 ? [...T][0] : "";
  }
  function Ge(_) {
    const T = be(_);
    if (!T || te(_) || !y(J(_))) return "";
    const B = Re(_);
    if (B) return B;
    const Q = ge(T).trim();
    if (Q) return Q;
    const oe = O(_.default).trim();
    if (oe) return oe;
    const re = he(_).map((Se) => Se.value).filter(Boolean);
    if (re.length === 1) return re[0];
    const fe = ct(_);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function ct(_) {
    return String(_.expected_kind || "").trim() !== "security.scope" ? [] : (_.suggestions || []).map((T) => {
      const B = O(T.value).trim(), Q = String(T.label || "").toLowerCase(), oe = String(T.description || "").toLowerCase();
      let re = 0;
      return B || (re -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (re -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (re -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (re += 30), (Q === "user" || Q === "member") && (re += 20), { value: B, score: re };
    }).filter((T) => T.value).sort((T, B) => B.score - T.score || T.value.localeCompare(B.value));
  }
  function pt() {
    const _ = [];
    for (const T of C.value) {
      if (!Y(T)) continue;
      const B = be(T), Q = Ge(T);
      B && Q && _.push({ name: B, value: Q });
    }
    return _;
  }
  function Le(_) {
    return Ge(_) !== "";
  }
  function gt(_) {
    const T = be(_), B = Ge(_);
    if (!T || !B) {
      s.value = "requirements", z.value++;
      return;
    }
    H(_, B);
  }
  function ft() {
    const _ = pt();
    if (!_.length) {
      s.value = "requirements", z.value++;
      return;
    }
    for (const T of _) {
      const B = b.value.find((Q) => be(Q) === T.name);
      B && H(B, String(T.value));
    }
  }
  function Ze() {
    return C.value.filter((_) => y(J(_)) && (_.missing || _.value_source === "conflict" || _.expected_type || he(_).length)).map((_) => ({ name: _.full_id || be(_) }));
  }
  const je = K(() => Ze().length);
  function mt(_, T) {
    return y(T) || !ue(_, T) ? !1 : !_.expected_kind || !!_.suggestions?.some((B) => B.value === T);
  }
  function lt(_) {
    const T = { ...d.value };
    for (const B of _) {
      const Q = T[B];
      Q?.value !== void 0 && (delete T[B], H(Q, Q.value));
    }
    return T;
  }
  async function Ye(_) {
    if (!f.value || q.value) return;
    const T = lt(_), B = p;
    if (await l(), B !== p || !f.value) return;
    const Q = {};
    for (const oe of C.value) {
      const re = be(oe), fe = T[re];
      fe && y(J(oe)) && oe.expected_type === fe.expected_type && oe.expected_kind === fe.expected_kind && mt(oe, fe.value) && (Q[re] = fe);
    }
    d.value = Q;
  }
  function bt(_) {
    const T = { ...d.value };
    for (const B of _) delete T[B];
    d.value = T;
  }
  function De(_) {
    !f.value || q.value || lt(_);
  }
  async function yt(_) {
    const T = Ze();
    if (!f.value || !T.length || q.value) return;
    ze();
    const B = p, Q = new AbortController();
    R = Q, q.value = !0, A.value = null, d.value = {}, await new Promise((oe) => {
      let re = !1, fe = !1;
      const Se = (Je) => {
        if (re) return;
        if (re = !0, clearTimeout(Ne), Q.signal.aborted || B !== p || R !== Q) {
          oe();
          return;
        }
        R = null;
        const Ae = Je && typeof Je == "object" ? Je : {};
        if (Ae.success === !0) {
          const ke = new Set(T.map((Ce) => Ce.name)), rt = {}, ut = new Map((Ae.requirements || []).map((Ce) => [Ce.full_id, Ce]));
          b.value = b.value.map((Ce) => ({
            ...Ce,
            resolution_error: ut.get(Ce.full_id)?.resolution_error
          }));
          for (const Ce of Ae.parameters || []) {
            const Fe = b.value.find((Qe) => (Qe.full_id || be(Qe)) === Ce.name || be(Qe) === Ce.name);
            if (!Fe || !ke.has(Fe.full_id || be(Fe)) || !mt(Fe, Ce.value) || typeof Ce.reason != "string" || !Ce.reason.trim()) {
              A.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            rt[be(Fe)] = { ...Fe, value: Ce.value, choice_reason: Ce.reason };
          }
          d.value = rt, Object.keys(rt).length ? A.value = { tone: "success", message: "Review AI suggestions before applying." } : A.value || (A.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          A.value = {
            tone: "warning",
            code: Ae.code,
            kind: Ae.kind,
            details: Ae.details,
            message: Ae.error || "AI could not resolve these settings. Choose a value manually."
          };
        q.value = !1, oe();
      }, Ne = setTimeout(() => {
        Se({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        re || (re = !0, clearTimeout(Ne), oe());
      }, { once: !0 });
      const Ve = n.value, Xe = {
        component: Ve?.component || e.component,
        ...Ve?.version ? { version: Ve.version } : {},
        ...Ve?.id ? { current_id: Ve.id } : {},
        parameters: Ve?.parameters || [],
        requirement_bindings: Ve?.requirement_bindings || [],
        requirements: T,
        signal: Q.signal,
        accept: () => {
          re || (fe = !0);
        },
        respond: Se
      };
      _?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: Xe, bubbles: !0, composed: !0 })), fe || Se({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function kt(_) {
    t.value = _, b.value = (_.requirements || []).filter((B) => B.name !== "required_setup" && B.short_name !== "required_setup");
    const T = new Set(b.value.map(be));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([B]) => T.has(B))), g.value = Object.fromEntries(Object.entries(g.value).filter(([B]) => {
      const Q = b.value.find((oe) => be(oe) === B);
      return Q !== void 0 && G(Q);
    }));
  }
  function ze() {
    R?.abort(), R = null, q.value = !1, p++, d.value = {}, A.value = null;
  }
  function wt() {
    ze(), b.value = [], v.value = {}, g.value = {}, q.value = !1, A.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: V,
    acceptSuggestions: Ye,
    rejectSuggestions: bt,
    editSuggestions: De,
    displayValue: O,
    requirements: b,
    requirementGroups: S,
    rootRequirements: x,
    editableRequirements: C,
    transitiveRequirementCount: k,
    missingRequirements: w,
    boundRequirementCount: E,
    autoFitCount: j,
    aiResolving: q,
    aiResolutionNotice: A,
    typeInvalidRequirements: F,
    highlightTick: z,
    aiResolvableCount: je,
    setParameter: H,
    requirementTypeInvalid: se,
    requirementTypeHint: M,
    requirementValue: J,
    requirementMissing: Y,
    requirementReadOnly: te,
    requirementOptions: he,
    intent: ae,
    applyPlan: kt,
    recommendedValueFor: ge,
    autoFitValue: Ge,
    canAutoFitRequirement: Le,
    autoFitRequirement: gt,
    autoFitRequirements: ft,
    resolveRequirementsWithAI: yt,
    abortAI: ze,
    resetRequirements: wt
  };
}
function Xn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Vr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = D(Ln()), l = D(/* @__PURE__ */ new Set()), f = D(!1);
  let b = 0, v = null;
  const g = K(() => i.value.findings.filter(Ar)), S = K(() => i.value.findings.filter(Er)), x = K(() => g.value.filter((A) => !l.value.has(A.id)));
  function C(A) {
    const R = new Set(l.value);
    R.add(A.id), l.value = R;
  }
  function k() {
    const A = new Set(l.value);
    for (const R of g.value) A.add(R.id);
    l.value = A;
  }
  function w(A) {
    const R = A ? Xn(A) : null;
    R !== v && (b++, v = R, i.value = { ...Ln(), total: A?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function E() {
    const A = n.value?.install_payload;
    if (!t || !e.component || !s.value || !A) return;
    const R = n.value?.graph || [], z = Xn(R), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const V = await t.scan({ component: A.component, version: A.version });
      if (d !== b) return;
      const p = Pr(V);
      if (Xn(p.modules) !== z)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (V) {
      if (d === b) {
        let p = "error", y = Pe(V, "The reviewer did not return a result.");
        V instanceof st && (V.code === "TIMEOUT" || V.status === 504 ? (p = "timed_out", V.code !== "TIMEOUT" && (y = "The reviewer did not respond before the deadline.")) : (V.code === "UNAVAILABLE" || V.code === "UNKNOWN" || V.code === "NETWORK" || V.status === 404 || V.status === 503) && (p = "unavailable")), i.value = { ...Ln(), status: p, total: R.length, error: y };
      }
    }
  }
  function j() {
    const A = n.value?.graph || [];
    b++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: A.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function q() {
    b++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: g, notes: S, unacknowledgedSoft: x, acknowledge: C, acknowledgeAllSoft: k, resetScanForPlan: w, runScanNow: E, skipScan: j, cancelScan: q };
}
const Br = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Jn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Fr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Hr(e, t) {
  const n = go(Hn), s = D("overview"), i = D(""), l = D("pin"), f = D([]), b = D(!1), v = K(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), g = K(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function S() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const x = K(() => e.installedDep ? it(e.installedDep) : ""), C = D(""), k = D(!1), w = D(null), E = D(null), j = D(!1), q = D(!1), A = D(null), R = D(null), z = D(null), d = K(() => (w.value?.graph || []).filter((W) => W.direct || W.module === e.component)), V = K(() => (w.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = K(() => ss(w.value?.graph || [])), y = K(() => {
    const W = [], we = (P, ie) => {
      for (const xe of P)
        W.push({ ...xe, level: ie }), we(xe.children, ie + 1);
    };
    return we(p.value, 0), W;
  }), O = K(() => w.value?.module_count || w.value?.graph?.length || 0), me = K(() => (w.value?.graph || []).reduce((W, we) => W + (we.size_bytes || 0), 0));
  function N(W) {
    return rs(W, { currentVersion: x.value, targetModule: e.component });
  }
  const ue = Dr({ props: e, plan: w, plannedRequest: E, activeSection: s, invalidatePlan: tn, refreshPlan: At, planCurrent: q }), {
    pendingSuggestions: G,
    pendingCount: H,
    acceptSuggestions: se,
    rejectSuggestions: M,
    editSuggestions: F,
    displayValue: J,
    requirements: Y,
    requirementGroups: te,
    rootRequirements: ae,
    transitiveRequirementCount: he,
    editableRequirements: ge,
    missingRequirements: Re,
    boundRequirementCount: Ge,
    autoFitCount: ct,
    aiResolvableCount: pt,
    aiResolving: Le,
    aiResolutionNotice: gt,
    resolveRequirementsWithAI: ft,
    highlightTick: Ze,
    setParameter: je,
    requirementValue: mt,
    requirementMissing: lt,
    requirementReadOnly: Ye,
    requirementOptions: bt,
    typeInvalidRequirements: De,
    requirementTypeInvalid: yt,
    requirementTypeHint: kt,
    canAutoFitRequirement: ze,
    autoFitRequirement: wt,
    autoFitRequirements: _,
    intent: T,
    applyPlan: B,
    resetRequirements: Q,
    abortAI: oe
  } = ue, re = D("up"), fe = D([]), Se = K(() => fe.value.length > 0), Ne = K({
    get: () => Se.value ? "up" : re.value,
    set: (W) => {
      re.value = W;
    }
  }), Ve = K(() => Se.value ? [Jn[0]] : Jn), Xe = K(() => w.value?.migrations || []), Je = K(() => w.value?.dependency?.id || w.value?.install_payload?.id || ""), Ae = Vr({ props: e, hub: n, plan: w, planCurrent: q }), {
    scan: ke,
    acknowledged: rt,
    criticalConfirmed: ut,
    softFindings: Ce,
    notes: Fe,
    unacknowledgedSoft: Qe,
    acknowledge: Yt,
    acknowledgeAllSoft: St,
    resetScanForPlan: Ct,
    runScanNow: It,
    skipScan: et,
    cancelScan: Dt
  } = Ae, _t = K(() => ke.value.findings.length - Fe.value.length), $t = K(() => {
    const W = j.value || Le.value ? { tone: "loading" } : H.value ? { tone: "warn", badge: String(H.value) } : Re.value.length || De.value.length ? { tone: "danger", badge: String(Re.value.length + De.value.length) } : Y.value.length ? { tone: "ok" } : { tone: "none" }, we = {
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
      modules: j.value ? { tone: "loading" } : A.value ? { tone: "danger" } : w.value ? { tone: "none", badge: String(O.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: we, badge: _t.value ? String(_t.value) : void 0 },
      review: Xe.value.length ? { tone: "none", badge: String(Xe.value.length) } : { tone: "none" }
    };
  }), _e = D(!1), U = D(!1), L = D(null), $e = D(null), Vt = D(null), xt = D(null), jn = K(() => Qn(L.value || xt.value)), Ot = D(""), Xt = D(0);
  let Bt = null, Lt = null, Ee = 0, Ft = 0, Me = 0;
  function Nn() {
    Ot.value = "", Xt.value = 0;
    const W = Date.now();
    Bt = setInterval(() => {
      Xt.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const we = ds("keeper.hub", (P) => {
        const ie = Br[Fr(P)];
        ie && (Ot.value = ie);
      });
      Lt = typeof we == "function" ? we : null;
    } catch {
      Lt = null;
    }
  }
  function Ht() {
    if (Bt && (clearInterval(Bt), Bt = null), Lt) {
      try {
        Lt();
      } catch {
      }
      Lt = null;
    }
  }
  function kn() {
    const { parameters: W, requirement_bindings: we } = T(), ie = [...(e.mode === "update" ? Mn(e.installedDep?.parameters) : []).filter((xe) => !W.some((ye) => ye.name === xe.name || !xe.name.includes(":") && ye.name.split(":").pop() === xe.name)), ...W];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Ne.value,
      parameters: ie.length ? ie : void 0,
      requirement_bindings: we.length ? we : void 0
    };
  }
  function tt(W, we) {
    const P = ai?.toast;
    typeof P == "function" && P({ severity: W === "ok" ? "success" : "error", summary: we });
  }
  async function Jt(W) {
    const we = w.value;
    if (!n || !e.component || !we || !q.value || Gt(we) || H.value || Le.value) return;
    const P = ++Me, ie = () => P === Me && e.open;
    W ? U.value = !0 : _e.value = !0, L.value = null, Vt.value = null, $e.value = null, xt.value = null, W || Nn();
    let xe = !1;
    try {
      if (!W && e.mode === "update" && e.component === po) {
        if (await fo(n)) throw new Error(_i);
        if (!ie()) return;
      }
      const ye = await Tn(n, we, W);
      if (!ie() || (W || await us(n, fe.value, {
        isCurrent: ie,
        onPhase: (In) => {
          Ot.value = In;
        }
      }), !ie())) return;
      if (L.value = ye, !W) {
        const In = e.mode === "update" ? "updated" : "installed";
        tt("ok", `Module ${In}: ${ye.dependency?.id || e.component}`), co(), xe = !0;
      }
    } catch (ye) {
      if (!ie()) return;
      at("install:run", ye), ye instanceof st && (Vt.value = ye.code, xt.value = ye.details), $e.value = Pe(ye, W ? "preview failed" : "install failed"), tt("error", $e.value);
    } finally {
      P === Me && (W ? U.value = !1 : (_e.value = !1, Ht()));
    }
    xe && t("changed");
  }
  const Ke = K(() => !w.value || A.value ? "modules" : H.value || Le.value || Re.value.length || De.value.length || !q.value || Gt(w.value) ? "requirements" : ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !ut.value || Qe.value.length ? "scan" : null), Qt = K(() => _e.value || U.value || j.value || !w.value || !!A.value || !q.value || H.value > 0 || Le.value || ke.value.status === "scanning" || s.value === "scan" && ke.value.status === "idle"), zt = K(() => {
    if (H.value) return `Review ${H.value} AI suggestion${H.value === 1 ? "" : "s"}`;
    if (Le.value) return "Resolving settings…";
    if (!q.value) return "Validating settings…";
    const W = Re.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), wn = K(() => _e.value || U.value || j.value || !w.value || !!A.value || !q.value || H.value > 0 || Le.value), Ut = K(() => _e.value ? e.mode === "update" ? "Updating…" : "Installing…" : ke.value.status === "scanning" ? "Waiting for security scan…" : Ke.value === "scan" && ke.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ke.value.status === "timed_out" && (!Ke.value || Ke.value === "scan") ? Ke.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ke.value === "scan" && s.value === "scan" && (ke.value.status === "warnings" || ke.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Kn() {
    if (Qt.value) return;
    const W = Ke.value;
    if (W === "requirements") {
      s.value = "requirements", Ze.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !ut.value || (St(), Ke.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    Jt(!1);
  }
  function en() {
    if (!w.value || !q.value || Gt(w.value) || H.value || Le.value || De.value.length) {
      s.value = "requirements", Ze.value++;
      return;
    }
    s.value = "review", Jt(!0);
  }
  async function At() {
    if (!n || !e.component) return;
    He && (clearTimeout(He), He = null);
    const W = ++Ee;
    q.value = !1, j.value = !0, A.value = null, R.value = null, z.value = null;
    const we = kn();
    try {
      const P = await n.planInstall(we);
      if (W !== Ee || !e.open) return;
      const ie = ls(P.requirements || []);
      if (fe.value = ie, W !== Ee) return;
      E.value = we, B(P), q.value = De.value.length === 0, Ct(P.graph || []);
    } catch (P) {
      if (W !== Ee || !e.open) return;
      at("install:plan", P), w.value = null, E.value = null, ke.value = Ln(), A.value = Pe(P, "failed to plan install"), P instanceof st && (R.value = P.code, z.value = P.details);
    } finally {
      W === Ee && (j.value = !1);
    }
  }
  let He = null;
  function tn() {
    Ee++, q.value = !1, oe(), qn();
  }
  function qn() {
    He && clearTimeout(He), He = setTimeout(() => {
      At();
    }, 350);
  }
  async function Wn() {
    if (f.value = [], !(!n || !e.component)) {
      b.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        at("install:versions", W);
      } finally {
        b.value = !1;
      }
    }
  }
  async function Sn() {
    if (C.value = "", !(!n || !e.component)) {
      k.value = !0;
      try {
        const W = await n.getReadme(e.component);
        C.value = W.content || "";
      } catch {
      } finally {
        k.value = !1;
      }
    }
  }
  function Et() {
    Ee++, s.value = "overview", w.value = null, E.value = null, q.value = !1, j.value = !1, fe.value = [], _e.value = !1, U.value = !1, A.value = null, R.value = null, z.value = null, Ne.value = "up", L.value = null, $e.value = null, Vt.value = null, xt.value = null, Q(), Ct(), C.value = "", f.value = [];
  }
  async function Gn() {
    const W = ++Ft;
    Et(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Wn(), Sn()]), !(!e.open || W !== Ft) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await At());
  }
  Ue(() => e.open, (W) => {
    if (W) {
      Gn();
      return;
    }
    oe(), Ht(), Me++, _e.value = !1, U.value = !1, Ft++, Ee++, Dt(), He && (clearTimeout(He), He = null);
  }, { immediate: !0 }), Ue([i, l], () => {
    e.open && n && tn();
  }, { flush: "sync" }), Ue(Ne, () => {
    e.open && n && (w.value || j.value) && tn();
  }, { flush: "sync" }), vo(() => {
    Me++, oe(), Ht(), Ft++, Ee++, Dt(), He && clearTimeout(He);
  });
  function Cn() {
    oe(), Me++, _e.value = !1, U.value = !1, Ht(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: $t,
    blockingSection: Ke,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: b,
    versionMeta: g,
    currentVersion: x,
    // overview
    readme: C,
    readmeLoading: k,
    // plan
    plan: w,
    planCurrent: q,
    planLoading: j,
    planError: A,
    planCode: R,
    planErrorDetails: z,
    directModules: d,
    transitiveModules: V,
    planTree: p,
    planRows: y,
    moduleCount: O,
    totalSize: me,
    badgesForNode: N,
    // requirements
    requirements: Y,
    requirementGroups: te,
    rootRequirements: ae,
    editableRequirements: ge,
    transitiveRequirementCount: he,
    missingRequirements: Re,
    boundRequirementCount: Ge,
    autoFitCount: ct,
    aiResolvableCount: pt,
    aiResolving: Le,
    aiResolutionNotice: gt,
    resolveRequirementsWithAI: ft,
    pendingSuggestions: G,
    pendingCount: H,
    acceptSuggestions: se,
    rejectSuggestions: M,
    editSuggestions: F,
    displayValue: J,
    highlightTick: Ze,
    setParameter: je,
    requirementValue: mt,
    requirementMissing: lt,
    requirementReadOnly: Ye,
    requirementOptions: bt,
    requirementConfiguredBy: as,
    typeInvalidRequirements: De,
    requirementTypeInvalid: yt,
    requirementTypeHint: kt,
    canAutoFitRequirement: ze,
    autoFitRequirement: wt,
    autoFitRequirements: _,
    // review / options
    requiredSetup: Se,
    migrationPolicy: Ne,
    migrationOptions: Ve,
    migrations: Xe,
    destinationId: Je,
    INSTALL_MIGRATION_OPTIONS: Jn,
    // scan
    scan: ke,
    acknowledged: rt,
    criticalConfirmed: ut,
    softFindings: Ce,
    notes: Fe,
    scanIssueCount: _t,
    unacknowledgedSoft: Qe,
    acknowledge: Yt,
    acknowledgeAllSoft: St,
    runScanNow: It,
    skipScan: et,
    // execution
    running: _e,
    dryRunning: U,
    result: L,
    resultError: $e,
    resultCode: Vt,
    resultErrorDetails: xt,
    resultExecution: jn,
    executionStepLabel: ii,
    progressPhase: Ot,
    elapsedSec: Xt,
    requirementStatusMessage: zt,
    primaryDisabled: Qt,
    previewDisabled: wn,
    primaryLabel: Ut,
    primaryAction: Kn,
    preview: en,
    refreshPlan: At,
    close: Cn
  };
}
const Ur = { class: "km-2p-head-icon" }, jr = { class: "km-2p-head-text" }, Nr = { class: "km-2p-head-title" }, Kr = { class: "km-2p-head-sub" }, qr = { class: "km-dim km-mono" }, Wr = { class: "km-2p" }, Gr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Zr = ["onClick"], Yr = { class: "km-2p-navlabel" }, Xr = { class: "km-2p-navstatus" }, Jr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Qr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, eu = {
  key: 4,
  class: "km-navbadge"
}, tu = { class: "km-sec" }, nu = { class: "km-ov-hero" }, ou = { class: "km-ov-icon" }, iu = { class: "km-grow km-min0" }, su = { class: "km-row-wrap" }, au = { class: "km-ov-name" }, lu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, ru = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, uu = { class: "km-ov-org km-mono" }, du = {
  key: 0,
  class: "km-ov-desc"
}, cu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, pu = {
  key: 2,
  class: "km-hint"
}, fu = { class: "km-field" }, mu = { class: "km-ver-row" }, bu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, vu = ["aria-pressed"], hu = ["title"], gu = ["aria-pressed"], yu = { class: "km-hint" }, ku = { class: "km-ov-meta" }, wu = { class: "km-meta-row" }, Su = {
  key: 0,
  class: "km-meta-row"
}, Cu = {
  key: 1,
  class: "km-meta-row"
}, Iu = ["title"], _u = {
  key: 2,
  class: "km-meta-row"
}, $u = {
  key: 3,
  class: "km-meta-row"
}, xu = {
  key: 4,
  class: "km-meta-row"
}, Ou = {
  key: 5,
  class: "km-meta-row"
}, Lu = {
  key: 3,
  class: "km-loading"
}, zu = {
  key: 4,
  class: "km-ov-readme"
}, Au = { class: "km-sec" }, Eu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Mu = {
  key: 0,
  class: "km-code"
}, Tu = { class: "km-sec-title" }, Pu = {
  key: 0,
  class: "km-dim"
}, Ru = { class: "km-mlist" }, Du = ["title"], Vu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Bu = { class: "km-mrow-badge kx-tag-caps" }, Fu = { class: "km-mrow-name km-mono" }, Hu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Uu = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, ju = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Nu = { class: "km-sec" }, Ku = {
  key: 1,
  class: "km-empty-inline"
}, qu = { class: "km-sec-title" }, Wu = { class: "km-dim" }, Gu = { class: "km-req-toolbar" }, Zu = {
  key: 0,
  class: "km-code"
}, Yu = {
  key: 1,
  class: "km-code"
}, Xu = {
  key: 2,
  class: "km-mono"
}, Ju = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Qu = { class: "km-grow" }, ed = { class: "km-req-group-head" }, td = { class: "km-mono" }, nd = {
  key: 0,
  class: "km-dim"
}, od = { class: "km-req-meta" }, id = { class: "km-mono km-req-name" }, sd = {
  key: 0,
  class: "km-req-flag"
}, ad = {
  key: 1,
  class: "km-chip km-mono"
}, ld = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], rd = ["id"], ud = ["value", "title"], dd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, cd = { class: "km-req-foot" }, pd = {
  key: 0,
  class: "km-req-src"
}, fd = {
  key: 1,
  class: "km-req-invalid"
}, md = {
  key: 2,
  class: "km-req-invalid"
}, bd = {
  key: 3,
  class: "km-req-info"
}, vd = {
  key: 4,
  class: "km-req-info"
}, hd = ["aria-label"], gd = { class: "km-mono" }, yd = { class: "km-row-gap" }, kd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, wd = { class: "km-code" }, Sd = { key: 0 }, Cd = {
  key: 4,
  class: "km-req-desc"
}, Id = { class: "km-sec" }, _d = { class: "km-sec-title" }, $d = {
  key: 0,
  class: "km-scan-run"
}, xd = {
  key: 1,
  class: "km-msg km-msg-info"
}, Od = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Ld = { class: "km-grow" }, zd = {
  key: 3,
  class: "km-empty-inline"
}, Ad = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Ed = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Md = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Td = {
  key: 1,
  class: "km-scan-overall"
}, Pd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Rd = { class: "km-scan-mod-head" }, Dd = { class: "km-mono km-scan-mod-name" }, Vd = { class: "km-chip" }, Bd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Fd = { class: "km-grow km-min0" }, Hd = { class: "km-finding-head" }, Ud = { class: "km-finding-title" }, jd = {
  key: 0,
  class: "km-finding-detail"
}, Nd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Kd = ["onClick"], qd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Wd = {
  key: 3,
  class: "km-check km-mt"
}, Gd = {
  key: 7,
  class: "km-adv km-mt"
}, Zd = { class: "km-adv-body" }, Yd = { class: "km-grow km-min0" }, Xd = { class: "km-finding-head" }, Jd = { class: "km-finding-title" }, Qd = {
  key: 0,
  class: "km-finding-detail"
}, ec = {
  key: 1,
  class: "km-finding-loc km-mono"
}, tc = { class: "km-sec" }, nc = { class: "km-sec-title" }, oc = { class: "km-review-grid" }, ic = { class: "km-review-tile" }, sc = { class: "km-review-tile" }, ac = { class: "km-review-tile" }, lc = { class: "km-review-tile" }, rc = { class: "km-field" }, uc = {
  key: 0,
  class: "km-hint"
}, dc = {
  key: 1,
  class: "km-mig-list"
}, cc = { class: "km-mono km-trunc" }, pc = { class: "km-chip" }, fc = { class: "km-hint" }, mc = { class: "km-adv" }, bc = { class: "km-adv-body" }, vc = { class: "km-meta-row" }, hc = { class: "km-mono" }, gc = { class: "km-meta-row" }, yc = { class: "km-mono" }, kc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, wc = { class: "km-panel-title" }, Sc = {
  key: 0,
  class: "km-dim"
}, Cc = {
  key: 1,
  class: "km-dim"
}, Ic = {
  key: 0,
  class: "km-dim"
}, _c = {
  key: 1,
  class: "km-ledger"
}, $c = { class: "km-ledger-step" }, xc = { class: "km-grow" }, Oc = { class: "km-chip" }, Lc = {
  key: 0,
  class: "km-ledger-msg"
}, zc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Ac = {
  key: 0,
  class: "km-code"
}, Ec = {
  key: 0,
  class: "km-running km-2p-progress"
}, Mc = { class: "km-grow km-running-label" }, Tc = { class: "km-dim" }, Pc = {
  key: 0,
  class: "km-foot-note"
}, Rc = /* @__PURE__ */ qe({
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
    const n = e, i = Hr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = K(() => n.catalogItem || { full_name: n.component, component: n.component }), b = K(() => Bn(f.value)), v = K(() => n.mode === "update" ? "Update module" : "Install module");
    function g(z) {
      const d = i.requirementOptions(z), V = i.requirementValue(z);
      return V && !d.some((p) => p.value === V) ? [{ label: `${V} (current)`, value: V }, ...d] : d;
    }
    function S(z) {
      return `km-req-options-${be(z).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function x(z) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(z.value_source || "")] || "";
    }
    const C = D(null), k = D(!1);
    let w;
    vo(() => clearTimeout(w)), Ue(() => i.highlightTick.value, async (z, d, V) => {
      let p = !0;
      if (V(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Pt(), !p)) return;
      C.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), k.value = !0, clearTimeout(w), w = setTimeout(() => {
        k.value = !1;
      }, 1200);
    });
    function E(z) {
      return Yn[z.severity].tone;
    }
    function j(z) {
      return z === "critical" || z === "error" ? "km-dot-danger" : z === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function q(z) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${z}`;
    }
    function A(z) {
      return z === "failed" || z === "rollback_failed" ? "km-ledger-bad" : z === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const R = K(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return yn(() => {
      si("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (z, d) => {
      const V = Oe("wc-render-markdown");
      return a(), le(rr, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Rt({ "--accent": b.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: ee(() => [
          u("span", Ur, [
            h(o(I), {
              icon: o(dn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", jr, [
            u("span", Nr, c(v.value), 1),
            u("span", Kr, [
              $(c(o(un)(f.value)) + " ", 1),
              u("span", qr, c(n.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          o(i).running.value ? (a(), r("div", Ec, [
            h(o(I), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Mc, c(R.value), 1),
            u("span", Tc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(X, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Pc, [
              h(o(I), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              $(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), le(o(de), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => o(i).autoFitRequirements())
            }, {
              default: ee(() => [
                h(o(I), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = $(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            h(o(de), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => o(i).close())
            }, {
              default: ee(() => [...d[83] || (d[83] = [
                $("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), le(o(de), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[19] || (d[19] = (p) => o(i).skipScan())
            }, {
              default: ee(() => [
                h(o(I), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = $(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            h(o(de), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: ee(() => [
                h(o(I), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ne(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = $(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            h(o(de), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: ee(() => [
                h(o(I), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                $(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          u("div", Wr, [
            u("nav", Gr, [
              (a(), r(X, null, pe(l, (p) => u("button", {
                key: p.key,
                class: ne(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (y) => o(i).activeSection.value = p.key
              }, [
                h(o(I), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", Yr, c(p.label), 1),
                u("span", Xr, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), le(o(I), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), le(o(I), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", Jr)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", Qr)) : m("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", eu, c(o(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, Zr)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: C,
              class: "km-2p-main"
            }, [
              ve(u("section", tu, [
                u("div", nu, [
                  u("span", ou, [
                    h(o(I), {
                      icon: o(dn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", iu, [
                    u("div", su, [
                      u("span", au, c(o(un)(f.value)), 1),
                      o(Fn)(f.value) ? (a(), r("span", lu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", ru, "deprecated")) : m("", !0)
                    ]),
                    u("div", uu, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", du, c(f.value.description), 1)) : m("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", cu, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", pu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", fu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", mu, [
                    h(jo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", bu, [
                      u("button", {
                        class: ne(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        h(o(I), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = $()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, hu)
                      ], 10, vu),
                      u("button", {
                        class: ne(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        h(o(I), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = $(" Track updates ", -1))
                      ], 10, gu)
                    ])
                  ]),
                  u("p", yu, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", ku, [
                  u("div", wu, [
                    h(o(I), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(Rn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Su, [
                    h(o(I), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", Cu, [
                    h(o(I), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(yo)(f.value.license)), 9, Iu)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", _u, [
                    h(o(I), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", $u, [
                    h(o(I), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", xu, [
                    h(o(I), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(qt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", Ou, [
                    h(o(I), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(Dn)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Lu, [
                  h(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = $(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", zu, [
                  h(V, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [sn, o(i).activeSection.value === "overview"]
              ]),
              ve(u("section", Au, [
                o(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(X, null, pe(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Eu, [
                  o(i).planCode.value ? (a(), r("span", Mu, c(o(i).planCode.value), 1)) : m("", !0),
                  $(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(X, { key: 2 }, [
                  u("div", Tu, [
                    h(o(I), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    $(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Pu, "· " + c(o(qt)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Ru, [
                    (a(!0), r(X, null, pe(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: ne(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Rt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(qt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), le(o(I), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Vu)),
                      u("span", Bu, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", Fu, c(p.module), 1),
                      p.version ? (a(), r("span", Hu, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", Uu, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(X, null, pe(o(i).badgesForNode(p), (y) => (a(), r("span", {
                        key: y.label,
                        class: ne(q(y.tone))
                      }, c(y.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", ju, c(o(qt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, Du))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [sn, o(i).activeSection.value === "modules"]
              ]),
              ve(u("section", Nu, [
                o(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(X, null, pe(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(X, { key: 2 }, [
                  u("div", qu, [
                    h(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = $(" Configuration ", -1)),
                    u("span", Wu, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", Gu, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), le(o(de), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI(C.value))
                    }, {
                      default: ee(() => [
                        h(o(I), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ne(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        $(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (a(), le(o(de), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => o(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        h(o(I), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = $(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: ne(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", Zu, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", Yu, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    $(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", Xu, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", Ju, [
                    u("span", Qu, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    h(o(de), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        $("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    h(o(de), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        $("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    h(o(de), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[45] || (d[45] = [
                        $("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), r(X, null, pe(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", ed, [
                      h(o(I), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", td, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", nd, "dependency"))
                    ]),
                    (a(!0), r(X, null, pe(p.items, (y) => (a(), r("div", {
                      key: o(be)(y),
                      class: ne(["km-req", { "is-missing": o(i).requirementMissing(y), "is-invalid": o(i).requirementTypeInvalid(y), "is-flash": k.value && (o(i).requirementMissing(y) || o(i).requirementTypeInvalid(y)) }])
                    }, [
                      u("div", od, [
                        u("span", id, c(y.name || o(be)(y)), 1),
                        y.required || y.missing ? (a(), r("span", sd, "required")) : m("", !0),
                        y.expected_kind ? (a(), r("span", ad, c(y.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(y) && o(i).canAutoFitRequirement(y) ? (a(), le(o(de), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (O) => o(i).autoFitRequirement(y)
                        }, {
                          default: ee(() => [
                            h(o(I), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = $(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(y) ? (a(), r("div", dd, c(o(i).requirementValue(y) || o(i).displayValue(y.default) || "not set"), 1)) : (a(), r(X, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": y.name || o(be)(y),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(y),
                          list: g(y).length ? S(y) : void 0,
                          placeholder: o(i).displayValue(y.default) || (y.expected_kind ? `Enter ${y.expected_kind} id` : "Enter registry id or value"),
                          onInput: (O) => o(i).setParameter(y, O.target.value)
                        }, null, 40, ld),
                        g(y).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(y)
                        }, [
                          (a(!0), r(X, null, pe(g(y), (O) => (a(), r("option", {
                            key: O.value,
                            value: O.value,
                            title: O.title
                          }, c(O.label), 9, ud))), 128))
                        ], 8, rd)) : m("", !0)
                      ], 64)),
                      u("div", cd, [
                        x(y) ? (a(), r("span", pd, [
                          h(o(I), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" " + c(x(y)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(y) ? (a(), r("span", fd, [
                          h(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" " + c(o(i).requirementTypeHint(y)), 1)
                        ])) : y.invalid ? (a(), r("span", md, [
                          h(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" " + c(y.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(y) && !o(i).canAutoFitRequirement(y) ? (a(), r("span", bd, [
                          h(o(I), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = $(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(y) ? (a(), r("span", vd, [
                          h(o(I), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" configured by " + c(o(i).requirementConfiguredBy(y)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(be)(y)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${y.name || o(be)(y)}`
                      }, [
                        u("div", gd, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(be)(y)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(be)(y)].choice_reason), 1),
                        u("div", yd, [
                          h(o(de), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (O) => o(i).acceptSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              $("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          h(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (O) => o(i).rejectSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              $("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          h(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (O) => o(i).editSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              $("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, hd)) : m("", !0),
                      y.resolution_error ? (a(), r("div", kd, [
                        u("span", wd, c(y.resolution_error.kind || y.resolution_error.code), 1),
                        $(" " + c(y.resolution_error.message) + " ", 1),
                        y.resolution_error.details ? (a(), r("pre", Sd, c(JSON.stringify(y.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      y.description ? (a(), r("div", Cd, c(y.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Ku, [
                  h(o(I), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [sn, o(i).activeSection.value === "requirements"]
              ]),
              ve(u("section", Id, [
                u("div", _d, [
                  h(o(I), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = $(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", $d, [
                  h(o(I), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  h(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: ee(() => [
                      h(o(I), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = $(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  h(o(de), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = $(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", xd, [
                  h(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = $(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  h(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = $(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Od, [
                  h(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Ld, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", zd, [
                  h(o(I), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Ad, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  $(" " + c(o(i).scan.value.error) + " ", 1),
                  h(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = $(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Ed, [
                  h(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  $(" " + c(o(i).scan.value.error) + " ", 1),
                  h(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = $(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(X, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Md, [
                    h(o(I), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    $(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    h(o(de), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: ee(() => [
                        h(o(I), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = $(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", Td, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Pd, [
                    h(o(I), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = $(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(X, null, pe(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Rd, [
                      u("span", {
                        class: ne(["km-dot", j(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", Dd, [
                        $(c(p.module), 1),
                        p.version ? (a(), r(X, { key: 0 }, [
                          $("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Vd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Bd, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(X, null, pe(p.findings.filter((y) => y.severity !== "info"), (y) => (a(), r("div", {
                      key: y.id,
                      class: ne(["km-finding", `km-sev-${E(y)}`])
                    }, [
                      h(o(I), {
                        icon: o(Yn)[y.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Fd, [
                        u("div", Hd, [
                          u("span", Ud, c(y.title), 1)
                        ]),
                        y.detail ? (a(), r("div", jd, c(y.detail), 1)) : m("", !0),
                        y.location ? (a(), r("div", Nd, c(y.location), 1)) : m("", !0),
                        y.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: ne(["km-ack", { done: o(i).acknowledged.value.has(y.id) }]),
                          onClick: (O) => o(i).acknowledge(y)
                        }, [
                          h(o(I), {
                            icon: o(i).acknowledged.value.has(y.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          $(" " + c(o(i).acknowledged.value.has(y.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Kd)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((y) => y.severity !== "info") ? m("", !0) : (a(), r("p", qd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", Wd, [
                    ve(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Gi, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", Gd, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", Zd, [
                    (a(!0), r(X, null, pe(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: ne(["km-finding", `km-sev-${E(p)}`])
                    }, [
                      h(o(I), {
                        icon: o(Yn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Yd, [
                        u("div", Xd, [
                          u("span", Jd, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", Qd, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", ec, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [sn, o(i).activeSection.value === "scan"]
              ]),
              ve(u("section", tc, [
                u("div", nc, [
                  h(o(I), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = $(" Review & install", -1))
                ]),
                u("div", oc, [
                  u("div", ic, [
                    h(o(I), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", sc, [
                    h(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", ac, [
                    h(o(I), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", lc, [
                    h(o(I), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", rc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  h(jo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", uc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", dc, [
                    (a(!0), r(X, null, pe(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      h(o(I), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", cc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", pc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", fc, [
                    h(o(I), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = $(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", mc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", bc, [
                    u("div", vc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", hc, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", gc, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", yc, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", kc, [
                  u("div", wc, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(X, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Sc, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", Cc, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(X, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", Ic, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", _c, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(X, null, pe(o(i).resultExecution.value, (p, y) => (a(), r("div", {
                    key: `${p.step}-${y}`,
                    class: ne(["km-ledger-row", A(p.status)])
                  }, [
                    u("span", $c, c(y + 1), 1),
                    u("span", xc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Oc, c(p.status), 1),
                    p.message ? (a(), r("span", Lc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", zc, [
                  o(i).resultCode.value ? (a(), r("span", Ac, c(o(i).resultCode.value), 1)) : m("", !0),
                  $(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [sn, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Dc = { class: "mod-icon" }, Vc = { class: "mod-name kx-cut" }, Bc = { class: "mod-tags" }, Fc = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Hc = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Uc = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, jc = { class: "hub-tag kx-tag-sm" }, Nc = { class: "mod-org kx-cut" }, Kc = { class: "mod-desc" }, qc = { class: "mod-foot" }, Wc = { class: "foot-stat" }, Gc = {
  key: 0,
  class: "foot-stat"
}, Zc = ["title"], Yc = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, qo = /* @__PURE__ */ qe({
  __name: "ModuleCard",
  props: {
    module: {}
  },
  emits: ["open"],
  setup(e) {
    const t = e, n = K(() => t.module);
    return (s, i) => (a(), r("button", {
      type: "button",
      class: "hub-card",
      style: Rt({ "--accent": o(Bn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", Dc, [
        h(o(I), {
          icon: o(dn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      ve((a(), r("span", Vc, [
        $(c(o(un)(n.value)), 1)
      ])), [
        [o(Ie)]
      ]),
      u("span", Bc, [
        o(Fn)(n.value) ? (a(), r("span", Fc, "app")) : m("", !0),
        o(An)(n.value) ? (a(), r("span", Hc, [
          h(o(I), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = $("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", Uc, "deprecated")) : m("", !0),
        u("span", jc, c(n.value.latest_version || "—"), 1)
      ]),
      ve((a(), r("span", Nc, [
        $(c(o(ho)(n.value)), 1)
      ])), [
        [o(Ie)]
      ]),
      ve((a(), r("span", Kc, [
        $(c(n.value.description), 1)
      ])), [
        [o(Ie)]
      ]),
      u("span", qc, [
        u("span", Wc, [
          h(o(I), {
            icon: "tabler:download",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          $(" " + c(o(Rn)(n.value.total_downloads)), 1)
        ]),
        n.value.favorites_count ? (a(), r("span", Gc, [
          h(o(I), {
            icon: "tabler:star",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          $(" " + c(n.value.favorites_count), 1)
        ])) : m("", !0),
        n.value.license ? (a(), r("span", {
          key: 1,
          class: "foot-stat km-dim",
          title: n.value.license
        }, c(o(yo)(n.value.license)), 9, Zc)) : m("", !0),
        n.value.update_time ? (a(), r("span", Yc, c(o(Dn)(n.value.update_time, { maxUnit: "year" })), 1)) : m("", !0)
      ])
    ], 4));
  }
}), Xc = { class: "d-hero" }, Jc = { class: "d-hero-icon" }, Qc = { class: "km-min0" }, ep = { class: "d-hero-head" }, tp = { class: "d-hero-name kx-cut" }, np = { class: "hub-tag kx-tag-sm" }, op = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, ip = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, sp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, ap = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, lp = { class: "d-hero-org kx-cut" }, rp = { class: "d-hero-body" }, up = {
  key: 0,
  class: "d-hero-desc"
}, dp = { class: "d-hero-actions" }, cp = ["href"], pp = ["href"], fp = { class: "d-grid" }, mp = { class: "d-side" }, bp = { class: "d-block" }, vp = { class: "d-row" }, hp = { class: "d-row-v kx-cut" }, gp = {
  key: 0,
  class: "d-row"
}, yp = { class: "d-row-v kx-cut" }, kp = {
  key: 1,
  class: "d-row"
}, wp = ["title"], Sp = {
  key: 2,
  class: "d-row"
}, Cp = { class: "d-row-v kx-cut" }, Ip = {
  key: 3,
  class: "d-row"
}, _p = { class: "d-row-v kx-cut" }, $p = {
  key: 4,
  class: "d-row"
}, xp = { class: "d-row-v kx-cut" }, Op = {
  key: 5,
  class: "d-row"
}, Lp = { class: "d-row-v kx-cut" }, zp = {
  key: 6,
  class: "d-row"
}, Ap = { class: "d-row-v kx-cut" }, Ep = {
  key: 0,
  class: "d-block"
}, Mp = { class: "d-words" }, Tp = {
  key: 1,
  class: "d-block"
}, Pp = { class: "km-dep-list" }, Rp = { class: "km-trunc" }, Dp = { class: "km-dim" }, Vp = {
  key: 2,
  class: "d-block"
}, Bp = { class: "d-words" }, Fp = { class: "d-main" }, Hp = { class: "d-tabs" }, Up = ["disabled"], jp = {
  key: 0,
  class: "km-dim"
}, Np = { class: "d-tab-body" }, Kp = {
  key: 0,
  class: "km-loading"
}, qp = {
  key: 0,
  class: "d-empty"
}, Wp = {
  key: 1,
  class: "rm"
}, Gp = {
  key: 2,
  class: "km-stack-lg"
}, Zp = { key: 0 }, Yp = { class: "d-block-title d-accent" }, Xp = { class: "km-dim" }, Jp = { class: "km-2col" }, Qp = { class: "d-field-i" }, ef = { class: "km-grow km-min0" }, tf = { class: "d-cfg-name" }, nf = {
  key: 0,
  class: "d-cfg-desc"
}, of = { key: 1 }, sf = { class: "d-block-title" }, af = { class: "km-2col" }, lf = { class: "d-field-i d-field-i-req" }, rf = { class: "km-grow km-min0" }, uf = { class: "d-cfg-name" }, df = {
  key: 0,
  class: "d-cfg-desc"
}, cf = { class: "d-field-i d-field-i-req" }, pf = { class: "km-grow km-min0" }, ff = { class: "d-cfg-name" }, mf = {
  key: 0,
  class: "d-cfg-desc"
}, bf = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, vf = { class: "d-block-title" }, hf = { key: 0 }, gf = { class: "d-sub" }, yf = { class: "d-words" }, kf = {
  key: 1,
  class: "km-muted"
}, wf = {
  key: 1,
  class: "km-muted"
}, Sf = {
  key: 2,
  class: "km-stack"
}, Cf = { class: "km-group-head" }, If = { class: "km-dim" }, _f = { class: "km-2col" }, $f = { class: "d-entry-name" }, xf = { class: "d-entry-id" }, Of = {
  key: 0,
  class: "km-muted"
}, Lf = {
  key: 1,
  class: "d-vers"
}, zf = { class: "d-ver-tag" }, Af = {
  key: 0,
  class: "km-dim"
}, Ef = {
  key: 1,
  class: "km-dim km-inline"
}, Mf = {
  key: 2,
  class: "km-dim"
}, Tf = /* @__PURE__ */ qe({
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
      selectedUninstallBlockedReason: b,
      detailUpdate: v,
      detailUninstall: g,
      detailInstall: S,
      closeDetail: x,
      versionMeta: C,
      detailTab: k,
      detailReadme: w,
      detailLoading: E,
      detailVersions: j,
      envVars: q,
      requirements: A,
      entryIcon: R,
      entryName: z,
      entryDesc: d,
      detailGroups: V
    } = t.page, p = K(() => t.page.selected.value);
    return (y, O) => {
      const me = Oe("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Rt({ "--accent": o(n) ? o(Bn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: O[0] || (O[0] = //@ts-ignore
          (...N) => o(x) && o(x)(...N))
        }, [
          h(o(I), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          O[4] || (O[4] = $(" Back to modules ", -1))
        ]),
        u("header", Xc, [
          u("div", Jc, [
            h(o(I), {
              icon: o(n) ? o(dn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", Qc, [
            u("div", ep, [
              ve((a(), r("h2", tp, [
                $(c(p.value.label), 1)
              ])), [
                [o(Ie)]
              ]),
              u("span", np, c(p.value.version || "—"), 1),
              o(Fn)(o(n)) ? (a(), r("span", op, "app")) : m("", !0),
              p.value.installed ? (a(), r("span", ip, "installed")) : m("", !0),
              o(s) ? (a(), r("span", sp, [
                h(o(I), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                O[5] || (O[5] = $("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", ap, "deprecated")) : m("", !0)
            ]),
            ve((a(), r("div", lp, [
              $(c(p.value.component), 1)
            ])), [
              [o(Ie)]
            ])
          ]),
          u("div", rp, [
            p.value.description ? (a(), r("p", up, c(p.value.description), 1)) : m("", !0),
            u("div", dp, [
              p.value.installed ? (a(), r(X, { key: 0 }, [
                o(i) ? (a(), le(o(de), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: o(v)
                }, {
                  default: ee(() => [
                    h(o(I), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    O[6] || (O[6] = $(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), le(o(de), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: ee(() => [
                    h(o(I), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    O[7] || (O[7] = $(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), le(o(de), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(g)
                }, {
                  default: ee(() => [
                    h(o(I), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    O[8] || (O[8] = $(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(b) ? (a(), le(o(de), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(b)
                }, {
                  default: ee(() => [
                    h(o(I), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    O[9] || (O[9] = $(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), le(o(de), {
                key: 1,
                size: "small",
                onClick: o(S)
              }, {
                default: ee(() => [
                  h(o(I), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  O[10] || (O[10] = $(" Install ", -1))
                ]),
                _: 1
              }, 8, ["onClick"])),
              o(n)?.repository ? (a(), r("a", {
                key: 2,
                href: String(o(n).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Repository",
                "aria-label": "Repository"
              }, [
                h(o(I), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                O[11] || (O[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, cp)) : m("", !0),
              o(n)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Homepage",
                "aria-label": "Homepage"
              }, [
                h(o(I), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                O[12] || (O[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, pp)) : m("", !0)
            ])
          ])
        ]),
        u("div", fp, [
          u("aside", mp, [
            u("section", bp, [
              u("div", vp, [
                h(o(I), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[13] || (O[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                ve((a(), r("span", hp, [
                  $(c(o(Rn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(Ie)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", gp, [
                h(o(I), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[14] || (O[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                ve((a(), r("span", yp, [
                  $(c(o(n).favorites_count), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", kp, [
                h(o(I), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[15] || (O[15] = u("span", { class: "d-row-k" }, "License", -1)),
                ve((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  $(c(o(yo)(o(n).license)), 1)
                ], 8, wp)), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", Sp, [
                h(o(I), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[16] || (O[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                ve((a(), r("span", Cp, [
                  $(c(o(n).type), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", Ip, [
                h(o(I), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[18] || (O[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                ve((a(), r("span", _p, [...O[17] || (O[17] = [
                  $("Private", -1)
                ])])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", $p, [
                h(o(I), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[19] || (O[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                ve((a(), r("span", xp, [
                  $(c(o(Dn)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(C)?.entry_count ? (a(), r("div", Op, [
                h(o(I), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[20] || (O[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                ve((a(), r("span", Lp, [
                  $(c(o(C).entry_count), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(C)?.size_bytes ? (a(), r("div", zp, [
                h(o(I), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[21] || (O[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                ve((a(), r("span", Ap, [
                  $(c(o(qt)(o(C).size_bytes)), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0)
            ]),
            (o(n)?.keywords || []).length ? (a(), r("section", Ep, [
              O[22] || (O[22] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Mp, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o(C)?.dependencies || []).length ? (a(), r("section", Tp, [
              O[23] || (O[23] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Pp, [
                (a(!0), r(X, null, pe(o(C).dependencies, (N, ue) => (a(), r("div", {
                  key: ue,
                  class: "km-dep"
                }, [
                  u("span", Rp, c(N.org) + "/" + c(N.name), 1),
                  u("span", Dp, c(N.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o(C)?.lua_modules || []).length ? (a(), r("section", Vp, [
              O[24] || (O[24] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Bp, c(o(C).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", Fp, [
            u("div", Hp, [
              u("button", {
                class: ne(["d-tab", { active: o(k) === "readme" }]),
                disabled: !o(w) && !o(E),
                onClick: O[1] || (O[1] = (N) => k.value = "readme")
              }, "Readme", 10, Up),
              u("button", {
                class: ne(["d-tab", { active: o(k) === "overview" }]),
                onClick: O[2] || (O[2] = (N) => k.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: ne(["d-tab", { active: o(k) === "versions" }]),
                onClick: O[3] || (O[3] = (N) => k.value = "versions")
              }, [
                O[25] || (O[25] = $("Versions ", -1)),
                o(j).length ? (a(), r("span", jp, c(o(j).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", Np, [
              o(E) ? (a(), r("div", Kp, [
                h(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                O[26] || (O[26] = $(" Loading… ", -1))
              ])) : o(k) === "readme" ? (a(), r(X, { key: 1 }, [
                o(w) ? (a(), r("article", Wp, [
                  h(me, { source: o(w) }, null, 8, ["source"])
                ])) : (a(), r("div", qp, [
                  h(o(I), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  O[27] || (O[27] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(k) === "overview" ? (a(), r("div", Gp, [
                o(q).length ? (a(), r("section", Zp, [
                  u("div", Yp, [
                    h(o(I), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    O[28] || (O[28] = $(" Environment ", -1)),
                    u("span", Xp, c(o(q).length), 1)
                  ]),
                  O[29] || (O[29] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", Jp, [
                    (a(!0), r(X, null, pe(o(q), (N) => (a(), r("div", {
                      key: N.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", Qp, [
                        h(o(I), {
                          icon: o(R)(N, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", ef, [
                        u("span", tf, c(o(z)(N)), 1),
                        o(d)(N) ? (a(), r("span", nf, c(o(d)(N)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(A).length || (o(C)?.requirements || []).length ? (a(), r("section", of, [
                  u("div", sf, [
                    h(o(I), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    O[30] || (O[30] = $(" Requires", -1))
                  ]),
                  O[31] || (O[31] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", af, [
                    o(A).length ? (a(!0), r(X, { key: 0 }, pe(o(A), (N) => (a(), r("div", {
                      key: N.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", lf, [
                        h(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", rf, [
                        u("span", uf, c(o(z)(N)), 1),
                        o(d)(N) ? (a(), r("span", df, c(o(d)(N)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(X, { key: 1 }, pe(o(C).requirements, (N, ue) => (a(), r("div", {
                      key: ue,
                      class: "d-field d-field-req"
                    }, [
                      u("span", cf, [
                        h(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", pf, [
                        u("span", ff, c(N.name), 1),
                        N.description ? (a(), r("span", mf, c(N.description), 1)) : m("", !0),
                        N.default ? (a(), r("span", bf, "default: " + c(N.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", vf, [
                    h(o(I), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    O[32] || (O[32] = $(" Provides", -1))
                  ]),
                  p.value.installed ? o(V).length ? (a(), r("div", Sf, [
                    (a(!0), r(X, null, pe(o(V), (N) => (a(), r("div", {
                      key: N.key
                    }, [
                      u("div", Cf, [
                        h(o(I), {
                          icon: N.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        $(" " + c(N.label) + " ", 1),
                        u("span", If, c(N.items.length), 1)
                      ]),
                      u("div", _f, [
                        (a(!0), r(X, null, pe(N.items, (ue) => (a(), r("div", {
                          key: ue.id,
                          class: "d-entry"
                        }, [
                          u("div", $f, c(ue.meta && ue.meta.title || o(z)(ue)), 1),
                          u("div", xf, c(ue.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", wf, "No registry entries.")) : (a(), r("div", hf, [
                    (o(C)?.entry_kinds || []).length ? (a(), r(X, { key: 0 }, [
                      u("p", gf, "Publishes " + c(o(C).entry_count || o(C).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", yf, c(o(C).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", kf, [...O[33] || (O[33] = [
                      $("See the ", -1),
                      u("strong", null, "Readme", -1),
                      $(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(X, { key: 3 }, [
                o(j).length ? (a(), r("div", Lf, [
                  (a(!0), r(X, null, pe(o(j), (N) => (a(), r("div", {
                    key: N.version,
                    class: "d-ver-row"
                  }, [
                    u("span", zf, c(N.version), 1),
                    N.create_time ? (a(), r("span", Af, c(o(Dn)(N.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    O[34] || (O[34] = u("span", { class: "km-grow" }, null, -1)),
                    N.download_count ? (a(), r("span", Ef, [
                      h(o(I), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      $(" " + c(o(Rn)(N.download_count)), 1)
                    ])) : m("", !0),
                    N.size_bytes ? (a(), r("span", Mf, c(o(qt)(N.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Of, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Pf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Rf = { class: "km-first-boot-title" }, Df = {
  key: 0,
  class: "km-first-boot-msg"
}, Vf = { class: "km-first-boot-list" }, Bf = { class: "km-first-boot-name kx-cut" }, Ff = { class: "km-first-boot-state" }, Hf = {
  key: 0,
  class: "km-first-boot-reason kx-clamp-2"
}, Uf = {
  key: 1,
  class: "km-first-boot-msg"
}, jf = {
  key: 2,
  class: "km-first-boot-msg"
}, Nf = {
  key: 3,
  class: "km-first-boot-msg"
}, Wo = 3e3, Kf = /* @__PURE__ */ qe({
  __name: "FirstBootStatus",
  setup(e) {
    const t = go(Hn), n = D(null);
    let s, i = !1, l = !1, f = Wo;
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
        const S = await t.firstBootStatus();
        if (i) return;
        n.value = S;
        const x = S.retryable === !1 && S.modules.length === 0;
        S.configured && S.status !== "completed" && !x ? (l = !0, f = S.status === "failed" ? Math.min(3e4, f * 2) : Wo, s = setTimeout(g, f)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(g, f), f = Math.min(3e4, f * 2);
      }
    }
    return yn(g), Vn(() => {
      i = !0, s && clearTimeout(s);
    }), (S, x) => n.value?.configured && n.value.status !== "completed" ? (a(), r("section", Pf, [
      u("p", Rf, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (a(), r("p", Df, c(n.value.message), 1)) : m("", !0),
      u("ul", Vf, [
        (a(!0), r(X, null, pe(n.value.modules, (C) => (a(), r("li", {
          key: C.component,
          class: "km-first-boot-item"
        }, [
          h(o(I), {
            icon: b[C.status],
            class: ne(["km-i", C.status === "installing" && "spin", `km-first-boot-${C.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          ve((a(), r("span", Bf, [
            $(c(C.component), 1)
          ])), [
            [o(Ie)]
          ]),
          u("span", Ff, c(v[C.status]), 1),
          C.message ? ve((a(), r("span", Hf, [
            $(c(C.message), 1)
          ])), [
            [o(Ie)]
          ]) : m("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (a(), r("p", Uf, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (a(), r("p", jf, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (a(), r("p", Nf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), qf = { class: "km-hub-auth-panel" }, Wf = { class: "km-hub-auth-row" }, Gf = {
  key: 0,
  class: "km-hub-auth-meta"
}, Zf = {
  key: 1,
  class: "km-hub-auth-meta"
}, Yf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, Xf = { class: "km-hub-auth-org-name" }, Jf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Qf = { class: "km-hub-auth-hint" }, em = ["href"], tm = { class: "km-hub-auth-actions" }, nm = /* @__PURE__ */ qe({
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
      hubIdentity: b,
      hubTokenStored: v,
      hubTokenExpired: g,
      hubExpiry: S,
      saveHubToken: x,
      clearHubToken: C
    } = t.page;
    return (k, w) => (a(), r("div", qf, [
      w[5] || (w[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(v) ? (a(), r("div", {
        key: 0,
        class: ne(["km-hub-auth-active", o(g) && "is-expired"])
      }, [
        u("div", Wf, [
          h(o(I), {
            icon: o(g) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: ne(["km-i-sm", o(g) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            $(c(o(g) ? "Token expired" : "Token active"), 1),
            o(b) ? (a(), r(X, { key: 0 }, [
              w[2] || (w[2] = $(" — ", -1)),
              u("strong", null, c(o(b)), 1)
            ], 64)) : m("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", Gf, c(o(s).registry), 1)) : m("", !0),
        o(S) ? (a(), r("div", Zf, "Expires " + c(o(S)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", Yf, [
          w[3] || (w[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(X, null, pe(o(f), (E) => (a(), r("div", {
            key: E.id || E.name,
            class: "km-hub-auth-org"
          }, [
            h(o(I), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", Xf, c(E.display_name || E.name), 1),
            E.role ? (a(), r("span", Jf, c(E.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", Qf, [
        $(c(o(v) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(v) ? (a(), r(X, { key: 0 }, [
          $("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(v) ? "↗" : "Create one →"), 9, em)
      ]),
      ve(u("input", {
        "onUpdate:modelValue": w[0] || (w[0] = (E) => vt(i) ? i.value = E : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: w[1] || (w[1] = Zi(
          //@ts-ignore
          (...E) => o(x) && o(x)(...E),
          ["enter"]
        ))
      }, null, 544), [
        [oi, o(i)]
      ]),
      u("div", tm, [
        h(o(de), {
          size: "small",
          disabled: o(l),
          onClick: o(x)
        }, {
          default: ee(() => [
            h(o(I), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: ne(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            $(" " + c(o(l) ? "Saving…" : o(v) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(v) ? (a(), le(o(de), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o(C)
        }, {
          default: ee(() => [
            h(o(I), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            w[4] || (w[4] = $(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), om = { class: "km" }, im = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, sm = {
  key: 2,
  class: "km-denied"
}, am = { class: "km-denied-box" }, lm = {
  key: 3,
  class: "km-scroll"
}, rm = {
  key: 1,
  class: "km-list"
}, um = { class: "km-controls km-sec-bar-toolbar" }, dm = { class: "km-actions" }, cm = { class: "km-actions-note" }, pm = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, fm = { key: 0 }, mm = {
  key: 1,
  class: "km-msg km-msg-err"
}, bm = {
  key: 2,
  class: "km-msg km-msg-warn"
}, vm = {
  key: 3,
  class: "km-msg km-msg-err"
}, hm = {
  key: 4,
  class: "km-loading km-center"
}, gm = { key: 0 }, ym = { class: "hub-section-head" }, km = { class: "mod-grid" }, wm = { class: "mod-list" }, Sm = { class: "hub-section-head" }, Cm = { class: "hub-section-title" }, Im = { class: "hub-section-sub" }, _m = { class: "mod-grid" }, $m = { class: "mod-list" }, xm = {
  key: 0,
  class: "km-installed"
}, Om = ["aria-expanded"], Lm = { class: "km-sub kx-cut" }, zm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Am = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Em = {
  key: 1,
  class: "inst-toolbar"
}, Mm = {
  key: 2,
  class: "inst-grid"
}, Tm = { class: "inst-list" }, Pm = ["onClick"], Rm = { class: "inst-icon" }, Dm = { class: "inst-main" }, Vm = { class: "inst-head" }, Bm = { class: "inst-name kx-cut" }, Fm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Hm = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Um = ["title"], jm = { class: "inst-id kx-cut" }, Nm = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, Km = { class: "hub-tag kx-tag-sm inst-ver" }, qm = { class: "inst-migs" }, Wm = { class: "inst-actions" }, Gm = ["disabled", "aria-label", "onClick"], Zm = ["disabled", "aria-label", "onClick"], Ym = ["title", "aria-label"], Xm = ["aria-label", "onClick"], Jm = ["title", "aria-label"], Qm = { class: "km-modal-body" }, eb = { class: "km-uninstall-target" }, tb = { class: "km-mono" }, nb = { class: "km-dim" }, ob = {
  key: 0,
  class: "km-msg km-msg-err"
}, ib = {
  key: 0,
  class: "km-code"
}, sb = {
  key: 1,
  class: "km-mt"
}, ab = {
  key: 1,
  class: "km-msg km-msg-info"
}, lb = {
  key: 2,
  class: "km-running"
}, rb = {
  key: 3,
  class: "km-uninstall-preview"
}, ub = {
  key: 0,
  class: "km-msg"
}, db = {
  key: 1,
  class: "km-preview-block"
}, cb = { class: "km-mono" }, pb = { class: "km-dim" }, fb = {
  key: 2,
  class: "km-preview-block"
}, mb = { class: "km-mono" }, bb = { class: "km-dim" }, vb = {
  key: 3,
  class: "km-preview-block"
}, hb = { class: "km-mono" }, gb = { class: "km-dim" }, yb = {
  key: 4,
  class: "km-ledger"
}, kb = { class: "km-ledger-step" }, wb = { class: "km-grow" }, Sb = { class: "km-chip" }, Cb = {
  key: 0,
  class: "km-ledger-msg"
}, Ib = {
  key: 5,
  class: "km-running"
}, _b = { class: "km-grow km-running-label" }, $b = { class: "km-dim" }, xb = 168, Ob = /* @__PURE__ */ qe({
  __name: "modules",
  setup(e) {
    const t = ar(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: b,
      hubError: v,
      hubTokenExpired: g,
      hubTokenActionLabel: S,
      showTokenPanel: x,
      selected: C,
      openDetail: k,
      installed: w,
      installedFilter: E,
      installedKindFilter: j,
      installedTotal: q,
      updateScanLoading: A,
      updateAllRunning: R,
      updateAllError: z,
      availableUpdates: d,
      installedLoading: V,
      installedError: p,
      installedOpen: y,
      catalog: O,
      catalogLoading: me,
      catalogError: N,
      catalogInstalledTotal: ue,
      visibleCatalogInstalled: G,
      browseFilter: H,
      sortBy: se,
      availableItems: M,
      featured: F,
      sortedItems: J,
      visibleInstalled: Y,
      catalogItemFor: te,
      installedAccent: ae,
      installedIcon: he,
      installedIsRoot: ge,
      installedIsPrivate: Re,
      installedRole: Ge,
      installedUsedBy: ct,
      installedCanUpdate: pt,
      installedUpdateDisabledReason: Le,
      installedCanUninstall: gt,
      installedUninstallDisabledReason: ft,
      installedMigrationSummary: Ze,
      updateInfoForDep: je,
      updateStatusLabel: mt,
      updateStatusIcon: lt,
      updateStatusBusy: Ye,
      scanInstalledUpdates: bt,
      updateInstalledDependency: De,
      updateAllAvailable: yt,
      refreshAll: kt,
      installTarget: ze,
      closeInstallDialog: wt,
      onInstallChanged: _,
      openUpdateDialog: T,
      uninstallDialogOpen: B,
      uninstallDep: Q,
      uninstallPolicy: oe,
      uninstallRunning: re,
      uninstallPreviewLoading: fe,
      uninstallPreview: Se,
      uninstallExecution: Ne,
      uninstallCode: Ve,
      uninstallError: Xe,
      uninstallRequiredBy: Je,
      uninstallBlockedReason: Ae,
      uninstallActionBlockedReason: ke,
      uninstallPhase: rt,
      uninstallElapsedSec: ut,
      openUninstallDialog: Ce,
      previewUninstall: Fe,
      executionStepLabel: Qe,
      runUninstall: Yt
    } = t, St = K(() => R.value || d.value.length > 0);
    function Ct(_e) {
      const U = je(_e);
      return !!(U && U.status !== "current");
    }
    const It = D(null), et = D(null), Dt = K(() => [
      { label: "Refresh", action: () => {
        kt();
      }, disabled: V.value || me.value },
      ...St.value ? [{ label: "Scan updates again", action: () => {
        bt();
      }, disabled: A.value || R.value || V.value }] : [],
      { label: S.value, action: $t }
    ]);
    function _t() {
      const _e = It.value?.getBoundingClientRect();
      _e && (et.value = { x: _e.right - xb, y: _e.bottom + 4 });
    }
    function $t() {
      x.value = !0;
    }
    return (_e, U) => (a(), r("div", om, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: ne(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", im, [
        h(o(I), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        U[10] || (U[10] = $(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", sm, [
        u("div", am, [
          h(o(I), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          U[11] || (U[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          U[12] || (U[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", lm, [
        o(C) ? (a(), le(Tf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", rm, [
          h(Kf),
          u("section", null, [
            u("div", um, [
              h(Do, {
                modelValue: o(H),
                "onUpdate:modelValue": U[0] || (U[0] = (L) => vt(H) ? H.value = L : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              h(o(xn), {
                modelValue: o(se),
                "onUpdate:modelValue": U[1] || (U[1] = (L) => vt(se) ? se.value = L : null),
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
              u("div", dm, [
                u("span", cm, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(q)} installed`), 1),
                St.value ? (a(), le(o(de), {
                  key: 0,
                  size: "small",
                  disabled: o(R) || o(A),
                  onClick: o(yt)
                }, {
                  default: ee(() => [
                    h(o(I), {
                      icon: o(R) ? "tabler:loader-2" : "tabler:download",
                      class: ne(["km-i", o(R) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    U[13] || (U[13] = $(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), le(o(de), {
                  key: 1,
                  size: "small",
                  disabled: o(A) || o(V) || o(q) === 0,
                  onClick: o(bt)
                }, {
                  default: ee(() => [
                    h(o(I), {
                      icon: o(A) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ne(["km-i", o(A) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    U[14] || (U[14] = $(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: It,
                  class: "km-more"
                }, [
                  h(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!et.value,
                    onClick: _t
                  }, {
                    icon: ee(({ class: L }) => [
                      h(o(I), {
                        icon: "tabler:dots",
                        class: ne(L),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            o(z) ? (a(), r("div", pm, [
              $(c(o(z).message) + " ", 1),
              o(z).code ? (a(), r("code", fm, "(" + c(o(z).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            o(v) ? (a(), r("div", mm, c(o(v)), 1)) : m("", !0),
            !o(b) && o(g) ? (a(), r("div", bm, [
              U[16] || (U[16] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              h(o(de), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: $t
              }, {
                default: ee(() => [...U[15] || (U[15] = [
                  $("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(N) ? (a(), r("div", vm, c(o(N)), 1)) : m("", !0),
            o(me) || o(V) ? (a(), r("div", hm, [
              h(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              U[17] || (U[17] = $(" Loading modules… ", -1))
            ])) : o(M).length > 0 ? (a(), r(X, { key: 5 }, [
              o(F).length ? (a(), r("div", gm, [
                u("div", ym, [
                  h(o(I), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  U[18] || (U[18] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  U[19] || (U[19] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", km, [
                  u("div", wm, [
                    (a(!0), r(X, null, pe(o(F), (L) => (a(), le(qo, {
                      key: o(Pn)(L),
                      class: "feat-card",
                      module: L,
                      onOpen: ($e) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              u("div", null, [
                u("div", Sm, [
                  h(o(I), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Cm, c(o(F).length ? "All modules" : "Available"), 1),
                  u("span", Im, c(o(M).length) + " available", 1)
                ]),
                u("div", _m, [
                  u("div", $m, [
                    (a(!0), r(X, null, pe(o(J), (L) => (a(), le(qo, {
                      key: o(Pn)(L),
                      class: "mod-card",
                      module: L,
                      onOpen: ($e) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !o(N) && o(O).length === 0 ? (a(), le($n, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(b) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(b) ? void 0 : "Set Hub token",
              onCta: $t
            }, null, 8, ["title", "hint", "cta"])) : !o(N) && o(H) ? (a(), le($n, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(N) ? m("", !0) : (a(), le($n, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(w).length > 0 || o(p) ? (a(), r("section", xm, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": o(y),
              onClick: U[2] || (U[2] = (L) => y.value = !o(y))
            }, [
              h(o(I), {
                icon: o(y) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              U[20] || (U[20] = u("span", { class: "km-h2" }, "Installed", -1)),
              ve((a(), r("span", Lm, [
                $(c(o(Y).length), 1),
                o(Y).length !== o(q) ? (a(), r(X, { key: 0 }, [
                  $(" of " + c(o(q)), 1)
                ], 64)) : m("", !0),
                $(" module" + c(o(Y).length === 1 ? "" : "s"), 1),
                o(ue) > 0 && o(ue) !== o(q) ? (a(), r(X, { key: 1 }, [
                  $(", " + c(o(G)) + " of " + c(o(ue)) + " from the Hub catalog", 1)
                ], 64)) : m("", !0)
              ])), [
                [o(Ie)]
              ]),
              o(d).length ? (a(), r("span", zm, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Om),
            o(y) ? (a(), r(X, { key: 0 }, [
              o(p) ? (a(), r("div", Am, c(o(p)), 1)) : m("", !0),
              o(w).length > 0 ? (a(), r("div", Em, [
                h(Do, {
                  modelValue: o(E),
                  "onUpdate:modelValue": U[3] || (U[3] = (L) => vt(E) ? E.value = L : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                h(o(xn), {
                  modelValue: o(j),
                  "onUpdate:modelValue": U[4] || (U[4] = (L) => vt(j) ? j.value = L : null),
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
              o(Y).length > 0 ? (a(), r("div", Mm, [
                u("div", Tm, [
                  (a(!0), r(X, null, pe(o(Y), (L) => (a(), r("button", {
                    key: L.id,
                    class: ne(["inst-row", Ct(L) && "has-update"]),
                    style: Rt({ "--accent": o(ae)(L) }),
                    onClick: ($e) => o(k)(L)
                  }, [
                    u("span", Rm, [
                      h(o(I), {
                        icon: o(he)(L),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Dm, [
                      u("span", Vm, [
                        ve((a(), r("span", Bm, [
                          $(c(L.component), 1)
                        ])), [
                          [o(Ie)]
                        ]),
                        o(Fn)(o(te)(L.component)) ? (a(), r("span", Fm, "app")) : m("", !0),
                        u("span", {
                          class: ne(["hub-tag kx-tag-sm", o(ge)(L) && "inst-common badge-installed"])
                        }, c(o(Ge)(L)), 3),
                        o(Re)(L) ? (a(), r("span", Hm, [
                          h(o(I), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          U[21] || (U[21] = $("private", -1))
                        ])) : m("", !0),
                        L.source ? (a(), r("span", {
                          key: 2,
                          class: ne(["hub-tag kx-tag-sm", L.source === "hub" && "inst-common"])
                        }, c(L.source), 3)) : m("", !0),
                        Ct(L) ? (a(), r("span", {
                          key: 3,
                          class: ne(["hub-tag kx-tag-sm inst-update", o(je)(L)?.status]),
                          title: o(je)(L)?.message || ""
                        }, [
                          h(o(I), {
                            icon: o(lt)(L),
                            class: ne(o(Ye)(L) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          $(c(o(mt)(L)), 1)
                        ], 10, Um)) : m("", !0)
                      ]),
                      ve((a(), r("span", jm, [
                        $(c(L.id), 1),
                        o(ct)(L) ? (a(), r(X, { key: 0 }, [
                          $(" · " + c(o(ct)(L)), 1)
                        ], 64)) : m("", !0)
                      ])), [
                        [o(Ie)]
                      ]),
                      o(je)(L)?.message ? ve((a(), r("span", Nm, [
                        $(c(o(je)(L)?.message), 1)
                      ])), [
                        [o(Ie)]
                      ]) : m("", !0)
                    ]),
                    u("span", Km, c(o(it)(L)), 1),
                    u("span", qm, c(o(Ze)(L)), 1),
                    u("div", Wm, [
                      o(je)(L)?.status === "available" || o(Ye)(L) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Ye)(L) || o(R),
                        "aria-label": `Update ${L.component}`,
                        onClick: Tt(($e) => o(De)(L), ["stop"])
                      }, [
                        h(o(I), {
                          icon: o(lt)(L),
                          class: ne(["km-i", o(Ye)(L) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, Gm)) : o(pt)(L) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(R),
                        "aria-label": `Open update planner for ${L.component}`,
                        onClick: Tt(($e) => o(T)(L), ["stop"])
                      }, [
                        h(o(I), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Zm)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(Le)(L),
                        "aria-label": `Cannot update ${L.component}: ${o(Le)(L)}`
                      }, [
                        h(o(I), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Ym)),
                      o(gt)(L) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${L.component}`,
                        onClick: Tt(($e) => o(Ce)(L), ["stop"])
                      }, [
                        h(o(I), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Xm)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(ft)(L),
                        "aria-label": `Cannot uninstall ${L.component}: ${o(ft)(L)}`
                      }, [
                        h(o(I), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Jm))
                    ]),
                    h(o(I), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, Pm))), 128))
                ])
              ])) : o(w).length > 0 ? (a(), le($n, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      et.value ? (a(), le(Dl, {
        key: 4,
        x: et.value.x,
        y: et.value.y,
        items: Dt.value,
        onClose: U[5] || (U[5] = (L) => et.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      h(wi, {
        open: o(x),
        "onUpdate:open": U[6] || (U[6] = (L) => vt(x) ? x.value = L : null),
        anchor: It.value,
        align: "right",
        width: 300
      }, {
        default: ee(() => [
          h(nm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(ze) ? (a(), le(Rc, {
        key: 5,
        open: !0,
        mode: o(ze).mode,
        component: o(ze).component,
        version: o(ze).version,
        "current-id": o(ze).currentId,
        "catalog-item": o(ze).catalogItem,
        "installed-dep": o(ze).installedDep,
        onClose: o(wt),
        onChanged: o(_)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      h(o(di), {
        visible: o(B),
        "onUpdate:visible": U[9] || (U[9] = (L) => vt(B) ? B.value = L : null),
        modal: "",
        closable: !o(re),
        "dismissable-mask": !o(re),
        "close-on-escape": !o(re),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...U[22] || (U[22] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          h(o(de), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(re),
            onClick: U[8] || (U[8] = (L) => B.value = !1)
          }, {
            default: ee(() => [...U[35] || (U[35] = [
              $("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          h(o(de), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(re) || o(fe),
            onClick: o(Fe)
          }, {
            default: ee(() => [
              h(o(I), {
                icon: o(fe) ? "tabler:loader-2" : "tabler:eye",
                class: ne(["km-i", o(fe) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U[36] || (U[36] = $(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          h(o(de), {
            size: "small",
            severity: "danger",
            disabled: !!o(ke),
            title: o(ke) || void 0,
            onClick: o(Yt)
          }, {
            default: ee(() => [
              h(o(I), {
                icon: o(re) ? "tabler:loader-2" : "tabler:trash",
                class: ne(["km-i", o(re) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              U[37] || (U[37] = $(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          u("div", Qm, [
            u("p", eb, [
              U[23] || (U[23] = $(" Uninstall ", -1)),
              u("code", tb, c(o(Q)?.component), 1),
              u("span", nb, "(" + c(o(Q)?.id) + ")", 1)
            ]),
            u("div", null, [
              U[24] || (U[24] = u("label", { class: "km-label" }, "Migration policy", -1)),
              h(o(xn), {
                modelValue: o(oe),
                "onUpdate:modelValue": U[7] || (U[7] = (L) => vt(oe) ? oe.value = L : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              U[25] || (U[25] = u("p", { class: "km-req-desc" }, [
                $("Default "),
                u("code", { class: "km-mono" }, "block"),
                $(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                $(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(Xe) ? (a(), r("div", ob, [
              o(Ve) ? (a(), r("span", ib, c(o(Ve)), 1)) : m("", !0),
              $(c(o(Xe)) + " ", 1),
              o(Je).length ? (a(), r("div", sb, "required by: " + c(o(Je).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(Ae) ? (a(), r("div", ab, [
              U[26] || (U[26] = u("strong", null, "Uninstall blocked:", -1)),
              $(" " + c(o(Ae)), 1)
            ])) : m("", !0),
            o(fe) ? (a(), r("div", lb, [
              h(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              U[27] || (U[27] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Se) ? (a(), r("div", rb, [
              o(Se).warnings?.length ? (a(), r("div", ub, [
                (a(!0), r(X, null, pe(o(Se).warnings, (L) => (a(), r("div", { key: L }, c(L), 1))), 128))
              ])) : m("", !0),
              o(Se).removed?.length ? (a(), r("div", db, [
                U[29] || (U[29] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(X, null, pe(o(Se).removed, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  h(o(I), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", cb, c(L.name || L.component), 1),
                  U[28] || (U[28] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", pb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept?.length ? (a(), r("div", fb, [
                U[31] || (U[31] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(X, null, pe(o(Se).kept, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  h(o(I), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", mb, c(L.name || L.component), 1),
                  U[30] || (U[30] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", bb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept_under_uncertainty?.length ? (a(), r("div", vb, [
                U[33] || (U[33] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(X, null, pe(o(Se).kept_under_uncertainty, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  h(o(I), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", hb, c(L.name || L.component), 1),
                  U[32] || (U[32] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", gb, c(L.reason || L.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(Ne).length ? (a(), r("div", yb, [
              U[34] || (U[34] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(X, null, pe(o(Ne), (L, $e) => (a(), r("div", {
                key: `${L.step}-${$e}`,
                class: ne(["km-ledger-row", L.status === "failed" || L.status === "rollback_failed" ? "km-ledger-bad" : L.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", kb, c($e + 1), 1),
                u("span", wb, c(o(Qe)(L)), 1),
                u("span", Sb, c(L.status), 1),
                L.message ? (a(), r("span", Cb, c(L.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(re) ? (a(), r("div", Ib, [
              h(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", _b, c(o(rt)), 1),
              u("span", $b, c(o(ut)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Tb = {
  rootComponent: Ob,
  plugins: [Ki]
};
export {
  Tb as mountConfig
};
//# sourceMappingURL=lazy-mount-DHc1QTjg.js.map
