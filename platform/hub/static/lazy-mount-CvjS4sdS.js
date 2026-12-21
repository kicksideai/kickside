import { s as Rt, B as zt, a as Ko, b as nn, c as rn, f as vt, R as mo, L as qo, d as Me, v as tn, e as wi, U as Si, I as wo, g as _i, r as Wo, h as Ii, i as Go, j as Zo, C as Ci, k as $i, S as Yo, _ as xi, x as sn, m as Oi, z as Xo, n as Dn, o as pn, T as fn, F as Li, M as So, p as zi, q as Ai, Y as Ei, t as Mi, u as Ti, D as Pi, O as Ri, $ as Di, J as Vi, w as en, y as Bi, P as Fi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as Z, createElementVNode as l, renderSlot as ce, createTextVNode as L, toDisplayString as c, resolveComponent as ze, resolveDirective as bo, withDirectives as Ne, createBlock as be, resolveDynamicComponent as vn, withCtx as Q, createCommentVNode as f, normalizeClass as ie, computed as j, createVNode as b, Transition as Jo, Fragment as Y, renderList as ae, normalizeProps as Ui, createSlots as Hi, withModifiers as En, defineComponent as qt, ref as B, watch as Ke, nextTick as gn, onBeforeUnmount as ho, normalizeStyle as Kt, onUnmounted as vo, onMounted as Kn, unref as n, useId as ji, vModelText as Mn, vShow as mn, vModelCheckbox as Ni, isRef as Tt, withKeys as Ki } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as qi, m as yn, r as gt, a as Vn, b as an, c as Bn, K as qe, e as Te, d as Qn, f as Wi, i as _o, u as Gi, g as Io, h as Zi, j as Fn, k as Yi, l as Xi, n as Ji, o as Qi, p as es, q as Qo, t as go, v as ts, w as ln, x as kn, y as An, z as he, A as ns, B as os, C as is, D as ss, E as as, F as hn, G as wn, H as Un, I as on } from "./requiredSetup-BqtrYH78.js";
import { api as qn, loadByTagName as ei, host as ti, on as ls } from "@wippy-fe/proxy";
var Wn = {
  name: "SpinnerIcon",
  extends: Rt
};
function rs(e) {
  return ps(e) || cs(e) || ds(e) || us();
}
function us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ds(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function cs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ps(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function fs(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), rs(t[0] || (t[0] = [l("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Wn.render = fs;
var ms = `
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
`, bs = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": nn(o.value) && String(o.value).length === 1,
      "p-badge-dot": Ko(o.value) && !s.$slots.default,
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
}, hs = zt.extend({
  name: "badge",
  style: ms,
  classes: bs
}), vs = {
  name: "BaseBadge",
  extends: rn,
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
  style: hs,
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
  return (t = gs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function gs(e) {
  var t = ys(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function ys(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ni = {
  name: "Badge",
  extends: vs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return vt(Co(Co({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ks = ["data-p"];
function ws(e, t, o, s, i, r) {
  return a(), u("span", Z({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [ce(e.$slots, "default", {}, function() {
    return [L(c(e.value), 1)];
  })], 16, ks);
}
ni.render = ws;
var Ss = `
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
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function ht(e, t, o) {
  return (t = _s(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function _s(e) {
  var t = Is(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Is(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Cs = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", ht(ht(ht(ht(ht(ht(ht(ht(ht({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", ht({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, $s = zt.extend({
  name: "button",
  style: Ss,
  classes: Cs
}), xs = {
  name: "BaseButton",
  extends: rn,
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
  style: $s,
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
function Re(e, t, o) {
  return (t = Os(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Os(e) {
  var t = Ls(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Ls(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var de = {
  name: "Button",
  extends: xs,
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
      return Ko(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return vt(Re(Re(Re(Re(Re(Re(Re(Re(Re(Re({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return vt(Re(Re({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return vt(Re(Re({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Wn,
    Badge: ni
  },
  directives: {
    ripple: mo
  }
}, zs = ["data-p"], As = ["data-p"];
function Es(e, t, o, s, i, r) {
  var m = ze("SpinnerIcon"), h = ze("Badge"), v = bo("ripple");
  return e.asChild ? ce(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : Ne((a(), be(vn(e.as), Z({
    key: 0,
    class: e.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: Q(function() {
      return [ce(e.$slots, "default", {}, function() {
        return [e.loading ? ce(e.$slots, "loadingicon", Z({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", Z({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), be(m, Z({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ce(e.$slots, "icon", Z({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", Z({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": r.dataIconP
          }, e.ptm("icon")), null, 16, zs)) : f("", !0)];
        }), e.label ? (a(), u("span", Z({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": r.dataLabelP
        }), c(e.label), 17, As)) : f("", !0), e.badge ? (a(), be(h, {
          key: 3,
          value: e.badge,
          class: ie(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : f("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
de.render = Es;
var yo = {
  name: "TimesIcon",
  extends: Rt
};
function Ms(e) {
  return Ds(e) || Rs(e) || Ps(e) || Ts();
}
function Ts() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ps(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function Rs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ds(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Vs(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ms(t[0] || (t[0] = [l("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
yo.render = Vs;
var oi = {
  name: "WindowMaximizeIcon",
  extends: Rt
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
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function Hs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function js(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ns(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Bs(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
oi.render = Ns;
var ii = {
  name: "WindowMinimizeIcon",
  extends: Rt
};
function Ks(e) {
  return Zs(e) || Gs(e) || Ws(e) || qs();
}
function qs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ws(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function Gs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Zs(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ys(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ks(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = Ys;
var Xs = zt.extend({
  name: "focustrap-directive"
}), Js = wi.extend({
  style: Xs
});
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function $o(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function xo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? $o(Object(o), !0).forEach(function(s) {
      Qs(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : $o(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Qs(e, t, o) {
  return (t = ea(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ea(e) {
  var t = ta(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function ta(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var na = Js.extend("focustrap", {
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
      var s = this, i = o.value || {}, r = i.onFocusIn, m = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(h) {
        h.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var k = function($) {
              var S = wo($) ? wo($, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? $ : tn(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : tn($);
              return nn(S) ? S : $.nextSibling && k($.nextSibling);
            };
            Me(k(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(h) {
        return r && r(h);
      }, t.$_pfocustrap_focusoutlistener = function(h) {
        return m && m(h);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: xo(xo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, r = i === void 0 ? "" : i, m = s.firstFocusableSelector, h = m === void 0 ? "" : m, v = s.autoFocus, k = v === void 0 ? !1 : v, C = tn(t, "[autofocus]".concat(this.getComputedSelector(r)));
      k && !C && (C = tn(t, this.getComputedSelector(h))), Me(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, r = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? tn(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Me(r);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, r = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? qo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Me(r);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, r = i.tabIndex, m = r === void 0 ? 0 : r, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, k = i.lastFocusableSelector, C = k === void 0 ? "" : k, $ = function(U) {
        return Si("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: m,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: U?.bind(s)
        });
      }, S = $(this.onFirstHiddenElementFocus), O = $(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = O, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), O.$_pfocustrap_firsthiddenfocusableelement = S, O.$_pfocustrap_focusableselector = C, O.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(O);
    }
  }
});
function Oo() {
  Ii({
    variableName: Wo("scrollbar.width").name
  });
}
function Lo() {
  _i({
    variableName: Wo("scrollbar.width").name
  });
}
var oa = `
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
`, ia = {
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
}, sa = {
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
}, aa = zt.extend({
  name: "dialog",
  style: oa,
  classes: sa,
  inlineStyles: ia
}), la = {
  name: "BaseDialog",
  extends: rn,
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
  style: aa,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, si = {
  name: "Dialog",
  extends: la,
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
      this.modal && !this.isUnstyled && Oi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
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
      }, o = this.$slots.footer && t(this.footerContainer);
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Me(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Oo() : Lo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Oo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Lo();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", xi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Yo(document.body, {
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
          var s = Zo(t.container), i = Ci(t.container), r = o.pageX - t.lastPageX, m = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + r, k = h.top + m, C = $i(), $ = getComputedStyle(t.container), S = parseFloat($.marginLeft), O = parseFloat($.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < C.width && (t.lastPageX = o.pageX, t.container.style.left = v - S + "px"), k >= t.minY && k + i < C.height && (t.lastPageY = o.pageY, t.container.style.top = k - O + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - S + "px", t.lastPageY = o.pageY, t.container.style.top = k - O + "px");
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
      return vt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: mo,
    focustrap: na
  },
  components: {
    Button: de,
    Portal: Go,
    WindowMinimizeIcon: ii,
    WindowMaximizeIcon: oi,
    TimesIcon: yo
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
function Ao(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zo(Object(o), !0).forEach(function(s) {
      ra(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : zo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function ra(e, t, o) {
  return (t = ua(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ua(e) {
  var t = da(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function da(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ca = ["data-p"], pa = ["aria-labelledby", "aria-modal", "data-p"], fa = ["id"], ma = ["data-p"];
function ba(e, t, o, s, i, r) {
  var m = ze("Button"), h = ze("Portal"), v = bo("focustrap");
  return a(), be(h, {
    appendTo: e.appendTo
  }, {
    default: Q(function() {
      return [i.containerVisible ? (a(), u("div", Z({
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
      }, e.ptm("mask")), [b(Jo, Z({
        name: "p-dialog",
        onEnter: r.onEnter,
        onAfterEnter: r.onAfterEnter,
        onBeforeLeave: r.onBeforeLeave,
        onLeave: r.onLeave,
        onAfterLeave: r.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: Q(function() {
          return [e.visible ? Ne((a(), u("div", Z({
            key: 0,
            ref: r.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": r.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": r.dataP
          }, e.ptmi("root")), [e.$slots.container ? ce(e.$slots, "container", {
            key: 0,
            closeCallback: r.close,
            maximizeCallback: function(C) {
              return r.maximize(C);
            },
            initDragCallback: r.initDrag
          }) : (a(), u(Y, {
            key: 1
          }, [e.showHeader ? (a(), u("div", Z({
            key: 0,
            ref: r.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return r.initDrag && r.initDrag.apply(r, arguments);
            })
          }, e.ptm("header")), [ce(e.$slots, "header", {
            class: ie(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", Z({
              key: 0,
              id: r.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, fa)) : f("", !0)];
          }), l("div", Z({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ce(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(C) {
              return r.maximize(C);
            }
          }, function() {
            return [b(m, Z({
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
              icon: Q(function(k) {
                return [ce(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), be(vn(r.maximizeIconComponent), Z({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : f("", !0), e.closable ? ce(e.$slots, "closebutton", {
            key: 1,
            closeCallback: r.close
          }, function() {
            return [b(m, Z({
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
              icon: Q(function(k) {
                return [ce(e.$slots, "closeicon", {}, function() {
                  return [(a(), be(vn(e.closeIcon ? "span" : "TimesIcon"), Z({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : f("", !0)], 16)], 16)) : f("", !0), l("div", Z({
            ref: r.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": r.dataP
          }, Ao(Ao({}, e.contentProps), e.ptm("content"))), [ce(e.$slots, "default")], 16, ma), e.footer || e.$slots.footer ? (a(), u("div", Z({
            key: 1,
            ref: r.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ce(e.$slots, "footer", {}, function() {
            return [L(c(e.footer), 1)];
          })], 16)) : f("", !0)], 64))], 16, pa)), [[v, {
            disabled: !e.modal
          }]]) : f("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ca)) : f("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
si.render = ba;
var ai = {
  name: "BlankIcon",
  extends: Rt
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
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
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
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function wa(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ha(t[0] || (t[0] = [l("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ai.render = wa;
var li = {
  name: "CheckIcon",
  extends: Rt
};
function Sa(e) {
  return $a(e) || Ca(e) || Ia(e) || _a();
}
function _a() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ia(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? so(e, t) : void 0;
  }
}
function Ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $a(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function xa(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Sa(t[0] || (t[0] = [l("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
li.render = xa;
var ri = {
  name: "ChevronDownIcon",
  extends: Rt
};
function Oa(e) {
  return Ea(e) || Aa(e) || za(e) || La();
}
function La() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function za(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ao(e, t) : void 0;
  }
}
function Aa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ea(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ma(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Oa(t[0] || (t[0] = [l("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ri.render = Ma;
var ui = {
  name: "SearchIcon",
  extends: Rt
};
function Ta(e) {
  return Va(e) || Da(e) || Ra(e) || Pa();
}
function Pa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ra(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? lo(e, t) : void 0;
  }
}
function Da(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Va(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ba(e, t, o, s, i, r) {
  return a(), u("svg", Z({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ta(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = Ba;
var Fa = `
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
`, Ua = {
  root: "p-iconfield"
}, Ha = zt.extend({
  name: "iconfield",
  style: Fa,
  classes: Ua
}), ja = {
  name: "BaseIconField",
  extends: rn,
  style: Ha,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, di = {
  name: "IconField",
  extends: ja,
  inheritAttrs: !1
};
function Na(e, t, o, s, i, r) {
  return a(), u("div", Z({
    class: e.cx("root")
  }, e.ptmi("root")), [ce(e.$slots, "default")], 16);
}
di.render = Na;
var Ka = {
  root: "p-inputicon"
}, qa = zt.extend({
  name: "inputicon",
  classes: Ka
}), Wa = {
  name: "BaseInputIcon",
  extends: rn,
  style: qa,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, ci = {
  name: "InputIcon",
  extends: Wa,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ga(e, t, o, s, i, r) {
  return a(), u("span", Z({
    class: r.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ce(e.$slots, "default")], 16);
}
ci.render = Ga;
var pi = {
  name: "BaseInput",
  extends: qi,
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
}, Za = `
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
`, Ya = {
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
}, Xa = zt.extend({
  name: "inputtext",
  style: Za,
  classes: Ya
}), Ja = {
  name: "BaseInputText",
  extends: pi,
  style: Xa,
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
function Qa(e, t, o) {
  return (t = el(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function el(e) {
  var t = tl(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function tl(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fi = {
  name: "InputText",
  extends: Ja,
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
      return vt(Qa({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, nl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function ol(e, t, o, s, i, r) {
  return a(), u("input", Z({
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
  }, r.attrs), null, 16, nl);
}
fi.render = ol;
var il = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, sl = `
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
`, Eo = zt.extend({
  name: "virtualscroller",
  css: sl,
  style: il
}), al = {
  name: "BaseVirtualScroller",
  extends: rn,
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
  style: Eo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Eo.loadCSS({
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
function bn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Mo(Object(o), !0).forEach(function(s) {
      mi(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Mo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function mi(e, t, o) {
  return (t = ll(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ll(e) {
  var t = rl(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function rl(e, t) {
  if (On(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (On(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var bi = {
  name: "VirtualScroller",
  extends: al,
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
      var o = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), r = this.isHorizontal(), m = i ? t.every(function(p) {
        return p > -1;
      }) : t > -1;
      if (m) {
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, $ = v.scrollLeft, S = $ === void 0 ? 0 : $, O = this.calculateNumItems(), _ = O.numToleratedItems, U = this.getContentPosition(), T = this.itemSize, q = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 ? arguments[1] : void 0;
          return g <= te ? 0 : g;
        }, z = function(g, te, P) {
          return g * te + P;
        }, D = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: te,
            behavior: s
          });
        }, A = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, G = !1;
        i ? (A = {
          rows: q(t[0], _[0]),
          cols: q(t[1], _[1])
        }, D(z(A.cols, T[1], U.left), z(A.rows, T[0], U.top)), G = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = A.rows !== h.rows || A.cols !== h.cols) : (A = q(t, _), r ? D(z(A, T, U.left), C) : D(S, z(A, T, U.top)), G = this.lastScrollPos !== (r ? S : C), d = A !== h), this.isRangeChanged = d, G && (this.first = A);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var r = this.isBoth(), m = this.isHorizontal(), h = r ? t.every(function(T) {
          return T > -1;
        }) : t > -1;
        if (h) {
          var v = this.getRenderedRange(), k = v.first, C = v.viewport, $ = function() {
            var q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, z = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: q,
              top: z,
              behavior: i
            });
          }, S = o === "to-start", O = o === "to-end";
          if (S) {
            if (r)
              C.first.rows - k.rows > t[0] ? $(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && $((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var _ = (C.first - 1) * this.itemSize;
              m ? $(_, 0) : $(0, _);
            }
          } else if (O) {
            if (r)
              C.last.rows - k.rows <= t[0] + 1 ? $(C.first.cols * this.itemSize[1], (C.first.rows + 1) * this.itemSize[0]) : C.last.cols - k.cols <= t[1] + 1 && $((C.first.cols + 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.last - k <= t + 1) {
              var U = (C.first + 1) * this.itemSize;
              m ? $(U, 0) : $(0, U);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function($, S) {
        return Math.floor($ / (S || $));
      }, o = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), r = this.isHorizontal(), m = this.element, h = m.scrollTop, v = m.scrollLeft;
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), r = this.element ? this.element.offsetWidth - i.left : 0, m = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, O) {
        return Math.ceil(S / (O || S));
      }, v = function(S) {
        return Math.ceil(S / 2);
      }, k = t ? {
        rows: h(m, s[0]),
        cols: h(r, s[1])
      } : h(o ? r : m, s), C = this.d_numToleratedItems || (t ? [v(k.rows), v(k.cols)] : v(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: C
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), r = i.numItemsInViewport, m = i.numToleratedItems, h = function(C, $, S) {
        var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + $ + (C < S ? 2 : 3) * S, O);
      }, v = o ? {
        rows: h(s.rows, r.rows, m[0]),
        cols: h(s.cols, r.cols, m[1], !0)
      } : h(s, r, m);
      this.last = v, this.numItemsInViewport = r, this.d_numToleratedItems = m, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = o ? Array.from({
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
          var r = [pn(t.element), fn(t.element)], m = r[0], h = r[1];
          (o || s) && (t.element.style.width = m < t.defaultWidth ? m + "px" : t.scrollWidth || t.defaultWidth + "px"), (o || i) && (t.element.style.height = h < t.defaultHeight ? h + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, r = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), m = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), h = function(k, C) {
          return t.element.style[k] = C;
        };
        o || s ? (h("height", m), h("width", r)) : h("height", m);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), r = this.getContentPosition(), m = function(v, k, C) {
          var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = bn(bn({}, t.spacerStyle), mi({}, "".concat(v), (k || []).length * C + $ + "px"));
        };
        s ? (m("height", o, this.itemSize[0], r.y), m("width", this.columns || o[1], this.itemSize[1], r.x)) : i ? m("width", this.columns || o, this.itemSize, r.x) : m("height", o, this.itemSize, r.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), r = t ? t.first : this.first, m = function(C, $) {
          return C * $;
        }, h = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = bn(bn({}, o.contentStyle), {
            transform: "translate3d(".concat(C, "px, ").concat($, "px, 0)")
          });
        };
        if (s)
          h(m(r.cols, this.itemSize[1]), m(r.rows, this.itemSize[0]));
        else {
          var v = m(r, this.itemSize);
          i ? h(v, 0) : h(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var o = this, s = t.target, i = this.isBoth(), r = this.isHorizontal(), m = this.getContentPosition(), h = function(le, N) {
        return le ? le > N ? le - N : le : 0;
      }, v = function(le, N) {
        return Math.floor(le / (N || le));
      }, k = function(le, N, K, H, re, M) {
        return le <= re ? re : M ? K - H - re : N + re - 1;
      }, C = function(le, N, K, H, re, M, F, X) {
        if (le <= M) return 0;
        var ee = Math.max(0, F ? le < N ? K : le - M : le > N ? K : le - 2 * M), ne = o.getLast(ee, X);
        return ee > ne ? ne - re : ee;
      }, $ = function(le, N, K, H, re, M) {
        var F = N + H + 2 * re;
        return le >= re && (F += re + 1), o.getLast(F, M);
      }, S = h(s.scrollTop, m.top), O = h(s.scrollLeft, m.left), _ = i ? {
        rows: 0,
        cols: 0
      } : 0, U = this.last, T = !1, q = this.lastScrollPos;
      if (i) {
        var z = this.lastScrollPos.top <= S, D = this.lastScrollPos.left <= O;
        if (!this.appendOnly || this.appendOnly && (z || D)) {
          var A = {
            rows: v(S, this.itemSize[0]),
            cols: v(O, this.itemSize[1])
          }, d = {
            rows: k(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: k(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D)
          };
          _ = {
            rows: C(A.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: C(A.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D, !0)
          }, U = {
            rows: $(A.rows, _.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: $(A.cols, _.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, T = _.rows !== this.first.rows || U.rows !== this.last.rows || _.cols !== this.first.cols || U.cols !== this.last.cols || this.isRangeChanged, q = {
            top: S,
            left: O
          };
        }
      } else {
        var G = r ? O : S, p = this.lastScrollPos <= G;
        if (!this.appendOnly || this.appendOnly && p) {
          var g = v(G, this.itemSize), te = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          _ = C(g, te, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), U = $(g, _, this.last, this.numItemsInViewport, this.d_numToleratedItems), T = _ !== this.first || U !== this.last || this.isRangeChanged, q = G;
        }
      }
      return {
        first: _,
        last: U,
        isRangeChanged: T,
        scrollPos: q
      };
    },
    onScrollChange: function(t) {
      var o = this.onScrollPositionChange(t), s = o.first, i = o.last, r = o.isRangeChanged, m = o.scrollPos;
      if (r) {
        var h = {
          first: s,
          last: i
        };
        if (this.setContentPosition(h), this.first = s, this.last = i, this.lastScrollPos = m, this.$emit("scroll-index-change", h), this.lazy && this.isPageChanged(s)) {
          var v, k, C = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, $ = this.lazyLoadState.first !== C.first || this.lazyLoadState.last !== C.last;
          $ && this.$emit("lazy-load", C), this.lazyLoadState = C;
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
        if (Dn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), r = [pn(t.element), fn(t.element)], m = r[0], h = r[1], v = m !== t.defaultWidth, k = h !== t.defaultHeight, C = o ? v || k : i ? v : s ? k : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = m, t.defaultHeight = h, t.defaultContentWidth = pn(t.content), t.defaultContentHeight = fn(t.content), t.init());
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
      this.content = t || this.content || Xo(this.element, '[data-pc-section="content"]');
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
}, ul = ["tabindex"];
function dl(e, t, o, s, i, r) {
  var m = ze("SpinnerIcon");
  return e.disabled ? (a(), u(Y, {
    key: 1
  }, [ce(e.$slots, "default"), ce(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: r.loadedColumns
  })], 64)) : (a(), u("div", Z({
    key: 0,
    ref: r.elementRef,
    class: r.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    })
  }, e.ptmi("root")), [ce(e.$slots, "content", {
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
    return [l("div", Z({
      ref: r.contentRef,
      class: r.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), u(Y, null, ae(r.loadedItems, function(h, v) {
      return ce(e.$slots, "item", {
        key: v,
        item: h,
        options: r.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", Z({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : f("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", Z({
    key: 1,
    class: r.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(Y, {
    key: 0
  }, ae(i.loaderArr, function(h, v) {
    return ce(e.$slots, "loader", {
      key: v,
      options: r.getLoaderOptions(v, r.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : f("", !0), ce(e.$slots, "loadingicon", {}, function() {
    return [b(m, Z({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : f("", !0)], 16, ul));
}
bi.render = dl;
var cl = `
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
`, pl = {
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
    var o = t.instance, s = t.props, i = t.state, r = t.option, m = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": o.isSelected(r) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === m,
      "p-disabled": o.isOptionDisabled(r)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, fl = zt.extend({
  name: "select",
  style: cl,
  classes: pl
}), ml = {
  name: "BaseSelect",
  extends: pi,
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
  style: fl,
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
function bl(e) {
  return yl(e) || gl(e) || vl(e) || hl();
}
function hl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vl(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ro(e, t) : void 0;
  }
}
function gl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function yl(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function To(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Po(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? To(Object(o), !0).forEach(function(s) {
      Nt(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : To(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Nt(e, t, o) {
  return (t = kl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function kl(e) {
  var t = wl(e, "string");
  return Ln(t) == "symbol" ? t : t + "";
}
function wl(e, t) {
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
  extends: ml,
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
      return this.optionLabel ? en(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? en(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? en(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? en(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return en(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return en(t, this.optionGroupChildren);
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
      if (Di())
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
          !s && Vi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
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
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && nn(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? tn(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? qo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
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
      sn.set("overlay", t, this.$primevue.config.zIndex.overlay), Yo(t, {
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
      sn.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Ti(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Zo(this.$el) + "px", Pi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Mi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Ei() && t.hide();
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
          Me(t.$refs.focusInput);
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
      return Ai(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return nn(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return zi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return So(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? So(this.visibleOptions.slice(0, t), function(i) {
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
      return nn(this.searchValue) && (i = this.visibleOptions.findIndex(function(m) {
        return s.isOptionExactMatched(m);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(m) {
        return s.isOptionStartsWith(m);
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
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = Xo(t.list, 'li[id="'.concat(s, '"]'));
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
        var m = o.getOptionGroupChildren(i);
        return m && m.forEach(function(h) {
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
        var s = Li.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], r = [];
          return i.forEach(function(m) {
            var h = t.getOptionGroupChildren(m), v = h.filter(function(k) {
              return s.includes(k);
            });
            v.length > 0 && r.push(Po(Po({}, m), {}, Nt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", bl(v))));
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
      return nn(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return vt(Nt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return vt(Nt(Nt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return vt(Nt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return vt(Nt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: mo
  },
  components: {
    InputText: fi,
    VirtualScroller: bi,
    Portal: Go,
    InputIcon: ci,
    IconField: di,
    TimesIcon: yo,
    ChevronDownIcon: ri,
    SpinnerIcon: Wn,
    SearchIcon: ui,
    CheckIcon: li,
    BlankIcon: ai
  }
}, Sl = ["id", "data-p"], _l = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Il = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Cl = ["data-p"], $l = ["id"], xl = ["id"], Ol = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Ll(e, t, o, s, i, r) {
  var m = ze("SpinnerIcon"), h = ze("InputText"), v = ze("SearchIcon"), k = ze("InputIcon"), C = ze("IconField"), $ = ze("CheckIcon"), S = ze("BlankIcon"), O = ze("VirtualScroller"), _ = ze("Portal"), U = bo("ripple");
  return a(), u("div", Z({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return r.onContainerClick && r.onContainerClick.apply(r, arguments);
    }),
    "data-p": r.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", Z({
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
  }, e.ptm("label")), null, 16, _l)) : (a(), u("span", Z({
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
  }, e.ptm("label")), [ce(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var T;
    return [L(c(r.label === "p-emptylabel" ? " " : (T = r.label) !== null && T !== void 0 ? T : "empty"), 1)];
  })], 16, Il)), r.isClearIconVisible ? ce(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: r.onClearClick
  }, function() {
    return [(a(), be(vn(e.clearIcon ? "i" : "TimesIcon"), Z({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: r.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : f("", !0), l("div", Z({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ce(e.$slots, "loadingicon", {
    key: 0,
    class: ie(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", Z({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), be(m, Z({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ce(e.$slots, "dropdownicon", {
    key: 1,
    class: ie(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), be(vn(e.dropdownIcon ? "span" : "ChevronDownIcon"), Z({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": r.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), b(_, {
    appendTo: e.appendTo
  }, {
    default: Q(function() {
      return [b(Jo, Z({
        name: "p-anchored-overlay",
        onEnter: r.onOverlayEnter,
        onAfterEnter: r.onOverlayAfterEnter,
        onLeave: r.onOverlayLeave,
        onAfterLeave: r.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: Q(function() {
          return [i.overlayVisible ? (a(), u("div", Z({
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
          }, e.ptm("overlay")), [l("span", Z({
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
          }), null, 16), ce(e.$slots, "header", {
            value: e.d_value,
            options: r.visibleOptions
          }), e.filter ? (a(), u("div", Z({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [b(C, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: Q(function() {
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
                default: Q(function() {
                  return [ce(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", Z({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), be(v, Ui(Z({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), l("span", Z({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(r.filterResultMessageText), 17)], 16)) : f("", !0), l("div", Z({
            class: e.cx("listContainer"),
            style: {
              "max-height": r.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [b(O, Z({
            ref: r.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: r.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: r.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Hi({
            content: Q(function(T) {
              var q = T.styleClass, z = T.contentRef, D = T.items, A = T.getItemOptions, d = T.contentStyle, G = T.itemSize;
              return [l("ul", Z({
                ref: function(g) {
                  return r.listRef(g, z);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), q],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, ae(D, function(p, g) {
                return a(), u(Y, {
                  key: r.getOptionRenderKey(p, r.getOptionIndex(g, A))
                }, [r.isOptionGroup(p) ? (a(), u("li", Z({
                  key: 0,
                  id: e.$id + "_" + r.getOptionIndex(g, A),
                  style: {
                    height: G ? G + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ce(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: r.getOptionIndex(g, A)
                }, function() {
                  return [l("span", Z({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(r.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, xl)) : Ne((a(), u("li", Z({
                  key: 1,
                  id: e.$id + "_" + r.getOptionIndex(g, A),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: r.getOptionIndex(g, A)
                  }),
                  style: {
                    height: G ? G + "px" : void 0
                  },
                  role: "option",
                  "aria-label": r.getOptionLabel(p),
                  "aria-selected": r.isSelected(p),
                  "aria-disabled": r.isOptionDisabled(p),
                  "aria-setsize": r.ariaSetSize,
                  "aria-posinset": r.getAriaPosInset(r.getOptionIndex(g, A)),
                  onMousedown: function(P) {
                    return r.onOptionSelect(P, p);
                  },
                  onMousemove: function(P) {
                    return r.onOptionMouseMove(P, r.getOptionIndex(g, A));
                  },
                  onClick: t[8] || (t[8] = En(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && r.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === r.getOptionIndex(g, A),
                  "data-p-disabled": r.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, r.getPTItemOptions(p, A, g, "option")), [e.checkmark ? (a(), u(Y, {
                  key: 0
                }, [r.isSelected(p) ? (a(), be($, Z({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), be(S, Z({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : f("", !0), ce(e.$slots, "option", {
                  option: p,
                  selected: r.isSelected(p),
                  index: r.getOptionIndex(g, A)
                }, function() {
                  return [l("span", Z({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(r.getOptionLabel(p)), 17)];
                })], 16, Ol)), [[U]])], 64);
              }), 128)), i.filterValue && (!D || D && D.length === 0) ? (a(), u("li", Z({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "emptyfilter", {}, function() {
                return [L(c(r.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", Z({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "empty", {}, function() {
                return [L(c(r.emptyMessageText), 1)];
              })], 16)) : f("", !0)], 16, $l)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: Q(function(T) {
              var q = T.options;
              return [ce(e.$slots, "loader", {
                options: q
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ce(e.$slots, "footer", {
            value: e.d_value,
            options: r.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", Z({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(r.emptyMessageText), 17)) : f("", !0), l("span", Z({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(r.selectedMessageText), 17), l("span", Z({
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
          }), null, 16)], 16, Cl)) : f("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Sl);
}
Tn.render = Ll;
const zl = 2e3;
function Ro(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), r = Math.max(0, s - t * 2), m = Math.min(Math.max(0, e.requestedWidth), r), h = e.align === "right" ? e.anchor.right - m : e.anchor.left, v = Math.max(t, Math.min(h, s - t - m)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), $ = k < e.requestedMaxHeight && C > k ? "above" : "below", S = $ === "above" ? C : k, O = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), _ = Math.min(Math.max(0, e.panelHeight ?? O), O), U = $ === "above" ? e.anchor.top - o - _ : e.anchor.bottom + o, T = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - T.left),
    width: Math.round(m),
    maxHeight: O,
    side: $,
    top: Math.round(U - T.top)
  };
}
const hi = /* @__PURE__ */ qt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: zl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = B(null), r = B({ position: "fixed", visibility: "hidden" });
    function m() {
      const U = o.anchor, T = i.value;
      if (!U || !T) return;
      const q = U.getBoundingClientRect(), z = o.width === "anchor" ? Math.max(o.minWidth, q.width) : Math.max(o.minWidth, o.width), D = {
        anchor: q,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: z,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, A = Ro(D);
      Object.assign(T.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${A.width}px`,
        maxHeight: `${A.maxHeight}px`,
        visibility: "hidden"
      });
      const d = T.getBoundingClientRect(), G = Ro({
        ...D,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${G.left}px`,
        top: `${G.top}px`,
        width: `${G.width}px`,
        maxHeight: `${G.maxHeight}px`,
        "--anchored-panel-available-height": `${G.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      r.value = p;
    }
    let h = null, v = !1;
    function k() {
      v || !o.open || (v = !0, requestAnimationFrame(() => {
        v = !1, o.open && m();
      }));
    }
    function C() {
      typeof ResizeObserver > "u" || (h = new ResizeObserver(k), i.value && h.observe(i.value), o.anchor && h.observe(o.anchor));
    }
    function $() {
      h?.disconnect(), h = null, v = !1;
    }
    Ke(() => o.open, async (U) => {
      $(), U && (r.value = { position: "fixed", visibility: "hidden" }, await gn(), m(), C());
    }, { immediate: !0 });
    function S(U) {
      if (!o.open) return;
      const T = U.composedPath();
      i.value && T.includes(i.value) || o.anchor && T.includes(o.anchor) || s("update:open", !1);
    }
    function O(U) {
      !o.open || U.key !== "Escape" || (U.preventDefault(), U.stopImmediatePropagation(), s("update:open", !1));
    }
    function _() {
      o.open && m();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", O, !0), window.addEventListener("resize", _), window.addEventListener("scroll", _, !0), ho(() => {
      $(), document.removeEventListener("click", S), document.removeEventListener("keydown", O, !0), window.removeEventListener("resize", _), window.removeEventListener("scroll", _, !0);
    }), (U, T) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Kt(r.value)
    }, [
      ce(U.$slots, "default")
    ], 4)) : f("", !0);
  }
});
function Al(e) {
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
  const o = Al(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, r = t?.maxUnit ?? "day", m = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, $ = 365 * k, S = s - o;
  if (m && S < 0) {
    const U = -S;
    return U < h ? "in <1m" : U < v ? `in ${Math.floor(U / h)}m` : U < k ? `in ${Math.floor(U / v)}h` : `in ${Math.floor(U / k)}d`;
  }
  const O = Math.max(0, S);
  if (O < h) return "just now";
  const _ = i ? " ago" : "";
  return O < v ? `${Math.floor(O / h)}m${_}` : O < k ? `${Math.floor(O / v)}h${_}` : r === "year" ? O < C ? `${Math.floor(O / k)}d${_}` : O < $ ? `${Math.floor(O / C)}mo${_}` : `${Math.floor(O / $)}y${_}` : `${Math.floor(O / k)}d${_}`;
}
function El(e, t) {
  if (e && typeof e == "object") {
    const o = e, s = o.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof o.message == "string" && o.message) return o.message;
  }
  return t;
}
const uo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Ml(e) {
  const t = e.meta?.type || "";
  return t && uo[t] ? t : e.kind;
}
function Tl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Pl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Rl(e, t) {
  return String(e.meta?.icon || t);
}
function yt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function co() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Dl(e) {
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
      const r = o.used_by || [], m = o.used_by_count || r.length || 0;
      if (o.is_root !== !0 && o.transitive === !0 && m === 0) continue;
      const h = s.split("/");
      t.set(s, {
        id: s,
        namespace: h.length > 1 ? h[0] : "",
        name: h[h.length - 1] || s,
        component: s,
        version: o.version || "",
        is_root: o.is_root ?? !o.transitive,
        used_by: r,
        used_by_count: m,
        source: o.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((o) => o.installed !== !1);
}
function Do(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((r) => r.status === "applied").length, s = t.filter((r) => r.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Vl({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: r, installedCanUninstall: m, installedIsPrivate: h }) {
  const v = B(null), k = B(null), C = B(""), $ = B([]), S = B(!1), O = B("readme"), _ = B([]), U = j(() => $.value.filter((K) => K.kind === "env.variable")), T = j(() => $.value.filter((K) => K.kind === "ns.requirement")), q = j(() => {
    const K = {};
    for (const H of $.value) {
      if (H.kind === "env.variable" || H.kind === "ns.requirement") continue;
      const re = Ml(H);
      (K[re] ||= []).push(H);
    }
    return Object.entries(K).map(([H, re]) => ({
      key: H,
      label: uo[H]?.label || H,
      icon: uo[H]?.icon || "tabler:point",
      items: re
    })).sort((H, re) => re.items.length - H.items.length);
  }), z = j(() => _.value.find((K) => K.version === v.value?.version) || _.value[0]), D = j(() => v.value ? s(v.value.component) : void 0), A = j(() => !!(D.value && i(D.value))), d = j(() => D.value && !i(D.value) ? r(D.value) : ""), G = j(() => !!(D.value && m(D.value))), p = j(() => yn(k.value) || !!(D.value && h(D.value)));
  async function g(K) {
    try {
      const H = t.value.find((F) => F.component === K);
      return H?.entries ? H.entries : ((await e.listDependencies({ component: K, includeMigrations: !1 })).dependencies || []).find((F) => F.component === K)?.entries || [];
    } catch (H) {
      return yt("modules:entries", H), [];
    }
  }
  async function te(K, H) {
    if (H && H.full_name) return H;
    const re = o.value.find((M) => Bn(M, K));
    if (re) return re;
    try {
      const M = K.split("/").pop() || K, X = ((await e.browseModules({ query: M, pageSize: 50 })).items || []).find((ee) => Bn(ee, K));
      if (X) return X;
    } catch {
    }
    return { full_name: K, component: K, latest_version: "", type: "library" };
  }
  async function P(K) {
    const H = "component" in K && typeof K.component == "string" && !("full_name" in K) ? K.component : Vn(K), re = s(H), M = "full_name" in K ? K : void 0;
    v.value = {
      component: H,
      label: M ? an(M) : H,
      description: M?.description || "",
      version: re ? gt(re) : String(M?.latest_version || ""),
      installed: !!re,
      installedId: re?.id
    }, k.value = M || null, C.value = "", $.value = [], _.value = [], O.value = "readme", S.value = !0;
    try {
      const [F, X, ee, ne] = await Promise.all([
        te(H, M),
        e.getReadme(H).then((se) => se.content || "").catch(() => ""),
        re ? g(H) : Promise.resolve([]),
        e.listVersions(H).then((se) => se.items || []).catch(() => [])
      ]);
      k.value = F, C.value = X, $.value = ee, _.value = ne, v.value && (v.value = {
        ...v.value,
        label: an(F),
        description: F.description || v.value.description,
        version: re ? gt(re) : String(F.latest_version || v.value.version)
      }), X || (O.value = "overview");
    } finally {
      S.value = !1;
    }
  }
  function le() {
    v.value = null;
  }
  async function N() {
    if (!v.value) return;
    const K = v.value.component, H = s(K);
    v.value = {
      ...v.value,
      installed: !!H,
      installedId: H?.id,
      version: H ? gt(H) : v.value.version
    }, $.value = H ? await g(K) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: $,
    detailLoading: S,
    detailTab: O,
    detailVersions: _,
    envVars: U,
    requirements: T,
    detailGroups: q,
    versionMeta: z,
    selectedInstalledDep: D,
    selectedCanUpdate: A,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: G,
    selectedIsPrivate: p,
    loadEntriesFor: g,
    findModule: te,
    openDetail: P,
    closeDetail: le,
    refreshSelectedDetail: N
  };
}
const Bl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Fl(e, t) {
  const o = B(0);
  let s = 0, i = null;
  function r() {
    i && (clearInterval(i), i = null);
  }
  Ke(e, (v) => {
    r(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), vo(r);
  const m = j(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = j(() => Math.floor(o.value / 1e3));
  return { phase: m, elapsedSec: h };
}
function Vo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function Ul({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: r, refreshAll: m, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = B(!1), $ = B(null), S = B("block"), O = B(!1), _ = B(!1), U = B(null), T = B(null), q = B([]), z = B(null), D = B(null), A = B([]), { phase: d, elapsedSec: G } = Fl(O, Bl), p = j(() => {
    const K = o.value;
    return !t.value?.installed || !K || s(K) ? "" : i(K);
  }), g = j(() => $.value ? O.value ? "Uninstall is running." : _.value ? "Waiting for uninstall preview to finish." : A.value.length > 0 ? `Still required by: ${A.value.join(", ")}. Uninstall those root modules first.` : T.value ? Vo(T.value) : D.value && !U.value ? D.value : U.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), te = j(() => $.value ? O.value ? "Uninstall is running." : _.value ? "Waiting for uninstall preview to finish." : A.value.length > 0 ? `Still required by: ${A.value.join(", ")}. Uninstall those root modules first.` : T.value ? Vo(T.value) : "" : "No module selected.");
  async function P(K) {
    r(K) && ($.value = K, S.value = "block", z.value = null, D.value = null, A.value = [], U.value = null, T.value = null, q.value = [], C.value = !0, le());
  }
  async function le() {
    const K = $.value;
    if (K) {
      _.value = !0, z.value = null, D.value = null, A.value = [], U.value = null, T.value = null, q.value = [];
      try {
        const H = await e.uninstall({ id: K.id, component: K.component, dry_run: !0, migration_policy: S.value });
        U.value = H.preview || H.payload?.preview || null, T.value = H.applicable === !1 ? H.blocked ?? null : null, !U.value && !T.value && (D.value = "Uninstall preview returned no preview data.");
      } catch (H) {
        if (H instanceof qe && H.code === "NOT_FOUND") {
          C.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await m(), await h();
          return;
        }
        yt("modules:uninstall-preview", H), H instanceof qe && (z.value = H.code), D.value = Te(H, "uninstall preview failed");
      } finally {
        _.value = !1;
      }
    }
  }
  async function N() {
    const K = $.value;
    if (!(!K || te.value)) {
      O.value = !0, z.value = null, D.value = null, q.value = [];
      try {
        const H = await e.uninstall({ id: K.id, component: K.component, migration_policy: S.value });
        q.value = Qn(H), v("ok", `Module uninstalled: ${K.id}`), k(), await m(), await h();
      } catch (H) {
        if (yt("modules:uninstall", H), H instanceof qe && (z.value = H.code, A.value = Wi(H.details), q.value = Qn(H.details), H.code === "NOT_FOUND")) {
          C.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await m(), await h();
          return;
        }
        D.value = Te(H, "uninstall failed");
      } finally {
        O.value = !1;
      }
    }
  }
  return Ke(S, () => {
    C.value && $.value && !O.value && le();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: $,
    uninstallPolicy: S,
    uninstallRunning: O,
    uninstallPreviewLoading: _,
    uninstallPreview: U,
    uninstallExecution: q,
    uninstallCode: z,
    uninstallError: D,
    uninstallRequiredBy: A,
    uninstallPhase: d,
    uninstallElapsedSec: G,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: g,
    uninstallActionBlockedReason: te,
    openUninstallDialog: P,
    previewUninstall: le,
    runUninstall: N
  };
}
function Pt(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), o = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || o.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    o.length ? `Invalid settings: ${o.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function Hl(e) {
  for (const t of e.plans || []) {
    const o = Pt(t);
    if (o) return o;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function jn(e, t, o = !1) {
  const s = "plans" in t ? Hl(t) : Pt(t);
  if (s) throw new qe("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new qe("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const r = await e.install(o ? { ...i, dry_run: !0 } : i);
  if (r.success !== !0)
    throw new qe("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, r);
  return r;
}
function Nn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, o]) => ({
    name: t,
    value: o
  })) : [];
}
const po = "kickside/kickside", dt = "keeper/keeper", ko = "0.5.116", jl = `>=${ko}`, vi = { includeEntries: !1, includeMigrations: !1 };
function gi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Pn(e) {
  const t = gi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function yi(e) {
  return e.modules?.find((t) => t.name === dt && t.installed !== !1);
}
async function fo(e) {
  const t = await e.listDependencies(vi), o = yi(t);
  if (Pn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === dt && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${ko} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Bo(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Nl(e, t) {
  const o = Nn(e), s = Nn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const r of o) {
    const m = s.filter((h) => h.name === r.name || !r.name.includes(":") && h.name.split(":").at(-1) === r.name);
    if (m.length !== 1 || i.has(m[0].name) || Bo(m[0].value) !== Bo(r.value)) return !1;
    i.add(m[0].name);
  }
  return !0;
}
const ki = `Update Keeper to ${ko} or newer first, then retry the KickSide update.`;
async function Kl(e, t, o) {
  const s = t.root, i = Pn(o) ? `>=${gi(o)}` : jl, r = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: dt, version: i, parameters: Nn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), m = r.plans?.[0], h = m && Pt(m);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = r.install_payload?.dependencies, k = v?.[0], C = m?.graph?.find((S) => S.module === dt)?.version, $ = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!r.applicable || r.plans?.length !== 1 || v?.length !== 1 || k?.component !== dt || k.id !== s.id || k.version !== i || !Nl(s.parameters, k.parameters) || !Pn(C) || m?.graph?.some((S) => S.module !== dt && $.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${ki}`);
  await jn(e, r);
  for (let S = 0; S < 12; S++) {
    try {
      const O = await e.listDependencies(vi), _ = yi(O), U = await e.securityProjectionStatus();
      if (_?.version && Pn(_.version) && U.current) return _.version;
    } catch {
    }
    S < 11 && await new Promise((O) => setTimeout(O, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function ql({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: r, notifyModulesChanged: m, refreshAll: h, refreshSelectedDetail: v }) {
  const k = B({}), C = B(!1), $ = B(!1), S = B(null);
  let O = !1;
  const _ = j(() => t.value.filter((M) => {
    const F = A(M);
    return s(M) && i(M) && F && ["available", "failed", "blocked", "skipped"].includes(F.status) && z(F.latestVersion, gt(M));
  }));
  function U(M) {
    return (String(M || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function T(M, F) {
    const X = U(M), ee = U(F), ne = Math.max(X.length, ee.length);
    for (let se = 0; se < ne; se++) {
      const ue = X[se] || 0, ve = ee[se] || 0;
      if (ue !== ve) return ue > ve ? 1 : -1;
    }
    return String(M || "").localeCompare(String(F || ""));
  }
  function q(M = []) {
    const F = M.find((X) => X.is_latest) || M[0];
    return String(F?.version || "");
  }
  function z(M, F) {
    return !!(M && F && M !== F && T(M, F) > 0);
  }
  function D(M) {
    const F = String(M || "").trim().replace(/^[>=<~^]+v?/, "");
    return F ? `>=${F}` : ">=v0.0.0";
  }
  function A(M) {
    return M?.component && k.value[M.component] || null;
  }
  function d(M, F) {
    const X = k.value[M];
    k.value = {
      ...k.value,
      [M]: {
        component: M,
        currentVersion: F.currentVersion ?? X?.currentVersion ?? "",
        latestVersion: F.latestVersion ?? X?.latestVersion ?? "",
        status: F.status ?? X?.status ?? "current",
        message: F.message
      }
    };
  }
  function G(M) {
    const F = A(M);
    return F ? F.status === "available" ? `${F.currentVersion || "?"} → ${F.latestVersion || "?"}` : F.status === "queued" ? "queued" : F.status === "skipped" ? "skipped" : F.status === "planning" ? "planning" : F.status === "updating" ? "updating" : F.status === "updated" ? "updated" : F.status === "blocked" ? "blocked" : F.status === "failed" ? "failed" : "" : "";
  }
  function p(M) {
    const F = A(M)?.status;
    return F === "planning" || F === "updating" ? "tabler:loader-2" : F === "updated" ? "tabler:check" : F === "queued" ? "tabler:clock" : F === "skipped" ? "tabler:player-skip-forward" : F === "blocked" ? "tabler:lock" : F === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function g(M) {
    const F = A(M)?.status;
    return F === "planning" || F === "updating";
  }
  async function te() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const M = {};
    let F = 0, X = 0;
    try {
      for (const ee of t.value) {
        if (!s(ee) || !i(ee)) continue;
        const ne = gt(ee);
        try {
          const se = await e.listVersions(ee.component), ue = q(se.items), ve = z(ue, ne) ? "available" : "current";
          ve === "available" && F++, M[ee.component] = { component: ee.component, currentVersion: ne, latestVersion: ue, status: ve }, k.value = { ...M };
        } catch (se) {
          X++, M[ee.component] = {
            component: ee.component,
            currentVersion: ne,
            latestVersion: "",
            status: "failed",
            message: Te(se, "version scan failed")
          }, k.value = { ...M };
        }
      }
      r("ok", `Found ${F} update${F === 1 ? "" : "s"}${X ? `, ${X} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function P(M, F) {
    const X = M.component;
    d(X, { status: "planning", message: void 0 });
    try {
      const ee = await e.planInstall({ id: M.dependencyId, component: X, version: F, migration_policy: "up" }), ne = Pt(ee);
      return ne ? (d(X, { status: "blocked", message: ne }), null) : ee;
    } catch (ee) {
      const ne = Te(ee, "update plan failed");
      return d(X, { status: "failed", message: ne }), null;
    }
  }
  async function le(M) {
    const F = k.value[dt]?.latestVersion;
    d(dt, { currentVersion: M.active, status: "planning" });
    try {
      const X = await Kl(e, M, F);
      d(dt, { status: "updated", currentVersion: X, latestVersion: X });
    } catch (X) {
      throw d(dt, { status: "failed", message: Te(X, "Keeper update failed") }), X;
    }
  }
  async function N(M) {
    if (!e || !M.component || $.value || O) return !1;
    O = !0;
    let F = !1;
    try {
      let X = A(M);
      if (!X) {
        const ue = gt(M), ve = await e.listVersions(M.component), De = q(ve.items);
        X = {
          component: M.component,
          currentVersion: ue,
          latestVersion: De,
          status: z(De, ue) ? "available" : "current"
        }, d(M.component, X);
      }
      if (!X.latestVersion || !z(X.latestVersion, gt(M))) return !0;
      const ee = D(X.latestVersion), ne = M.component === po ? await fo(e) : null;
      let se = await P(M, ee);
      if (!se) return !1;
      if (ne && (await le(ne), F = !0, se = await P(M, ee), !se)) {
        const ue = A(M)?.message || "KickSide update paused";
        return d(M.component, { message: `Keeper was updated. ${ue}` }), !1;
      }
      return d(M.component, { status: "updating" }), await jn(e, se), d(M.component, {
        status: "updated",
        currentVersion: X.latestVersion,
        latestVersion: X.latestVersion
      }), F || m(), !0;
    } catch (X) {
      const ee = Te(X, "update failed");
      return d(M.component, { status: "failed", message: F ? `Keeper was updated. ${ee}` : ee }), !1;
    } finally {
      try {
        F && (m(), await K());
      } finally {
        O = !1;
      }
    }
  }
  async function K() {
    try {
      await h(), await v();
    } catch (M) {
      r("error", `Module status could not be refreshed: ${Te(M, "refresh failed")}`);
    }
  }
  async function H(M, F) {
    for (const ne of M) d(ne.component, { status: "planning" });
    const X = await e.planBatchInstall({
      dependencies: M.map((ne) => ({
        id: ne.dependencyId,
        component: ne.component,
        version: D(A(ne).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ee = /* @__PURE__ */ new Map();
    for (const ne of X.plans) {
      const se = Pt(ne);
      se && ee.set(ne.dependency?.component || "Unknown module", se);
    }
    if (!X.applicable || ee.size) {
      for (const se of M) d(se.component, {
        status: ee.has(se.component) ? "blocked" : "skipped",
        message: ee.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const ne = ee.size ? [...ee].map(([se, ue]) => `${se}: ${ue}`).join(". ") : F ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: F ? `Keeper was updated. ${ne}` : ne,
        code: "PLAN_NOT_APPLICABLE"
      }, r("error", S.value.message), null;
    }
    if (!X.install_payload?.dependencies?.length)
      throw new qe("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return X;
  }
  async function re() {
    if ($.value || O || _.value.length === 0) return;
    $.value = !0, S.value = null;
    let M = [..._.value], F = !1, X = !1, ee = "plan";
    try {
      const ne = M.some((ve) => ve.component === po) ? await fo(e) : null;
      let se = await H(M, !1);
      if (!se || ne && (ee = "install", await le(ne), F = !0, M = M.filter((ve) => ve.component !== dt), ee = "plan", se = await H(M, !0), !se))
        return;
      const ue = M.length + (F ? 1 : 0);
      for (const ve of M) d(ve.component, { status: "updating" });
      ee = "install", await jn(e, se), X = !0;
      for (const ve of M) d(ve.component, { status: "updated" });
      r("ok", `Updated ${ue} module${ue === 1 ? "" : "s"}`);
    } catch (ne) {
      const se = Te(ne, "update failed"), ue = F ? `Keeper was updated. ${se}` : se;
      for (const ve of M) d(ve.component, { status: "failed", message: ue });
      S.value = {
        message: `Could not ${ee} updates. ${ue}`,
        code: ne instanceof qe ? ne.code : void 0
      }, r("error", ue);
    } finally {
      try {
        (F || X) && m(), await K();
      } finally {
        $.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: C,
    updateAllRunning: $,
    updateAllError: S,
    availableUpdates: _,
    updateInfoForDep: A,
    updateStatusLabel: G,
    updateStatusIcon: p,
    updateStatusBusy: g,
    scanInstalledUpdates: te,
    updateInstalledDependency: N,
    updateAllAvailable: re
  };
}
function Wl({ hub: e, loadCatalog: t }) {
  const o = B(!1), s = B(!1), i = B(!1), r = B(!1), m = B(null), h = B(""), v = B(!1), k = B(!1), C = B(null), $ = j(() => m.value?.orgs || []), S = j(() => m.value?.username || m.value?.user_id || ""), O = j(() => !!m.value?.authenticated), _ = j(() => !!(m.value?.authenticated && m.value?.expired)), U = j(() => i.value ? "tabler:key" : _.value ? "tabler:alert-triangle" : "tabler:key-off"), T = j(() => i.value ? "Hub token set" : _.value ? "Hub token expired" : "Set Hub token"), q = j(() => {
    const p = m.value?.expires_at;
    if (!p) return "";
    const g = new Date(p);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function z(p) {
    m.value = p?.authenticated ? p : null;
    const g = _o(p);
    i.value = g, r.value = g;
  }
  async function D() {
    try {
      const { data: p } = await qn.get("/api/v1/user/me");
      o.value = !!(p?.success && p?.security?.is_admin);
    } catch (p) {
      yt("modules:auth", p), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function A() {
    try {
      const p = await e.authStatus();
      z(p);
    } catch (p) {
      yt("modules:hub-auth", p);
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
      z(g), _o(g) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (g) {
      C.value = Te(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function G() {
    C.value = null;
    try {
      await e.logout();
    } catch (p) {
      C.value = Te(p, "failed to clear Hub token");
      return;
    }
    z(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubConnected: i,
    hubUsable: r,
    hubStatus: m,
    hubToken: h,
    showTokenPanel: v,
    hubConnecting: k,
    hubError: C,
    hubOrgs: $,
    hubIdentity: S,
    hubTokenStored: O,
    hubTokenExpired: _,
    hubTokenIcon: U,
    hubTokenButtonLabel: T,
    hubExpiry: q,
    applyHubAuthStatus: z,
    loadAuth: D,
    loadHubAuth: A,
    saveHubToken: d,
    clearHubToken: G
  };
}
const Gl = ["kickside", "kickside-plugin"], Fo = "kickside", Zl = "https://portal.wippy.ai/account/tokens", Yl = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", Xl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Jl() {
  const e = go(qn), t = B(!0), o = B(null), s = Wl({ hub: e, loadCatalog: zn }), {
    isAdmin: i,
    authLoaded: r,
    hubConnected: m,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: $,
    hubError: S,
    hubOrgs: O,
    hubIdentity: _,
    hubTokenStored: U,
    hubTokenExpired: T,
    hubTokenIcon: q,
    hubTokenButtonLabel: z,
    hubExpiry: D,
    loadAuth: A,
    loadHubAuth: d,
    saveHubToken: G,
    clearHubToken: p
  } = s, g = B([]), te = Gi(e, j(() => new Set(g.value.map((R) => R.component.toLowerCase()))), El), P = te.running;
  Ke(P, (R, fe) => {
    fe && !R && W();
  });
  const le = B(""), N = B("all"), K = B(!1), H = B(null), re = B(!0), M = B([]), F = B(!1), X = B(null), ee = B(""), ne = B("downloads"), se = Vl({
    hub: e,
    installed: g,
    catalog: M,
    installedDepFor: Mt,
    installedCanUpdate: Lt,
    installedUpdateDisabledReason: Jt,
    installedCanUninstall: rt,
    installedIsPrivate: je
  }), {
    selected: ue,
    selectedModule: ve,
    detailReadme: De,
    detailEntries: We,
    detailLoading: Wt,
    detailTab: Dt,
    detailVersions: Ve,
    envVars: Gt,
    requirements: kt,
    detailGroups: Ge,
    versionMeta: wt,
    selectedInstalledDep: et,
    selectedCanUpdate: tt,
    selectedUpdateDisabledReason: Ze,
    selectedCanUninstall: ct,
    selectedIsPrivate: _e,
    openDetail: nt,
    closeDetail: St,
    refreshSelectedDetail: Ae
  } = se, Vt = Ul({
    hub: e,
    selected: ue,
    selectedInstalledDep: et,
    installedIsRoot: Je,
    installedUninstallDisabledReason: Xt,
    installedCanUninstall: rt,
    refreshAll: W,
    refreshSelectedDetail: Ae,
    showToast: x,
    notifyModulesChanged: co
  }), {
    uninstallDialogOpen: I,
    uninstallDep: E,
    uninstallPolicy: V,
    uninstallRunning: J,
    uninstallPreviewLoading: oe,
    uninstallPreview: pe,
    uninstallExecution: me,
    uninstallCode: $e,
    uninstallError: ot,
    uninstallRequiredBy: Ie,
    uninstallPhase: _t,
    uninstallElapsedSec: It,
    selectedUninstallBlockedReason: Be,
    uninstallBlockedReason: ge,
    uninstallActionBlockedReason: Ct,
    openUninstallDialog: pt,
    previewUninstall: we,
    runUninstall: Fe
  } = Vt, it = ql({
    hub: e,
    installed: g,
    installedError: H,
    installedCanUpdate: Lt,
    installedIsRoot: Je,
    showToast: x,
    notifyModulesChanged: co,
    refreshAll: W,
    refreshSelectedDetail: Ae
  }), {
    updateScanLoading: un,
    updateAllRunning: Bt,
    updateAllError: Zt,
    availableUpdates: st,
    updateInfoForDep: dn,
    updateStatusLabel: Ft,
    updateStatusIcon: ft,
    updateStatusBusy: cn,
    scanInstalledUpdates: Ue,
    updateInstalledDependency: Ye,
    updateAllAvailable: $t
  } = it, Ee = j(() => {
    const R = /* @__PURE__ */ new Set();
    for (const fe of g.value)
      if (fe.installed !== !1)
        for (const Qt of Io(fe)) R.add(Qt);
    return R;
  }), At = j(() => Zi(M.value, ee.value)), Xe = j(() => At.value.filter((R) => !Le(R))), Yt = j(() => ee.value.trim() || Xe.value.length < 7 ? [] : [...Xe.value].sort((R, fe) => (fe.total_downloads || 0) - (R.total_downloads || 0)).slice(0, 6)), at = j(() => new Set(Yt.value.map(Fn))), Et = j(() => Yi(Xe.value.filter((R) => !at.value.has(Fn(R))), ne.value)), mt = j(() => g.value.filter((R) => R.installed !== !1).length), Ce = j(() => {
    const R = le.value.trim().toLowerCase(), fe = N.value, Qt = g.value.filter((Pe) => Pe.installed === !1 || fe === "root" && !Je(Pe) || fe === "transitive" && Je(Pe) || fe === "local" && Pe.source !== "local" ? !1 : R ? [
      Pe.component,
      Pe.id,
      Pe.name,
      Pe.namespace,
      Pe.version,
      Pe.source,
      jt(Pe),
      Ot(Pe),
      Do(Pe),
      gt(Pe)
    ].filter(Boolean).join(" ").toLowerCase().includes(R) : !0);
    return Xi(Qt, He);
  }), xe = j(() => g.value.filter((R) => R.installed !== !1 && !!He(R.component)).length), Oe = j(() => Ce.value.filter((R) => !!He(R.component)).length), lt = j(() => r.value && !i.value), bt = B(null), xt = j(() => bt.value !== null);
  function He(R) {
    return M.value.find((fe) => Bn(fe, R));
  }
  function Ut(R) {
    return kn({ full_name: R.component });
  }
  function Ht(R) {
    const fe = He(R.component);
    return fe ? ln(fe) : "tabler:package";
  }
  function je(R) {
    return yn(He(R.component)) || yn(R);
  }
  function Je(R) {
    return Ji(R || {});
  }
  function jt(R) {
    return Qi(R);
  }
  function Ot(R) {
    return es(R);
  }
  function Xt(R) {
    if (Je(R)) return "";
    const fe = Ot(R);
    return fe ? `Installed as a dependency; ${fe}` : "Installed as a dependency of another module";
  }
  function Lt(R) {
    return !!(R?.component && R.source !== "local");
  }
  function Jt(R) {
    return R.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function rt(R) {
    return !!(R && Je(R));
  }
  function Le(R) {
    return Io(R).some((fe) => Ee.value.has(fe));
  }
  function Mt(R) {
    return g.value.find((fe) => Bn(fe, R));
  }
  function x(R, fe) {
    const Qt = ti?.toast;
    typeof Qt == "function" ? Qt({ severity: R === "ok" ? "success" : "error", summary: fe }) : (o.value = { kind: R, message: fe }, setTimeout(() => {
      o.value?.message === fe && (o.value = null);
    }, 5e3));
  }
  function y() {
    ue.value && ye({
      full_name: ue.value.component,
      latest_version: ue.value.version,
      description: ue.value.description
    });
  }
  function Qe() {
    const R = ue.value && Mt(ue.value.component);
    R && Lt(R) && ke(R);
  }
  function Gn() {
    const R = ue.value && Mt(ue.value.component);
    R && rt(R) && pt(R);
  }
  async function Zn() {
    K.value = !0, H.value = null;
    try {
      g.value = Dl(await e.listDependencies());
    } catch (R) {
      g.value = [], yt("modules:listDependencies", R), H.value = Te(R, "dependency graph unavailable");
    }
    K.value = !1;
  }
  async function zn() {
    F.value = !0, X.value = null;
    try {
      M.value = (await e.fetchAllByKeyword(Gl, 100, !0)).filter(ts);
    } catch (R) {
      R instanceof qe && (R.code === "UNAUTHORIZED" || R.code === "FORBIDDEN") ? h.value = !1 : R instanceof qe && R.status === 503 ? X.value = Yl : (yt("modules:catalog", R), X.value = Te(R, `failed to load ${Fo} catalog`));
    } finally {
      F.value = !1;
    }
  }
  async function W() {
    await Promise.all([Zn(), zn()]);
  }
  function ye(R) {
    const fe = Vn(R);
    bt.value = {
      mode: "install",
      component: fe,
      version: R.latest_version ? String(R.latest_version) : "",
      currentId: null,
      catalogItem: He(fe) || R,
      installedDep: null
    };
  }
  function ke(R) {
    Lt(R) && (bt.value = {
      mode: "update",
      component: R.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: R.dependencyId || null,
      catalogItem: He(R.component) || null,
      installedDep: R
    });
  }
  function Se() {
    bt.value = null;
  }
  async function ut() {
    await W(), await Ae(), Se();
  }
  return Kn(() => {
    ei("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Bi(async () => {
    try {
      if (await A(), !i.value) return;
      await d(), await Promise.all([W(), te.refresh()]);
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Fo,
    HUB_PORTAL: Zl,
    UNINSTALL_MIGRATION_OPTIONS: Xl,
    initialLoading: t,
    accessDenied: lt,
    statusBanner: o,
    hubConnected: m,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: $,
    hubError: S,
    hubOrgs: O,
    hubIdentity: _,
    hubTokenStored: U,
    hubTokenExpired: T,
    hubTokenIcon: q,
    hubTokenButtonLabel: z,
    hubExpiry: D,
    selected: ue,
    selectedModule: ve,
    detailReadme: De,
    detailEntries: We,
    detailLoading: Wt,
    detailTab: Dt,
    detailVersions: Ve,
    envVars: Gt,
    requirements: kt,
    detailGroups: Ge,
    versionMeta: wt,
    selectedCanUpdate: tt,
    selectedUpdateDisabledReason: Ze,
    selectedCanUninstall: ct,
    selectedIsPrivate: _e,
    selectedUninstallBlockedReason: Be,
    entryName: Tl,
    entryDesc: Pl,
    entryIcon: Rl,
    installed: g,
    installedFilter: le,
    installedKindFilter: N,
    installedTotal: mt,
    updateScanLoading: un,
    updateAllRunning: Bt,
    updateAllError: Zt,
    availableUpdates: st,
    installedLoading: K,
    installedError: H,
    installedOpen: re,
    catalog: M,
    catalogLoading: F,
    catalogError: X,
    catalogInstalledTotal: xe,
    visibleCatalogInstalled: Oe,
    browseFilter: ee,
    sortBy: ne,
    availableItems: Xe,
    featured: Yt,
    sortedItems: Et,
    visibleInstalled: Ce,
    catalogItemFor: He,
    installedAccent: Ut,
    installedIcon: Ht,
    installedIsPrivate: je,
    installedIsRoot: Je,
    installedRole: jt,
    installedUsedBy: Ot,
    installedCanUpdate: Lt,
    installedUpdateDisabledReason: Jt,
    installedCanUninstall: rt,
    installedMigrationSummary: Do,
    updateInfoForDep: dn,
    updateStatusLabel: Ft,
    updateStatusIcon: ft,
    updateStatusBusy: cn,
    scanInstalledUpdates: Ue,
    updateInstalledDependency: Ye,
    updateAllAvailable: $t,
    installDialogOpen: xt,
    installTarget: bt,
    closeInstallDialog: Se,
    onInstallChanged: ut,
    uninstallDialogOpen: I,
    uninstallDep: E,
    uninstallPolicy: V,
    uninstallRunning: J,
    uninstallPreviewLoading: oe,
    uninstallPreview: pe,
    uninstallExecution: me,
    uninstallCode: $e,
    uninstallError: ot,
    uninstallRequiredBy: Ie,
    uninstallBlockedReason: ge,
    uninstallActionBlockedReason: Ct,
    uninstallPhase: _t,
    uninstallElapsedSec: It,
    previewUninstall: we,
    executionStepLabel: Qo,
    openDetail: nt,
    closeDetail: St,
    detailInstall: y,
    detailUpdate: Qe,
    detailUninstall: Gn,
    refreshAll: W,
    saveHubToken: G,
    clearHubToken: p,
    openUpdateDialog: ke,
    openUninstallDialog: pt,
    installedUninstallDisabledReason: Xt,
    runUninstall: Fe,
    installRun: te,
    installsLocked: P
  };
}
const Ql = ["aria-label", "aria-busy"], er = /* @__PURE__ */ qt({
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
    const o = e, s = t, i = B(null);
    async function r() {
      await gn();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function m(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return Ke(() => o.visible, r), Kn(r), ho(() => {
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
      onCancel: m,
      onClose: v[1] || (v[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      l("header", {
        class: ie(e.headerClass)
      }, [
        ce(h.$slots, "header"),
        b(n(de), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (k) => s("close"))
        }, {
          default: Q(() => [...v[2] || (v[2] = [
            L("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      l("div", {
        class: ie(e.contentClass)
      }, [
        ce(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: ie(e.footerClass)
      }, [
        ce(h.$slots, "footer")
      ], 2)) : f("", !0)
    ], 40, Ql));
  }
}), tr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], nr = { class: "p-select-label" }, or = {
  key: 0,
  class: "kx-ps-val"
}, ir = { class: "kx-ps-val-label" }, sr = {
  key: 1,
  class: "kx-ps-ph"
}, ar = { class: "p-select-dropdown" }, lr = { class: "p-select-overlay kx-ps-panel" }, rr = {
  key: 0,
  class: "p-select-header"
}, ur = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], dr = ["id", "aria-label"], cr = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, pr = ["id", "aria-selected", "onClick", "onMousemove"], fr = { class: "kx-ps-opt-body" }, mr = { class: "kx-ps-opt-title" }, br = {
  key: 0,
  class: "kx-ps-opt-sub"
}, hr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, vr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, gr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, yr = ["disabled"], kr = 8, Uo = /* @__PURE__ */ qt({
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
    const o = e, s = t, i = B(null), r = B(null), m = B(!1), h = B(""), v = B(0), k = ji(), C = j(() => o.remote || o.items.length > kr), $ = j(() => o.items.some((z) => z.group)), S = j(() => {
      const z = h.value.trim().toLowerCase(), D = /* @__PURE__ */ new Map();
      for (const d of o.items) {
        if (!o.remote && z && ![d.title, d.subtitle, d.id, d.group].some((g) => g?.toLowerCase().includes(z))) continue;
        const G = d.group || "Other", p = D.get(G);
        p ? p.push(d) : D.set(G, [d]);
      }
      let A = 0;
      return [...D.entries()].sort((d, G) => d[0].localeCompare(G[0])).map(([d, G]) => ({ group: d, items: G.map((p) => ({ item: p, index: A++ })) }));
    }), O = j(() => S.value.flatMap((z) => z.items)), _ = j(() => o.items.find((z) => z.id === o.modelValue)), U = j(() => O.value[v.value] ? `${k}-${v.value}` : void 0);
    Ke(h, () => {
      v.value = 0;
    }), Ke([m, h], ([z, D]) => {
      z && o.remote && s("search", D);
    }), Ke(() => o.disabled, (z) => {
      z && (m.value = !1);
    }), Ke(m, async (z) => {
      if (!z) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, O.value.findIndex(({ item: D }) => D.id === o.modelValue)), await gn(), r.value?.focus();
    });
    function T(z) {
      o.disabled || o.loading || (s("update:modelValue", z.id), m.value = !1);
    }
    async function q(z) {
      if (z.key === "Escape" && m.value) {
        z.preventDefault(), z.stopPropagation(), m.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(z.key)) return;
      if (z.preventDefault(), !m.value) {
        m.value = !0;
        return;
      }
      if (z.key === "Enter") {
        const d = O.value[v.value];
        d && T(d.item);
        return;
      }
      const D = O.value.length - 1;
      v.value = z.key === "Home" ? 0 : z.key === "End" ? D : Math.max(0, Math.min(D, v.value + (z.key === "ArrowDown" ? 1 : -1))), await gn(), i.value?.getRootNode()?.querySelector(`[id="${U.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (z, D) => (a(), u(Y, null, [
      l("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": m.value,
        "aria-controls": n(k),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: D[0] || (D[0] = (A) => m.value = !m.value),
        onKeydown: q
      }, [
        l("span", nr, [
          _.value ? (a(), u("span", or, [
            _.value.icon ? (a(), be(n(w), {
              key: 0,
              icon: _.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : f("", !0),
            l("span", ir, c(_.value.title), 1)
          ])) : (a(), u("span", sr, c(e.placeholder || "Select…"), 1))
        ]),
        l("span", ar, [
          b(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, tr),
      b(hi, {
        open: m.value,
        "onUpdate:open": D[3] || (D[3] = (A) => m.value = A),
        anchor: i.value
      }, {
        default: Q(() => [
          l("div", lr, [
            C.value ? (a(), u("div", rr, [
              Ne(l("input", {
                ref_key: "search",
                ref: r,
                "onUpdate:modelValue": D[1] || (D[1] = (A) => h.value = A),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": U.value,
                onKeydown: q
              }, null, 40, ur), [
                [Mn, h.value]
              ])
            ])) : f("", !0),
            l("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, ae(S.value, (A) => (a(), u(Y, {
                key: A.group
              }, [
                $.value ? (a(), u("li", cr, c(A.group), 1)) : f("", !0),
                (a(!0), u(Y, null, ae(A.items, ({ item: d, index: G }) => (a(), u("li", {
                  id: `${n(k)}-${G}`,
                  key: d.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": G === v.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => T(d),
                  onMousemove: (p) => v.value = G
                }, [
                  d.icon ? (a(), be(n(w), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : f("", !0),
                  l("span", fr, [
                    l("span", mr, c(d.title), 1),
                    d.subtitle ? (a(), u("span", br, c(d.subtitle), 1)) : f("", !0)
                  ])
                ], 42, pr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", hr, "Loading…")) : !O.value.length && !e.error ? (a(), u("li", vr, "No matches")) : f("", !0)
            ], 8, dr),
            e.error ? (a(), u("div", gr, c(e.error), 1)) : f("", !0),
            e.more ? (a(), u("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: D[2] || (D[2] = (A) => s("more"))
            }, "Load more", 8, yr)) : f("", !0)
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
function wr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Ho(e, t) {
  return e === "warnings" && t.length > 0 && t.every((o) => o.severity === "info") ? "clean" : e;
}
const Yn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Sr(e) {
  return e.severity === "warning";
}
function _r(e) {
  return e.severity === "info";
}
const Ir = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function jo(e) {
  return Ir.includes(e) ? e : "clean";
}
function Cr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function $r(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, $ = v.outcome_code === "TIMEOUT";
    $ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = ($ ? [] : v.findings || []).map((O, _) => ({
      id: `${k}#${_}`,
      module: k,
      version: C,
      severity: Cr(O.severity),
      title: String(O.title || "Issue"),
      detail: O.detail ? String(O.detail) : void 0,
      location: O.location ? String(O.location) : void 0
    }));
    for (const O of S) s.push(O);
    o.push({
      module: k,
      version: C,
      status: Ho(jo(v.status), S),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const r = typeof t.total == "number" ? t.total : o.length, m = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Ho(jo(t.overall_status), s) : wr(s);
  return {
    status: i && h !== "critical" ? "timed_out" : h,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: o,
    findings: s,
    scanned: m,
    total: r
  };
}
const xr = "existing_short";
function Or({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: r, planCurrent: m }) {
  const h = B([]), v = B({}), k = B({}), C = j(() => {
    const I = /* @__PURE__ */ new Map();
    for (const E of h.value) {
      const V = String(E.module || "");
      I.has(V) || I.set(V, []), I.get(V).push(E);
    }
    return Array.from(I.entries()).map(([E, V]) => ({ module: E, items: V, direct: !V.every((J) => An(J, e.component)) })).sort((E, V) => E.direct === V.direct ? E.module.localeCompare(V.module) : E.direct ? -1 : 1);
  }), $ = j(() => h.value.filter((I) => !An(I, e.component))), S = j(() => h.value.filter((I) => !ne(I))), O = j(() => h.value.length - $.value.length), _ = j(() => h.value.filter((I) => I.missing === !0).map(he).filter(Boolean)), U = j(() => h.value.filter((I) => !g(I.value)).length), T = j(() => Dt().length), q = B(!1), z = B(null);
  let D = null;
  const A = B(0), d = B({}), G = j(() => Object.keys(d.value).length);
  let p = 0;
  function g(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function te(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function P(I) {
    if (I.expected_type) return I.expected_type;
    const E = [I.value, I.default, ...(I.suggestions || []).map((V) => V.value)];
    for (const V of E) {
      if (typeof V == "boolean" || typeof V == "number") return typeof V;
      if (Array.isArray(V)) return "array";
      if (V && typeof V == "object") return "object";
    }
    return "string";
  }
  function le(I, E) {
    if (typeof E != "string") return E;
    const V = E.trim(), J = P(I);
    if (J === "boolean") return /^(true|false)$/.test(V) ? V === "true" : E;
    if (J === "number" || J === "integer") return V && Number.isFinite(Number(V)) ? Number(V) : E;
    if (J === "array" || J === "object")
      try {
        return JSON.parse(V);
      } catch {
        return E;
      }
    return E;
  }
  function N(I, E) {
    const V = P(I);
    return V === "array" ? Array.isArray(E) : V === "object" ? E !== null && typeof E == "object" && !Array.isArray(E) : V === "integer" ? typeof E == "number" && Number.isInteger(E) : typeof E === V && (V !== "number" || Number.isFinite(E));
  }
  function K(I) {
    const E = k.value[he(I)];
    return E !== void 0 && !g(E) && !N(I, le(I, E));
  }
  function H(I, E) {
    const V = he(I);
    if (!V || ne(I)) return;
    const J = te(E ?? ""), oe = le(I, E ?? ""), pe = g(oe) || !N(I, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: An(I, e.component) };
    if (k.value[V] === J && JSON.stringify(v.value[V]) === JSON.stringify(pe)) return;
    k.value = { ...k.value, [V]: J };
    const me = { ...v.value };
    pe ? me[V] = pe : delete me[V], v.value = me, i();
  }
  function re(I) {
    return K(I);
  }
  function M(I) {
    const E = P(I);
    return E === "boolean" ? "expects true or false" : `expects ${E === "integer" || E === "object" || E === "array" ? "an" : "a"} ${E}`;
  }
  const F = j(() => h.value.filter(K).map(he).filter(Boolean));
  function X(I) {
    const E = k.value[he(I)];
    return E !== void 0 ? E : te(I.value);
  }
  function ee(I) {
    return I.missing === !0;
  }
  function ne(I) {
    return An(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(he(I) in v.value) && !(he(I) in k.value);
  }
  function se() {
    const I = [], E = [];
    for (const [V, J] of Object.entries(v.value))
      (J.transitive ? E : I).push({ name: V, value: J.value });
    return { parameters: I, requirement_bindings: E };
  }
  function ue(I) {
    const E = /* @__PURE__ */ new Set(), V = [];
    for (const J of I.suggestions || []) {
      const oe = te(J.value).trim();
      if (!oe || E.has(oe)) continue;
      E.add(oe);
      const pe = String(J.label || oe).trim(), me = [J.kind, J.source, J.description].filter(Boolean).map(String).join(" | ");
      V.push({ label: pe && pe !== oe ? `${pe} (${oe})` : oe, value: oe, title: me });
    }
    return V;
  }
  function ve(I) {
    for (const E of t.value?.recommended_parameters || [])
      if (E.name === I && te(E.value).trim() !== "") return te(E.value);
    return "";
  }
  function De(I) {
    const E = new Set((I.suggestions || []).filter((V) => V.source === xr).map((V) => te(V.value).trim()).filter(Boolean));
    return E.size === 1 ? [...E][0] : "";
  }
  function We(I) {
    const E = he(I);
    if (!E || ne(I) || !g(X(I))) return "";
    const V = De(I);
    if (V) return V;
    const J = ve(E).trim();
    if (J) return J;
    const oe = te(I.default).trim();
    if (oe) return oe;
    const pe = ue(I).map(($e) => $e.value).filter(Boolean);
    if (pe.length === 1) return pe[0];
    const me = Wt(I);
    return me.length && me[0].score > 0 && (me.length === 1 || me[0].score > me[1].score) ? me[0].value : "";
  }
  function Wt(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((E) => {
      const V = te(E.value).trim(), J = String(E.label || "").toLowerCase(), oe = String(E.description || "").toLowerCase();
      let pe = 0;
      return V || (pe -= 1e3), (J.includes("system") || oe.includes("system") || oe.includes("internal")) && (pe -= 50), (J.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (pe -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (pe += 30), (J === "user" || J === "member") && (pe += 20), { value: V, score: pe };
    }).filter((E) => E.value).sort((E, V) => V.score - E.score || E.value.localeCompare(V.value));
  }
  function Dt() {
    const I = [];
    for (const E of S.value) {
      if (!ee(E)) continue;
      const V = he(E), J = We(E);
      V && J && I.push({ name: V, value: J });
    }
    return I;
  }
  function Ve(I) {
    return We(I) !== "";
  }
  function Gt(I) {
    const E = he(I), V = We(I);
    if (!E || !V) {
      s.value = "requirements", A.value++;
      return;
    }
    H(I, V);
  }
  function kt() {
    const I = Dt();
    if (!I.length) {
      s.value = "requirements", A.value++;
      return;
    }
    for (const E of I) {
      const V = h.value.find((J) => he(J) === E.name);
      V && H(V, String(E.value));
    }
  }
  function Ge() {
    return S.value.filter((I) => g(X(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || ue(I).length)).map((I) => ({ name: I.full_id || he(I) }));
  }
  const wt = j(() => Ge().length);
  function et(I, E) {
    return g(E) || !N(I, E) ? !1 : !I.expected_kind || !!I.suggestions?.some((V) => V.value === E);
  }
  function tt(I) {
    const E = { ...d.value };
    for (const V of I) {
      const J = E[V];
      J?.value !== void 0 && (delete E[V], H(J, J.value));
    }
    return E;
  }
  async function Ze(I) {
    if (!m.value || q.value) return;
    const E = tt(I), V = p;
    if (await r(), V !== p || !m.value) return;
    const J = {};
    for (const oe of S.value) {
      const pe = he(oe), me = E[pe];
      me && g(X(oe)) && oe.expected_type === me.expected_type && oe.expected_kind === me.expected_kind && et(oe, me.value) && (J[pe] = me);
    }
    d.value = J;
  }
  function ct(I) {
    const E = { ...d.value };
    for (const V of I) delete E[V];
    d.value = E;
  }
  function _e(I) {
    !m.value || q.value || tt(I);
  }
  async function nt(I) {
    const E = Ge();
    if (!m.value || !E.length || q.value) return;
    Ae();
    const V = p, J = new AbortController();
    D = J, q.value = !0, z.value = null, d.value = {}, await new Promise((oe) => {
      let pe = !1, me = !1;
      const $e = (It) => {
        if (pe) return;
        if (pe = !0, clearTimeout(ot), J.signal.aborted || V !== p || D !== J) {
          oe();
          return;
        }
        D = null;
        const Be = It && typeof It == "object" ? It : {};
        if (Be.success === !0) {
          const ge = new Set(E.map((we) => we.name)), Ct = {}, pt = new Map((Be.requirements || []).map((we) => [we.full_id, we]));
          h.value = h.value.map((we) => ({
            ...we,
            resolution_error: pt.get(we.full_id)?.resolution_error
          }));
          for (const we of Be.parameters || []) {
            const Fe = h.value.find((it) => (it.full_id || he(it)) === we.name || he(it) === we.name);
            if (!Fe || !ge.has(Fe.full_id || he(Fe)) || !et(Fe, we.value) || typeof we.reason != "string" || !we.reason.trim()) {
              z.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            Ct[he(Fe)] = { ...Fe, value: we.value, choice_reason: we.reason };
          }
          d.value = Ct, Object.keys(Ct).length ? z.value = { tone: "success", message: "Review AI suggestions before applying." } : z.value || (z.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          z.value = {
            tone: "warning",
            code: Be.code,
            kind: Be.kind,
            details: Be.details,
            message: Be.error || "AI could not resolve these settings. Choose a value manually."
          };
        q.value = !1, oe();
      }, ot = setTimeout(() => {
        $e({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), J.abort();
      }, 2e4);
      J.signal.addEventListener("abort", () => {
        pe || (pe = !0, clearTimeout(ot), oe());
      }, { once: !0 });
      const Ie = o.value, _t = {
        component: Ie?.component || e.component,
        ...Ie?.version ? { version: Ie.version } : {},
        ...Ie?.id ? { current_id: Ie.id } : {},
        parameters: Ie?.parameters || [],
        requirement_bindings: Ie?.requirement_bindings || [],
        requirements: E,
        signal: J.signal,
        accept: () => {
          pe || (me = !0);
        },
        respond: $e
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: _t, bubbles: !0, composed: !0 })), me || $e({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function St(I) {
    t.value = I, h.value = (I.requirements || []).filter((V) => V.name !== "required_setup" && V.short_name !== "required_setup");
    const E = new Set(h.value.map(he));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([V]) => E.has(V))), k.value = Object.fromEntries(Object.entries(k.value).filter(([V]) => {
      const J = h.value.find((oe) => he(oe) === V);
      return J !== void 0 && K(J);
    }));
  }
  function Ae() {
    D?.abort(), D = null, q.value = !1, p++, d.value = {}, z.value = null;
  }
  function Vt() {
    Ae(), h.value = [], v.value = {}, k.value = {}, q.value = !1, z.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: G,
    acceptSuggestions: Ze,
    rejectSuggestions: ct,
    editSuggestions: _e,
    displayValue: te,
    requirements: h,
    requirementGroups: C,
    rootRequirements: $,
    editableRequirements: S,
    transitiveRequirementCount: O,
    missingRequirements: _,
    boundRequirementCount: U,
    autoFitCount: T,
    aiResolving: q,
    aiResolutionNotice: z,
    typeInvalidRequirements: F,
    highlightTick: A,
    aiResolvableCount: wt,
    setParameter: H,
    requirementTypeInvalid: re,
    requirementTypeHint: M,
    requirementValue: X,
    requirementMissing: ee,
    requirementReadOnly: ne,
    requirementOptions: ue,
    intent: se,
    applyPlan: St,
    recommendedValueFor: ve,
    autoFitValue: We,
    canAutoFitRequirement: Ve,
    autoFitRequirement: Gt,
    autoFitRequirements: kt,
    resolveRequirementsWithAI: nt,
    abortAI: Ae,
    resetRequirements: Vt
  };
}
function Xn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Lr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = B(Rn()), r = B(/* @__PURE__ */ new Set()), m = B(!1);
  let h = 0, v = null;
  const k = j(() => i.value.findings.filter(Sr)), C = j(() => i.value.findings.filter(_r)), $ = j(() => k.value.filter((z) => !r.value.has(z.id)));
  function S(z) {
    const D = new Set(r.value);
    D.add(z.id), r.value = D;
  }
  function O() {
    const z = new Set(r.value);
    for (const D of k.value) z.add(D.id);
    r.value = z;
  }
  function _(z) {
    const D = z ? Xn(z) : null;
    D !== v && (h++, v = D, i.value = { ...Rn(), total: z?.length || 0 }, r.value = /* @__PURE__ */ new Set(), m.value = !1);
  }
  async function U() {
    const z = o.value?.install_payload;
    if (!t || !e.component || !s.value || !z) return;
    const D = o.value?.graph || [], A = Xn(D), d = ++h;
    r.value = /* @__PURE__ */ new Set(), m.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: D.length };
    try {
      const G = await t.scan({ component: z.component, version: z.version });
      if (d !== h) return;
      const p = $r(G);
      if (Xn(p.modules) !== A)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (G) {
      if (d === h) {
        let p = "error", g = Te(G, "The reviewer did not return a result.");
        G instanceof qe && (G.code === "TIMEOUT" || G.status === 504 ? (p = "timed_out", G.code !== "TIMEOUT" && (g = "The reviewer did not respond before the deadline.")) : (G.code === "UNAVAILABLE" || G.code === "UNKNOWN" || G.code === "NETWORK" || G.status === 404 || G.status === 503) && (p = "unavailable")), i.value = { ...Rn(), status: p, total: D.length, error: g };
      }
    }
  }
  function T() {
    const z = o.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: z.length,
      summary: "Security scan skipped by operator."
    }, r.value = /* @__PURE__ */ new Set(), m.value = !1;
  }
  function q() {
    h++;
  }
  return { scan: i, acknowledged: r, criticalConfirmed: m, softFindings: k, notes: C, unacknowledgedSoft: $, acknowledge: S, acknowledgeAllSoft: O, resetScanForPlan: _, runScanNow: U, skipScan: T, cancelScan: q };
}
const zr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Jn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Ar(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function Er(e, t) {
  const o = go(qn), s = B("overview"), i = B(""), r = B("pin"), m = B([]), h = B(!1), v = j(() => [
    { label: "latest", value: "" },
    ...m.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), k = j(() => m.value.find((W) => W.version === i.value) || m.value[0]);
  function C() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return r.value === "track" ? `>=${W}` : W;
  }
  const $ = j(() => e.installedDep ? gt(e.installedDep) : ""), S = B(""), O = B(!1), _ = B(null), U = B(null), T = B(!1), q = B(!1), z = B(null), D = B(null), A = B(null), d = j(() => (_.value?.graph || []).filter((W) => W.direct || W.module === e.component)), G = j(() => (_.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = j(() => ns(_.value?.graph || [])), g = j(() => {
    const W = [], ye = (ke, Se) => {
      for (const ut of ke)
        W.push({ ...ut, level: Se }), ye(ut.children, Se + 1);
    };
    return ye(p.value, 0), W;
  }), te = j(() => _.value?.module_count || _.value?.graph?.length || 0), P = j(() => (_.value?.graph || []).reduce((W, ye) => W + (ye.size_bytes || 0), 0));
  function le(W) {
    return ss(W, { currentVersion: $.value, targetModule: e.component });
  }
  const N = Or({ props: e, plan: _, plannedRequest: U, activeSection: s, invalidatePlan: Mt, refreshPlan: rt, planCurrent: q }), {
    pendingSuggestions: K,
    pendingCount: H,
    acceptSuggestions: re,
    rejectSuggestions: M,
    editSuggestions: F,
    displayValue: X,
    requirements: ee,
    requirementGroups: ne,
    rootRequirements: se,
    transitiveRequirementCount: ue,
    editableRequirements: ve,
    missingRequirements: De,
    boundRequirementCount: We,
    autoFitCount: Wt,
    aiResolvableCount: Dt,
    aiResolving: Ve,
    aiResolutionNotice: Gt,
    resolveRequirementsWithAI: kt,
    highlightTick: Ge,
    setParameter: wt,
    requirementValue: et,
    requirementMissing: tt,
    requirementReadOnly: Ze,
    requirementOptions: ct,
    typeInvalidRequirements: _e,
    requirementTypeInvalid: nt,
    requirementTypeHint: St,
    canAutoFitRequirement: Ae,
    autoFitRequirement: Vt,
    autoFitRequirements: I,
    intent: E,
    applyPlan: V,
    resetRequirements: J,
    abortAI: oe
  } = N, pe = B("up"), me = B([]), $e = j(() => me.value.length > 0), ot = j({
    get: () => $e.value ? "up" : pe.value,
    set: (W) => {
      pe.value = W;
    }
  }), Ie = j(() => $e.value ? [Jn[0]] : Jn), _t = j(() => _.value?.migrations || []), It = j(() => _.value?.dependency?.id || _.value?.install_payload?.id || ""), Be = Lr({ props: e, hub: o, plan: _, planCurrent: q }), {
    scan: ge,
    acknowledged: Ct,
    criticalConfirmed: pt,
    softFindings: we,
    notes: Fe,
    unacknowledgedSoft: it,
    acknowledge: un,
    acknowledgeAllSoft: Bt,
    resetScanForPlan: Zt,
    runScanNow: st,
    skipScan: dn,
    cancelScan: Ft
  } = Be, ft = j(() => ge.value.findings.length - Fe.value.length), cn = j(() => {
    const W = T.value || Ve.value ? { tone: "loading" } : H.value ? { tone: "warn", badge: String(H.value) } : De.value.length || _e.value.length ? { tone: "danger", badge: String(De.value.length + _e.value.length) } : ee.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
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
      modules: T.value ? { tone: "loading" } : z.value ? { tone: "danger" } : _.value ? { tone: "none", badge: String(te.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: ye, badge: ft.value ? String(ft.value) : void 0 },
      review: _t.value.length ? { tone: "none", badge: String(_t.value.length) } : { tone: "none" }
    };
  }), Ue = B(!1), Ye = B(!1), $t = B(null), Ee = B(null), At = B(null), Xe = B(null), Yt = j(() => Qn($t.value || Xe.value)), at = B(""), Et = B(0);
  let mt = null, Ce = null, xe = 0, Oe = 0, lt = 0;
  function bt() {
    at.value = "", Et.value = 0;
    const W = Date.now();
    mt = setInterval(() => {
      Et.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ye = ls("keeper.hub", (ke) => {
        const Se = zr[Ar(ke)];
        Se && (at.value = Se);
      });
      Ce = typeof ye == "function" ? ye : null;
    } catch {
      Ce = null;
    }
  }
  function xt() {
    if (mt && (clearInterval(mt), mt = null), Ce) {
      try {
        Ce();
      } catch {
      }
      Ce = null;
    }
  }
  function He() {
    const { parameters: W, requirement_bindings: ye } = E(), Se = [...(e.mode === "update" ? Nn(e.installedDep?.parameters) : []).filter((ut) => !W.some((R) => R.name === ut.name || !ut.name.includes(":") && R.name.split(":").pop() === ut.name)), ...W];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: ot.value,
      parameters: Se.length ? Se : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Ut(W, ye) {
    const ke = ti?.toast;
    typeof ke == "function" && ke({ severity: W === "ok" ? "success" : "error", summary: ye });
  }
  async function Ht(W) {
    const ye = _.value;
    if (!o || !e.component || !ye || !q.value || Pt(ye) || H.value || Ve.value) return;
    const ke = ++lt, Se = () => ke === lt && e.open;
    W ? Ye.value = !0 : Ue.value = !0, $t.value = null, At.value = null, Ee.value = null, Xe.value = null, W || bt();
    let ut = !1;
    try {
      if (!W && e.mode === "update" && e.component === po) {
        if (await fo(o)) throw new Error(ki);
        if (!Se()) return;
      }
      const R = await jn(o, ye, W);
      if (!Se() || (W || await as(o, me.value, {
        isCurrent: Se,
        onPhase: (fe) => {
          at.value = fe;
        }
      }), !Se())) return;
      if ($t.value = R, !W) {
        const fe = e.mode === "update" ? "updated" : "installed";
        Ut("ok", `Module ${fe}: ${R.dependency?.id || e.component}`), co(), ut = !0;
      }
    } catch (R) {
      if (!Se()) return;
      yt("install:run", R), R instanceof qe && (At.value = R.code, Xe.value = R.details), Ee.value = Te(R, W ? "preview failed" : "install failed"), Ut("error", Ee.value);
    } finally {
      ke === lt && (W ? Ye.value = !1 : (Ue.value = !1, xt()));
    }
    ut && t("changed");
  }
  const je = j(() => !_.value || z.value ? "modules" : H.value || Ve.value || De.value.length || _e.value.length || !q.value || Pt(_.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !pt.value || it.value.length ? "scan" : null), Je = j(() => Ue.value || Ye.value || T.value || !_.value || !!z.value || !q.value || H.value > 0 || Ve.value || ge.value.status === "scanning" || s.value === "scan" && ge.value.status === "idle"), jt = j(() => {
    if (H.value) return `Review ${H.value} AI suggestion${H.value === 1 ? "" : "s"}`;
    if (Ve.value) return "Resolving settings…";
    if (!q.value) return "Validating settings…";
    const W = De.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Ot = j(() => Ue.value || Ye.value || T.value || !_.value || !!z.value || !q.value || H.value > 0 || Ve.value), Xt = j(() => Ue.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : je.value === "scan" && ge.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!je.value || je.value === "scan") ? je.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : je.value === "scan" && s.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Lt() {
    if (Je.value) return;
    const W = je.value;
    if (W === "requirements") {
      s.value = "requirements", Ge.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !pt.value || (Bt(), je.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    Ht(!1);
  }
  function Jt() {
    if (!_.value || !q.value || Pt(_.value) || H.value || Ve.value || _e.value.length) {
      s.value = "requirements", Ge.value++;
      return;
    }
    s.value = "review", Ht(!0);
  }
  async function rt() {
    if (!o || !e.component) return;
    Le && (clearTimeout(Le), Le = null);
    const W = ++xe;
    q.value = !1, T.value = !0, z.value = null, D.value = null, A.value = null;
    const ye = He();
    try {
      const ke = await o.planInstall(ye);
      if (W !== xe || !e.open) return;
      const Se = is(ke.requirements || []);
      if (me.value = Se, W !== xe) return;
      U.value = ye, V(ke), q.value = _e.value.length === 0, Zt(ke.graph || []);
    } catch (ke) {
      if (W !== xe || !e.open) return;
      yt("install:plan", ke), _.value = null, U.value = null, ge.value = Rn(), z.value = Te(ke, "failed to plan install"), ke instanceof qe && (D.value = ke.code, A.value = ke.details);
    } finally {
      W === xe && (T.value = !1);
    }
  }
  let Le = null;
  function Mt() {
    xe++, q.value = !1, oe(), x();
  }
  function x() {
    Le && clearTimeout(Le), Le = setTimeout(() => {
      rt();
    }, 350);
  }
  async function y() {
    if (m.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const W = await o.listVersions(e.component);
        m.value = W.items || [];
      } catch (W) {
        yt("install:versions", W);
      } finally {
        h.value = !1;
      }
    }
  }
  async function Qe() {
    if (S.value = "", !(!o || !e.component)) {
      O.value = !0;
      try {
        const W = await o.getReadme(e.component);
        S.value = W.content || "";
      } catch {
      } finally {
        O.value = !1;
      }
    }
  }
  function Gn() {
    xe++, s.value = "overview", _.value = null, U.value = null, q.value = !1, T.value = !1, me.value = [], Ue.value = !1, Ye.value = !1, z.value = null, D.value = null, A.value = null, ot.value = "up", $t.value = null, Ee.value = null, At.value = null, Xe.value = null, J(), Zt(), S.value = "", m.value = [];
  }
  async function Zn() {
    const W = ++Oe;
    Gn(), i.value = e.mode === "update" ? "" : e.version || "", r.value = "track", await Promise.all([y(), Qe()]), !(!e.open || W !== Oe) && (e.mode === "update" && !i.value && m.value.length && (i.value = String(m.value[0].version || "")), await rt());
  }
  Ke(() => e.open, (W) => {
    if (W) {
      Zn();
      return;
    }
    oe(), xt(), lt++, Ue.value = !1, Ye.value = !1, Oe++, xe++, Ft(), Le && (clearTimeout(Le), Le = null);
  }, { immediate: !0 }), Ke([i, r], () => {
    e.open && o && Mt();
  }, { flush: "sync" }), Ke(ot, () => {
    e.open && o && (_.value || T.value) && Mt();
  }, { flush: "sync" }), vo(() => {
    lt++, oe(), xt(), Oe++, xe++, Ft(), Le && clearTimeout(Le);
  });
  function zn() {
    oe(), lt++, Ue.value = !1, Ye.value = !1, xt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: cn,
    blockingSection: je,
    // version
    version: i,
    versionMode: r,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: k,
    currentVersion: $,
    // overview
    readme: S,
    readmeLoading: O,
    // plan
    plan: _,
    planCurrent: q,
    planLoading: T,
    planError: z,
    planCode: D,
    planErrorDetails: A,
    directModules: d,
    transitiveModules: G,
    planTree: p,
    planRows: g,
    moduleCount: te,
    totalSize: P,
    badgesForNode: le,
    // requirements
    requirements: ee,
    requirementGroups: ne,
    rootRequirements: se,
    editableRequirements: ve,
    transitiveRequirementCount: ue,
    missingRequirements: De,
    boundRequirementCount: We,
    autoFitCount: Wt,
    aiResolvableCount: Dt,
    aiResolving: Ve,
    aiResolutionNotice: Gt,
    resolveRequirementsWithAI: kt,
    pendingSuggestions: K,
    pendingCount: H,
    acceptSuggestions: re,
    rejectSuggestions: M,
    editSuggestions: F,
    displayValue: X,
    highlightTick: Ge,
    setParameter: wt,
    requirementValue: et,
    requirementMissing: tt,
    requirementReadOnly: Ze,
    requirementOptions: ct,
    requirementConfiguredBy: os,
    typeInvalidRequirements: _e,
    requirementTypeInvalid: nt,
    requirementTypeHint: St,
    canAutoFitRequirement: Ae,
    autoFitRequirement: Vt,
    autoFitRequirements: I,
    // review / options
    requiredSetup: $e,
    migrationPolicy: ot,
    migrationOptions: Ie,
    migrations: _t,
    destinationId: It,
    INSTALL_MIGRATION_OPTIONS: Jn,
    // scan
    scan: ge,
    acknowledged: Ct,
    criticalConfirmed: pt,
    softFindings: we,
    notes: Fe,
    scanIssueCount: ft,
    unacknowledgedSoft: it,
    acknowledge: un,
    acknowledgeAllSoft: Bt,
    runScanNow: st,
    skipScan: dn,
    // execution
    running: Ue,
    dryRunning: Ye,
    result: $t,
    resultError: Ee,
    resultCode: At,
    resultErrorDetails: Xe,
    resultExecution: Yt,
    executionStepLabel: Qo,
    progressPhase: at,
    elapsedSec: Et,
    requirementStatusMessage: jt,
    primaryDisabled: Je,
    previewDisabled: Ot,
    primaryLabel: Xt,
    primaryAction: Lt,
    preview: Jt,
    refreshPlan: rt,
    close: zn
  };
}
const Mr = { class: "km-2p-head-icon" }, Tr = { class: "km-2p-head-text" }, Pr = { class: "km-2p-head-title" }, Rr = { class: "km-2p-head-sub" }, Dr = { class: "km-dim km-mono" }, Vr = { class: "km-2p" }, Br = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Fr = ["onClick"], Ur = { class: "km-2p-navlabel" }, Hr = { class: "km-2p-navstatus" }, jr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Nr = {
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
  class: "km-msg km-msg-err",
  role: "alert"
}, ou = {
  key: 2,
  class: "km-hint"
}, iu = { class: "km-field" }, su = { class: "km-ver-row" }, au = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, lu = ["aria-pressed"], ru = ["title"], uu = ["aria-pressed"], du = { class: "km-hint" }, cu = { class: "km-ov-meta" }, pu = { class: "km-meta-row" }, fu = {
  key: 0,
  class: "km-meta-row"
}, mu = {
  key: 1,
  class: "km-meta-row"
}, bu = ["title"], hu = {
  key: 2,
  class: "km-meta-row"
}, vu = {
  key: 3,
  class: "km-meta-row"
}, gu = {
  key: 4,
  class: "km-meta-row"
}, yu = {
  key: 5,
  class: "km-meta-row"
}, ku = {
  key: 3,
  class: "km-loading"
}, wu = {
  key: 4,
  class: "km-ov-readme"
}, Su = { class: "km-sec" }, _u = {
  key: 1,
  class: "km-msg km-msg-err"
}, Iu = {
  key: 0,
  class: "km-code"
}, Cu = { class: "km-sec-title" }, $u = {
  key: 0,
  class: "km-dim"
}, xu = { class: "km-mlist" }, Ou = ["title"], Lu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, zu = { class: "km-mrow-badge kx-tag-caps" }, Au = { class: "km-mrow-name km-mono" }, Eu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Mu = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Tu = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Pu = { class: "km-sec" }, Ru = {
  key: 1,
  class: "km-empty-inline"
}, Du = { class: "km-sec-title" }, Vu = { class: "km-dim" }, Bu = { class: "km-req-toolbar" }, Fu = {
  key: 0,
  class: "km-code"
}, Uu = {
  key: 1,
  class: "km-code"
}, Hu = {
  key: 2,
  class: "km-mono"
}, ju = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Nu = { class: "km-grow" }, Ku = { class: "km-req-group-head" }, qu = { class: "km-mono" }, Wu = {
  key: 0,
  class: "km-dim"
}, Gu = { class: "km-req-meta" }, Zu = { class: "km-mono km-req-name" }, Yu = {
  key: 0,
  class: "km-req-flag"
}, Xu = {
  key: 1,
  class: "km-chip km-mono"
}, Ju = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Qu = ["id"], ed = ["value", "title"], td = {
  key: 1,
  class: "km-readonly-field km-mono"
}, nd = { class: "km-req-foot" }, od = {
  key: 0,
  class: "km-req-src"
}, id = {
  key: 1,
  class: "km-req-invalid"
}, sd = {
  key: 2,
  class: "km-req-invalid"
}, ad = {
  key: 3,
  class: "km-req-info"
}, ld = {
  key: 4,
  class: "km-req-info"
}, rd = ["aria-label"], ud = { class: "km-mono" }, dd = { class: "km-row-gap" }, cd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, pd = { class: "km-code" }, fd = { key: 0 }, md = {
  key: 4,
  class: "km-req-desc"
}, bd = { class: "km-sec" }, hd = { class: "km-sec-title" }, vd = {
  key: 0,
  class: "km-scan-run"
}, gd = {
  key: 1,
  class: "km-msg km-msg-info"
}, yd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, kd = { class: "km-grow" }, wd = {
  key: 3,
  class: "km-empty-inline"
}, Sd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, _d = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Id = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Cd = {
  key: 1,
  class: "km-scan-overall"
}, $d = {
  key: 2,
  class: "km-msg km-msg-err"
}, xd = { class: "km-scan-mod-head" }, Od = { class: "km-mono km-scan-mod-name" }, Ld = { class: "km-chip" }, zd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Ad = { class: "km-grow km-min0" }, Ed = { class: "km-finding-head" }, Md = { class: "km-finding-title" }, Td = {
  key: 0,
  class: "km-finding-detail"
}, Pd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Rd = ["onClick"], Dd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Vd = {
  key: 3,
  class: "km-check km-mt"
}, Bd = {
  key: 7,
  class: "km-adv km-mt"
}, Fd = { class: "km-adv-body" }, Ud = { class: "km-grow km-min0" }, Hd = { class: "km-finding-head" }, jd = { class: "km-finding-title" }, Nd = {
  key: 0,
  class: "km-finding-detail"
}, Kd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, qd = { class: "km-sec" }, Wd = { class: "km-sec-title" }, Gd = { class: "km-review-grid" }, Zd = { class: "km-review-tile" }, Yd = { class: "km-review-tile" }, Xd = { class: "km-review-tile" }, Jd = { class: "km-review-tile" }, Qd = { class: "km-field" }, ec = {
  key: 0,
  class: "km-hint"
}, tc = {
  key: 1,
  class: "km-mig-list"
}, nc = { class: "km-mono km-trunc" }, oc = { class: "km-chip" }, ic = { class: "km-hint" }, sc = { class: "km-adv" }, ac = { class: "km-adv-body" }, lc = { class: "km-meta-row" }, rc = { class: "km-mono" }, uc = { class: "km-meta-row" }, dc = { class: "km-mono" }, cc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, pc = { class: "km-panel-title" }, fc = {
  key: 0,
  class: "km-dim"
}, mc = {
  key: 1,
  class: "km-dim"
}, bc = {
  key: 0,
  class: "km-dim"
}, hc = {
  key: 1,
  class: "km-ledger"
}, vc = { class: "km-ledger-step" }, gc = { class: "km-grow" }, yc = { class: "km-chip" }, kc = {
  key: 0,
  class: "km-ledger-msg"
}, wc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Sc = {
  key: 0,
  class: "km-code"
}, _c = {
  key: 0,
  class: "km-running km-2p-progress"
}, Ic = { class: "km-grow km-running-label" }, Cc = { class: "km-dim" }, $c = {
  key: 0,
  class: "km-foot-note"
}, xc = /* @__PURE__ */ qt({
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
    const o = e, i = Er(o, t), r = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], m = j(() => o.catalogItem || { full_name: o.component, component: o.component }), h = j(() => kn(m.value)), v = j(() => o.mode === "update" ? "Update module" : "Install module");
    function k(A) {
      const d = i.requirementOptions(A), G = i.requirementValue(A);
      return G && !d.some((p) => p.value === G) ? [{ label: `${G} (current)`, value: G }, ...d] : d;
    }
    function C(A) {
      return `km-req-options-${he(A).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function $(A) {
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
    const S = B(null), O = B(!1);
    let _;
    vo(() => clearTimeout(_)), Ke(() => i.highlightTick.value, async (A, d, G) => {
      let p = !0;
      if (G(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await gn(), !p)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), O.value = !0, clearTimeout(_), _ = setTimeout(() => {
        O.value = !1;
      }, 1200);
    });
    function U(A) {
      return Yn[A.severity].tone;
    }
    function T(A) {
      return A === "critical" || A === "error" ? "km-dot-danger" : A === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function q(A) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${A}`;
    }
    function z(A) {
      return A === "failed" || A === "rollback_failed" ? "km-ledger-bad" : A === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const D = j(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Kn(() => {
      ei("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (A, d) => {
      const G = ze("wc-render-markdown");
      return a(), be(er, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Kt({ "--accent": h.value }),
        onClose: d[22] || (d[22] = (p) => n(i).close())
      }, {
        header: Q(() => [
          l("span", Mr, [
            b(n(w), {
              icon: n(ln)(m.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("span", Tr, [
            l("span", Pr, c(v.value), 1),
            l("span", Rr, [
              L(c(n(an)(m.value)) + " ", 1),
              l("span", Dr, c(o.component), 1)
            ])
          ])
        ]),
        footer: Q(() => [
          n(i).running.value ? (a(), u("div", _c, [
            b(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            l("span", Ic, c(D.value), 1),
            l("span", Cc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", $c, [
              b(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              L(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : f("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), be(n(de), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => n(i).autoFitRequirements())
            }, {
              default: Q(() => [
                b(n(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = L(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : f("", !0),
            d[86] || (d[86] = l("span", { class: "km-grow" }, null, -1)),
            b(n(de), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => n(i).close())
            }, {
              default: Q(() => [...d[83] || (d[83] = [
                L("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), be(n(de), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[19] || (d[19] = (p) => n(i).skipScan())
            }, {
              default: Q(() => [
                b(n(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = L(" Skip scan ", -1))
              ]),
              _: 1
            })) : f("", !0),
            b(n(de), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => n(i).preview())
            }, {
              default: Q(() => [
                b(n(w), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ie(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = L(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            b(n(de), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => n(i).primaryAction())
            }, {
              default: Q(() => [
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
        default: Q(() => [
          l("div", Vr, [
            l("nav", Br, [
              (a(), u(Y, null, ae(r, (p) => l("button", {
                key: p.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === p.key }]),
                onClick: (g) => n(i).activeSection.value = p.key
              }, [
                b(n(w), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", Ur, c(p.label), 1),
                l("span", Hr, [
                  n(i).sectionStatus.value[p.key].tone === "loading" ? (a(), be(n(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "ok" ? (a(), be(n(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "danger" ? (a(), u("span", jr)) : n(i).sectionStatus.value[p.key].tone === "warn" ? (a(), u("span", Nr)) : f("", !0),
                  n(i).sectionStatus.value[p.key].badge ? (a(), u("span", Kr, c(n(i).sectionStatus.value[p.key].badge), 1)) : f("", !0)
                ])
              ], 10, Fr)), 64))
            ]),
            l("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              Ne(l("section", qr, [
                l("div", Wr, [
                  l("span", Gr, [
                    b(n(w), {
                      icon: n(ln)(m.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Zr, [
                    l("div", Yr, [
                      l("span", Xr, c(n(an)(m.value)), 1),
                      n(hn)(m.value) ? (a(), u("span", Jr, "app")) : f("", !0),
                      m.value.deprecated ? (a(), u("span", Qr, "deprecated")) : f("", !0)
                    ]),
                    l("div", eu, c(o.component), 1)
                  ])
                ]),
                m.value.description ? (a(), u("p", tu, c(m.value.description), 1)) : f("", !0),
                n(i).planError.value && !n(i).planLoading.value ? (a(), u("div", nu, [
                  d[23] || (d[23] = l("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  l("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => n(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : f("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", ou, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : f("", !0),
                l("div", iu, [
                  d[26] || (d[26] = l("label", { class: "km-label" }, "Version", -1)),
                  l("div", su, [
                    b(Uo, {
                      modelValue: n(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => n(i).version.value = p),
                      items: n(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    l("div", au, [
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
                        }, "Pin " + c(n(i).version.value || "latest"), 9, ru)
                      ], 10, lu),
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
                      ], 10, uu)
                    ])
                  ]),
                  l("p", du, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                l("div", cu, [
                  l("div", pu, [
                    b(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = l("span", null, "Downloads", -1)),
                    l("b", null, c(n(wn)(m.value.total_downloads)), 1)
                  ]),
                  m.value.favorites_count ? (a(), u("div", fu, [
                    b(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = l("span", null, "Favorites", -1)),
                    l("b", null, c(m.value.favorites_count), 1)
                  ])) : f("", !0),
                  m.value.license ? (a(), u("div", mu, [
                    b(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = l("span", null, "License", -1)),
                    l("b", {
                      title: m.value.license
                    }, c(n(Un)(m.value.license)), 9, bu)
                  ])) : f("", !0),
                  m.value.type ? (a(), u("div", hu, [
                    b(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = l("span", null, "Type", -1)),
                    l("b", null, c(m.value.type), 1)
                  ])) : f("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", vu, [
                    b(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = l("span", null, "Entries", -1)),
                    l("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : f("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", gu, [
                    b(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = l("span", null, "Size", -1)),
                    l("b", null, c(n(on)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : f("", !0),
                  m.value.update_time ? (a(), u("div", yu, [
                    b(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = l("span", null, "Updated", -1)),
                    l("b", null, c(n(Hn)(m.value.update_time, { maxUnit: "year" })), 1)
                  ])) : f("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", ku, [
                  b(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = L(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", wu, [
                  b(G, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : f("", !0)
              ], 512), [
                [mn, n(i).activeSection.value === "overview"]
              ]),
              Ne(l("section", Su, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[35] || (d[35] = l("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, ae(4, (p) => l("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", _u, [
                  n(i).planCode.value ? (a(), u("span", Iu, c(n(i).planCode.value), 1)) : f("", !0),
                  L(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  l("div", Cu, [
                    b(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    L(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", $u, "· " + c(n(on)(n(i).totalSize.value)), 1)) : f("", !0)
                  ]),
                  d[37] || (d[37] = l("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  l("div", xu, [
                    (a(!0), u(Y, null, ae(n(i).planRows.value, (p) => (a(), u("div", {
                      key: p.path || p.module,
                      class: ie(["km-mrow", { "km-mrow-direct": p.direct || p.module === o.component, "km-mrow-transitive": !(p.direct || p.module === o.component) }]),
                      style: Kt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? n(on)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), be(n(w), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), u("span", Lu)),
                      l("span", zu, c(p.direct || p.module === o.component ? "direct" : "transitive"), 1),
                      l("span", Au, c(p.module), 1),
                      p.version ? (a(), u("span", Eu, c(p.version), 1)) : f("", !0),
                      p.constraint ? (a(), u("span", Mu, c(p.constraint), 1)) : f("", !0),
                      d[36] || (d[36] = l("span", { class: "km-grow" }, null, -1)),
                      (a(!0), u(Y, null, ae(n(i).badgesForNode(p), (g) => (a(), u("span", {
                        key: g.label,
                        class: ie(q(g.tone))
                      }, c(g.label), 3))), 128)),
                      p.size_bytes ? (a(), u("span", Tu, c(n(on)(p.size_bytes)), 1)) : f("", !0)
                    ], 14, Ou))), 128))
                  ])
                ], 64)) : f("", !0)
              ], 512), [
                [mn, n(i).activeSection.value === "modules"]
              ]),
              Ne(l("section", Pu, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[38] || (d[38] = l("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(Y, null, ae(3, (p) => l("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), u(Y, { key: 2 }, [
                  l("div", Du, [
                    b(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = L(" Configuration ", -1)),
                    l("span", Vu, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  l("div", Bu, [
                    d[42] || (d[42] = l("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), be(n(de), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => n(i).resolveRequirementsWithAI(S.value))
                    }, {
                      default: Q(() => [
                        b(n(w), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ie(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        L(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : f("", !0),
                    n(i).missingRequirements.value.length ? (a(), be(n(de), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => n(i).autoFitRequirements())
                    }, {
                      default: Q(() => [
                        b(n(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = L(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : f("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: ie(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", Fu, c(n(i).aiResolutionNotice.value.code), 1)) : f("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", Uu, c(n(i).aiResolutionNotice.value.kind), 1)) : f("", !0),
                    L(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", Hu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : f("", !0)
                  ], 2)) : f("", !0),
                  n(i).pendingCount.value ? (a(), u("div", ju, [
                    l("span", Nu, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    b(n(de), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: Q(() => [...d[43] || (d[43] = [
                        L("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    b(n(de), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: Q(() => [...d[44] || (d[44] = [
                        L("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    b(n(de), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: Q(() => [...d[45] || (d[45] = [
                        L("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : f("", !0),
                  (a(!0), u(Y, null, ae(n(i).requirementGroups.value, (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    l("div", Ku, [
                      b(n(w), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("span", qu, c(p.module), 1),
                      p.direct ? f("", !0) : (a(), u("span", Wu, "dependency"))
                    ]),
                    (a(!0), u(Y, null, ae(p.items, (g) => (a(), u("div", {
                      key: n(he)(g),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": O.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      l("div", Gu, [
                        l("span", Zu, c(g.name || n(he)(g)), 1),
                        g.required || g.missing ? (a(), u("span", Yu, "required")) : f("", !0),
                        g.expected_kind ? (a(), u("span", Xu, c(g.expected_kind), 1)) : f("", !0),
                        d[47] || (d[47] = l("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(g) && n(i).canAutoFitRequirement(g) ? (a(), be(n(de), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (te) => n(i).autoFitRequirement(g)
                        }, {
                          default: Q(() => [
                            b(n(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = L(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : f("", !0)
                      ]),
                      n(i).requirementReadOnly(g) ? (a(), u("div", td, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
                        l("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || n(he)(g),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(g),
                          list: k(g).length ? C(g) : void 0,
                          placeholder: n(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: (te) => n(i).setParameter(g, te.target.value)
                        }, null, 40, Ju),
                        k(g).length ? (a(), u("datalist", {
                          key: 0,
                          id: C(g)
                        }, [
                          (a(!0), u(Y, null, ae(k(g), (te) => (a(), u("option", {
                            key: te.value,
                            value: te.value,
                            title: te.title
                          }, c(te.label), 9, ed))), 128))
                        ], 8, Qu)) : f("", !0)
                      ], 64)),
                      l("div", nd, [
                        $(g) ? (a(), u("span", od, [
                          b(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c($(g)), 1)
                        ])) : f("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), u("span", id, [
                          b(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", sd, [
                          b(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : f("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), u("span", ad, [
                          b(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = L(" choose a value to continue ", -1))
                        ])) : f("", !0),
                        n(i).requirementReadOnly(g) ? (a(), u("span", ld, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : f("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(he)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(he)(g)}`
                      }, [
                        l("div", ud, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(he)(g)].value)), 1),
                        l("p", null, c(n(i).pendingSuggestions.value[n(he)(g)].choice_reason), 1),
                        l("div", dd, [
                          b(n(de), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: (te) => n(i).acceptSuggestions([n(he)(g)])
                          }, {
                            default: Q(() => [...d[49] || (d[49] = [
                              L("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          b(n(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => n(i).rejectSuggestions([n(he)(g)])
                          }, {
                            default: Q(() => [...d[50] || (d[50] = [
                              L("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          b(n(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => n(i).editSuggestions([n(he)(g)])
                          }, {
                            default: Q(() => [...d[51] || (d[51] = [
                              L("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, rd)) : f("", !0),
                      g.resolution_error ? (a(), u("div", cd, [
                        l("span", pd, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        L(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", fd, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : f("", !0)
                      ])) : f("", !0),
                      g.description ? (a(), u("div", md, c(g.description), 1)) : f("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", Ru, [
                  b(n(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = l("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [mn, n(i).activeSection.value === "requirements"]
              ]),
              Ne(l("section", bd, [
                l("div", hd, [
                  b(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = L(" Security scan", -1))
                ]),
                d[67] || (d[67] = l("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", vd, [
                  b(n(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = l("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[9] || (d[9] = (p) => n(i).skipScan())
                  }, {
                    default: Q(() => [
                      b(n(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = L(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  b(n(de), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      b(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = L(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", gd, [
                  b(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = L(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      b(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = L(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", yd, [
                  b(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  l("span", kd, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", wd, [
                  b(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  l("p", null, "Reviewed " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", Sd, [
                  d[59] || (d[59] = l("strong", null, "Security scan failed.", -1)),
                  L(" " + c(n(i).scan.value.error) + " ", 1),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
                      b(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", _d, [
                  b(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = l("strong", null, "Security scan unavailable.", -1)),
                  L(" " + c(n(i).scan.value.error) + " ", 1),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => n(i).runScanNow())
                  }, {
                    default: Q(() => [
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
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", Id, [
                    b(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = l("strong", null, "The security review timed out.", -1)),
                    L(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
                    b(n(de), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => n(i).runScanNow())
                    }, {
                      default: Q(() => [
                        b(n(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = L(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", Cd, c(n(i).scan.value.summary), 1)) : f("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", $d, [
                    b(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = L(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : f("", !0),
                  (a(!0), u(Y, null, ae(n(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    l("div", xd, [
                      l("span", {
                        class: ie(["km-dot", T(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      l("span", Od, [
                        L(c(p.module), 1),
                        p.version ? (a(), u(Y, { key: 0 }, [
                          L("@" + c(p.version), 1)
                        ], 64)) : f("", !0)
                      ]),
                      d[65] || (d[65] = l("span", { class: "km-grow" }, null, -1)),
                      l("span", Ld, c(p.status), 1)
                    ]),
                    p.summary ? (a(), u("p", zd, c(p.summary), 1)) : f("", !0),
                    (a(!0), u(Y, null, ae(p.findings.filter((g) => g.severity !== "info"), (g) => (a(), u("div", {
                      key: g.id,
                      class: ie(["km-finding", `km-sev-${U(g)}`])
                    }, [
                      b(n(w), {
                        icon: n(Yn)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("div", Ad, [
                        l("div", Ed, [
                          l("span", Md, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", Td, c(g.detail), 1)) : f("", !0),
                        g.location ? (a(), u("div", Pd, c(g.location), 1)) : f("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: (te) => n(i).acknowledge(g)
                        }, [
                          b(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          L(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Rd)) : f("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((g) => g.severity !== "info") ? f("", !0) : (a(), u("p", Dd, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Vd, [
                    Ne(l("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => n(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Ni, n(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = l("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : f("", !0)
                ], 64)),
                n(i).notes.value.length && ["clean", "warnings", "critical"].includes(n(i).scan.value.status) ? (a(), u("details", Bd, [
                  l("summary", null, "Notes (" + c(n(i).notes.value.length) + ")", 1),
                  l("div", Fd, [
                    (a(!0), u(Y, null, ae(n(i).notes.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: ie(["km-finding", `km-sev-${U(p)}`])
                    }, [
                      b(n(w), {
                        icon: n(Yn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("div", Ud, [
                        l("div", Hd, [
                          l("span", jd, c(p.title), 1)
                        ]),
                        p.detail ? (a(), u("div", Nd, c(p.detail), 1)) : f("", !0),
                        p.location ? (a(), u("div", Kd, c(p.location), 1)) : f("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : f("", !0)
              ], 512), [
                [mn, n(i).activeSection.value === "scan"]
              ]),
              Ne(l("section", qd, [
                l("div", Wd, [
                  b(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = L(" Review & install", -1))
                ]),
                l("div", Gd, [
                  l("div", Zd, [
                    b(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).moduleCount.value), 1),
                    d[69] || (d[69] = l("span", null, "modules", -1))
                  ]),
                  l("div", Yd, [
                    b(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[70] || (d[70] = l("span", null, "configured", -1))
                  ]),
                  l("div", Xd, [
                    b(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).migrations.value.length), 1),
                    d[71] || (d[71] = l("span", null, "migrations", -1))
                  ]),
                  l("div", Jd, [
                    b(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = l("span", null, "scan findings", -1))
                  ])
                ]),
                l("div", Qd, [
                  d[75] || (d[75] = l("label", { class: "km-label" }, "Migration policy", -1)),
                  b(Uo, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => n(i).migrationPolicy.value = p),
                    items: n(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", ec, "This module requires setup. Installation completes after migrations and setup pass verification.")) : f("", !0),
                  n(i).migrations.value.length ? (a(), u("div", tc, [
                    (a(!0), u(Y, null, ae(n(i).migrations.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      b(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      l("span", nc, c(p.id), 1),
                      d[73] || (d[73] = l("span", { class: "km-grow" }, null, -1)),
                      l("span", oc, c(p.status), 1)
                    ]))), 128))
                  ])) : f("", !0),
                  l("p", ic, [
                    b(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = L(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                l("details", sc, [
                  d[78] || (d[78] = l("summary", null, "Advanced", -1)),
                  l("div", ac, [
                    l("div", lc, [
                      d[76] || (d[76] = l("span", null, "Installs as", -1)),
                      l("b", rc, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    l("div", uc, [
                      d[77] || (d[77] = l("span", null, "Version", -1)),
                      l("b", dc, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", cc, [
                  l("div", pc, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[79] || (d[79] = l("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", fc, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", mc, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[80] || (d[80] = l("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", bc, c(n(i).result.value.apply.message), 1)) : f("", !0)
                  ], 64))
                ])) : f("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", hc, [
                  d[81] || (d[81] = l("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, ae(n(i).resultExecution.value, (p, g) => (a(), u("div", {
                    key: `${p.step}-${g}`,
                    class: ie(["km-ledger-row", z(p.status)])
                  }, [
                    l("span", vc, c(g + 1), 1),
                    l("span", gc, c(n(i).executionStepLabel(p)), 1),
                    l("span", yc, c(p.status), 1),
                    p.message ? (a(), u("span", kc, c(p.message), 1)) : f("", !0)
                  ], 2))), 128))
                ])) : f("", !0),
                n(i).resultError.value ? (a(), u("div", wc, [
                  n(i).resultCode.value ? (a(), u("span", Sc, c(n(i).resultCode.value), 1)) : f("", !0),
                  L(c(n(i).resultError.value), 1)
                ])) : f("", !0)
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
}), Oc = { class: "d-hero" }, Lc = { class: "d-hero-icon" }, zc = { class: "km-grow km-min0" }, Ac = { class: "km-row-wrap" }, Ec = { class: "d-hero-name" }, Mc = { class: "d-ver" }, Tc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Pc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, Rc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Dc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, Vc = { class: "d-hero-org" }, Bc = {
  key: 0,
  class: "d-hero-desc"
}, Fc = { class: "d-hero-actions" }, Uc = ["href"], Hc = ["href"], jc = { class: "d-grid" }, Nc = { class: "d-side" }, Kc = { class: "d-block" }, qc = { class: "d-row" }, Wc = { class: "d-row-v" }, Gc = {
  key: 0,
  class: "d-row"
}, Zc = { class: "d-row-v" }, Yc = {
  key: 1,
  class: "d-row"
}, Xc = ["title"], Jc = {
  key: 2,
  class: "d-row"
}, Qc = { class: "d-row-v" }, ep = {
  key: 3,
  class: "d-row"
}, tp = {
  key: 4,
  class: "d-row"
}, np = { class: "d-row-v" }, op = {
  key: 5,
  class: "d-row"
}, ip = { class: "d-row-v" }, sp = {
  key: 6,
  class: "d-row"
}, ap = { class: "d-row-v" }, lp = {
  key: 0,
  class: "d-block"
}, rp = { class: "km-pills" }, up = {
  key: 1,
  class: "d-block"
}, dp = { class: "km-dep-list" }, cp = { class: "km-trunc" }, pp = { class: "km-dim" }, fp = {
  key: 2,
  class: "d-block"
}, mp = { class: "km-pills" }, bp = { class: "d-main" }, hp = { class: "d-tabs" }, vp = ["disabled"], gp = {
  key: 0,
  class: "km-dim"
}, yp = { class: "d-tab-body" }, kp = {
  key: 0,
  class: "km-loading"
}, wp = {
  key: 0,
  class: "d-empty"
}, Sp = {
  key: 1,
  class: "rm"
}, _p = {
  key: 2,
  class: "km-stack-lg"
}, Ip = { key: 0 }, Cp = { class: "d-block-title d-accent" }, $p = { class: "km-dim" }, xp = { class: "km-2col" }, Op = { class: "d-field-i" }, Lp = { class: "km-grow km-min0" }, zp = { class: "d-cfg-name" }, Ap = {
  key: 0,
  class: "d-cfg-desc"
}, Ep = { key: 1 }, Mp = { class: "d-block-title" }, Tp = { class: "km-2col" }, Pp = { class: "d-field-i d-field-i-req" }, Rp = { class: "km-grow km-min0" }, Dp = { class: "d-cfg-name" }, Vp = {
  key: 0,
  class: "d-cfg-desc"
}, Bp = { class: "d-field-i d-field-i-req" }, Fp = { class: "km-grow km-min0" }, Up = { class: "d-cfg-name" }, Hp = {
  key: 0,
  class: "d-cfg-desc"
}, jp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Np = { class: "d-block-title" }, Kp = { key: 0 }, qp = { class: "d-sub" }, Wp = { class: "km-pills" }, Gp = {
  key: 1,
  class: "km-muted"
}, Zp = {
  key: 1,
  class: "km-muted"
}, Yp = {
  key: 2,
  class: "km-stack"
}, Xp = { class: "km-group-head" }, Jp = { class: "km-dim" }, Qp = { class: "km-2col" }, ef = { class: "d-entry-name" }, tf = { class: "d-entry-id" }, nf = {
  key: 0,
  class: "km-muted"
}, of = {
  key: 1,
  class: "d-vers"
}, sf = { class: "d-ver-tag" }, af = {
  key: 0,
  class: "km-dim"
}, lf = {
  key: 1,
  class: "km-dim km-inline"
}, rf = {
  key: 2,
  class: "km-dim"
}, uf = /* @__PURE__ */ qt({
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
      selectedCanUninstall: m,
      selectedUninstallBlockedReason: h,
      detailUpdate: v,
      detailUninstall: k,
      detailInstall: C,
      closeDetail: $,
      versionMeta: S,
      detailTab: O,
      detailReadme: _,
      detailLoading: U,
      detailVersions: T,
      envVars: q,
      requirements: z,
      entryIcon: D,
      entryName: A,
      entryDesc: d,
      detailGroups: G,
      installsLocked: p
    } = t.page, g = j(() => t.page.selected.value);
    return (te, P) => {
      const le = ze("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Kt({ "--accent": n(o) ? n(kn)(n(o)) : "var(--p-primary-color)" })
      }, [
        l("button", {
          class: "d-back",
          onClick: P[0] || (P[0] = //@ts-ignore
          (...N) => n($) && n($)(...N))
        }, [
          b(n(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          P[4] || (P[4] = L(" Back to modules ", -1))
        ]),
        l("header", Oc, [
          l("div", Lc, [
            b(n(w), {
              icon: n(o) ? n(ln)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("div", zc, [
            l("div", Ac, [
              l("h2", Ec, c(g.value.label), 1),
              l("span", Mc, c(g.value.version || "—"), 1),
              n(hn)(n(o)) ? (a(), u("span", Tc, "app")) : f("", !0),
              g.value.installed ? (a(), u("span", Pc, "installed")) : f("", !0),
              n(s) ? (a(), u("span", Rc, [
                b(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                P[5] || (P[5] = L(" private", -1))
              ])) : f("", !0),
              n(o)?.deprecated ? (a(), u("span", Dc, "deprecated")) : f("", !0)
            ]),
            l("div", Vc, c(g.value.component), 1),
            g.value.description ? (a(), u("p", Bc, c(g.value.description), 1)) : f("", !0),
            l("div", Fc, [
              g.value.installed ? (a(), u(Y, { key: 0 }, [
                n(i) ? (a(), be(n(de), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(p),
                  title: n(p) ? "Modules are still installing" : void 0,
                  onClick: n(v)
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    P[6] || (P[6] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), be(n(de), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(r) || void 0
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    P[7] || (P[7] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(m) ? (a(), be(n(de), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: n(k)
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    P[8] || (P[8] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(h) ? (a(), be(n(de), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(h)
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    P[9] || (P[9] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : f("", !0)
              ], 64)) : (a(), be(n(de), {
                key: 1,
                size: "small",
                disabled: n(p),
                title: n(p) ? "Modules are still installing" : void 0,
                onClick: n(C)
              }, {
                default: Q(() => [
                  b(n(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  P[10] || (P[10] = L(" Install ", -1))
                ]),
                _: 1
              }, 8, ["disabled", "title", "onClick"])),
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
                P[11] || (P[11] = L(" Repository", -1))
              ], 8, Uc)) : f("", !0),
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
                P[12] || (P[12] = L(" Homepage", -1))
              ], 8, Hc)) : f("", !0)
            ])
          ])
        ]),
        l("div", jc, [
          l("aside", Nc, [
            l("section", Kc, [
              l("div", qc, [
                b(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[13] || (P[13] = l("span", { class: "d-row-k" }, "Downloads", -1)),
                l("span", Wc, c(n(wn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", Gc, [
                b(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[14] || (P[14] = l("span", { class: "d-row-k" }, "Favorites", -1)),
                l("span", Zc, c(n(o).favorites_count), 1)
              ])) : f("", !0),
              n(o)?.license ? (a(), u("div", Yc, [
                b(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[15] || (P[15] = l("span", { class: "d-row-k" }, "License", -1)),
                l("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Un)(n(o).license)), 9, Xc)
              ])) : f("", !0),
              n(o)?.type ? (a(), u("div", Jc, [
                b(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[16] || (P[16] = l("span", { class: "d-row-k" }, "Type", -1)),
                l("span", Qc, c(n(o).type), 1)
              ])) : f("", !0),
              n(s) ? (a(), u("div", ep, [
                b(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[17] || (P[17] = l("span", { class: "d-row-k" }, "Visibility", -1)),
                P[18] || (P[18] = l("span", { class: "d-row-v" }, "Private", -1))
              ])) : f("", !0),
              n(o)?.update_time ? (a(), u("div", tp, [
                b(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[19] || (P[19] = l("span", { class: "d-row-k" }, "Updated", -1)),
                l("span", np, c(n(Hn)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : f("", !0),
              n(S)?.entry_count ? (a(), u("div", op, [
                b(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[20] || (P[20] = l("span", { class: "d-row-k" }, "Entries", -1)),
                l("span", ip, c(n(S).entry_count), 1)
              ])) : f("", !0),
              n(S)?.size_bytes ? (a(), u("div", sp, [
                b(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                P[21] || (P[21] = l("span", { class: "d-row-k" }, "Size", -1)),
                l("span", ap, c(n(on)(n(S).size_bytes)), 1)
              ])) : f("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", lp, [
              P[22] || (P[22] = l("div", { class: "d-block-title" }, "Keywords", -1)),
              l("div", rp, [
                (a(!0), u(Y, null, ae(n(o).keywords, (N) => (a(), u("span", {
                  key: N,
                  class: "provides-pill"
                }, c(N), 1))), 128))
              ])
            ])) : f("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", up, [
              P[23] || (P[23] = l("div", { class: "d-block-title" }, "Dependencies", -1)),
              l("div", dp, [
                (a(!0), u(Y, null, ae(n(S).dependencies, (N, K) => (a(), u("div", {
                  key: K,
                  class: "km-dep"
                }, [
                  l("span", cp, c(N.org) + "/" + c(N.name), 1),
                  l("span", pp, c(N.version_constraint), 1)
                ]))), 128))
              ])
            ])) : f("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", fp, [
              P[24] || (P[24] = l("div", { class: "d-block-title" }, "Lua modules", -1)),
              l("div", mp, [
                (a(!0), u(Y, null, ae(n(S).lua_modules, (N) => (a(), u("span", {
                  key: N,
                  class: "provides-pill"
                }, c(N), 1))), 128))
              ])
            ])) : f("", !0)
          ]),
          l("main", bp, [
            l("div", hp, [
              l("button", {
                class: ie(["d-tab", { active: n(O) === "readme" }]),
                disabled: !n(_) && !n(U),
                onClick: P[1] || (P[1] = (N) => O.value = "readme")
              }, "Readme", 10, vp),
              l("button", {
                class: ie(["d-tab", { active: n(O) === "overview" }]),
                onClick: P[2] || (P[2] = (N) => O.value = "overview")
              }, "Overview", 2),
              l("button", {
                class: ie(["d-tab", { active: n(O) === "versions" }]),
                onClick: P[3] || (P[3] = (N) => O.value = "versions")
              }, [
                P[25] || (P[25] = L("Versions ", -1)),
                n(T).length ? (a(), u("span", gp, c(n(T).length), 1)) : f("", !0)
              ], 2)
            ]),
            l("div", yp, [
              n(U) ? (a(), u("div", kp, [
                b(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                P[26] || (P[26] = L(" Loading… ", -1))
              ])) : n(O) === "readme" ? (a(), u(Y, { key: 1 }, [
                n(_) ? (a(), u("article", Sp, [
                  b(le, { source: n(_) }, null, 8, ["source"])
                ])) : (a(), u("div", wp, [
                  b(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  P[27] || (P[27] = l("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(O) === "overview" ? (a(), u("div", _p, [
                n(q).length ? (a(), u("section", Ip, [
                  l("div", Cp, [
                    b(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    P[28] || (P[28] = L(" Environment ", -1)),
                    l("span", $p, c(n(q).length), 1)
                  ]),
                  P[29] || (P[29] = l("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  l("div", xp, [
                    (a(!0), u(Y, null, ae(n(q), (N) => (a(), u("div", {
                      key: N.id,
                      class: "d-field d-field-env"
                    }, [
                      l("span", Op, [
                        b(n(w), {
                          icon: n(D)(N, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      l("span", Lp, [
                        l("span", zp, c(n(A)(N)), 1),
                        n(d)(N) ? (a(), u("span", Ap, c(n(d)(N)), 1)) : f("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : f("", !0),
                n(z).length || (n(S)?.requirements || []).length ? (a(), u("section", Ep, [
                  l("div", Mp, [
                    b(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    P[30] || (P[30] = L(" Requires", -1))
                  ]),
                  P[31] || (P[31] = l("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  l("div", Tp, [
                    n(z).length ? (a(!0), u(Y, { key: 0 }, ae(n(z), (N) => (a(), u("div", {
                      key: N.id,
                      class: "d-field d-field-req"
                    }, [
                      l("span", Pp, [
                        b(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      l("span", Rp, [
                        l("span", Dp, c(n(A)(N)), 1),
                        n(d)(N) ? (a(), u("span", Vp, c(n(d)(N)), 1)) : f("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, ae(n(S).requirements, (N, K) => (a(), u("div", {
                      key: K,
                      class: "d-field d-field-req"
                    }, [
                      l("span", Bp, [
                        b(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      l("span", Fp, [
                        l("span", Up, c(N.name), 1),
                        N.description ? (a(), u("span", Hp, c(N.description), 1)) : f("", !0),
                        N.default ? (a(), u("span", jp, "default: " + c(N.default), 1)) : f("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : f("", !0),
                l("section", null, [
                  l("div", Np, [
                    b(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    P[32] || (P[32] = L(" Provides", -1))
                  ]),
                  g.value.installed ? n(G).length ? (a(), u("div", Yp, [
                    (a(!0), u(Y, null, ae(n(G), (N) => (a(), u("div", {
                      key: N.key
                    }, [
                      l("div", Xp, [
                        b(n(w), {
                          icon: N.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        L(" " + c(N.label) + " ", 1),
                        l("span", Jp, c(N.items.length), 1)
                      ]),
                      l("div", Qp, [
                        (a(!0), u(Y, null, ae(N.items, (K) => (a(), u("div", {
                          key: K.id,
                          class: "d-entry"
                        }, [
                          l("div", ef, c(K.meta && K.meta.title || n(A)(K)), 1),
                          l("div", tf, c(K.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", Zp, "No registry entries.")) : (a(), u("div", Kp, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      l("p", qp, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      l("div", Wp, [
                        (a(!0), u(Y, null, ae(n(S).entry_kinds, (N) => (a(), u("span", {
                          key: N,
                          class: "provides-pill"
                        }, c(N), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", Gp, [...P[33] || (P[33] = [
                      L("See the ", -1),
                      l("strong", null, "Readme", -1),
                      L(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                n(T).length ? (a(), u("div", of, [
                  (a(!0), u(Y, null, ae(n(T), (N) => (a(), u("div", {
                    key: N.version,
                    class: "d-ver-row"
                  }, [
                    l("span", sf, c(N.version), 1),
                    N.create_time ? (a(), u("span", af, c(n(Hn)(N.create_time, { maxUnit: "year" })), 1)) : f("", !0),
                    P[34] || (P[34] = l("span", { class: "km-grow" }, null, -1)),
                    N.download_count ? (a(), u("span", lf, [
                      b(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      L(" " + c(n(wn)(N.download_count)), 1)
                    ])) : f("", !0),
                    N.size_bytes ? (a(), u("span", rf, c(n(on)(N.size_bytes)), 1)) : f("", !0)
                  ]))), 128))
                ])) : (a(), u("p", nf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), df = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, cf = { class: "km-first-boot-title" }, pf = {
  key: 0,
  class: "km-first-boot-msg"
}, ff = { class: "km-first-boot-list" }, mf = { class: "km-first-boot-name" }, bf = { class: "km-first-boot-state" }, hf = {
  key: 0,
  class: "km-first-boot-msg"
}, vf = {
  key: 1,
  class: "km-first-boot-msg"
}, gf = {
  key: 2,
  class: "km-first-boot-msg"
}, yf = {
  key: 3,
  class: "km-first-boot-msg"
}, kf = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, wf = { class: "km-first-boot-title" }, Sf = { class: "km-first-boot-list" }, _f = { class: "km-first-boot-name" }, If = { class: "km-first-boot-state" }, Cf = ["title"], $f = {
  key: 0,
  class: "km-first-boot-msg"
}, xf = {
  key: 1,
  class: "km-first-boot-msg"
}, No = 3e3, Of = /* @__PURE__ */ qt({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, o = go(qn), s = B(null);
    let i, r = !1, m = !1, h = No;
    const v = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, k = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    }, C = j(() => {
      const _ = t.run;
      return !_ || _.status === "none" ? null : _.status === "running" ? _.active ? "running" : "interrupted" : (t.runRows || []).some((U) => U.status === "failed") ? "failed" : null;
    }), $ = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    function S(_) {
      return _.needsSettings ? _.missing?.length ? `Needs settings: ${_.missing.join(", ")}` : "" : _.status === "failed" && _.detail || "";
    }
    async function O() {
      try {
        const _ = await o.firstBootStatus();
        if (r) return;
        s.value = _;
        const U = _.retryable === !1 && _.modules.length === 0;
        _.configured && _.status !== "completed" && !U ? (m = !0, h = _.status === "failed" ? Math.min(3e4, h * 2) : No, i = setTimeout(O, h)) : m && (m = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (r) return;
        i = setTimeout(O, h), h = Math.min(3e4, h * 2);
      }
    }
    return Kn(O), ho(() => {
      r = !0, i && clearTimeout(i);
    }), (_, U) => (a(), u(Y, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), u("section", df, [
        l("p", cf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), u("p", pf, c(s.value.message), 1)) : f("", !0),
        l("ul", ff, [
          (a(!0), u(Y, null, ae(s.value.modules, (T) => (a(), u("li", {
            key: T.component,
            class: "km-first-boot-item"
          }, [
            b(n(w), {
              icon: v[T.status],
              class: ie(["km-i", T.status === "installing" && "spin", `km-first-boot-${T.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            l("span", mf, c(T.component), 1),
            l("span", bf, c(k[T.status]), 1),
            T.message ? (a(), u("span", hf, c(T.message), 1)) : f("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), u("p", vf, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), u("p", gf, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), u("p", yf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : f("", !0)
      ])) : f("", !0),
      C.value ? (a(), u("section", kf, [
        l("p", wf, c($[C.value]), 1),
        l("ul", Sf, [
          (a(!0), u(Y, null, ae(e.runRows, (T) => (a(), u("li", {
            key: T.component,
            class: "km-install-run-item"
          }, [
            b(n(w), {
              icon: v[T.status],
              class: ie(["km-i", T.status === "installing" && C.value === "running" && "spin", `km-first-boot-${T.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            l("span", _f, c(T.component), 1),
            l("span", If, c(T.needsSettings ? "Needs settings" : k[T.status]), 1),
            S(T) ? (a(), u("span", {
              key: 0,
              class: "km-install-run-note",
              title: S(T)
            }, c(S(T)), 9, Cf)) : f("", !0)
          ]))), 128))
        ]),
        C.value === "running" ? (a(), u("p", $f, "Install and Update wait until these modules finish.")) : C.value === "interrupted" ? (a(), u("p", xf, "Open setup and resume the install to finish the rest.")) : f("", !0)
      ])) : f("", !0)
    ], 64));
  }
}), Lf = { class: "km" }, zf = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, Af = {
  key: 2,
  class: "km-denied"
}, Ef = { class: "km-denied-box" }, Mf = {
  key: 3,
  class: "km-scroll"
}, Tf = {
  key: 1,
  class: "km-list"
}, Pf = { class: "km-sec-bar km-sec-bar-toolbar" }, Rf = { class: "km-controls" }, Df = {
  key: 0,
  class: "km-btn-count"
}, Vf = { class: "km-hub-auth-panel" }, Bf = { class: "km-hub-auth-row" }, Ff = {
  key: 0,
  class: "km-hub-auth-meta"
}, Uf = {
  key: 1,
  class: "km-hub-auth-meta"
}, Hf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, jf = { class: "km-hub-auth-org-name" }, Nf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Kf = { class: "km-hub-auth-hint" }, qf = ["href"], Wf = { class: "km-hub-auth-actions" }, Gf = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Zf = { key: 0 }, Yf = {
  key: 1,
  class: "km-msg km-msg-err"
}, Xf = {
  key: 2,
  class: "km-msg"
}, Jf = {
  key: 3,
  class: "km-msg km-msg-err"
}, Qf = {
  key: 4,
  class: "km-loading km-center"
}, em = { key: 0 }, tm = { class: "hub-section-head" }, nm = { class: "feat-grid" }, om = ["onClick"], im = { class: "feat-icon" }, sm = { class: "feat-body" }, am = { class: "km-row-wrap" }, lm = { class: "feat-name" }, rm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, um = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, dm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, cm = { class: "feat-org" }, pm = {
  key: 0,
  class: "feat-desc"
}, fm = { class: "feat-meta" }, mm = { class: "meta-pill" }, bm = { class: "meta-pill" }, hm = ["title"], vm = { class: "hub-section-head" }, gm = { class: "hub-section-title" }, ym = { class: "hub-section-sub" }, km = { class: "mod-grid" }, wm = ["onClick"], Sm = { class: "mod-icon" }, _m = { class: "mod-body" }, Im = { class: "km-row-wrap" }, Cm = { class: "mod-name" }, $m = { class: "mod-version" }, xm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Om = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Lm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, zm = { class: "mod-org" }, Am = {
  key: 0,
  class: "mod-desc"
}, Em = { class: "mod-foot" }, Mm = { class: "foot-stat" }, Tm = {
  key: 0,
  class: "foot-stat"
}, Pm = ["title"], Rm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, Dm = {
  key: 6,
  class: "km-empty"
}, Vm = { class: "km-muted" }, Bm = { class: "km-mono" }, Fm = {
  key: 7,
  class: "km-empty"
}, Um = {
  key: 8,
  class: "km-empty"
}, Hm = { class: "km-muted" }, jm = { class: "km-mono" }, Nm = {
  key: 0,
  class: "km-installed"
}, Km = ["aria-expanded"], qm = { class: "km-sub" }, Wm = {
  key: 0,
  class: "km-update-count"
}, Gm = {
  key: 1,
  class: "km-update-count"
}, Zm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Ym = {
  key: 1,
  class: "inst-toolbar"
}, Xm = {
  key: 2,
  class: "inst-list"
}, Jm = ["onClick"], Qm = { class: "inst-icon" }, eb = { class: "km-grow km-min0" }, tb = { class: "km-row-tight" }, nb = { class: "inst-name" }, ob = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, ib = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, sb = {
  key: 2,
  class: "km-chip"
}, ab = ["title"], lb = { class: "inst-id" }, rb = {
  key: 0,
  class: "km-dim"
}, ub = {
  key: 0,
  class: "inst-update-msg"
}, db = { class: "inst-ver" }, cb = { class: "inst-migs" }, pb = { class: "inst-actions" }, fb = ["disabled", "aria-label", "onClick"], mb = ["disabled", "aria-label", "onClick"], bb = ["title", "aria-label"], hb = ["aria-label", "onClick"], vb = ["title", "aria-label"], gb = {
  key: 3,
  class: "km-empty inst-empty"
}, yb = { class: "km-modal-body" }, kb = { class: "km-uninstall-target" }, wb = { class: "km-mono" }, Sb = { class: "km-dim" }, _b = {
  key: 0,
  class: "km-msg km-msg-err"
}, Ib = {
  key: 0,
  class: "km-code"
}, Cb = {
  key: 1,
  class: "km-mt"
}, $b = {
  key: 1,
  class: "km-msg km-msg-info"
}, xb = {
  key: 2,
  class: "km-running"
}, Ob = {
  key: 3,
  class: "km-uninstall-preview"
}, Lb = {
  key: 0,
  class: "km-msg"
}, zb = {
  key: 1,
  class: "km-preview-block"
}, Ab = { class: "km-mono" }, Eb = { class: "km-dim" }, Mb = {
  key: 2,
  class: "km-preview-block"
}, Tb = { class: "km-mono" }, Pb = { class: "km-dim" }, Rb = {
  key: 3,
  class: "km-preview-block"
}, Db = { class: "km-mono" }, Vb = { class: "km-dim" }, Bb = {
  key: 4,
  class: "km-ledger"
}, Fb = { class: "km-ledger-step" }, Ub = { class: "km-grow" }, Hb = { class: "km-chip" }, jb = {
  key: 0,
  class: "km-ledger-msg"
}, Nb = {
  key: 5,
  class: "km-running"
}, Kb = { class: "km-grow km-running-label" }, qb = { class: "km-dim" }, Wb = /* @__PURE__ */ qt({
  __name: "modules",
  setup(e) {
    const t = Jl(), {
      LABEL: o,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: r,
      accessDenied: m,
      statusBanner: h,
      hubConnected: v,
      hubStatus: k,
      hubToken: C,
      showTokenPanel: $,
      hubConnecting: S,
      hubError: O,
      hubOrgs: _,
      hubIdentity: U,
      hubTokenStored: T,
      hubTokenExpired: q,
      hubTokenIcon: z,
      hubTokenButtonLabel: D,
      hubExpiry: A,
      saveHubToken: d,
      clearHubToken: G,
      selected: p,
      selectedModule: g,
      detailReadme: te,
      detailLoading: P,
      detailTab: le,
      detailVersions: N,
      envVars: K,
      requirements: H,
      detailGroups: re,
      versionMeta: M,
      selectedCanUpdate: F,
      selectedUpdateDisabledReason: X,
      selectedCanUninstall: ee,
      selectedIsPrivate: ne,
      selectedUninstallBlockedReason: se,
      entryName: ue,
      entryDesc: ve,
      entryIcon: De,
      openDetail: We,
      closeDetail: Wt,
      detailInstall: Dt,
      detailUpdate: Ve,
      detailUninstall: Gt,
      installed: kt,
      installedFilter: Ge,
      installedKindFilter: wt,
      installedTotal: et,
      updateScanLoading: tt,
      updateAllRunning: Ze,
      updateAllError: ct,
      availableUpdates: _e,
      installedLoading: nt,
      installedError: St,
      installedOpen: Ae,
      catalog: Vt,
      catalogLoading: I,
      catalogError: E,
      catalogInstalledTotal: V,
      visibleCatalogInstalled: J,
      browseFilter: oe,
      sortBy: pe,
      availableItems: me,
      featured: $e,
      sortedItems: ot,
      visibleInstalled: Ie,
      catalogItemFor: _t,
      installedAccent: It,
      installedIcon: Be,
      installedIsRoot: ge,
      installedIsPrivate: Ct,
      installedRole: pt,
      installedUsedBy: we,
      installedCanUpdate: Fe,
      installedUpdateDisabledReason: it,
      installedCanUninstall: un,
      installedUninstallDisabledReason: Bt,
      installedMigrationSummary: Zt,
      updateInfoForDep: st,
      updateStatusLabel: dn,
      updateStatusIcon: Ft,
      updateStatusBusy: ft,
      scanInstalledUpdates: cn,
      updateInstalledDependency: Ue,
      updateAllAvailable: Ye,
      refreshAll: $t,
      installTarget: Ee,
      closeInstallDialog: At,
      onInstallChanged: Xe,
      openUpdateDialog: Yt,
      uninstallDialogOpen: at,
      uninstallDep: Et,
      uninstallPolicy: mt,
      uninstallRunning: Ce,
      uninstallPreviewLoading: xe,
      uninstallPreview: Oe,
      uninstallExecution: lt,
      uninstallCode: bt,
      uninstallError: xt,
      uninstallRequiredBy: He,
      uninstallBlockedReason: Ut,
      uninstallActionBlockedReason: Ht,
      uninstallPhase: je,
      uninstallElapsedSec: Je,
      installRun: jt,
      installsLocked: Ot,
      openUninstallDialog: Xt,
      previewUninstall: Lt,
      executionStepLabel: Jt,
      runUninstall: rt
    } = t, Le = B(null);
    return (Mt, x) => (a(), u("div", Lf, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: ie(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : f("", !0),
      n(r) ? (a(), u("div", zf, [
        b(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        x[12] || (x[12] = L(" Loading modules… ", -1))
      ])) : n(m) ? (a(), u("div", Af, [
        l("div", Ef, [
          b(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = l("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = l("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", Mf, [
        n(p) ? (a(), be(uf, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", Tf, [
          b(Of, {
            run: n(jt).run.value,
            "run-rows": n(jt).rows.value
          }, null, 8, ["run", "run-rows"]),
          l("section", null, [
            l("div", Pf, [
              l("div", Rf, [
                b(n(de), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(nt) || n(I),
                  onClick: n($t)
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: n(nt) || n(I) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(nt) || n(I)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = L(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                b(n(de), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(tt) || n(Ze) || n(nt) || n(et) === 0,
                  onClick: n(cn)
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: n(tt) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(tt) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = L(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                b(n(de), {
                  size: "small",
                  disabled: n(Ot) || n(Ze) || n(tt) || n(_e).length === 0,
                  onClick: n(Ye)
                }, {
                  default: Q(() => [
                    b(n(w), {
                      icon: n(Ze) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Ze) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = L(" Update all ", -1)),
                    n(_e).length ? (a(), u("span", Df, c(n(_e).length), 1)) : f("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Ne(l("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (y) => Tt(oe) ? oe.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [Mn, n(oe)]
                ]),
                b(n(Tn), {
                  modelValue: n(pe),
                  "onUpdate:modelValue": x[1] || (x[1] = (y) => Tt(pe) ? pe.value = y : null),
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
                  ref: Le,
                  class: "km-hub-auth"
                }, [
                  b(n(de), {
                    size: "small",
                    severity: n(v) ? "secondary" : n(q) ? "warn" : void 0,
                    outlined: n(v) || n(q),
                    disabled: n(S),
                    onClick: x[2] || (x[2] = (y) => $.value = !n($))
                  }, {
                    default: Q(() => [
                      b(n(w), {
                        icon: n(z),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      L(" " + c(n(D)) + " ", 1),
                      b(n(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  b(hi, {
                    open: n($),
                    "onUpdate:open": x[5] || (x[5] = (y) => Tt($) ? $.value = y : null),
                    anchor: Le.value,
                    align: "right",
                    width: 300
                  }, {
                    default: Q(() => [
                      l("div", Vf, [
                        x[21] || (x[21] = l("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(T) ? (a(), u("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(q) && "is-expired"])
                        }, [
                          l("div", Bf, [
                            b(n(w), {
                              icon: n(q) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ie(["km-i-sm", n(q) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            l("span", null, [
                              L(c(n(q) ? "Token expired" : "Token active"), 1),
                              n(U) ? (a(), u(Y, { key: 0 }, [
                                x[18] || (x[18] = L(" — ", -1)),
                                l("strong", null, c(n(U)), 1)
                              ], 64)) : f("", !0)
                            ])
                          ]),
                          n(k)?.registry ? (a(), u("div", Ff, c(n(k).registry), 1)) : f("", !0),
                          n(A) ? (a(), u("div", Uf, "Expires " + c(n(A)), 1)) : f("", !0),
                          n(_).length ? (a(), u("div", Hf, [
                            x[19] || (x[19] = l("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Y, null, ae(n(_), (y) => (a(), u("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              b(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              l("span", jf, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", Nf, c(y.role), 1)) : f("", !0)
                            ]))), 128))
                          ])) : f("", !0)
                        ], 2)) : f("", !0),
                        l("p", Kf, [
                          L(c(n(T) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(T) ? (a(), u(Y, { key: 0 }, [
                            L("create a new one")
                          ], 64)) : f("", !0),
                          l("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(T) ? "↗" : "Create one →"), 9, qf)
                        ]),
                        Ne(l("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (y) => Tt(C) ? C.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Ki(
                            //@ts-ignore
                            (...y) => n(d) && n(d)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [Mn, n(C)]
                        ]),
                        l("div", Wf, [
                          b(n(de), {
                            size: "small",
                            disabled: n(S),
                            onClick: n(d)
                          }, {
                            default: Q(() => [
                              b(n(w), {
                                icon: n(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ie(["km-i", n(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              L(" " + c(n(S) ? "Saving…" : n(T) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(T) ? (a(), be(n(de), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(G)
                          }, {
                            default: Q(() => [
                              b(n(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              x[20] || (x[20] = L(" Clear ", -1))
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : f("", !0)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["open", "anchor"])
                ], 512)
              ])
            ]),
            n(ct) ? (a(), u("div", Gf, [
              L(c(n(ct).message) + " ", 1),
              n(ct).code ? (a(), u("code", Zf, "(" + c(n(ct).code) + ")", 1)) : f("", !0)
            ])) : f("", !0),
            n(O) ? (a(), u("div", Yf, c(n(O)), 1)) : f("", !0),
            !n(v) && n(q) ? (a(), u("div", Xf, "Your Wippy Hub token is expired.")) : f("", !0),
            n(E) ? (a(), u("div", Jf, c(n(E)), 1)) : f("", !0),
            n(I) || n(nt) ? (a(), u("div", Qf, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              x[22] || (x[22] = L(" Loading modules… ", -1))
            ])) : n(me).length > 0 ? (a(), u(Y, { key: 5 }, [
              n($e).length ? (a(), u("div", em, [
                l("div", tm, [
                  b(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[23] || (x[23] = l("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[24] || (x[24] = l("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                l("div", nm, [
                  (a(!0), u(Y, null, ae(n($e), (y) => (a(), u("button", {
                    key: "f" + n(Fn)(y),
                    class: "feat-card",
                    style: Kt({ "--accent": n(kn)(y) }),
                    onClick: (Qe) => n(We)(y)
                  }, [
                    x[26] || (x[26] = l("span", { class: "feat-strip" }, null, -1)),
                    l("span", im, [
                      b(n(w), {
                        icon: n(ln)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    l("span", sm, [
                      l("span", am, [
                        l("span", lm, c(n(an)(y)), 1),
                        n(hn)(y) ? (a(), u("span", rm, "app")) : f("", !0),
                        n(yn)(y) ? (a(), u("span", um, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[25] || (x[25] = L(" private", -1))
                        ])) : f("", !0),
                        y.deprecated ? (a(), u("span", dm, "deprecated")) : f("", !0)
                      ]),
                      l("span", cm, c(n(Vn)(y)), 1),
                      y.description ? (a(), u("span", pm, c(y.description), 1)) : f("", !0),
                      l("span", fm, [
                        l("span", mm, [
                          b(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(y.latest_version || "?"), 1)
                        ]),
                        l("span", bm, [
                          b(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(wn)(y.total_downloads)), 1)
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
                          L(" " + c(n(Un)(y.license)), 1)
                        ], 8, hm)) : f("", !0)
                      ])
                    ])
                  ], 12, om))), 128))
                ])
              ])) : f("", !0),
              l("div", {
                class: ie(n($e).length ? "km-mt-sm" : "")
              }, [
                l("div", vm, [
                  b(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  l("span", gm, c(n($e).length ? "All modules" : "Available"), 1),
                  l("span", ym, c(n(me).length) + " available", 1)
                ]),
                l("div", km, [
                  (a(!0), u(Y, null, ae(n(ot), (y) => (a(), u("button", {
                    key: n(Fn)(y),
                    class: "mod-card",
                    style: Kt({ "--accent": n(kn)(y) }),
                    onClick: (Qe) => n(We)(y)
                  }, [
                    l("span", Sm, [
                      b(n(w), {
                        icon: n(ln)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    l("span", _m, [
                      l("span", Im, [
                        l("span", Cm, c(n(an)(y)), 1),
                        l("span", $m, c(y.latest_version || "—"), 1),
                        n(hn)(y) ? (a(), u("span", xm, "app")) : f("", !0),
                        n(yn)(y) ? (a(), u("span", Om, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[27] || (x[27] = L(" private", -1))
                        ])) : f("", !0),
                        y.deprecated ? (a(), u("span", Lm, "deprecated")) : f("", !0)
                      ]),
                      l("span", zm, c(n(Vn)(y)), 1),
                      y.description ? (a(), u("span", Am, c(y.description), 1)) : f("", !0),
                      l("span", Em, [
                        l("span", Mm, [
                          b(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(n(wn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", Tm, [
                          b(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(y.favorites_count), 1)
                        ])) : f("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(n(Un)(y.license)), 9, Pm)) : f("", !0),
                        y.update_time ? (a(), u("span", Rm, c(n(Hn)(y.update_time, { maxUnit: "year" })), 1)) : f("", !0)
                      ])
                    ])
                  ], 12, wm))), 128))
                ])
              ], 2)
            ], 64)) : !n(E) && n(Vt).length === 0 ? (a(), u("div", Dm, [
              b(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              l("p", Vm, [
                x[28] || (x[28] = L(" No modules tagged ", -1)),
                l("code", Bm, c(n(o)), 1),
                x[29] || (x[29] = L(" are published yet. ", -1))
              ])
            ])) : !n(E) && n(oe) ? (a(), u("div", Fm, [...x[30] || (x[30] = [
              l("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(E) ? f("", !0) : (a(), u("div", Um, [
              b(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              l("p", Hm, [
                x[31] || (x[31] = L(" All ", -1)),
                l("code", jm, c(n(o)), 1),
                x[32] || (x[32] = L(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(kt).length > 0 || n(St) ? (a(), u("section", Nm, [
            l("button", {
              class: "km-collapse-head",
              "aria-expanded": n(Ae),
              onClick: x[6] || (x[6] = (y) => Ae.value = !n(Ae))
            }, [
              b(n(w), {
                icon: n(Ae) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[33] || (x[33] = l("span", { class: "km-h2" }, "Installed", -1)),
              l("span", qm, [
                L(c(n(Ie).length), 1),
                n(Ie).length !== n(et) ? (a(), u(Y, { key: 0 }, [
                  L(" of " + c(n(et)), 1)
                ], 64)) : f("", !0),
                L(" module" + c(n(Ie).length === 1 ? "" : "s"), 1)
              ]),
              n(V) > 0 && n(V) !== n(et) ? (a(), u("span", Wm, c(n(J)) + " of " + c(n(V)) + " hub module" + c(n(V) === 1 ? "" : "s"), 1)) : f("", !0),
              n(_e).length ? (a(), u("span", Gm, c(n(_e).length) + " update" + c(n(_e).length === 1 ? "" : "s"), 1)) : f("", !0)
            ], 8, Km),
            n(Ae) ? (a(), u(Y, { key: 0 }, [
              n(St) ? (a(), u("div", Zm, c(n(St)), 1)) : f("", !0),
              n(kt).length > 0 ? (a(), u("div", Ym, [
                Ne(l("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (y) => Tt(Ge) ? Ge.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [Mn, n(Ge)]
                ]),
                b(n(Tn), {
                  modelValue: n(wt),
                  "onUpdate:modelValue": x[8] || (x[8] = (y) => Tt(wt) ? wt.value = y : null),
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
              ])) : f("", !0),
              n(Ie).length > 0 ? (a(), u("div", Xm, [
                (a(!0), u(Y, null, ae(n(Ie), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Kt({ "--accent": n(It)(y) }),
                  onClick: (Qe) => n(We)(y)
                }, [
                  x[35] || (x[35] = l("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  l("div", Qm, [
                    b(n(w), {
                      icon: n(Be)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", eb, [
                    l("div", tb, [
                      l("span", nb, c(y.component), 1),
                      n(hn)(n(_t)(y.component)) ? (a(), u("span", ob, "app")) : f("", !0),
                      l("span", {
                        class: ie(n(ge)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(pt)(y)), 3),
                      n(Ct)(y) ? (a(), u("span", ib, [
                        b(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[34] || (x[34] = L(" private", -1))
                      ])) : f("", !0),
                      y.source ? (a(), u("span", sb, c(y.source), 1)) : f("", !0),
                      n(st)(y) && n(st)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ie(["inst-update", n(st)(y)?.status]),
                        title: n(st)(y)?.message || ""
                      }, [
                        b(n(w), {
                          icon: n(Ft)(y),
                          class: ie(["km-i-xs", n(ft)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        L(" " + c(n(dn)(y)), 1)
                      ], 10, ab)) : f("", !0)
                    ]),
                    l("div", lb, [
                      L(c(y.id) + " ", 1),
                      n(we)(y) ? (a(), u("span", rb, " · " + c(n(we)(y)), 1)) : f("", !0)
                    ]),
                    n(st)(y)?.message ? (a(), u("div", ub, c(n(st)(y)?.message), 1)) : f("", !0)
                  ]),
                  l("span", db, c(n(gt)(y)), 1),
                  l("span", cb, c(n(Zt)(y)), 1),
                  l("div", pb, [
                    n(st)(y)?.status === "available" || n(ft)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: n(Ot) || n(ft)(y) || n(Ze),
                      "aria-label": `Update ${y.component}`,
                      onClick: En((Qe) => n(Ue)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: n(Ft)(y),
                        class: ie(["km-i", n(ft)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, fb)) : n(Fe)(y) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Ot) || n(Ze),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: En((Qe) => n(Yt)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, mb)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(it)(y),
                      "aria-label": `Cannot update ${y.component}: ${n(it)(y)}`
                    }, [
                      b(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, bb)),
                    n(un)(y) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: En((Qe) => n(Xt)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, hb)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Bt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${n(Bt)(y)}`
                    }, [
                      b(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, vb))
                  ]),
                  b(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Jm))), 128))
              ])) : n(kt).length > 0 ? (a(), u("div", gb, [
                b(n(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                x[36] || (x[36] = l("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : f("", !0)
            ], 64)) : f("", !0)
          ])) : f("", !0)
        ]))
      ])),
      n(Ee) ? (a(), be(xc, {
        key: 4,
        open: !0,
        mode: n(Ee).mode,
        component: n(Ee).component,
        version: n(Ee).version,
        "current-id": n(Ee).currentId,
        "catalog-item": n(Ee).catalogItem,
        "installed-dep": n(Ee).installedDep,
        onClose: n(At),
        onChanged: n(Xe)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : f("", !0),
      b(n(si), {
        visible: n(at),
        "onUpdate:visible": x[11] || (x[11] = (y) => Tt(at) ? at.value = y : null),
        modal: "",
        closable: !n(Ce),
        "dismissable-mask": !n(Ce),
        "close-on-escape": !n(Ce),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: Q(() => [...x[37] || (x[37] = [
          l("span", null, "Uninstall module", -1)
        ])]),
        footer: Q(() => [
          b(n(de), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(Ce),
            onClick: x[10] || (x[10] = (y) => at.value = !1)
          }, {
            default: Q(() => [...x[50] || (x[50] = [
              L("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          b(n(de), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(Ce) || n(xe),
            onClick: n(Lt)
          }, {
            default: Q(() => [
              b(n(w), {
                icon: n(xe) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(xe) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[51] || (x[51] = L(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          b(n(de), {
            size: "small",
            severity: "danger",
            disabled: !!n(Ht),
            title: n(Ht) || void 0,
            onClick: n(rt)
          }, {
            default: Q(() => [
              b(n(w), {
                icon: n(Ce) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(Ce) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = L(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: Q(() => [
          l("div", yb, [
            l("p", kb, [
              x[38] || (x[38] = L(" Uninstall ", -1)),
              l("code", wb, c(n(Et)?.component), 1),
              l("span", Sb, "(" + c(n(Et)?.id) + ")", 1)
            ]),
            l("div", null, [
              x[39] || (x[39] = l("label", { class: "km-label" }, "Migration policy", -1)),
              b(n(Tn), {
                modelValue: n(mt),
                "onUpdate:modelValue": x[9] || (x[9] = (y) => Tt(mt) ? mt.value = y : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              x[40] || (x[40] = l("p", { class: "km-req-desc" }, [
                L("Default "),
                l("code", { class: "km-mono" }, "block"),
                L(". Choose "),
                l("code", { class: "km-mono" }, "down"),
                L(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(xt) ? (a(), u("div", _b, [
              n(bt) ? (a(), u("span", Ib, c(n(bt)), 1)) : f("", !0),
              L(c(n(xt)) + " ", 1),
              n(He).length ? (a(), u("div", Cb, "required by: " + c(n(He).join(", ")), 1)) : f("", !0)
            ])) : f("", !0),
            n(Ut) ? (a(), u("div", $b, [
              x[41] || (x[41] = l("strong", null, "Uninstall blocked:", -1)),
              L(" " + c(n(Ut)), 1)
            ])) : f("", !0),
            n(xe) ? (a(), u("div", xb, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[42] || (x[42] = l("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(Oe) ? (a(), u("div", Ob, [
              n(Oe).warnings?.length ? (a(), u("div", Lb, [
                (a(!0), u(Y, null, ae(n(Oe).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : f("", !0),
              n(Oe).removed?.length ? (a(), u("div", zb, [
                x[44] || (x[44] = l("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Y, null, ae(n(Oe).removed, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  b(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  l("span", Ab, c(y.name || y.component), 1),
                  x[43] || (x[43] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", Eb, c(y.version), 1)
                ]))), 128))
              ])) : f("", !0),
              n(Oe).kept?.length ? (a(), u("div", Mb, [
                x[46] || (x[46] = l("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Y, null, ae(n(Oe).kept, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  b(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  l("span", Tb, c(y.name || y.component), 1),
                  x[45] || (x[45] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", Pb, c(y.version), 1)
                ]))), 128))
              ])) : f("", !0),
              n(Oe).kept_under_uncertainty?.length ? (a(), u("div", Rb, [
                x[48] || (x[48] = l("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Y, null, ae(n(Oe).kept_under_uncertainty, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  b(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  l("span", Db, c(y.name || y.component), 1),
                  x[47] || (x[47] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", Vb, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : f("", !0)
            ])) : f("", !0),
            n(lt).length ? (a(), u("div", Bb, [
              x[49] || (x[49] = l("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, ae(n(lt), (y, Qe) => (a(), u("div", {
                key: `${y.step}-${Qe}`,
                class: ie(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                l("span", Fb, c(Qe + 1), 1),
                l("span", Ub, c(n(Jt)(y)), 1),
                l("span", Hb, c(y.status), 1),
                y.message ? (a(), u("span", jb, c(y.message), 1)) : f("", !0)
              ], 2))), 128))
            ])) : f("", !0),
            n(Ce) ? (a(), u("div", Nb, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              l("span", Kb, c(n(je)), 1),
              l("span", qb, c(n(Je)) + "s", 1)
            ])) : f("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), eh = {
  rootComponent: Wb,
  plugins: [Fi]
};
export {
  eh as mountConfig
};
//# sourceMappingURL=lazy-mount-CvjS4sdS.js.map
