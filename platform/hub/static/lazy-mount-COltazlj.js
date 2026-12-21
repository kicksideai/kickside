import { s as vt, B as dt, a as Yo, b as qt, c as Zt, f as ot, R as bo, L as Zo, d as Me, v as Kt, e as xi, U as Oi, I as Io, g as Li, r as Xo, h as Ai, i as Jo, j as Qo, C as Ei, k as zi, S as ei, _ as Ti, x as Gt, m as Mi, z as ti, n as En, o as on, T as sn, F as Pi, M as Co, p as Ri, q as Di, Y as Vi, t as Bi, u as Fi, D as Ui, O as Ni, $ as Hi, J as ji, w as jt, y as Ki, P as qi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as Y, createElementVNode as u, renderSlot as ce, createTextVNode as O, toDisplayString as c, resolveComponent as Oe, resolveDirective as ho, withDirectives as ve, createBlock as le, resolveDynamicComponent as un, withCtx as ee, createCommentVNode as m, normalizeClass as ne, computed as K, createVNode as v, Transition as ni, Fragment as X, renderList as pe, normalizeProps as Wi, createSlots as oi, withModifiers as Pt, defineComponent as qe, unref as o, ref as D, watch as Ne, nextTick as Rt, onMounted as kn, onBeforeUnmount as Bn, normalizeStyle as Dt, onUnmounted as vo, useId as Gi, vModelText as ii, vShow as an, vModelCheckbox as Yi, withKeys as Zi, isRef as ht } from "vue";
import { Icon as C } from "@iconify/vue";
import { s as Xi, m as zn, r as it, a as go, b as dn, c as Tn, K as st, e as Pe, d as eo, f as Ji, p as Mn, g as Yt, i as Pn, h as _o, j as $o, k as Qi, l as es, n as Rn, o as ts, q as ns, t as os, u as is, v as ss, w as si, x as cn, y as Fn, z as yo, A as as, B as $n, C as be, D as ls, E as rs, F as us, G as ds, H as cs, I as Un, J as Dn, L as ko, M as Wt } from "./requiredSetup-DVLnVkFA.js";
import { api as Nn, loadByTagName as ai, host as li, on as ps } from "@wippy-fe/proxy";
var Hn = {
  name: "SpinnerIcon",
  extends: vt
};
function fs(e) {
  return vs(e) || hs(e) || bs(e) || ms();
}
function ms() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function bs(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function hs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function vs(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function gs(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), fs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Hn.render = gs;
var ys = `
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
`, ks = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": qt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Yo(n.value) && !s.$slots.default,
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
}, ws = dt.extend({
  name: "badge",
  style: ys,
  classes: ks
}), Ss = {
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
  style: ws,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function pn(e) {
  "@babel/helpers - typeof";
  return pn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, pn(e);
}
function xo(e, t, n) {
  return (t = Is(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Is(e) {
  var t = Cs(e, "string");
  return pn(t) == "symbol" ? t : t + "";
}
function Cs(e, t) {
  if (pn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (pn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ri = {
  name: "Badge",
  extends: Ss,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ot(xo(xo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, _s = ["data-p"];
function $s(e, t, n, s, i, l) {
  return a(), r("span", Y({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [ce(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, _s);
}
ri.render = $s;
var xs = `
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
function fn(e) {
  "@babel/helpers - typeof";
  return fn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, fn(e);
}
function nt(e, t, n) {
  return (t = Os(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Os(e) {
  var t = Ls(e, "string");
  return fn(t) == "symbol" ? t : t + "";
}
function Ls(e, t) {
  if (fn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (fn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var As = {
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
}, Es = dt.extend({
  name: "button",
  style: xs,
  classes: As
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
  style: Es,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function mn(e) {
  "@babel/helpers - typeof";
  return mn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mn(e);
}
function Be(e, t, n) {
  return (t = Ts(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ts(e) {
  var t = Ms(e, "string");
  return mn(t) == "symbol" ? t : t + "";
}
function Ms(e, t) {
  if (mn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (mn(s) != "object") return s;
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
      return Y(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Yo(this.fluid) ? !!this.$pcFluid : this.fluid;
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
    SpinnerIcon: Hn,
    Badge: ri
  },
  directives: {
    ripple: bo
  }
}, Ps = ["data-p"], Rs = ["data-p"];
function Ds(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), b = Oe("Badge"), h = ho("ripple");
  return e.asChild ? ce(e.$slots, "default", {
    key: 1,
    class: ne(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : ve((a(), le(un(e.as), Y({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [ce(e.$slots, "default", {}, function() {
        return [e.loading ? ce(e.$slots, "loadingicon", Y({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", Y({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), le(f, Y({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ce(e.$slots, "icon", Y({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", Y({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Ps)) : m("", !0)];
        }), e.label ? (a(), r("span", Y({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Rs)) : m("", !0), e.badge ? (a(), le(b, {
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
  }, 16, ["class", "data-p"])), [[h]]);
}
de.render = Ds;
var wo = {
  name: "TimesIcon",
  extends: vt
};
function Vs(e) {
  return Ns(e) || Us(e) || Fs(e) || Bs();
}
function Bs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fs(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function Us(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ns(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Hs(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Vs(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
wo.render = Hs;
var ui = {
  name: "WindowMaximizeIcon",
  extends: vt
};
function js(e) {
  return Gs(e) || Ws(e) || qs(e) || Ks();
}
function Ks() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qs(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function Ws(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Gs(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ys(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), js(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = Ys;
var di = {
  name: "WindowMinimizeIcon",
  extends: vt
};
function Zs(e) {
  return ea(e) || Qs(e) || Js(e) || Xs();
}
function Xs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Js(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function Qs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ea(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ta(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Zs(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
di.render = ta;
var na = dt.extend({
  name: "focustrap-directive"
}), oa = xi.extend({
  style: na
});
function bn(e) {
  "@babel/helpers - typeof";
  return bn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, bn(e);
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
      ia(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Oo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ia(e, t, n) {
  return (t = sa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function sa(e) {
  var t = aa(e, "string");
  return bn(t) == "symbol" ? t : t + "";
}
function aa(e, t) {
  if (bn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (bn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var la = oa.extend("focustrap", {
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
        b.forEach(function(h) {
          if (h.type === "childList" && !t.contains(document.activeElement)) {
            var g = function($) {
              var I = Io($) ? Io($, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? $ : Kt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Kt($);
              return qt(I) ? I : $.nextSibling && g($.nextSibling);
            };
            Me(g(h.nextSibling));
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
        value: Lo(Lo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, h = s.autoFocus, g = h === void 0 ? !1 : h, S = Kt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      g && !S && (S = Kt(t, this.getComputedSelector(b))), Me(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Kt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Me(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Zo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Me(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, h = b === void 0 ? "" : b, g = i.lastFocusableSelector, S = g === void 0 ? "" : g, $ = function(z) {
        return Oi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: z?.bind(s)
        });
      }, I = $(this.onFirstHiddenElementFocus), k = $(this.onLastHiddenElementFocus);
      I.$_pfocustrap_lasthiddenfocusableelement = k, I.$_pfocustrap_focusableselector = h, I.setAttribute("data-pc-section", "firstfocusableelement"), k.$_pfocustrap_firsthiddenfocusableelement = I, k.$_pfocustrap_focusableselector = S, k.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(I), t.append(k);
    }
  }
});
function Ao() {
  Ai({
    variableName: Xo("scrollbar.width").name
  });
}
function Eo() {
  Li({
    variableName: Xo("scrollbar.width").name
  });
}
var ra = `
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
`, ua = {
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
}, da = {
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
}, ca = dt.extend({
  name: "dialog",
  style: ra,
  classes: da,
  inlineStyles: ua
}), pa = {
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
  style: ca,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ci = {
  name: "Dialog",
  extends: pa,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Gt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Gt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Mi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Me(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Gt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Ao() : Eo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ao();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Eo();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Ti(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && ei(document.body, {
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
          var s = Qo(t.container), i = Ei(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), h = b.left + l, g = b.top + f, S = zi(), $ = getComputedStyle(t.container), I = parseFloat($.marginLeft), k = parseFloat($.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = h - I + "px"), g >= t.minY && g + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = g - k + "px")) : (t.lastPageX = n.pageX, t.container.style.left = h - I + "px", t.lastPageY = n.pageY, t.container.style.top = g - k + "px");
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
    ripple: bo,
    focustrap: la
  },
  components: {
    Button: de,
    Portal: Jo,
    WindowMinimizeIcon: di,
    WindowMaximizeIcon: ui,
    TimesIcon: wo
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
function To(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? zo(Object(n), !0).forEach(function(s) {
      fa(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : zo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function fa(e, t, n) {
  return (t = ma(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ma(e) {
  var t = ba(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function ba(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ha = ["data-p"], va = ["aria-labelledby", "aria-modal", "data-p"], ga = ["id"], ya = ["data-p"];
function ka(e, t, n, s, i, l) {
  var f = Oe("Button"), b = Oe("Portal"), h = ho("focustrap");
  return a(), le(b, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [i.containerVisible ? (a(), r("div", Y({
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
      }, e.ptm("mask")), [v(ni, Y({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? ve((a(), r("div", Y({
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
          }, [e.showHeader ? (a(), r("div", Y({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [ce(e.$slots, "header", {
            class: ne(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", Y({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ga)) : m("", !0)];
          }), u("div", Y({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ce(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return l.maximize(S);
            }
          }, function() {
            return [v(f, Y({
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
                  return [(a(), le(un(l.maximizeIconComponent), Y({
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
            return [v(f, Y({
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
                  return [(a(), le(un(e.closeIcon ? "span" : "TimesIcon"), Y({
                    class: [e.closeIcon, g.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : m("", !0)], 16)], 16)) : m("", !0), u("div", Y({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, To(To({}, e.contentProps), e.ptm("content"))), [ce(e.$slots, "default")], 16, ya), e.footer || e.$slots.footer ? (a(), r("div", Y({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ce(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, va)), [[h, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ha)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ci.render = ka;
var pi = {
  name: "BlankIcon",
  extends: vt
};
function wa(e) {
  return _a(e) || Ca(e) || Ia(e) || Sa();
}
function Sa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ia(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function Ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function _a(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function $a(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), wa(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
pi.render = $a;
var fi = {
  name: "CheckIcon",
  extends: vt
};
function xa(e) {
  return Ea(e) || Aa(e) || La(e) || Oa();
}
function Oa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function La(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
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
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function za(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), xa(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
fi.render = za;
var mi = {
  name: "ChevronDownIcon",
  extends: vt
};
function Ta(e) {
  return Da(e) || Ra(e) || Pa(e) || Ma();
}
function Ma() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pa(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function Ra(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Da(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Va(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ta(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mi.render = Va;
var bi = {
  name: "SearchIcon",
  extends: vt
};
function Ba(e) {
  return Ha(e) || Na(e) || Ua(e) || Fa();
}
function Fa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ua(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function Na(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ha(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ja(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ba(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
bi.render = ja;
var Ka = `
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
`, qa = {
  root: "p-iconfield"
}, Wa = dt.extend({
  name: "iconfield",
  style: Ka,
  classes: qa
}), Ga = {
  name: "BaseIconField",
  extends: Zt,
  style: Wa,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, hi = {
  name: "IconField",
  extends: Ga,
  inheritAttrs: !1
};
function Ya(e, t, n, s, i, l) {
  return a(), r("div", Y({
    class: e.cx("root")
  }, e.ptmi("root")), [ce(e.$slots, "default")], 16);
}
hi.render = Ya;
var Za = {
  root: "p-inputicon"
}, Xa = dt.extend({
  name: "inputicon",
  classes: Za
}), Ja = {
  name: "BaseInputIcon",
  extends: Zt,
  style: Xa,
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
  extends: Ja,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Qa(e, t, n, s, i, l) {
  return a(), r("span", Y({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ce(e.$slots, "default")], 16);
}
vi.render = Qa;
var gi = {
  name: "BaseInput",
  extends: Xi,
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
}, el = `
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
`, tl = {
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
}, nl = dt.extend({
  name: "inputtext",
  style: el,
  classes: tl
}), ol = {
  name: "BaseInputText",
  extends: gi,
  style: nl,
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
function il(e, t, n) {
  return (t = sl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function sl(e) {
  var t = al(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function al(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var yi = {
  name: "InputText",
  extends: ol,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return Y(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return ot(il({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, ll = ["value", "name", "disabled", "aria-invalid", "data-p"];
function rl(e, t, n, s, i, l) {
  return a(), r("input", Y({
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
  }, l.attrs), null, 16, ll);
}
yi.render = rl;
var ul = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, dl = `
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
  css: dl,
  style: ul
}), cl = {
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
function gn(e) {
  "@babel/helpers - typeof";
  return gn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gn(e);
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
function ln(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Po(Object(n), !0).forEach(function(s) {
      ki(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Po(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ki(e, t, n) {
  return (t = pl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function pl(e) {
  var t = fl(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function fl(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wi = {
  name: "VirtualScroller",
  extends: cl,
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
      En(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = on(this.element), this.defaultHeight = sn(this.element), this.defaultContentWidth = on(this.content), this.defaultContentHeight = sn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, h = this.element, g = h.scrollTop, S = g === void 0 ? 0 : g, $ = h.scrollLeft, I = $ === void 0 ? 0 : $, k = this.calculateNumItems(), w = k.numToleratedItems, z = this.getContentPosition(), H = this.itemSize, q = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 ? arguments[1] : void 0;
          return y <= x ? 0 : y;
        }, E = function(y, x, me) {
          return y * x + me;
        }, R = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: y,
            top: x,
            behavior: s
          });
        }, A = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, V = !1;
        i ? (A = {
          rows: q(t[0], w[0]),
          cols: q(t[1], w[1])
        }, R(E(A.cols, H[1], z.left), E(A.rows, H[0], z.top)), V = this.lastScrollPos.top !== S || this.lastScrollPos.left !== I, d = A.rows !== b.rows || A.cols !== b.cols) : (A = q(t, w), l ? R(E(A, H, z.left), S) : R(I, E(A, H, z.top)), V = this.lastScrollPos !== (l ? I : S), d = A !== b), this.isRangeChanged = d, V && (this.first = A);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(H) {
          return H > -1;
        }) : t > -1;
        if (b) {
          var h = this.getRenderedRange(), g = h.first, S = h.viewport, $ = function() {
            var q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: q,
              top: E,
              behavior: i
            });
          }, I = n === "to-start", k = n === "to-end";
          if (I) {
            if (l)
              S.first.rows - g.rows > t[0] ? $(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - g.cols > t[1] && $((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - g > t) {
              var w = (S.first - 1) * this.itemSize;
              f ? $(w, 0) : $(0, w);
            }
          } else if (k) {
            if (l)
              S.last.rows - g.rows <= t[0] + 1 ? $(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - g.cols <= t[1] + 1 && $((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - g <= t + 1) {
              var z = (S.first + 1) * this.itemSize;
              f ? $(z, 0) : $(0, z);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function($, I) {
        return Math.floor($ / (I || $));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, b = f.scrollTop, h = f.scrollLeft;
        if (i)
          n = {
            rows: t(b, this.itemSize[0]),
            cols: t(h, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var g = l ? h : b;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, b = function(I, k) {
        return Math.ceil(I / (k || I));
      }, h = function(I) {
        return Math.ceil(I / 2);
      }, g = t ? {
        rows: b(f, s[0]),
        cols: b(l, s[1])
      } : b(n ? l : f, s), S = this.d_numToleratedItems || (t ? [h(g.rows), h(g.cols)] : h(g));
      return {
        numItemsInViewport: g,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(S, $, I) {
        var k = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + $ + (S < I ? 2 : 3) * I, k);
      }, h = n ? {
        rows: b(s.rows, l.rows, f[0]),
        cols: b(s.cols, l.cols, f[1], !0)
      } : b(s, l, f);
      this.last = h, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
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
          last: Math.min(t.step ? t.step : h, ((g = t.items) === null || g === void 0 ? void 0 : g.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [on(t.element), sn(t.element)], f = l[0], b = l[1];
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
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, g, S) {
          var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = ln(ln({}, t.spacerStyle), ki({}, "".concat(h), (g || []).length * S + $ + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, $) {
          return S * $;
        }, b = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = ln(ln({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat($, "px, 0)")
          });
        };
        if (s)
          b(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var h = f(l, this.itemSize);
          i ? b(h, 0) : b(0, h);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(j, ue) {
        return j ? j > ue ? j - ue : j : 0;
      }, h = function(j, ue) {
        return Math.floor(j / (ue || j));
      }, g = function(j, ue, G, U, se, T) {
        return j <= se ? se : T ? G - U - se : ue + se - 1;
      }, S = function(j, ue, G, U, se, T, F, J) {
        if (j <= T) return 0;
        var Z = Math.max(0, F ? j < ue ? G : j - T : j > ue ? G : j - 2 * T), te = n.getLast(Z, J);
        return Z > te ? te - se : Z;
      }, $ = function(j, ue, G, U, se, T) {
        var F = ue + U + 2 * se;
        return j >= se && (F += se + 1), n.getLast(F, T);
      }, I = b(s.scrollTop, f.top), k = b(s.scrollLeft, f.left), w = i ? {
        rows: 0,
        cols: 0
      } : 0, z = this.last, H = !1, q = this.lastScrollPos;
      if (i) {
        var E = this.lastScrollPos.top <= I, R = this.lastScrollPos.left <= k;
        if (!this.appendOnly || this.appendOnly && (E || R)) {
          var A = {
            rows: h(I, this.itemSize[0]),
            cols: h(k, this.itemSize[1])
          }, d = {
            rows: g(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], E),
            cols: g(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R)
          };
          w = {
            rows: S(A.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], E),
            cols: S(A.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R, !0)
          }, z = {
            rows: $(A.rows, w.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: $(A.cols, w.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, H = w.rows !== this.first.rows || z.rows !== this.last.rows || w.cols !== this.first.cols || z.cols !== this.last.cols || this.isRangeChanged, q = {
            top: I,
            left: k
          };
        }
      } else {
        var V = l ? k : I, p = this.lastScrollPos <= V;
        if (!this.appendOnly || this.appendOnly && p) {
          var y = h(V, this.itemSize), x = g(y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          w = S(y, x, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), z = $(y, w, this.last, this.numItemsInViewport, this.d_numToleratedItems), H = w !== this.first || z !== this.last || this.isRangeChanged, q = V;
        }
      }
      return {
        first: w,
        last: z,
        isRangeChanged: H,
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
          var h, g, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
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
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [on(t.element), sn(t.element)], f = l[0], b = l[1], h = f !== t.defaultWidth, g = b !== t.defaultHeight, S = n ? h || g : i ? h : s ? g : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = on(t.content), t.defaultContentHeight = sn(t.content), t.init());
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
      return ln({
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
      this.content = t || this.content || ti(this.element, '[data-pc-section="content"]');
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
}, ml = ["tabindex"];
function bl(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon");
  return e.disabled ? (a(), r(X, {
    key: 1
  }, [ce(e.$slots, "default"), ce(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), r("div", Y({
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
    return [u("div", Y({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), r(X, null, pe(l.loadedItems, function(b, h) {
      return ce(e.$slots, "item", {
        key: h,
        item: b,
        options: l.getOptions(h)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", Y({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", Y({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(X, {
    key: 0
  }, pe(i.loaderArr, function(b, h) {
    return ce(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), ce(e.$slots, "loadingicon", {}, function() {
    return [v(f, Y({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, ml));
}
wi.render = bl;
var hl = `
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
`, vl = {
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
}, gl = dt.extend({
  name: "select",
  style: hl,
  classes: vl
}), yl = {
  name: "BaseSelect",
  extends: gi,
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
  style: gl,
  provide: function() {
    return {
      $pcSelect: this,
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
function kl(e) {
  return Cl(e) || Il(e) || Sl(e) || wl();
}
function wl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sl(e, t) {
  if (e) {
    if (typeof e == "string") return uo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? uo(e, t) : void 0;
  }
}
function Il(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Cl(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ro(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Do(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ro(Object(n), !0).forEach(function(s) {
      Mt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ro(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Mt(e, t, n) {
  return (t = _l(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function _l(e) {
  var t = $l(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function $l(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var On = {
  name: "Select",
  extends: yl,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Gt.clear(this.overlay), this.overlay = null);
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
      if (Hi())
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
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && qt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Kt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Me(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Zo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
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
      Ni.emit("overlay-click", {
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
      Gt.set("overlay", t, this.$primevue.config.zIndex.overlay), ei(t, {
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
      Gt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Fi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Qo(this.$el) + "px", Ui(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Bi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Vi() && t.hide();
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
      return Di(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return qt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Ri(this.d_value, this.getOptionValue(t), this.equalityKey);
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
      return qt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = ti(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = Pi.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), h = b.filter(function(g) {
              return s.includes(g);
            });
            h.length > 0 && l.push(Do(Do({}, f), {}, Mt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", kl(h))));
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
      return qt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
    ripple: bo
  },
  components: {
    InputText: yi,
    VirtualScroller: wi,
    Portal: Jo,
    InputIcon: vi,
    IconField: hi,
    TimesIcon: wo,
    ChevronDownIcon: mi,
    SpinnerIcon: Hn,
    SearchIcon: bi,
    CheckIcon: fi,
    BlankIcon: pi
  }
}, xl = ["id", "data-p"], Ol = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Ll = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Al = ["data-p"], El = ["id"], zl = ["id"], Tl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Ml(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), b = Oe("InputText"), h = Oe("SearchIcon"), g = Oe("InputIcon"), S = Oe("IconField"), $ = Oe("CheckIcon"), I = Oe("BlankIcon"), k = Oe("VirtualScroller"), w = Oe("Portal"), z = ho("ripple");
  return a(), r("div", Y({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), r("input", Y({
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
  }, e.ptm("label")), null, 16, Ol)) : (a(), r("span", Y({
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
    var H;
    return [O(c(l.label === "p-emptylabel" ? " " : (H = l.label) !== null && H !== void 0 ? H : "empty"), 1)];
  })], 16, Ll)), l.isClearIconVisible ? ce(e.$slots, "clearicon", {
    key: 2,
    class: ne(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), le(un(e.clearIcon ? "i" : "TimesIcon"), Y({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", Y({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ce(e.$slots, "loadingicon", {
    key: 0,
    class: ne(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", Y({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), le(f, Y({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ce(e.$slots, "dropdownicon", {
    key: 1,
    class: ne(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), le(un(e.dropdownIcon ? "span" : "ChevronDownIcon"), Y({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(w, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [v(ni, Y({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
          return [i.overlayVisible ? (a(), r("div", Y({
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
          }, e.ptm("overlay")), [u("span", Y({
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
          }), e.filter ? (a(), r("div", Y({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [v(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [v(b, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(g, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [ce(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", Y({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), le(h, Wi(Y({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), u("span", Y({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : m("", !0), u("div", Y({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [v(k, Y({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), oi({
            content: ee(function(H) {
              var q = H.styleClass, E = H.contentRef, R = H.items, A = H.getItemOptions, d = H.contentStyle, V = H.itemSize;
              return [u("ul", Y({
                ref: function(y) {
                  return l.listRef(y, E);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), q],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(X, null, pe(R, function(p, y) {
                return a(), r(X, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(y, A))
                }, [l.isOptionGroup(p) ? (a(), r("li", Y({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(y, A),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ce(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(y, A)
                }, function() {
                  return [u("span", Y({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, zl)) : ve((a(), r("li", Y({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(y, A),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(y, A)
                  }),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(y, A)),
                  onMousedown: function(me) {
                    return l.onOptionSelect(me, p);
                  },
                  onMousemove: function(me) {
                    return l.onOptionMouseMove(me, l.getOptionIndex(y, A));
                  },
                  onClick: t[8] || (t[8] = Pt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(y, A),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, A, y, "option")), [e.checkmark ? (a(), r(X, {
                  key: 0
                }, [l.isSelected(p) ? (a(), le($, Y({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), le(I, Y({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ce(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(y, A)
                }, function() {
                  return [u("span", Y({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Tl)), [[z]])], 64);
              }), 128)), i.filterValue && (!R || R && R.length === 0) ? (a(), r("li", Y({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "emptyfilter", {}, function() {
                return [O(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", Y({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "empty", {}, function() {
                return [O(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, El)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(H) {
              var q = H.options;
              return [ce(e.$slots, "loader", {
                options: q
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ce(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), r("span", Y({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : m("", !0), u("span", Y({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), u("span", Y({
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
          }), null, 16)], 16, Al)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, xl);
}
On.render = Ml;
const Pl = ["role"], Rl = { class: "kx-empty-title" }, Dl = {
  key: 0,
  class: "kx-empty-sub"
}, xn = /* @__PURE__ */ qe({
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
        v(o(C), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", Rl, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Dl, [
        ce(t.$slots, "hint", {}, () => [
          O(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), le(o(de), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, oi({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: ee(({ class: s }) => [
            v(o(C), {
              icon: e.ctaIcon,
              class: ne(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ], 8, Pl));
  }
}), Vl = ["disabled", "onClick"], Bl = /* @__PURE__ */ qe({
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
    function h() {
      const k = i.value?.getBoundingClientRect(), w = l.value?.getBoundingClientRect();
      if (!k || !w) return;
      const z = Math.max(0, Math.min(n.x - k.left, k.width - w.width)), H = Math.max(0, Math.min(n.y - k.top, k.height - w.height));
      f.value = { left: `${z}px`, top: `${H}px`, visibility: "visible" };
    }
    function g() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(k) {
      const w = g();
      if (!w.length) return;
      const z = w.indexOf(document.activeElement), H = k === "first" ? 0 : k === "last" ? w.length - 1 : (z + k + w.length) % w.length;
      w[H]?.focus();
    }
    function $(k) {
      k.key === "ArrowDown" ? (k.preventDefault(), S(1)) : k.key === "ArrowUp" ? (k.preventDefault(), S(-1)) : k.key === "Home" ? (k.preventDefault(), S("first")) : k.key === "End" ? (k.preventDefault(), S("last")) : k.key === "Escape" ? (k.preventDefault(), k.stopPropagation(), s("close")) : k.key === "Tab" && (k.preventDefault(), S(k.shiftKey ? -1 : 1));
    }
    function I(k) {
      k.action(), s("close");
    }
    return Ne(() => [n.x, n.y], () => {
      Rt(h);
    }), kn(() => {
      b = document.activeElement instanceof HTMLElement ? document.activeElement : null, Rt(() => {
        h(), S("first");
      }), window.addEventListener("resize", h);
    }), Bn(() => {
      window.removeEventListener("resize", h), b?.focus?.();
    }), (k, w) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: w[2] || (w[2] = (z) => s("close")),
      onContextmenu: w[3] || (w[3] = Pt((z) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: Dt(f.value),
        onClick: w[0] || (w[0] = Pt(() => {
        }, ["stop"])),
        onContextmenu: w[1] || (w[1] = Pt(() => {
        }, ["prevent", "stop"])),
        onKeydown: $
      }, [
        (a(!0), r(X, null, pe(e.items, (z, H) => (a(), r("button", {
          key: H,
          type: "button",
          role: "menuitem",
          class: ne(["kx-ctx-item", { danger: z.danger }]),
          disabled: z.disabled,
          onClick: (q) => I(z)
        }, c(z.label), 11, Vl))), 128))
      ], 36)
    ], 544));
  }
}), Fl = { class: "kx-search" }, Ul = ["aria-label", "value", "placeholder"], Vo = /* @__PURE__ */ qe({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Fl, [
      v(o(C), {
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
      }, null, 40, Ul),
      e.modelValue ? (a(), r("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => n("update:modelValue", ""))
      }, [
        v(o(C), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : m("", !0)
    ]));
  }
}), rn = "data-kx-cut-title";
function Nl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Zn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Nl(e))
    e.hasAttribute(rn) || e.setAttribute(rn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(rn)) {
    const s = e.getAttribute(rn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(rn);
  }
}
const _e = {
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
function Bo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(b, s - t - f)), g = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), $ = g < e.requestedMaxHeight && S > g ? "above" : "below", I = $ === "above" ? S : g, k = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), I)), w = Math.min(Math.max(0, e.panelHeight ?? k), k), z = $ === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, H = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - H.left),
    width: Math.round(f),
    maxHeight: k,
    side: $,
    top: Math.round(z - H.top)
  };
}
const Si = /* @__PURE__ */ qe({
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
      const z = n.anchor, H = i.value;
      if (!z || !H) return;
      const q = z.getBoundingClientRect(), E = n.width === "anchor" ? Math.max(n.minWidth, q.width) : Math.max(n.minWidth, n.width), R = {
        anchor: q,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, A = Bo(R);
      Object.assign(H.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${A.width}px`,
        maxHeight: `${A.maxHeight}px`,
        visibility: "hidden"
      });
      const d = H.getBoundingClientRect(), V = Bo({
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
    let b = null, h = !1;
    function g() {
      h || !n.open || (h = !0, requestAnimationFrame(() => {
        h = !1, n.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(g), i.value && b.observe(i.value), n.anchor && b.observe(n.anchor));
    }
    function $() {
      b?.disconnect(), b = null, h = !1;
    }
    Ne(() => n.open, async (z) => {
      $(), z && (l.value = { position: "fixed", visibility: "hidden" }, await Rt(), f(), S());
    }, { immediate: !0 });
    function I(z) {
      if (!n.open) return;
      const H = z.composedPath();
      i.value && H.includes(i.value) || n.anchor && H.includes(n.anchor) || s("update:open", !1);
    }
    function k(z) {
      !n.open || z.key !== "Escape" || (z.preventDefault(), z.stopImmediatePropagation(), s("update:open", !1));
    }
    function w() {
      n.open && f();
    }
    return document.addEventListener("click", I), document.addEventListener("keydown", k, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), Bn(() => {
      $(), document.removeEventListener("click", I), document.removeEventListener("keydown", k, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (z, H) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Dt(l.value)
    }, [
      ce(z.$slots, "default")
    ], 4)) : m("", !0);
  }
}), co = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function jl(e) {
  const t = e.meta?.type || "";
  return t && co[t] ? t : e.kind;
}
function Kl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function ql(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Wl(e, t) {
  return String(e.meta?.icon || t);
}
function at(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function po() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Gl(e) {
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
function Fo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Yl({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const h = D(null), g = D(null), S = D(""), $ = D([]), I = D(!1), k = D("readme"), w = D([]), z = K(() => $.value.filter((G) => G.kind === "env.variable")), H = K(() => $.value.filter((G) => G.kind === "ns.requirement")), q = K(() => {
    const G = {};
    for (const U of $.value) {
      if (U.kind === "env.variable" || U.kind === "ns.requirement") continue;
      const se = jl(U);
      (G[se] ||= []).push(U);
    }
    return Object.entries(G).map(([U, se]) => ({
      key: U,
      label: co[U]?.label || U,
      icon: co[U]?.icon || "tabler:point",
      items: se
    })).sort((U, se) => se.items.length - U.items.length);
  }), E = K(() => w.value.find((G) => G.version === h.value?.version) || w.value[0]), R = K(() => h.value ? s(h.value.component) : void 0), A = K(() => !!(R.value && i(R.value))), d = K(() => R.value && !i(R.value) ? l(R.value) : ""), V = K(() => !!(R.value && f(R.value))), p = K(() => zn(g.value) || !!(R.value && b(R.value)));
  async function y(G) {
    try {
      const U = t.value.find((F) => F.component === G);
      return U?.entries ? U.entries : ((await e.listDependencies({ component: G, includeMigrations: !1 })).dependencies || []).find((F) => F.component === G)?.entries || [];
    } catch (U) {
      return at("modules:entries", U), [];
    }
  }
  async function x(G, U) {
    if (U && U.full_name) return U;
    const se = n.value.find((T) => Tn(T, G));
    if (se) return se;
    try {
      const T = G.split("/").pop() || G, J = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((Z) => Tn(Z, G));
      if (J) return J;
    } catch {
    }
    return { full_name: G, component: G, latest_version: "", type: "library" };
  }
  async function me(G) {
    const U = "component" in G && typeof G.component == "string" && !("full_name" in G) ? G.component : go(G), se = s(U), T = "full_name" in G ? G : void 0;
    h.value = {
      component: U,
      label: T ? dn(T) : U,
      description: T?.description || "",
      version: se ? it(se) : String(T?.latest_version || ""),
      installed: !!se,
      installedId: se?.id
    }, g.value = T || null, S.value = "", $.value = [], w.value = [], k.value = "readme", I.value = !0;
    try {
      const [F, J, Z, te] = await Promise.all([
        x(U, T),
        e.getReadme(U).then((ae) => ae.content || "").catch(() => ""),
        se ? y(U) : Promise.resolve([]),
        e.listVersions(U).then((ae) => ae.items || []).catch(() => [])
      ]);
      g.value = F, S.value = J, $.value = Z, w.value = te, h.value && (h.value = {
        ...h.value,
        label: dn(F),
        description: F.description || h.value.description,
        version: se ? it(se) : String(F.latest_version || h.value.version)
      }), J || (k.value = "overview");
    } finally {
      I.value = !1;
    }
  }
  function j() {
    h.value = null;
  }
  async function ue() {
    if (!h.value) return;
    const G = h.value.component, U = s(G);
    h.value = {
      ...h.value,
      installed: !!U,
      installedId: U?.id,
      version: U ? it(U) : h.value.version
    }, $.value = U ? await y(G) : [];
  }
  return {
    selected: h,
    selectedModule: g,
    detailReadme: S,
    detailEntries: $,
    detailLoading: I,
    detailTab: k,
    detailVersions: w,
    envVars: z,
    requirements: H,
    detailGroups: q,
    versionMeta: E,
    selectedInstalledDep: R,
    selectedCanUpdate: A,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: V,
    selectedIsPrivate: p,
    loadEntriesFor: y,
    findModule: x,
    openDetail: me,
    closeDetail: j,
    refreshSelectedDetail: ue
  };
}
const Zl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Xl(e, t) {
  const n = D(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Ne(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), vo(l);
  const f = K(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), b = K(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function Uo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function Jl({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: h, notifyModulesChanged: g }) {
  const S = D(!1), $ = D(null), I = D("block"), k = D(!1), w = D(!1), z = D(null), H = D(null), q = D([]), E = D(null), R = D(null), A = D([]), { phase: d, elapsedSec: V } = Xl(k, Zl), p = K(() => {
    const G = n.value;
    return !t.value?.installed || !G || s(G) ? "" : i(G);
  }), y = K(() => $.value ? k.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : A.value.length > 0 ? `Still required by: ${A.value.join(", ")}. Uninstall those root modules first.` : H.value ? Uo(H.value) : R.value && !z.value ? R.value : z.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), x = K(() => $.value ? k.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : A.value.length > 0 ? `Still required by: ${A.value.join(", ")}. Uninstall those root modules first.` : H.value ? Uo(H.value) : "" : "No module selected.");
  async function me(G) {
    l(G) && ($.value = G, I.value = "block", E.value = null, R.value = null, A.value = [], z.value = null, H.value = null, q.value = [], S.value = !0, j());
  }
  async function j() {
    const G = $.value;
    if (G) {
      w.value = !0, E.value = null, R.value = null, A.value = [], z.value = null, H.value = null, q.value = [];
      try {
        const U = await e.uninstall({ id: G.id, component: G.component, dry_run: !0, migration_policy: I.value });
        z.value = U.preview || U.payload?.preview || null, H.value = U.applicable === !1 ? U.blocked ?? null : null, !z.value && !H.value && (R.value = "Uninstall preview returned no preview data.");
      } catch (U) {
        if (U instanceof st && U.code === "NOT_FOUND") {
          S.value = !1, $.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        at("modules:uninstall-preview", U), U instanceof st && (E.value = U.code), R.value = Pe(U, "uninstall preview failed");
      } finally {
        w.value = !1;
      }
    }
  }
  async function ue() {
    const G = $.value;
    if (!(!G || x.value)) {
      k.value = !0, E.value = null, R.value = null, q.value = [];
      try {
        const U = await e.uninstall({ id: G.id, component: G.component, migration_policy: I.value });
        q.value = eo(U), h("ok", `Module uninstalled: ${G.id}`), g(), await f(), await b();
      } catch (U) {
        if (at("modules:uninstall", U), U instanceof st && (E.value = U.code, A.value = Ji(U.details), q.value = eo(U.details), U.code === "NOT_FOUND")) {
          S.value = !1, $.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        R.value = Pe(U, "uninstall failed");
      } finally {
        k.value = !1;
      }
    }
  }
  return Ne(I, () => {
    S.value && $.value && !k.value && j();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: $,
    uninstallPolicy: I,
    uninstallRunning: k,
    uninstallPreviewLoading: w,
    uninstallPreview: z,
    uninstallExecution: q,
    uninstallCode: E,
    uninstallError: R,
    uninstallRequiredBy: A,
    uninstallPhase: d,
    uninstallElapsedSec: V,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: y,
    uninstallActionBlockedReason: x,
    openUninstallDialog: me,
    previewUninstall: j,
    runUninstall: ue
  };
}
const fo = "kickside/kickside", We = "keeper/keeper", So = "0.5.116", Ql = `>=${So}`, Ii = { includeEntries: !1, includeMigrations: !1 };
function Ci(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Ln(e) {
  const t = Ci(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function _i(e) {
  return e.modules?.find((t) => t.name === We && t.installed !== !1);
}
async function mo(e) {
  const t = await e.listDependencies(Ii), n = _i(t);
  if (Ln(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === We && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${So} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function No(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function er(e, t) {
  const n = Mn(e), s = Mn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || No(f[0].value) !== No(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const $i = `Update Keeper to ${So} or newer first, then retry the KickSide update.`;
async function tr(e, t, n) {
  const s = t.root, i = Ln(n) ? `>=${Ci(n)}` : Ql, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: We, version: i, parameters: Mn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && Yt(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const h = l.install_payload?.dependencies, g = h?.[0], S = f?.graph?.find((I) => I.module === We)?.version, $ = new Map(t.state.modules?.map((I) => [I.name, I.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || g?.component !== We || g.id !== s.id || g.version !== i || !er(s.parameters, g.parameters) || !Ln(S) || f?.graph?.some((I) => I.module !== We && $.get(I.module) !== I.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${$i}`);
  await Pn(e, l);
  for (let I = 0; I < 12; I++) {
    try {
      const k = await e.listDependencies(Ii), w = _i(k), z = await e.securityProjectionStatus();
      if (w?.version && Ln(w.version) && z.current) return w.version;
    } catch {
    }
    I < 11 && await new Promise((k) => setTimeout(k, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function nr({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: h }) {
  const g = D({}), S = D(!1), $ = D(!1), I = D(null);
  let k = !1;
  const w = K(() => t.value.filter((T) => {
    const F = A(T);
    return s(T) && i(T) && F && ["available", "failed", "blocked", "skipped"].includes(F.status) && E(F.latestVersion, it(T));
  }));
  function z(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function H(T, F) {
    const J = z(T), Z = z(F), te = Math.max(J.length, Z.length);
    for (let ae = 0; ae < te; ae++) {
      const he = J[ae] || 0, ge = Z[ae] || 0;
      if (he !== ge) return he > ge ? 1 : -1;
    }
    return String(T || "").localeCompare(String(F || ""));
  }
  function q(T = []) {
    const F = T.find((J) => J.is_latest) || T[0];
    return String(F?.version || "");
  }
  function E(T, F) {
    return !!(T && F && T !== F && H(T, F) > 0);
  }
  function R(T) {
    const F = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return F ? `>=${F}` : ">=v0.0.0";
  }
  function A(T) {
    return T?.component && g.value[T.component] || null;
  }
  function d(T, F) {
    const J = g.value[T];
    g.value = {
      ...g.value,
      [T]: {
        component: T,
        currentVersion: F.currentVersion ?? J?.currentVersion ?? "",
        latestVersion: F.latestVersion ?? J?.latestVersion ?? "",
        status: F.status ?? J?.status ?? "current",
        message: F.message
      }
    };
  }
  function V(T) {
    const F = A(T);
    return F ? F.status === "available" ? `${F.currentVersion || "?"} → ${F.latestVersion || "?"}` : F.status === "queued" ? "queued" : F.status === "skipped" ? "skipped" : F.status === "planning" ? "planning" : F.status === "updating" ? "updating" : F.status === "updated" ? "updated" : F.status === "blocked" ? "blocked" : F.status === "failed" ? "failed" : "" : "";
  }
  function p(T) {
    const F = A(T)?.status;
    return F === "planning" || F === "updating" ? "tabler:loader-2" : F === "updated" ? "tabler:check" : F === "queued" ? "tabler:clock" : F === "skipped" ? "tabler:player-skip-forward" : F === "blocked" ? "tabler:lock" : F === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function y(T) {
    const F = A(T)?.status;
    return F === "planning" || F === "updating";
  }
  async function x() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const T = {};
    let F = 0, J = 0;
    try {
      for (const Z of t.value) {
        if (!s(Z) || !i(Z)) continue;
        const te = it(Z);
        try {
          const ae = await e.listVersions(Z.component), he = q(ae.items), ge = E(he, te) ? "available" : "current";
          ge === "available" && F++, T[Z.component] = { component: Z.component, currentVersion: te, latestVersion: he, status: ge }, g.value = { ...T };
        } catch (ae) {
          J++, T[Z.component] = {
            component: Z.component,
            currentVersion: te,
            latestVersion: "",
            status: "failed",
            message: Pe(ae, "version scan failed")
          }, g.value = { ...T };
        }
      }
      l("ok", `Found ${F} update${F === 1 ? "" : "s"}${J ? `, ${J} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function me(T, F) {
    const J = T.component;
    d(J, { status: "planning", message: void 0 });
    try {
      const Z = await e.planInstall({ id: T.dependencyId, component: J, version: F, migration_policy: "up" }), te = Yt(Z);
      return te ? (d(J, { status: "blocked", message: te }), null) : Z;
    } catch (Z) {
      const te = Pe(Z, "update plan failed");
      return d(J, { status: "failed", message: te }), null;
    }
  }
  async function j(T) {
    const F = g.value[We]?.latestVersion;
    d(We, { currentVersion: T.active, status: "planning" });
    try {
      const J = await tr(e, T, F);
      d(We, { status: "updated", currentVersion: J, latestVersion: J });
    } catch (J) {
      throw d(We, { status: "failed", message: Pe(J, "Keeper update failed") }), J;
    }
  }
  async function ue(T) {
    if (!e || !T.component || $.value || k) return !1;
    k = !0;
    let F = !1;
    try {
      let J = A(T);
      if (!J) {
        const he = it(T), ge = await e.listVersions(T.component), Re = q(ge.items);
        J = {
          component: T.component,
          currentVersion: he,
          latestVersion: Re,
          status: E(Re, he) ? "available" : "current"
        }, d(T.component, J);
      }
      if (!J.latestVersion || !E(J.latestVersion, it(T))) return !0;
      const Z = R(J.latestVersion), te = T.component === fo ? await mo(e) : null;
      let ae = await me(T, Z);
      if (!ae) return !1;
      if (te && (await j(te), F = !0, ae = await me(T, Z), !ae)) {
        const he = A(T)?.message || "KickSide update paused";
        return d(T.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(T.component, { status: "updating" }), await Pn(e, ae), d(T.component, {
        status: "updated",
        currentVersion: J.latestVersion,
        latestVersion: J.latestVersion
      }), F || f(), !0;
    } catch (J) {
      const Z = Pe(J, "update failed");
      return d(T.component, { status: "failed", message: F ? `Keeper was updated. ${Z}` : Z }), !1;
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
      await b(), await h();
    } catch (T) {
      l("error", `Module status could not be refreshed: ${Pe(T, "refresh failed")}`);
    }
  }
  async function U(T, F) {
    for (const te of T) d(te.component, { status: "planning" });
    const J = await e.planBatchInstall({
      dependencies: T.map((te) => ({
        id: te.dependencyId,
        component: te.component,
        version: R(A(te).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), Z = /* @__PURE__ */ new Map();
    for (const te of J.plans) {
      const ae = Yt(te);
      ae && Z.set(te.dependency?.component || "Unknown module", ae);
    }
    if (!J.applicable || Z.size) {
      for (const ae of T) d(ae.component, {
        status: Z.has(ae.component) ? "blocked" : "skipped",
        message: Z.get(ae.component) || "Batch not applied because its plan is blocked"
      });
      const te = Z.size ? [...Z].map(([ae, he]) => `${ae}: ${he}`).join(". ") : F ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return I.value = {
        message: F ? `Keeper was updated. ${te}` : te,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", I.value.message), null;
    }
    if (!J.install_payload?.dependencies?.length)
      throw new st("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return J;
  }
  async function se() {
    if ($.value || k || w.value.length === 0) return;
    $.value = !0, I.value = null;
    let T = [...w.value], F = !1, J = !1, Z = "plan";
    try {
      const te = T.some((ge) => ge.component === fo) ? await mo(e) : null;
      let ae = await U(T, !1);
      if (!ae || te && (Z = "install", await j(te), F = !0, T = T.filter((ge) => ge.component !== We), Z = "plan", ae = await U(T, !0), !ae))
        return;
      const he = T.length + (F ? 1 : 0);
      for (const ge of T) d(ge.component, { status: "updating" });
      Z = "install", await Pn(e, ae), J = !0;
      for (const ge of T) d(ge.component, { status: "updated" });
      l("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (te) {
      const ae = Pe(te, "update failed"), he = F ? `Keeper was updated. ${ae}` : ae;
      for (const ge of T) d(ge.component, { status: "failed", message: he });
      I.value = {
        message: `Could not ${Z} updates. ${he}`,
        code: te instanceof st ? te.code : void 0
      }, l("error", he);
    } finally {
      try {
        (F || J) && f(), await G();
      } finally {
        $.value = !1;
      }
    }
  }
  return {
    updateScan: g,
    updateScanLoading: S,
    updateAllRunning: $,
    updateAllError: I,
    availableUpdates: w,
    updateInfoForDep: A,
    updateStatusLabel: V,
    updateStatusIcon: p,
    updateStatusBusy: y,
    scanInstalledUpdates: x,
    updateInstalledDependency: ue,
    updateAllAvailable: se
  };
}
function or({ hub: e, loadCatalog: t }) {
  const n = D(!1), s = D(!1), i = D(!1), l = D(!1), f = D(null), b = D(""), h = D(!1), g = D(!1), S = D(null), $ = K(() => f.value?.orgs || []), I = K(() => f.value?.username || f.value?.user_id || ""), k = K(() => !!f.value?.authenticated), w = K(() => !!(f.value?.authenticated && f.value?.expired)), z = K(() => k.value ? "Hub token" : "Set Hub token"), H = K(() => {
    const V = f.value?.expires_at;
    if (!V) return "";
    const p = new Date(V);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function q(V) {
    f.value = V?.authenticated ? V : null;
    const p = _o(V);
    i.value = p, l.value = p;
  }
  async function E() {
    try {
      const { data: V } = await Nn.get("/api/v1/user/me");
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
  async function A() {
    const V = b.value.trim();
    if (!V) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, g.value = !0;
    try {
      const p = await e.authenticate(V);
      q(p), _o(p) ? (b.value = "", h.value = !1, await t()) : S.value = "That token is invalid or expired.";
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
    showTokenPanel: h,
    hubConnecting: g,
    hubError: S,
    hubOrgs: $,
    hubIdentity: I,
    hubTokenStored: k,
    hubTokenExpired: w,
    hubTokenActionLabel: z,
    hubExpiry: H,
    applyHubAuthStatus: q,
    loadAuth: E,
    loadHubAuth: R,
    saveHubToken: A,
    clearHubToken: d
  };
}
const ir = ["kickside", "kickside-plugin"], Ho = "kickside", sr = "https://portal.wippy.ai/account/tokens", ar = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", lr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function rr() {
  const e = yo(Nn), t = D(!0), n = D(null), s = or({ hub: e, loadCatalog: In }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: h,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: $,
    hubError: I,
    hubOrgs: k,
    hubIdentity: w,
    hubTokenStored: z,
    hubTokenExpired: H,
    hubTokenActionLabel: q,
    hubExpiry: E,
    loadAuth: R,
    loadHubAuth: A,
    saveHubToken: d,
    clearHubToken: V
  } = s, p = D([]), y = D(""), x = D("all"), me = D(!1), j = D(null), ue = D(!0), G = D([]), U = D(!1), se = D(null), T = D(""), F = D("downloads"), J = Yl({
    hub: e,
    installed: p,
    catalog: G,
    installedDepFor: tn,
    installedCanUpdate: At,
    installedUpdateDisabledReason: Sn,
    installedCanUninstall: Ht,
    installedIsPrivate: wn
  }), {
    selected: Z,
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
    selectedCanUpdate: Ye,
    selectedUpdateDisabledReason: He,
    selectedCanUninstall: mt,
    selectedIsPrivate: lt,
    openDetail: Ze,
    closeDetail: bt,
    refreshSelectedDetail: De
  } = J, yt = Jl({
    hub: e,
    selected: Z,
    selectedInstalledDep: ft,
    installedIsRoot: tt,
    installedUninstallDisabledReason: en,
    installedCanUninstall: Ht,
    refreshAll: zt,
    refreshSelectedDetail: De,
    showToast: Et,
    notifyModulesChanged: po
  }), {
    uninstallDialogOpen: kt,
    uninstallDep: Ae,
    uninstallPolicy: wt,
    uninstallRunning: _,
    uninstallPreviewLoading: P,
    uninstallPreview: B,
    uninstallExecution: Q,
    uninstallCode: oe,
    uninstallError: re,
    uninstallRequiredBy: fe,
    uninstallPhase: Se,
    uninstallElapsedSec: je,
    selectedUninstallBlockedReason: Ve,
    uninstallBlockedReason: Xe,
    uninstallActionBlockedReason: Je,
    openUninstallDialog: Ee,
    previewUninstall: ke,
    runUninstall: rt
  } = yt, ut = nr({
    hub: e,
    installed: p,
    installedError: j,
    installedCanUpdate: At,
    installedIsRoot: tt,
    showToast: Et,
    notifyModulesChanged: po,
    refreshAll: zt,
    refreshSelectedDetail: De
  }), {
    updateScanLoading: Ie,
    updateAllRunning: Fe,
    updateAllError: Qe,
    availableUpdates: Xt,
    updateInfoForDep: St,
    updateStatusLabel: It,
    updateStatusIcon: Ct,
    updateStatusBusy: et,
    scanInstalledUpdates: Vt,
    updateInstalledDependency: _t,
    updateAllAvailable: $t
  } = ut, Ce = K(() => {
    const M = /* @__PURE__ */ new Set();
    for (const ie of p.value)
      if (ie.installed !== !1)
        for (const xe of $o(ie)) M.add(xe);
    return M;
  }), N = K(() => Qi(G.value, T.value)), L = K(() => N.value.filter((M) => !qn(M) && !es(M))), $e = K(() => T.value.trim() || L.value.length < 7 ? [] : [...L.value].sort((M, ie) => (ie.total_downloads || 0) - (M.total_downloads || 0)).slice(0, 6)), Bt = K(() => new Set($e.value.map(Rn))), xt = K(() => ts(L.value.filter((M) => !Bt.value.has(Rn(M))), F.value)), jn = K(() => p.value.filter((M) => M.installed !== !1).length), Ot = K(() => {
    const M = y.value.trim().toLowerCase(), ie = x.value, xe = p.value.filter((ye) => ye.installed === !1 || ie === "root" && !tt(ye) || ie === "transitive" && tt(ye) || ie === "local" && ye.source !== "local" ? !1 : M ? [
      ye.component,
      ye.id,
      ye.name,
      ye.namespace,
      ye.version,
      ye.source,
      Qt(ye),
      Ke(ye),
      Fo(ye),
      it(ye)
    ].filter(Boolean).join(" ").toLowerCase().includes(M) : !0);
    return ns(xe, Te);
  }), Jt = K(() => p.value.filter((M) => M.installed !== !1 && !!Te(M.component)).length), Ft = K(() => Ot.value.filter((M) => !!Te(M.component)).length), Lt = K(() => l.value && !i.value), ze = D(null), Ut = K(() => ze.value !== null);
  function Te(M) {
    return G.value.find((ie) => Tn(ie, M));
  }
  function Kn(M) {
    return Fn({ full_name: M.component });
  }
  function Nt(M) {
    const ie = Te(M.component);
    return ie ? cn(ie) : "tabler:package";
  }
  function wn(M) {
    return zn(Te(M.component)) || zn(M);
  }
  function tt(M) {
    return os(M || {});
  }
  function Qt(M) {
    return is(M);
  }
  function Ke(M) {
    return ss(M);
  }
  function en(M) {
    if (tt(M)) return "";
    const ie = Ke(M);
    return ie ? `Installed as a dependency; ${ie}` : "Installed as a dependency of another module";
  }
  function At(M) {
    return !!(M?.component && M.source !== "local");
  }
  function Sn(M) {
    return M.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Ht(M) {
    return !!(M && tt(M));
  }
  function qn(M) {
    return $o(M).some((ie) => Ce.value.has(ie));
  }
  function tn(M) {
    return p.value.find((ie) => Tn(ie, M));
  }
  function Et(M, ie) {
    const xe = li?.toast;
    typeof xe == "function" ? xe({ severity: M === "ok" ? "success" : "error", summary: ie }) : (n.value = { kind: M, message: ie }, setTimeout(() => {
      n.value?.message === ie && (n.value = null);
    }, 5e3));
  }
  function Ue() {
    Z.value && Yn({
      full_name: Z.value.component,
      latest_version: Z.value.version,
      description: Z.value.description
    });
  }
  function nn() {
    const M = Z.value && tn(Z.value.component);
    M && At(M) && Cn(M);
  }
  function Wn() {
    const M = Z.value && tn(Z.value.component);
    M && Ht(M) && Ee(M);
  }
  async function Gn() {
    me.value = !0, j.value = null;
    try {
      p.value = Gl(await e.listDependencies());
    } catch (M) {
      p.value = [], at("modules:listDependencies", M), j.value = Pe(M, "dependency graph unavailable");
    }
    me.value = !1;
  }
  async function In() {
    U.value = !0, se.value = null;
    try {
      G.value = (await e.fetchAllByKeyword(ir, 100, !0)).filter(as);
    } catch (M) {
      M instanceof st && (M.code === "UNAUTHORIZED" || M.code === "FORBIDDEN") ? b.value = !1 : M instanceof st && M.status === 503 ? se.value = ar : (at("modules:catalog", M), se.value = Pe(M, `failed to load ${Ho} catalog`));
    } finally {
      U.value = !1;
    }
  }
  async function zt() {
    await Promise.all([Gn(), In()]);
  }
  function Yn(M) {
    const ie = go(M);
    ze.value = {
      mode: "install",
      component: ie,
      version: M.latest_version ? String(M.latest_version) : "",
      currentId: null,
      catalogItem: Te(ie) || M,
      installedDep: null
    };
  }
  function Cn(M) {
    At(M) && (ze.value = {
      mode: "update",
      component: M.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: M.dependencyId || null,
      catalogItem: Te(M.component) || null,
      installedDep: M
    });
  }
  function W() {
    ze.value = null;
  }
  async function we() {
    await zt(), await De(), W();
  }
  return kn(() => {
    ai("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ki(async () => {
    try {
      if (await R(), !i.value) return;
      await A(), await zt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Ho,
    HUB_PORTAL: sr,
    UNINSTALL_MIGRATION_OPTIONS: lr,
    initialLoading: t,
    accessDenied: Lt,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: $,
    hubError: I,
    hubOrgs: k,
    hubIdentity: w,
    hubTokenStored: z,
    hubTokenExpired: H,
    hubTokenActionLabel: q,
    hubExpiry: E,
    selected: Z,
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
    selectedCanUpdate: Ye,
    selectedUpdateDisabledReason: He,
    selectedCanUninstall: mt,
    selectedIsPrivate: lt,
    selectedUninstallBlockedReason: Ve,
    entryName: Kl,
    entryDesc: ql,
    entryIcon: Wl,
    installed: p,
    installedFilter: y,
    installedKindFilter: x,
    installedTotal: jn,
    updateScanLoading: Ie,
    updateAllRunning: Fe,
    updateAllError: Qe,
    availableUpdates: Xt,
    installedLoading: me,
    installedError: j,
    installedOpen: ue,
    catalog: G,
    catalogLoading: U,
    catalogError: se,
    catalogInstalledTotal: Jt,
    visibleCatalogInstalled: Ft,
    browseFilter: T,
    sortBy: F,
    availableItems: L,
    featured: $e,
    sortedItems: xt,
    visibleInstalled: Ot,
    catalogItemFor: Te,
    installedAccent: Kn,
    installedIcon: Nt,
    installedIsPrivate: wn,
    installedIsRoot: tt,
    installedRole: Qt,
    installedUsedBy: Ke,
    installedCanUpdate: At,
    installedUpdateDisabledReason: Sn,
    installedCanUninstall: Ht,
    installedMigrationSummary: Fo,
    updateInfoForDep: St,
    updateStatusLabel: It,
    updateStatusIcon: Ct,
    updateStatusBusy: et,
    scanInstalledUpdates: Vt,
    updateInstalledDependency: _t,
    updateAllAvailable: $t,
    installDialogOpen: Ut,
    installTarget: ze,
    closeInstallDialog: W,
    onInstallChanged: we,
    uninstallDialogOpen: kt,
    uninstallDep: Ae,
    uninstallPolicy: wt,
    uninstallRunning: _,
    uninstallPreviewLoading: P,
    uninstallPreview: B,
    uninstallExecution: Q,
    uninstallCode: oe,
    uninstallError: re,
    uninstallRequiredBy: fe,
    uninstallBlockedReason: Xe,
    uninstallActionBlockedReason: Je,
    uninstallPhase: Se,
    uninstallElapsedSec: je,
    previewUninstall: ke,
    executionStepLabel: si,
    openDetail: Ze,
    closeDetail: bt,
    detailInstall: Ue,
    detailUpdate: nn,
    detailUninstall: Wn,
    refreshAll: zt,
    saveHubToken: d,
    clearHubToken: V,
    openUpdateDialog: Cn,
    openUninstallDialog: Ee,
    installedUninstallDisabledReason: en,
    runUninstall: rt
  };
}
const ur = ["aria-label", "aria-busy"], dr = /* @__PURE__ */ qe({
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
      await Rt();
      const b = i.value;
      b && (n.visible && !b.open ? b.showModal() : !n.visible && b.open && b.close());
    }
    function f(b) {
      b.preventDefault(), n.busy || s("close");
    }
    return Ne(() => n.visible, l), kn(l), Bn(() => {
      i.value?.open && i.value.close();
    }), (b, h) => (a(), r("dialog", {
      ref_key: "dialog",
      ref: i,
      autofocus: "",
      tabindex: "-1",
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: f,
      onClose: h[1] || (h[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      u("header", {
        class: ne(e.headerClass)
      }, [
        ce(b.$slots, "header"),
        v(o(de), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (g) => s("close"))
        }, {
          default: ee(() => [...h[2] || (h[2] = [
            O("×", -1)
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
    ], 40, ur));
  }
}), cr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], pr = { class: "p-select-label" }, fr = {
  key: 0,
  class: "kx-ps-val"
}, mr = { class: "kx-ps-val-label" }, br = {
  key: 1,
  class: "kx-ps-ph"
}, hr = { class: "p-select-dropdown" }, vr = { class: "p-select-overlay kx-ps-panel" }, gr = {
  key: 0,
  class: "p-select-header"
}, yr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], kr = ["id", "aria-label"], wr = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, Sr = ["id", "aria-selected", "onClick", "onMousemove"], Ir = { class: "kx-ps-opt-body" }, Cr = { class: "kx-ps-opt-title" }, _r = {
  key: 0,
  class: "kx-ps-opt-sub"
}, $r = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, xr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Or = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Lr = ["disabled"], Ar = 8, jo = /* @__PURE__ */ qe({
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
    const n = e, s = t, i = D(null), l = D(null), f = D(!1), b = D(""), h = D(0), g = Gi(), S = K(() => n.remote || n.items.length > Ar), $ = K(() => n.items.some((E) => E.group)), I = K(() => {
      const E = b.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && E && ![d.title, d.subtitle, d.id, d.group].some((y) => y?.toLowerCase().includes(E))) continue;
        const V = d.group || "Other", p = R.get(V);
        p ? p.push(d) : R.set(V, [d]);
      }
      let A = 0;
      return [...R.entries()].sort((d, V) => d[0].localeCompare(V[0])).map(([d, V]) => ({ group: d, items: V.map((p) => ({ item: p, index: A++ })) }));
    }), k = K(() => I.value.flatMap((E) => E.items)), w = K(() => n.items.find((E) => E.id === n.modelValue)), z = K(() => k.value[h.value] ? `${g}-${h.value}` : void 0);
    Ne(b, () => {
      h.value = 0;
    }), Ne([f, b], ([E, R]) => {
      E && n.remote && s("search", R);
    }), Ne(() => n.disabled, (E) => {
      E && (f.value = !1);
    }), Ne(f, async (E) => {
      if (!E) {
        i.value?.focus();
        return;
      }
      b.value = "", h.value = Math.max(0, k.value.findIndex(({ item: R }) => R.id === n.modelValue)), await Rt(), l.value?.focus();
    });
    function H(E) {
      n.disabled || n.loading || (s("update:modelValue", E.id), f.value = !1);
    }
    async function q(E) {
      if (E.key === "Escape" && f.value) {
        E.preventDefault(), E.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(E.key)) return;
      if (E.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (E.key === "Enter") {
        const d = k.value[h.value];
        d && H(d.item);
        return;
      }
      const R = k.value.length - 1;
      h.value = E.key === "Home" ? 0 : E.key === "End" ? R : Math.max(0, Math.min(R, h.value + (E.key === "ArrowDown" ? 1 : -1))), await Rt(), i.value?.getRootNode()?.querySelector(`[id="${z.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (E, R) => (a(), r(X, null, [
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
        onClick: R[0] || (R[0] = (A) => f.value = !f.value),
        onKeydown: q
      }, [
        u("span", pr, [
          w.value ? (a(), r("span", fr, [
            w.value.icon ? (a(), le(o(C), {
              key: 0,
              icon: w.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", mr, c(w.value.title), 1)
          ])) : (a(), r("span", br, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", hr, [
          v(o(C), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, cr),
      v(Si, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (A) => f.value = A),
        anchor: i.value
      }, {
        default: ee(() => [
          u("div", vr, [
            S.value ? (a(), r("div", gr, [
              ve(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": R[1] || (R[1] = (A) => b.value = A),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(g),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": z.value,
                onKeydown: q
              }, null, 40, yr), [
                [ii, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(g),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(X, null, pe(I.value, (A) => (a(), r(X, {
                key: A.group
              }, [
                $.value ? (a(), r("li", wr, c(A.group), 1)) : m("", !0),
                (a(!0), r(X, null, pe(A.items, ({ item: d, index: V }) => (a(), r("li", {
                  id: `${o(g)}-${V}`,
                  key: d.id,
                  class: ne(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": V === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => H(d),
                  onMousemove: (p) => h.value = V
                }, [
                  d.icon ? (a(), le(o(C), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", Ir, [
                    u("span", Cr, c(d.title), 1),
                    d.subtitle ? (a(), r("span", _r, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, Sr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", $r, "Loading…")) : !k.value.length && !e.error ? (a(), r("li", xr, "No matches")) : m("", !0)
            ], 8, kr),
            e.error ? (a(), r("div", Or, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (A) => s("more"))
            }, "Load more", 8, Lr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Er(e) {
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
function Vn(e, t) {
  const n = Er(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, h = 60 * b, g = 24 * h, S = 30 * g, $ = 365 * g, I = s - n;
  if (f && I < 0) {
    const z = -I;
    return z < b ? "in <1m" : z < h ? `in ${Math.floor(z / b)}m` : z < g ? `in ${Math.floor(z / h)}h` : `in ${Math.floor(z / g)}d`;
  }
  const k = Math.max(0, I);
  if (k < b) return "just now";
  const w = i ? " ago" : "";
  return k < h ? `${Math.floor(k / b)}m${w}` : k < g ? `${Math.floor(k / h)}h${w}` : l === "year" ? k < S ? `${Math.floor(k / g)}d${w}` : k < $ ? `${Math.floor(k / S)}mo${w}` : `${Math.floor(k / $)}y${w}` : `${Math.floor(k / g)}d${w}`;
}
function An() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function zr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Ko(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const Xn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Tr(e) {
  return e.severity === "warning";
}
function Mr(e) {
  return e.severity === "info";
}
const Pr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function qo(e) {
  return Pr.includes(e) ? e : "clean";
}
function Rr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Dr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const g = String(h.module || ""), S = h.version ? String(h.version) : void 0, $ = h.outcome_code === "TIMEOUT";
    $ && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const I = ($ ? [] : h.findings || []).map((k, w) => ({
      id: `${g}#${w}`,
      module: g,
      version: S,
      severity: Rr(k.severity),
      title: String(k.title || "Issue"),
      detail: k.detail ? String(k.detail) : void 0,
      location: k.location ? String(k.location) : void 0
    }));
    for (const k of I) s.push(k);
    n.push({
      module: g,
      version: S,
      status: Ko(qo(h.status), I),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: I
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, b = t.overall_status ? Ko(qo(t.overall_status), s) : zr(s);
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
const Vr = "existing_short";
function Br({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const b = D([]), h = D({}), g = D({}), S = K(() => {
    const _ = /* @__PURE__ */ new Map();
    for (const P of b.value) {
      const B = String(P.module || "");
      _.has(B) || _.set(B, []), _.get(B).push(P);
    }
    return Array.from(_.entries()).map(([P, B]) => ({ module: P, items: B, direct: !B.every((Q) => $n(Q, e.component)) })).sort((P, B) => P.direct === B.direct ? P.module.localeCompare(B.module) : P.direct ? -1 : 1);
  }), $ = K(() => b.value.filter((_) => !$n(_, e.component))), I = K(() => b.value.filter((_) => !te(_))), k = K(() => b.value.length - $.value.length), w = K(() => b.value.filter((_) => _.missing === !0).map(be).filter(Boolean)), z = K(() => b.value.filter((_) => !y(_.value)).length), H = K(() => pt().length), q = D(!1), E = D(null);
  let R = null;
  const A = D(0), d = D({}), V = K(() => Object.keys(d.value).length);
  let p = 0;
  function y(_) {
    return _ == null || typeof _ == "string" && !_.trim();
  }
  function x(_) {
    return _ == null ? "" : typeof _ == "object" ? JSON.stringify(_) : String(_);
  }
  function me(_) {
    if (_.expected_type) return _.expected_type;
    const P = [_.value, _.default, ...(_.suggestions || []).map((B) => B.value)];
    for (const B of P) {
      if (typeof B == "boolean" || typeof B == "number") return typeof B;
      if (Array.isArray(B)) return "array";
      if (B && typeof B == "object") return "object";
    }
    return "string";
  }
  function j(_, P) {
    if (typeof P != "string") return P;
    const B = P.trim(), Q = me(_);
    if (Q === "boolean") return /^(true|false)$/.test(B) ? B === "true" : P;
    if (Q === "number" || Q === "integer") return B && Number.isFinite(Number(B)) ? Number(B) : P;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(B);
      } catch {
        return P;
      }
    return P;
  }
  function ue(_, P) {
    const B = me(_);
    return B === "array" ? Array.isArray(P) : B === "object" ? P !== null && typeof P == "object" && !Array.isArray(P) : B === "integer" ? typeof P == "number" && Number.isInteger(P) : typeof P === B && (B !== "number" || Number.isFinite(P));
  }
  function G(_) {
    const P = g.value[be(_)];
    return P !== void 0 && !y(P) && !ue(_, j(_, P));
  }
  function U(_, P) {
    const B = be(_);
    if (!B || te(_)) return;
    const Q = x(P ?? ""), oe = j(_, P ?? ""), re = y(oe) || !ue(_, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: $n(_, e.component) };
    if (g.value[B] === Q && JSON.stringify(h.value[B]) === JSON.stringify(re)) return;
    g.value = { ...g.value, [B]: Q };
    const fe = { ...h.value };
    re ? fe[B] = re : delete fe[B], h.value = fe, i();
  }
  function se(_) {
    return G(_);
  }
  function T(_) {
    const P = me(_);
    return P === "boolean" ? "expects true or false" : `expects ${P === "integer" || P === "object" || P === "array" ? "an" : "a"} ${P}`;
  }
  const F = K(() => b.value.filter(G).map(be).filter(Boolean));
  function J(_) {
    const P = g.value[be(_)];
    return P !== void 0 ? P : x(_.value);
  }
  function Z(_) {
    return _.missing === !0;
  }
  function te(_) {
    return $n(_, e.component) && _.missing !== !0 && _.value_source !== "provided" && _.value_source !== "provided_bare" && !(be(_) in h.value) && !(be(_) in g.value);
  }
  function ae() {
    const _ = [], P = [];
    for (const [B, Q] of Object.entries(h.value))
      (Q.transitive ? P : _).push({ name: B, value: Q.value });
    return { parameters: _, requirement_bindings: P };
  }
  function he(_) {
    const P = /* @__PURE__ */ new Set(), B = [];
    for (const Q of _.suggestions || []) {
      const oe = x(Q.value).trim();
      if (!oe || P.has(oe)) continue;
      P.add(oe);
      const re = String(Q.label || oe).trim(), fe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      B.push({ label: re && re !== oe ? `${re} (${oe})` : oe, value: oe, title: fe });
    }
    return B;
  }
  function ge(_) {
    for (const P of t.value?.recommended_parameters || [])
      if (P.name === _ && x(P.value).trim() !== "") return x(P.value);
    return "";
  }
  function Re(_) {
    const P = new Set((_.suggestions || []).filter((B) => B.source === Vr).map((B) => x(B.value).trim()).filter(Boolean));
    return P.size === 1 ? [...P][0] : "";
  }
  function Ge(_) {
    const P = be(_);
    if (!P || te(_) || !y(J(_))) return "";
    const B = Re(_);
    if (B) return B;
    const Q = ge(P).trim();
    if (Q) return Q;
    const oe = x(_.default).trim();
    if (oe) return oe;
    const re = he(_).map((Se) => Se.value).filter(Boolean);
    if (re.length === 1) return re[0];
    const fe = ct(_);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function ct(_) {
    return String(_.expected_kind || "").trim() !== "security.scope" ? [] : (_.suggestions || []).map((P) => {
      const B = x(P.value).trim(), Q = String(P.label || "").toLowerCase(), oe = String(P.description || "").toLowerCase();
      let re = 0;
      return B || (re -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (re -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (re -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (re += 30), (Q === "user" || Q === "member") && (re += 20), { value: B, score: re };
    }).filter((P) => P.value).sort((P, B) => B.score - P.score || P.value.localeCompare(B.value));
  }
  function pt() {
    const _ = [];
    for (const P of I.value) {
      if (!Z(P)) continue;
      const B = be(P), Q = Ge(P);
      B && Q && _.push({ name: B, value: Q });
    }
    return _;
  }
  function Le(_) {
    return Ge(_) !== "";
  }
  function gt(_) {
    const P = be(_), B = Ge(_);
    if (!P || !B) {
      s.value = "requirements", A.value++;
      return;
    }
    U(_, B);
  }
  function ft() {
    const _ = pt();
    if (!_.length) {
      s.value = "requirements", A.value++;
      return;
    }
    for (const P of _) {
      const B = b.value.find((Q) => be(Q) === P.name);
      B && U(B, String(P.value));
    }
  }
  function Ye() {
    return I.value.filter((_) => y(J(_)) && (_.missing || _.value_source === "conflict" || _.expected_type || he(_).length)).map((_) => ({ name: _.full_id || be(_) }));
  }
  const He = K(() => Ye().length);
  function mt(_, P) {
    return y(P) || !ue(_, P) ? !1 : !_.expected_kind || !!_.suggestions?.some((B) => B.value === P);
  }
  function lt(_) {
    const P = { ...d.value };
    for (const B of _) {
      const Q = P[B];
      Q?.value !== void 0 && (delete P[B], U(Q, Q.value));
    }
    return P;
  }
  async function Ze(_) {
    if (!f.value || q.value) return;
    const P = lt(_), B = p;
    if (await l(), B !== p || !f.value) return;
    const Q = {};
    for (const oe of I.value) {
      const re = be(oe), fe = P[re];
      fe && y(J(oe)) && oe.expected_type === fe.expected_type && oe.expected_kind === fe.expected_kind && mt(oe, fe.value) && (Q[re] = fe);
    }
    d.value = Q;
  }
  function bt(_) {
    const P = { ...d.value };
    for (const B of _) delete P[B];
    d.value = P;
  }
  function De(_) {
    !f.value || q.value || lt(_);
  }
  async function yt(_) {
    const P = Ye();
    if (!f.value || !P.length || q.value) return;
    Ae();
    const B = p, Q = new AbortController();
    R = Q, q.value = !0, E.value = null, d.value = {}, await new Promise((oe) => {
      let re = !1, fe = !1;
      const Se = (Je) => {
        if (re) return;
        if (re = !0, clearTimeout(je), Q.signal.aborted || B !== p || R !== Q) {
          oe();
          return;
        }
        R = null;
        const Ee = Je && typeof Je == "object" ? Je : {};
        if (Ee.success === !0) {
          const ke = new Set(P.map((Ie) => Ie.name)), rt = {}, ut = new Map((Ee.requirements || []).map((Ie) => [Ie.full_id, Ie]));
          b.value = b.value.map((Ie) => ({
            ...Ie,
            resolution_error: ut.get(Ie.full_id)?.resolution_error
          }));
          for (const Ie of Ee.parameters || []) {
            const Fe = b.value.find((Qe) => (Qe.full_id || be(Qe)) === Ie.name || be(Qe) === Ie.name);
            if (!Fe || !ke.has(Fe.full_id || be(Fe)) || !mt(Fe, Ie.value) || typeof Ie.reason != "string" || !Ie.reason.trim()) {
              E.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            rt[be(Fe)] = { ...Fe, value: Ie.value, choice_reason: Ie.reason };
          }
          d.value = rt, Object.keys(rt).length ? E.value = { tone: "success", message: "Review AI suggestions before applying." } : E.value || (E.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          E.value = {
            tone: "warning",
            code: Ee.code,
            kind: Ee.kind,
            details: Ee.details,
            message: Ee.error || "AI could not resolve these settings. Choose a value manually."
          };
        q.value = !1, oe();
      }, je = setTimeout(() => {
        Se({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        re || (re = !0, clearTimeout(je), oe());
      }, { once: !0 });
      const Ve = n.value, Xe = {
        component: Ve?.component || e.component,
        ...Ve?.version ? { version: Ve.version } : {},
        ...Ve?.id ? { current_id: Ve.id } : {},
        parameters: Ve?.parameters || [],
        requirement_bindings: Ve?.requirement_bindings || [],
        requirements: P,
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
    const P = new Set(b.value.map(be));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([B]) => P.has(B))), g.value = Object.fromEntries(Object.entries(g.value).filter(([B]) => {
      const Q = b.value.find((oe) => be(oe) === B);
      return Q !== void 0 && G(Q);
    }));
  }
  function Ae() {
    R?.abort(), R = null, q.value = !1, p++, d.value = {}, E.value = null;
  }
  function wt() {
    Ae(), b.value = [], h.value = {}, g.value = {}, q.value = !1, E.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: V,
    acceptSuggestions: Ze,
    rejectSuggestions: bt,
    editSuggestions: De,
    displayValue: x,
    requirements: b,
    requirementGroups: S,
    rootRequirements: $,
    editableRequirements: I,
    transitiveRequirementCount: k,
    missingRequirements: w,
    boundRequirementCount: z,
    autoFitCount: H,
    aiResolving: q,
    aiResolutionNotice: E,
    typeInvalidRequirements: F,
    highlightTick: A,
    aiResolvableCount: He,
    setParameter: U,
    requirementTypeInvalid: se,
    requirementTypeHint: T,
    requirementValue: J,
    requirementMissing: Z,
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
    abortAI: Ae,
    resetRequirements: wt
  };
}
function Jn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Fr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = D(An()), l = D(/* @__PURE__ */ new Set()), f = D(!1);
  let b = 0, h = null;
  const g = K(() => i.value.findings.filter(Tr)), S = K(() => i.value.findings.filter(Mr)), $ = K(() => g.value.filter((E) => !l.value.has(E.id)));
  function I(E) {
    const R = new Set(l.value);
    R.add(E.id), l.value = R;
  }
  function k() {
    const E = new Set(l.value);
    for (const R of g.value) E.add(R.id);
    l.value = E;
  }
  function w(E) {
    const R = E ? Jn(E) : null;
    R !== h && (b++, h = R, i.value = { ...An(), total: E?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function z() {
    const E = n.value?.install_payload;
    if (!t || !e.component || !s.value || !E) return;
    const R = n.value?.graph || [], A = Jn(R), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const V = await t.scan({ component: E.component, version: E.version });
      if (d !== b) return;
      const p = Dr(V);
      if (Jn(p.modules) !== A)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (V) {
      if (d === b) {
        let p = "error", y = Pe(V, "The reviewer did not return a result.");
        V instanceof st && (V.code === "TIMEOUT" || V.status === 504 ? (p = "timed_out", V.code !== "TIMEOUT" && (y = "The reviewer did not respond before the deadline.")) : (V.code === "UNAVAILABLE" || V.code === "UNKNOWN" || V.code === "NETWORK" || V.status === 404 || V.status === 503) && (p = "unavailable")), i.value = { ...An(), status: p, total: R.length, error: y };
      }
    }
  }
  function H() {
    const E = n.value?.graph || [];
    b++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: E.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function q() {
    b++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: g, notes: S, unacknowledgedSoft: $, acknowledge: I, acknowledgeAllSoft: k, resetScanForPlan: w, runScanNow: z, skipScan: H, cancelScan: q };
}
const Ur = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Qn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Nr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Hr(e, t) {
  const n = yo(Nn), s = D("overview"), i = D(""), l = D("pin"), f = D([]), b = D(!1), h = K(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), g = K(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function S() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const $ = K(() => e.installedDep ? it(e.installedDep) : ""), I = D(""), k = D(!1), w = D(null), z = D(null), H = D(!1), q = D(!1), E = D(null), R = D(null), A = D(null), d = K(() => (w.value?.graph || []).filter((W) => W.direct || W.module === e.component)), V = K(() => (w.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = K(() => ls(w.value?.graph || [])), y = K(() => {
    const W = [], we = (M, ie) => {
      for (const xe of M)
        W.push({ ...xe, level: ie }), we(xe.children, ie + 1);
    };
    return we(p.value, 0), W;
  }), x = K(() => w.value?.module_count || w.value?.graph?.length || 0), me = K(() => (w.value?.graph || []).reduce((W, we) => W + (we.size_bytes || 0), 0));
  function j(W) {
    return ds(W, { currentVersion: $.value, targetModule: e.component });
  }
  const ue = Br({ props: e, plan: w, plannedRequest: z, activeSection: s, invalidatePlan: nn, refreshPlan: Et, planCurrent: q }), {
    pendingSuggestions: G,
    pendingCount: U,
    acceptSuggestions: se,
    rejectSuggestions: T,
    editSuggestions: F,
    displayValue: J,
    requirements: Z,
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
    highlightTick: Ye,
    setParameter: He,
    requirementValue: mt,
    requirementMissing: lt,
    requirementReadOnly: Ze,
    requirementOptions: bt,
    typeInvalidRequirements: De,
    requirementTypeInvalid: yt,
    requirementTypeHint: kt,
    canAutoFitRequirement: Ae,
    autoFitRequirement: wt,
    autoFitRequirements: _,
    intent: P,
    applyPlan: B,
    resetRequirements: Q,
    abortAI: oe
  } = ue, re = D("up"), fe = D([]), Se = K(() => fe.value.length > 0), je = K({
    get: () => Se.value ? "up" : re.value,
    set: (W) => {
      re.value = W;
    }
  }), Ve = K(() => Se.value ? [Qn[0]] : Qn), Xe = K(() => w.value?.migrations || []), Je = K(() => w.value?.dependency?.id || w.value?.install_payload?.id || ""), Ee = Fr({ props: e, hub: n, plan: w, planCurrent: q }), {
    scan: ke,
    acknowledged: rt,
    criticalConfirmed: ut,
    softFindings: Ie,
    notes: Fe,
    unacknowledgedSoft: Qe,
    acknowledge: Xt,
    acknowledgeAllSoft: St,
    resetScanForPlan: It,
    runScanNow: Ct,
    skipScan: et,
    cancelScan: Vt
  } = Ee, _t = K(() => ke.value.findings.length - Fe.value.length), $t = K(() => {
    const W = H.value || Le.value ? { tone: "loading" } : U.value ? { tone: "warn", badge: String(U.value) } : Re.value.length || De.value.length ? { tone: "danger", badge: String(Re.value.length + De.value.length) } : Z.value.length ? { tone: "ok" } : { tone: "none" }, we = {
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
      modules: H.value ? { tone: "loading" } : E.value ? { tone: "danger" } : w.value ? { tone: "none", badge: String(x.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: we, badge: _t.value ? String(_t.value) : void 0 },
      review: Xe.value.length ? { tone: "none", badge: String(Xe.value.length) } : { tone: "none" }
    };
  }), Ce = D(!1), N = D(!1), L = D(null), $e = D(null), Bt = D(null), xt = D(null), jn = K(() => eo(L.value || xt.value)), Ot = D(""), Jt = D(0);
  let Ft = null, Lt = null, ze = 0, Ut = 0, Te = 0;
  function Kn() {
    Ot.value = "", Jt.value = 0;
    const W = Date.now();
    Ft = setInterval(() => {
      Jt.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const we = ps("keeper.hub", (M) => {
        const ie = Ur[Nr(M)];
        ie && (Ot.value = ie);
      });
      Lt = typeof we == "function" ? we : null;
    } catch {
      Lt = null;
    }
  }
  function Nt() {
    if (Ft && (clearInterval(Ft), Ft = null), Lt) {
      try {
        Lt();
      } catch {
      }
      Lt = null;
    }
  }
  function wn() {
    const { parameters: W, requirement_bindings: we } = P(), ie = [...(e.mode === "update" ? Mn(e.installedDep?.parameters) : []).filter((xe) => !W.some((ye) => ye.name === xe.name || !xe.name.includes(":") && ye.name.split(":").pop() === xe.name)), ...W];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: je.value,
      parameters: ie.length ? ie : void 0,
      requirement_bindings: we.length ? we : void 0
    };
  }
  function tt(W, we) {
    const M = li?.toast;
    typeof M == "function" && M({ severity: W === "ok" ? "success" : "error", summary: we });
  }
  async function Qt(W) {
    const we = w.value;
    if (!n || !e.component || !we || !q.value || Yt(we) || U.value || Le.value) return;
    const M = ++Te, ie = () => M === Te && e.open;
    W ? N.value = !0 : Ce.value = !0, L.value = null, Bt.value = null, $e.value = null, xt.value = null, W || Kn();
    let xe = !1;
    try {
      if (!W && e.mode === "update" && e.component === fo) {
        if (await mo(n)) throw new Error($i);
        if (!ie()) return;
      }
      const ye = await Pn(n, we, W);
      if (!ie() || (W || await cs(n, fe.value, {
        isCurrent: ie,
        onPhase: (_n) => {
          Ot.value = _n;
        }
      }), !ie())) return;
      if (L.value = ye, !W) {
        const _n = e.mode === "update" ? "updated" : "installed";
        tt("ok", `Module ${_n}: ${ye.dependency?.id || e.component}`), po(), xe = !0;
      }
    } catch (ye) {
      if (!ie()) return;
      at("install:run", ye), ye instanceof st && (Bt.value = ye.code, xt.value = ye.details), $e.value = Pe(ye, W ? "preview failed" : "install failed"), tt("error", $e.value);
    } finally {
      M === Te && (W ? N.value = !1 : (Ce.value = !1, Nt()));
    }
    xe && t("changed");
  }
  const Ke = K(() => !w.value || E.value ? "modules" : U.value || Le.value || Re.value.length || De.value.length || !q.value || Yt(w.value) ? "requirements" : ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !ut.value || Qe.value.length ? "scan" : null), en = K(() => Ce.value || N.value || H.value || !w.value || !!E.value || !q.value || U.value > 0 || Le.value || ke.value.status === "scanning" || s.value === "scan" && ke.value.status === "idle"), At = K(() => {
    if (U.value) return `Review ${U.value} AI suggestion${U.value === 1 ? "" : "s"}`;
    if (Le.value) return "Resolving settings…";
    if (!q.value) return "Validating settings…";
    const W = Re.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Sn = K(() => Ce.value || N.value || H.value || !w.value || !!E.value || !q.value || U.value > 0 || Le.value), Ht = K(() => Ce.value ? e.mode === "update" ? "Updating…" : "Installing…" : ke.value.status === "scanning" ? "Waiting for security scan…" : Ke.value === "scan" && ke.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ke.value.status === "timed_out" && (!Ke.value || Ke.value === "scan") ? Ke.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ke.value === "scan" && s.value === "scan" && (ke.value.status === "warnings" || ke.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function qn() {
    if (en.value) return;
    const W = Ke.value;
    if (W === "requirements") {
      s.value = "requirements", Ye.value++;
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
    Qt(!1);
  }
  function tn() {
    if (!w.value || !q.value || Yt(w.value) || U.value || Le.value || De.value.length) {
      s.value = "requirements", Ye.value++;
      return;
    }
    s.value = "review", Qt(!0);
  }
  async function Et() {
    if (!n || !e.component) return;
    Ue && (clearTimeout(Ue), Ue = null);
    const W = ++ze;
    q.value = !1, H.value = !0, E.value = null, R.value = null, A.value = null;
    const we = wn();
    try {
      const M = await n.planInstall(we);
      if (W !== ze || !e.open) return;
      const ie = us(M.requirements || []);
      if (fe.value = ie, W !== ze) return;
      z.value = we, B(M), q.value = De.value.length === 0, It(M.graph || []);
    } catch (M) {
      if (W !== ze || !e.open) return;
      at("install:plan", M), w.value = null, z.value = null, ke.value = An(), E.value = Pe(M, "failed to plan install"), M instanceof st && (R.value = M.code, A.value = M.details);
    } finally {
      W === ze && (H.value = !1);
    }
  }
  let Ue = null;
  function nn() {
    ze++, q.value = !1, oe(), Wn();
  }
  function Wn() {
    Ue && clearTimeout(Ue), Ue = setTimeout(() => {
      Et();
    }, 350);
  }
  async function Gn() {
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
  async function In() {
    if (I.value = "", !(!n || !e.component)) {
      k.value = !0;
      try {
        const W = await n.getReadme(e.component);
        I.value = W.content || "";
      } catch {
      } finally {
        k.value = !1;
      }
    }
  }
  function zt() {
    ze++, s.value = "overview", w.value = null, z.value = null, q.value = !1, H.value = !1, fe.value = [], Ce.value = !1, N.value = !1, E.value = null, R.value = null, A.value = null, je.value = "up", L.value = null, $e.value = null, Bt.value = null, xt.value = null, Q(), It(), I.value = "", f.value = [];
  }
  async function Yn() {
    const W = ++Ut;
    zt(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Gn(), In()]), !(!e.open || W !== Ut) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await Et());
  }
  Ne(() => e.open, (W) => {
    if (W) {
      Yn();
      return;
    }
    oe(), Nt(), Te++, Ce.value = !1, N.value = !1, Ut++, ze++, Vt(), Ue && (clearTimeout(Ue), Ue = null);
  }, { immediate: !0 }), Ne([i, l], () => {
    e.open && n && nn();
  }, { flush: "sync" }), Ne(je, () => {
    e.open && n && (w.value || H.value) && nn();
  }, { flush: "sync" }), vo(() => {
    Te++, oe(), Nt(), Ut++, ze++, Vt(), Ue && clearTimeout(Ue);
  });
  function Cn() {
    oe(), Te++, Ce.value = !1, N.value = !1, Nt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: $t,
    blockingSection: Ke,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: b,
    versionMeta: g,
    currentVersion: $,
    // overview
    readme: I,
    readmeLoading: k,
    // plan
    plan: w,
    planCurrent: q,
    planLoading: H,
    planError: E,
    planCode: R,
    planErrorDetails: A,
    directModules: d,
    transitiveModules: V,
    planTree: p,
    planRows: y,
    moduleCount: x,
    totalSize: me,
    badgesForNode: j,
    // requirements
    requirements: Z,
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
    pendingCount: U,
    acceptSuggestions: se,
    rejectSuggestions: T,
    editSuggestions: F,
    displayValue: J,
    highlightTick: Ye,
    setParameter: He,
    requirementValue: mt,
    requirementMissing: lt,
    requirementReadOnly: Ze,
    requirementOptions: bt,
    requirementConfiguredBy: rs,
    typeInvalidRequirements: De,
    requirementTypeInvalid: yt,
    requirementTypeHint: kt,
    canAutoFitRequirement: Ae,
    autoFitRequirement: wt,
    autoFitRequirements: _,
    // review / options
    requiredSetup: Se,
    migrationPolicy: je,
    migrationOptions: Ve,
    migrations: Xe,
    destinationId: Je,
    INSTALL_MIGRATION_OPTIONS: Qn,
    // scan
    scan: ke,
    acknowledged: rt,
    criticalConfirmed: ut,
    softFindings: Ie,
    notes: Fe,
    scanIssueCount: _t,
    unacknowledgedSoft: Qe,
    acknowledge: Xt,
    acknowledgeAllSoft: St,
    runScanNow: Ct,
    skipScan: et,
    // execution
    running: Ce,
    dryRunning: N,
    result: L,
    resultError: $e,
    resultCode: Bt,
    resultErrorDetails: xt,
    resultExecution: jn,
    executionStepLabel: si,
    progressPhase: Ot,
    elapsedSec: Jt,
    requirementStatusMessage: At,
    primaryDisabled: en,
    previewDisabled: Sn,
    primaryLabel: Ht,
    primaryAction: qn,
    preview: tn,
    refreshPlan: Et,
    close: Cn
  };
}
const jr = { class: "km-2p-head-icon" }, Kr = { class: "km-2p-head-text" }, qr = { class: "km-2p-head-title" }, Wr = { class: "km-2p-head-sub" }, Gr = { class: "km-dim km-mono" }, Yr = { class: "km-2p" }, Zr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Xr = ["onClick"], Jr = { class: "km-2p-navlabel" }, Qr = { class: "km-2p-navstatus" }, eu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, tu = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, nu = {
  key: 4,
  class: "km-navbadge"
}, ou = { class: "km-sec" }, iu = { class: "km-ov-hero" }, su = { class: "km-ov-icon" }, au = { class: "km-grow km-min0" }, lu = { class: "km-row-wrap" }, ru = { class: "km-ov-name" }, uu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, du = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, cu = { class: "km-ov-org km-mono" }, pu = {
  key: 0,
  class: "km-ov-desc"
}, fu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, mu = {
  key: 2,
  class: "km-hint"
}, bu = { class: "km-field" }, hu = { class: "km-ver-row" }, vu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, gu = ["aria-pressed"], yu = ["title"], ku = ["aria-pressed"], wu = { class: "km-hint" }, Su = { class: "km-ov-meta" }, Iu = { class: "km-meta-row" }, Cu = {
  key: 0,
  class: "km-meta-row"
}, _u = {
  key: 1,
  class: "km-meta-row"
}, $u = ["title"], xu = {
  key: 2,
  class: "km-meta-row"
}, Ou = {
  key: 3,
  class: "km-meta-row"
}, Lu = {
  key: 4,
  class: "km-meta-row"
}, Au = {
  key: 5,
  class: "km-meta-row"
}, Eu = {
  key: 3,
  class: "km-loading"
}, zu = {
  key: 4,
  class: "km-ov-readme"
}, Tu = { class: "km-sec" }, Mu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Pu = {
  key: 0,
  class: "km-code"
}, Ru = { class: "km-sec-title" }, Du = {
  key: 0,
  class: "km-dim"
}, Vu = { class: "km-mlist" }, Bu = ["title"], Fu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Uu = { class: "km-mrow-badge kx-tag-caps" }, Nu = { class: "km-mrow-name km-mono" }, Hu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, ju = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Ku = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, qu = { class: "km-sec" }, Wu = {
  key: 1,
  class: "km-empty-inline"
}, Gu = { class: "km-sec-title" }, Yu = { class: "km-dim" }, Zu = { class: "km-req-toolbar" }, Xu = {
  key: 0,
  class: "km-code"
}, Ju = {
  key: 1,
  class: "km-code"
}, Qu = {
  key: 2,
  class: "km-mono"
}, ed = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, td = { class: "km-grow" }, nd = { class: "km-req-group-head" }, od = { class: "km-mono" }, id = {
  key: 0,
  class: "km-dim"
}, sd = { class: "km-req-meta" }, ad = { class: "km-mono km-req-name" }, ld = {
  key: 0,
  class: "km-req-flag"
}, rd = {
  key: 1,
  class: "km-chip km-mono"
}, ud = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], dd = ["id"], cd = ["value", "title"], pd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, fd = { class: "km-req-foot" }, md = {
  key: 0,
  class: "km-req-src"
}, bd = {
  key: 1,
  class: "km-req-invalid"
}, hd = {
  key: 2,
  class: "km-req-invalid"
}, vd = {
  key: 3,
  class: "km-req-info"
}, gd = {
  key: 4,
  class: "km-req-info"
}, yd = ["aria-label"], kd = { class: "km-mono" }, wd = { class: "km-row-gap" }, Sd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Id = { class: "km-code" }, Cd = { key: 0 }, _d = {
  key: 4,
  class: "km-req-desc"
}, $d = { class: "km-sec" }, xd = { class: "km-sec-title" }, Od = {
  key: 0,
  class: "km-scan-run"
}, Ld = {
  key: 1,
  class: "km-msg km-msg-info"
}, Ad = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Ed = { class: "km-grow" }, zd = {
  key: 3,
  class: "km-empty-inline"
}, Td = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Md = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Pd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Rd = {
  key: 1,
  class: "km-scan-overall"
}, Dd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Vd = { class: "km-scan-mod-head" }, Bd = { class: "km-mono km-scan-mod-name" }, Fd = { class: "km-chip" }, Ud = {
  key: 0,
  class: "km-scan-mod-sum"
}, Nd = { class: "km-grow km-min0" }, Hd = { class: "km-finding-head" }, jd = { class: "km-finding-title" }, Kd = {
  key: 0,
  class: "km-finding-detail"
}, qd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Wd = ["onClick"], Gd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Yd = {
  key: 3,
  class: "km-check km-mt"
}, Zd = {
  key: 7,
  class: "km-adv km-mt"
}, Xd = { class: "km-adv-body" }, Jd = { class: "km-grow km-min0" }, Qd = { class: "km-finding-head" }, ec = { class: "km-finding-title" }, tc = {
  key: 0,
  class: "km-finding-detail"
}, nc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, oc = { class: "km-sec" }, ic = { class: "km-sec-title" }, sc = { class: "km-review-grid" }, ac = { class: "km-review-tile" }, lc = { class: "km-review-tile" }, rc = { class: "km-review-tile" }, uc = { class: "km-review-tile" }, dc = { class: "km-field" }, cc = {
  key: 0,
  class: "km-hint"
}, pc = {
  key: 1,
  class: "km-mig-list"
}, fc = { class: "km-mono km-trunc" }, mc = { class: "km-chip" }, bc = { class: "km-hint" }, hc = { class: "km-adv" }, vc = { class: "km-adv-body" }, gc = { class: "km-meta-row" }, yc = { class: "km-mono" }, kc = { class: "km-meta-row" }, wc = { class: "km-mono" }, Sc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Ic = { class: "km-panel-title" }, Cc = {
  key: 0,
  class: "km-dim"
}, _c = {
  key: 1,
  class: "km-dim"
}, $c = {
  key: 0,
  class: "km-dim"
}, xc = {
  key: 1,
  class: "km-ledger"
}, Oc = { class: "km-ledger-step" }, Lc = { class: "km-grow" }, Ac = { class: "km-chip" }, Ec = {
  key: 0,
  class: "km-ledger-msg"
}, zc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Tc = {
  key: 0,
  class: "km-code"
}, Mc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Pc = { class: "km-grow km-running-label" }, Rc = { class: "km-dim" }, Dc = {
  key: 0,
  class: "km-foot-note"
}, Vc = /* @__PURE__ */ qe({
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
    ], f = K(() => n.catalogItem || { full_name: n.component, component: n.component }), b = K(() => Fn(f.value)), h = K(() => n.mode === "update" ? "Update module" : "Install module");
    function g(A) {
      const d = i.requirementOptions(A), V = i.requirementValue(A);
      return V && !d.some((p) => p.value === V) ? [{ label: `${V} (current)`, value: V }, ...d] : d;
    }
    function S(A) {
      return `km-req-options-${be(A).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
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
    const I = D(null), k = D(!1);
    let w;
    vo(() => clearTimeout(w)), Ne(() => i.highlightTick.value, async (A, d, V) => {
      let p = !0;
      if (V(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Rt(), !p)) return;
      I.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), k.value = !0, clearTimeout(w), w = setTimeout(() => {
        k.value = !1;
      }, 1200);
    });
    function z(A) {
      return Xn[A.severity].tone;
    }
    function H(A) {
      return A === "critical" || A === "error" ? "km-dot-danger" : A === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function q(A) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${A}`;
    }
    function E(A) {
      return A === "failed" || A === "rollback_failed" ? "km-ledger-bad" : A === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const R = K(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return kn(() => {
      ai("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (A, d) => {
      const V = Oe("wc-render-markdown");
      return a(), le(dr, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Dt({ "--accent": b.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: ee(() => [
          u("span", jr, [
            v(o(C), {
              icon: o(cn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Kr, [
            u("span", qr, c(h.value), 1),
            u("span", Wr, [
              O(c(o(dn)(f.value)) + " ", 1),
              u("span", Gr, c(n.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          o(i).running.value ? (a(), r("div", Mc, [
            v(o(C), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Pc, c(R.value), 1),
            u("span", Rc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(X, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Dc, [
              v(o(C), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(o(i).requirementStatusMessage.value), 1)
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
                v(o(C), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = O(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            v(o(de), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => o(i).close())
            }, {
              default: ee(() => [...d[83] || (d[83] = [
                O("Cancel", -1)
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
                v(o(C), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = O(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            v(o(de), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: ee(() => [
                v(o(C), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ne(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = O(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            v(o(de), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: ee(() => [
                v(o(C), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                O(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          u("div", Yr, [
            u("nav", Zr, [
              (a(), r(X, null, pe(l, (p) => u("button", {
                key: p.key,
                class: ne(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (y) => o(i).activeSection.value = p.key
              }, [
                v(o(C), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", Jr, c(p.label), 1),
                u("span", Qr, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), le(o(C), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), le(o(C), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", eu)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", tu)) : m("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", nu, c(o(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, Xr)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: I,
              class: "km-2p-main"
            }, [
              ve(u("section", ou, [
                u("div", iu, [
                  u("span", su, [
                    v(o(C), {
                      icon: o(cn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", au, [
                    u("div", lu, [
                      u("span", ru, c(o(dn)(f.value)), 1),
                      o(Un)(f.value) ? (a(), r("span", uu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", du, "deprecated")) : m("", !0)
                    ]),
                    u("div", cu, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", pu, c(f.value.description), 1)) : m("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", fu, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", mu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", bu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", hu, [
                    v(jo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", vu, [
                      u("button", {
                        class: ne(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        v(o(C), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = O()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, yu)
                      ], 10, gu),
                      u("button", {
                        class: ne(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        v(o(C), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = O(" Track updates ", -1))
                      ], 10, ku)
                    ])
                  ]),
                  u("p", wu, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", Su, [
                  u("div", Iu, [
                    v(o(C), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(Dn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Cu, [
                    v(o(C), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", _u, [
                    v(o(C), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(ko)(f.value.license)), 9, $u)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", xu, [
                    v(o(C), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", Ou, [
                    v(o(C), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Lu, [
                    v(o(C), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Wt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", Au, [
                    v(o(C), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(Vn)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Eu, [
                  v(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = O(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", zu, [
                  v(V, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "overview"]
              ]),
              ve(u("section", Tu, [
                o(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(X, null, pe(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Mu, [
                  o(i).planCode.value ? (a(), r("span", Pu, c(o(i).planCode.value), 1)) : m("", !0),
                  O(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(X, { key: 2 }, [
                  u("div", Ru, [
                    v(o(C), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Du, "· " + c(o(Wt)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Vu, [
                    (a(!0), r(X, null, pe(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: ne(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Dt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Wt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), le(o(C), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Fu)),
                      u("span", Uu, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", Nu, c(p.module), 1),
                      p.version ? (a(), r("span", Hu, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", ju, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(X, null, pe(o(i).badgesForNode(p), (y) => (a(), r("span", {
                        key: y.label,
                        class: ne(q(y.tone))
                      }, c(y.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Ku, c(o(Wt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, Bu))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "modules"]
              ]),
              ve(u("section", qu, [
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
                  u("div", Gu, [
                    v(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = O(" Configuration ", -1)),
                    u("span", Yu, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", Zu, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), le(o(de), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI(I.value))
                    }, {
                      default: ee(() => [
                        v(o(C), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ne(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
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
                        v(o(C), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = O(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: ne(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", Xu, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", Ju, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    O(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", Qu, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", ed, [
                    u("span", td, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    v(o(de), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        O("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    v(o(de), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        O("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    v(o(de), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[45] || (d[45] = [
                        O("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), r(X, null, pe(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", nd, [
                      v(o(C), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", od, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", id, "dependency"))
                    ]),
                    (a(!0), r(X, null, pe(p.items, (y) => (a(), r("div", {
                      key: o(be)(y),
                      class: ne(["km-req", { "is-missing": o(i).requirementMissing(y), "is-invalid": o(i).requirementTypeInvalid(y), "is-flash": k.value && (o(i).requirementMissing(y) || o(i).requirementTypeInvalid(y)) }])
                    }, [
                      u("div", sd, [
                        u("span", ad, c(y.name || o(be)(y)), 1),
                        y.required || y.missing ? (a(), r("span", ld, "required")) : m("", !0),
                        y.expected_kind ? (a(), r("span", rd, c(y.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(y) && o(i).canAutoFitRequirement(y) ? (a(), le(o(de), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (x) => o(i).autoFitRequirement(y)
                        }, {
                          default: ee(() => [
                            v(o(C), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = O(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(y) ? (a(), r("div", pd, c(o(i).requirementValue(y) || o(i).displayValue(y.default) || "not set"), 1)) : (a(), r(X, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": y.name || o(be)(y),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(y),
                          list: g(y).length ? S(y) : void 0,
                          placeholder: o(i).displayValue(y.default) || (y.expected_kind ? `Enter ${y.expected_kind} id` : "Enter registry id or value"),
                          onInput: (x) => o(i).setParameter(y, x.target.value)
                        }, null, 40, ud),
                        g(y).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(y)
                        }, [
                          (a(!0), r(X, null, pe(g(y), (x) => (a(), r("option", {
                            key: x.value,
                            value: x.value,
                            title: x.title
                          }, c(x.label), 9, cd))), 128))
                        ], 8, dd)) : m("", !0)
                      ], 64)),
                      u("div", fd, [
                        $(y) ? (a(), r("span", md, [
                          v(o(C), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c($(y)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(y) ? (a(), r("span", bd, [
                          v(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(o(i).requirementTypeHint(y)), 1)
                        ])) : y.invalid ? (a(), r("span", hd, [
                          v(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(y) && !o(i).canAutoFitRequirement(y) ? (a(), r("span", vd, [
                          v(o(C), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = O(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(y) ? (a(), r("span", gd, [
                          v(o(C), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(o(i).requirementConfiguredBy(y)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(be)(y)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${y.name || o(be)(y)}`
                      }, [
                        u("div", kd, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(be)(y)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(be)(y)].choice_reason), 1),
                        u("div", wd, [
                          v(o(de), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (x) => o(i).acceptSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (x) => o(i).rejectSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (x) => o(i).editSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, yd)) : m("", !0),
                      y.resolution_error ? (a(), r("div", Sd, [
                        u("span", Id, c(y.resolution_error.kind || y.resolution_error.code), 1),
                        O(" " + c(y.resolution_error.message) + " ", 1),
                        y.resolution_error.details ? (a(), r("pre", Cd, c(JSON.stringify(y.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      y.description ? (a(), r("div", _d, c(y.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Wu, [
                  v(o(C), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [an, o(i).activeSection.value === "requirements"]
              ]),
              ve(u("section", $d, [
                u("div", xd, [
                  v(o(C), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = O(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", Od, [
                  v(o(C), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  v(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: ee(() => [
                      v(o(C), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = O(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  v(o(de), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(C), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = O(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Ld, [
                  v(o(C), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = O(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  v(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(C), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = O(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Ad, [
                  v(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Ed, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", zd, [
                  v(o(C), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Td, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  O(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(C), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Md, [
                  v(o(C), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  O(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(C), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(X, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Pd, [
                    v(o(C), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    O(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    v(o(de), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: ee(() => [
                        v(o(C), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = O(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", Rd, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Dd, [
                    v(o(C), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(X, null, pe(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Vd, [
                      u("span", {
                        class: ne(["km-dot", H(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", Bd, [
                        O(c(p.module), 1),
                        p.version ? (a(), r(X, { key: 0 }, [
                          O("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Fd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Ud, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(X, null, pe(p.findings.filter((y) => y.severity !== "info"), (y) => (a(), r("div", {
                      key: y.id,
                      class: ne(["km-finding", `km-sev-${z(y)}`])
                    }, [
                      v(o(C), {
                        icon: o(Xn)[y.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Nd, [
                        u("div", Hd, [
                          u("span", jd, c(y.title), 1)
                        ]),
                        y.detail ? (a(), r("div", Kd, c(y.detail), 1)) : m("", !0),
                        y.location ? (a(), r("div", qd, c(y.location), 1)) : m("", !0),
                        y.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: ne(["km-ack", { done: o(i).acknowledged.value.has(y.id) }]),
                          onClick: (x) => o(i).acknowledge(y)
                        }, [
                          v(o(C), {
                            icon: o(i).acknowledged.value.has(y.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(o(i).acknowledged.value.has(y.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Wd)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((y) => y.severity !== "info") ? m("", !0) : (a(), r("p", Gd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", Yd, [
                    ve(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Yi, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", Zd, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", Xd, [
                    (a(!0), r(X, null, pe(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: ne(["km-finding", `km-sev-${z(p)}`])
                    }, [
                      v(o(C), {
                        icon: o(Xn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Jd, [
                        u("div", Qd, [
                          u("span", ec, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", tc, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", nc, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "scan"]
              ]),
              ve(u("section", oc, [
                u("div", ic, [
                  v(o(C), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = O(" Review & install", -1))
                ]),
                u("div", sc, [
                  u("div", ac, [
                    v(o(C), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", lc, [
                    v(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", rc, [
                    v(o(C), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", uc, [
                    v(o(C), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", dc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  v(jo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", cc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", pc, [
                    (a(!0), r(X, null, pe(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(C), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", fc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", mc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", bc, [
                    v(o(C), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", hc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", vc, [
                    u("div", gc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", yc, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", kc, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", wc, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", Sc, [
                  u("div", Ic, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(X, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Cc, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", _c, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(X, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", $c, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", xc, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(X, null, pe(o(i).resultExecution.value, (p, y) => (a(), r("div", {
                    key: `${p.step}-${y}`,
                    class: ne(["km-ledger-row", E(p.status)])
                  }, [
                    u("span", Oc, c(y + 1), 1),
                    u("span", Lc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Ac, c(p.status), 1),
                    p.message ? (a(), r("span", Ec, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", zc, [
                  o(i).resultCode.value ? (a(), r("span", Tc, c(o(i).resultCode.value), 1)) : m("", !0),
                  O(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [an, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Bc = { class: "mod-icon" }, Fc = { class: "mod-name kx-cut" }, Uc = { class: "mod-tags" }, Nc = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Hc = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, jc = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, Kc = { class: "hub-tag kx-tag-sm" }, qc = { class: "mod-org kx-cut" }, Wc = { class: "mod-desc" }, Gc = { class: "mod-foot" }, Yc = { class: "foot-stat" }, Zc = {
  key: 0,
  class: "foot-stat"
}, Xc = ["title"], Jc = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, Wo = /* @__PURE__ */ qe({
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
      style: Dt({ "--accent": o(Fn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", Bc, [
        v(o(C), {
          icon: o(cn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      ve((a(), r("span", Fc, [
        O(c(o(dn)(n.value)), 1)
      ])), [
        [o(_e)]
      ]),
      u("span", Uc, [
        o(Un)(n.value) ? (a(), r("span", Nc, "app")) : m("", !0),
        o(zn)(n.value) ? (a(), r("span", Hc, [
          v(o(C), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = O("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", jc, "deprecated")) : m("", !0),
        u("span", Kc, c(n.value.latest_version || "—"), 1)
      ]),
      ve((a(), r("span", qc, [
        O(c(o(go)(n.value)), 1)
      ])), [
        [o(_e)]
      ]),
      ve((a(), r("span", Wc, [
        O(c(n.value.description), 1)
      ])), [
        [o(_e)]
      ]),
      u("span", Gc, [
        u("span", Yc, [
          v(o(C), {
            icon: "tabler:download",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          O(" " + c(o(Dn)(n.value.total_downloads)), 1)
        ]),
        n.value.favorites_count ? (a(), r("span", Zc, [
          v(o(C), {
            icon: "tabler:star",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          O(" " + c(n.value.favorites_count), 1)
        ])) : m("", !0),
        n.value.license ? (a(), r("span", {
          key: 1,
          class: "foot-stat km-dim",
          title: n.value.license
        }, c(o(ko)(n.value.license)), 9, Xc)) : m("", !0),
        n.value.update_time ? (a(), r("span", Jc, c(o(Vn)(n.value.update_time, { maxUnit: "year" })), 1)) : m("", !0)
      ])
    ], 4));
  }
}), Qc = { class: "d-hero" }, ep = { class: "d-hero-icon" }, tp = { class: "km-min0" }, np = { class: "d-hero-head" }, op = { class: "d-hero-name kx-cut" }, ip = { class: "hub-tag kx-tag-sm" }, sp = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, ap = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, lp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, rp = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, up = { class: "d-hero-org kx-cut" }, dp = { class: "d-hero-body" }, cp = {
  key: 0,
  class: "d-hero-desc"
}, pp = { class: "d-hero-actions" }, fp = ["href"], mp = ["href"], bp = { class: "d-grid" }, hp = { class: "d-side" }, vp = { class: "d-block" }, gp = { class: "d-row" }, yp = { class: "d-row-v kx-cut" }, kp = {
  key: 0,
  class: "d-row"
}, wp = { class: "d-row-v kx-cut" }, Sp = {
  key: 1,
  class: "d-row"
}, Ip = ["title"], Cp = {
  key: 2,
  class: "d-row"
}, _p = { class: "d-row-v kx-cut" }, $p = {
  key: 3,
  class: "d-row"
}, xp = { class: "d-row-v kx-cut" }, Op = {
  key: 4,
  class: "d-row"
}, Lp = { class: "d-row-v kx-cut" }, Ap = {
  key: 5,
  class: "d-row"
}, Ep = { class: "d-row-v kx-cut" }, zp = {
  key: 6,
  class: "d-row"
}, Tp = { class: "d-row-v kx-cut" }, Mp = {
  key: 0,
  class: "d-block"
}, Pp = { class: "d-words" }, Rp = {
  key: 1,
  class: "d-block"
}, Dp = { class: "km-dep-list" }, Vp = { class: "km-trunc" }, Bp = { class: "km-dim" }, Fp = {
  key: 2,
  class: "d-block"
}, Up = { class: "d-words" }, Np = { class: "d-main" }, Hp = { class: "d-tabs" }, jp = ["disabled"], Kp = {
  key: 0,
  class: "km-dim"
}, qp = { class: "d-tab-body" }, Wp = {
  key: 0,
  class: "km-loading"
}, Gp = {
  key: 0,
  class: "d-empty"
}, Yp = {
  key: 1,
  class: "rm"
}, Zp = {
  key: 2,
  class: "km-stack-lg"
}, Xp = { key: 0 }, Jp = { class: "d-block-title d-accent" }, Qp = { class: "km-dim" }, ef = { class: "km-2col" }, tf = { class: "d-field-i" }, nf = { class: "km-grow km-min0" }, of = { class: "d-cfg-name" }, sf = {
  key: 0,
  class: "d-cfg-desc"
}, af = { key: 1 }, lf = { class: "d-block-title" }, rf = { class: "km-2col" }, uf = { class: "d-field-i d-field-i-req" }, df = { class: "km-grow km-min0" }, cf = { class: "d-cfg-name" }, pf = {
  key: 0,
  class: "d-cfg-desc"
}, ff = { class: "d-field-i d-field-i-req" }, mf = { class: "km-grow km-min0" }, bf = { class: "d-cfg-name" }, hf = {
  key: 0,
  class: "d-cfg-desc"
}, vf = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, gf = { class: "d-block-title" }, yf = { key: 0 }, kf = { class: "d-sub" }, wf = { class: "d-words" }, Sf = {
  key: 1,
  class: "km-muted"
}, If = {
  key: 1,
  class: "km-muted"
}, Cf = {
  key: 2,
  class: "km-stack"
}, _f = { class: "km-group-head" }, $f = { class: "km-dim" }, xf = { class: "km-2col" }, Of = { class: "d-entry-name" }, Lf = { class: "d-entry-id" }, Af = {
  key: 0,
  class: "km-muted"
}, Ef = {
  key: 1,
  class: "d-vers"
}, zf = { class: "d-ver-tag" }, Tf = {
  key: 0,
  class: "km-dim"
}, Mf = {
  key: 1,
  class: "km-dim km-inline"
}, Pf = {
  key: 2,
  class: "km-dim"
}, Rf = /* @__PURE__ */ qe({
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
      detailUpdate: h,
      detailUninstall: g,
      detailInstall: S,
      closeDetail: $,
      versionMeta: I,
      detailTab: k,
      detailReadme: w,
      detailLoading: z,
      detailVersions: H,
      envVars: q,
      requirements: E,
      entryIcon: R,
      entryName: A,
      entryDesc: d,
      detailGroups: V
    } = t.page, p = K(() => t.page.selected.value);
    return (y, x) => {
      const me = Oe("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Dt({ "--accent": o(n) ? o(Fn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: x[0] || (x[0] = //@ts-ignore
          (...j) => o($) && o($)(...j))
        }, [
          v(o(C), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          x[4] || (x[4] = O(" Back to modules ", -1))
        ]),
        u("header", Qc, [
          u("div", ep, [
            v(o(C), {
              icon: o(n) ? o(cn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", tp, [
            u("div", np, [
              ve((a(), r("h2", op, [
                O(c(p.value.label), 1)
              ])), [
                [o(_e)]
              ]),
              u("span", ip, c(p.value.version || "—"), 1),
              o(Un)(o(n)) ? (a(), r("span", sp, "app")) : m("", !0),
              p.value.installed ? (a(), r("span", ap, "installed")) : m("", !0),
              o(s) ? (a(), r("span", lp, [
                v(o(C), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                x[5] || (x[5] = O("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", rp, "deprecated")) : m("", !0)
            ]),
            ve((a(), r("div", up, [
              O(c(p.value.component), 1)
            ])), [
              [o(_e)]
            ])
          ]),
          u("div", dp, [
            p.value.description ? (a(), r("p", cp, c(p.value.description), 1)) : m("", !0),
            u("div", pp, [
              p.value.installed ? (a(), r(X, { key: 0 }, [
                o(i) ? (a(), le(o(de), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: o(h)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[6] || (x[6] = O(" Update ", -1))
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
                    v(o(C), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[7] || (x[7] = O(" Update ", -1))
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
                    v(o(C), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[8] || (x[8] = O(" Uninstall ", -1))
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
                    v(o(C), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[9] || (x[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), le(o(de), {
                key: 1,
                size: "small",
                onClick: o(S)
              }, {
                default: ee(() => [
                  v(o(C), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  x[10] || (x[10] = O(" Install ", -1))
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
                v(o(C), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                x[11] || (x[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, fp)) : m("", !0),
              o(n)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Homepage",
                "aria-label": "Homepage"
              }, [
                v(o(C), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                x[12] || (x[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, mp)) : m("", !0)
            ])
          ])
        ]),
        u("div", bp, [
          u("aside", hp, [
            u("section", vp, [
              u("div", gp, [
                v(o(C), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[13] || (x[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                ve((a(), r("span", yp, [
                  O(c(o(Dn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(_e)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", kp, [
                v(o(C), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[14] || (x[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                ve((a(), r("span", wp, [
                  O(c(o(n).favorites_count), 1)
                ])), [
                  [o(_e)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", Sp, [
                v(o(C), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[15] || (x[15] = u("span", { class: "d-row-k" }, "License", -1)),
                ve((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  O(c(o(ko)(o(n).license)), 1)
                ], 8, Ip)), [
                  [o(_e)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", Cp, [
                v(o(C), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[16] || (x[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                ve((a(), r("span", _p, [
                  O(c(o(n).type), 1)
                ])), [
                  [o(_e)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", $p, [
                v(o(C), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[18] || (x[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                ve((a(), r("span", xp, [...x[17] || (x[17] = [
                  O("Private", -1)
                ])])), [
                  [o(_e)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", Op, [
                v(o(C), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[19] || (x[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                ve((a(), r("span", Lp, [
                  O(c(o(Vn)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(_e)]
                ])
              ])) : m("", !0),
              o(I)?.entry_count ? (a(), r("div", Ap, [
                v(o(C), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[20] || (x[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                ve((a(), r("span", Ep, [
                  O(c(o(I).entry_count), 1)
                ])), [
                  [o(_e)]
                ])
              ])) : m("", !0),
              o(I)?.size_bytes ? (a(), r("div", zp, [
                v(o(C), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[21] || (x[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                ve((a(), r("span", Tp, [
                  O(c(o(Wt)(o(I).size_bytes)), 1)
                ])), [
                  [o(_e)]
                ])
              ])) : m("", !0)
            ]),
            (o(n)?.keywords || []).length ? (a(), r("section", Mp, [
              x[22] || (x[22] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Pp, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o(I)?.dependencies || []).length ? (a(), r("section", Rp, [
              x[23] || (x[23] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Dp, [
                (a(!0), r(X, null, pe(o(I).dependencies, (j, ue) => (a(), r("div", {
                  key: ue,
                  class: "km-dep"
                }, [
                  u("span", Vp, c(j.org) + "/" + c(j.name), 1),
                  u("span", Bp, c(j.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o(I)?.lua_modules || []).length ? (a(), r("section", Fp, [
              x[24] || (x[24] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Up, c(o(I).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", Np, [
            u("div", Hp, [
              u("button", {
                class: ne(["d-tab", { active: o(k) === "readme" }]),
                disabled: !o(w) && !o(z),
                onClick: x[1] || (x[1] = (j) => k.value = "readme")
              }, "Readme", 10, jp),
              u("button", {
                class: ne(["d-tab", { active: o(k) === "overview" }]),
                onClick: x[2] || (x[2] = (j) => k.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: ne(["d-tab", { active: o(k) === "versions" }]),
                onClick: x[3] || (x[3] = (j) => k.value = "versions")
              }, [
                x[25] || (x[25] = O("Versions ", -1)),
                o(H).length ? (a(), r("span", Kp, c(o(H).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", qp, [
              o(z) ? (a(), r("div", Wp, [
                v(o(C), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                x[26] || (x[26] = O(" Loading… ", -1))
              ])) : o(k) === "readme" ? (a(), r(X, { key: 1 }, [
                o(w) ? (a(), r("article", Yp, [
                  v(me, { source: o(w) }, null, 8, ["source"])
                ])) : (a(), r("div", Gp, [
                  v(o(C), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  x[27] || (x[27] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(k) === "overview" ? (a(), r("div", Zp, [
                o(q).length ? (a(), r("section", Xp, [
                  u("div", Jp, [
                    v(o(C), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    x[28] || (x[28] = O(" Environment ", -1)),
                    u("span", Qp, c(o(q).length), 1)
                  ]),
                  x[29] || (x[29] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", ef, [
                    (a(!0), r(X, null, pe(o(q), (j) => (a(), r("div", {
                      key: j.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", tf, [
                        v(o(C), {
                          icon: o(R)(j, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", nf, [
                        u("span", of, c(o(A)(j)), 1),
                        o(d)(j) ? (a(), r("span", sf, c(o(d)(j)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(E).length || (o(I)?.requirements || []).length ? (a(), r("section", af, [
                  u("div", lf, [
                    v(o(C), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    x[30] || (x[30] = O(" Requires", -1))
                  ]),
                  x[31] || (x[31] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", rf, [
                    o(E).length ? (a(!0), r(X, { key: 0 }, pe(o(E), (j) => (a(), r("div", {
                      key: j.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", uf, [
                        v(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", df, [
                        u("span", cf, c(o(A)(j)), 1),
                        o(d)(j) ? (a(), r("span", pf, c(o(d)(j)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(X, { key: 1 }, pe(o(I).requirements, (j, ue) => (a(), r("div", {
                      key: ue,
                      class: "d-field d-field-req"
                    }, [
                      u("span", ff, [
                        v(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", mf, [
                        u("span", bf, c(j.name), 1),
                        j.description ? (a(), r("span", hf, c(j.description), 1)) : m("", !0),
                        j.default ? (a(), r("span", vf, "default: " + c(j.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", gf, [
                    v(o(C), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    x[32] || (x[32] = O(" Provides", -1))
                  ]),
                  p.value.installed ? o(V).length ? (a(), r("div", Cf, [
                    (a(!0), r(X, null, pe(o(V), (j) => (a(), r("div", {
                      key: j.key
                    }, [
                      u("div", _f, [
                        v(o(C), {
                          icon: j.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(j.label) + " ", 1),
                        u("span", $f, c(j.items.length), 1)
                      ]),
                      u("div", xf, [
                        (a(!0), r(X, null, pe(j.items, (ue) => (a(), r("div", {
                          key: ue.id,
                          class: "d-entry"
                        }, [
                          u("div", Of, c(ue.meta && ue.meta.title || o(A)(ue)), 1),
                          u("div", Lf, c(ue.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", If, "No registry entries.")) : (a(), r("div", yf, [
                    (o(I)?.entry_kinds || []).length ? (a(), r(X, { key: 0 }, [
                      u("p", kf, "Publishes " + c(o(I).entry_count || o(I).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", wf, c(o(I).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", Sf, [...x[33] || (x[33] = [
                      O("See the ", -1),
                      u("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(X, { key: 3 }, [
                o(H).length ? (a(), r("div", Ef, [
                  (a(!0), r(X, null, pe(o(H), (j) => (a(), r("div", {
                    key: j.version,
                    class: "d-ver-row"
                  }, [
                    u("span", zf, c(j.version), 1),
                    j.create_time ? (a(), r("span", Tf, c(o(Vn)(j.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    x[34] || (x[34] = u("span", { class: "km-grow" }, null, -1)),
                    j.download_count ? (a(), r("span", Mf, [
                      v(o(C), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(o(Dn)(j.download_count)), 1)
                    ])) : m("", !0),
                    j.size_bytes ? (a(), r("span", Pf, c(o(Wt)(j.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Af, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Tt = "The module is installed, but its setup did not finish.", Df = {
  MIGRATIONS_FAILED: "Installation failed while updating the database.",
  MIGRATION_SELECTION_STALE: "Installation failed because the database changed during the install.",
  BOOTLOADERS_FAILED: "Installation failed while the module was starting.",
  ROLLBACK_FAILED: "Installation failed and could not be undone completely.",
  PRE_APPLY_VALIDATION_FAILED: "The module did not pass the checks before installation.",
  REQUIREMENTS_MISSING: "The module needs settings before it can be installed.",
  CONFLICT: "The module conflicts with an installed module.",
  CONSUMER_USE_BROKEN: "An installed module does not work with this version.",
  INSTALL_PLAN_FAILED: "The install could not be planned.",
  INSTALL_PLAN_INVALID: "The install could not be planned.",
  INVENTORY_FAILED: "The installed modules could not be read.",
  UNAVAILABLE: "The installer did not answer in time.",
  TIMEOUT: "The installer did not answer in time.",
  KEEPER_UNAVAILABLE: "The installer did not answer in time.",
  INSTALLER_UNAVAILABLE: "The installer could not start.",
  INSTALL_INTERRUPTED: "The install stopped before this module finished.",
  RUN_INTERRUPTED: "The install stopped before this module finished.",
  INVALID_APPLIED_PLAN: Tt,
  INVALID_SETUP_DESCRIPTOR: Tt,
  SETUP_STATUS_FAILED: Tt,
  SETUP_STATUS_INVALID: Tt,
  SETUP_BUILD_STALLED: Tt,
  SETUP_APPLY_FAILED: Tt,
  SETUP_APPLY_UNCERTAIN: Tt
};
function Vf(e) {
  return e && Df[e] || "Installation failed.";
}
const Bf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Ff = { class: "km-first-boot-title" }, Uf = {
  key: 0,
  class: "km-first-boot-msg"
}, Nf = { class: "km-first-boot-list" }, Hf = { class: "km-first-boot-name kx-cut" }, jf = { class: "km-first-boot-state" }, Kf = {
  key: 0,
  class: "km-first-boot-reason"
}, qf = ["title"], Wf = {
  key: 1,
  class: "km-first-boot-msg"
}, Gf = {
  key: 2,
  class: "km-first-boot-msg"
}, Yf = {
  key: 3,
  class: "km-first-boot-msg"
}, Go = 3e3, Zf = /* @__PURE__ */ qe({
  __name: "FirstBootStatus",
  setup(e) {
    const t = yo(Nn), n = D(null);
    let s, i = !1, l = !1, f = Go;
    const b = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, h = {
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
        S.configured && S.status !== "completed" && !$ ? (l = !0, f = S.status === "failed" ? Math.min(3e4, f * 2) : Go, s = setTimeout(g, f)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(g, f), f = Math.min(3e4, f * 2);
      }
    }
    return kn(g), Bn(() => {
      i = !0, s && clearTimeout(s);
    }), (S, $) => n.value?.configured && n.value.status !== "completed" ? (a(), r("section", Bf, [
      u("p", Ff, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (a(), r("p", Uf, c(n.value.message), 1)) : m("", !0),
      u("ul", Nf, [
        (a(!0), r(X, null, pe(n.value.modules, (I) => (a(), r("li", {
          key: I.component,
          class: "km-first-boot-item"
        }, [
          v(o(C), {
            icon: b[I.status],
            class: ne(["km-i", I.status === "installing" && "spin", `km-first-boot-${I.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          ve((a(), r("span", Hf, [
            O(c(I.component), 1)
          ])), [
            [o(_e)]
          ]),
          u("span", jf, c(h[I.status]), 1),
          I.status === "failed" ? (a(), r("span", Kf, c(o(Vf)(I.code)), 1)) : m("", !0),
          I.message ? (a(), r("span", {
            key: 1,
            class: "km-first-boot-detail kx-cut",
            title: I.message
          }, c(I.message), 9, qf)) : m("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (a(), r("p", Wf, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (a(), r("p", Gf, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (a(), r("p", Yf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), Xf = { class: "km-hub-auth-panel" }, Jf = { class: "km-hub-auth-row" }, Qf = {
  key: 0,
  class: "km-hub-auth-meta"
}, em = {
  key: 1,
  class: "km-hub-auth-meta"
}, tm = {
  key: 2,
  class: "km-hub-auth-orgs"
}, nm = { class: "km-hub-auth-org-name" }, om = {
  key: 0,
  class: "km-hub-auth-org-role"
}, im = { class: "km-hub-auth-hint" }, sm = ["href"], am = { class: "km-hub-auth-actions" }, lm = /* @__PURE__ */ qe({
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
      hubTokenStored: h,
      hubTokenExpired: g,
      hubExpiry: S,
      saveHubToken: $,
      clearHubToken: I
    } = t.page;
    return (k, w) => (a(), r("div", Xf, [
      w[5] || (w[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: ne(["km-hub-auth-active", o(g) && "is-expired"])
      }, [
        u("div", Jf, [
          v(o(C), {
            icon: o(g) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: ne(["km-i-sm", o(g) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            O(c(o(g) ? "Token expired" : "Token active"), 1),
            o(b) ? (a(), r(X, { key: 0 }, [
              w[2] || (w[2] = O(" — ", -1)),
              u("strong", null, c(o(b)), 1)
            ], 64)) : m("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", Qf, c(o(s).registry), 1)) : m("", !0),
        o(S) ? (a(), r("div", em, "Expires " + c(o(S)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", tm, [
          w[3] || (w[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(X, null, pe(o(f), (z) => (a(), r("div", {
            key: z.id || z.name,
            class: "km-hub-auth-org"
          }, [
            v(o(C), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", nm, c(z.display_name || z.name), 1),
            z.role ? (a(), r("span", om, c(z.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", im, [
        O(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(X, { key: 0 }, [
          O("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, sm)
      ]),
      ve(u("input", {
        "onUpdate:modelValue": w[0] || (w[0] = (z) => ht(i) ? i.value = z : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: w[1] || (w[1] = Zi(
          //@ts-ignore
          (...z) => o($) && o($)(...z),
          ["enter"]
        ))
      }, null, 544), [
        [ii, o(i)]
      ]),
      u("div", am, [
        v(o(de), {
          size: "small",
          disabled: o(l),
          onClick: o($)
        }, {
          default: ee(() => [
            v(o(C), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: ne(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            O(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), le(o(de), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o(I)
        }, {
          default: ee(() => [
            v(o(C), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            w[4] || (w[4] = O(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), rm = { class: "km" }, um = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, dm = {
  key: 2,
  class: "km-denied"
}, cm = { class: "km-denied-box" }, pm = {
  key: 3,
  class: "km-scroll"
}, fm = {
  key: 1,
  class: "km-list"
}, mm = { class: "km-controls km-sec-bar-toolbar" }, bm = { class: "km-actions" }, hm = { class: "km-actions-note" }, vm = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, gm = { key: 0 }, ym = {
  key: 1,
  class: "km-msg km-msg-err"
}, km = {
  key: 2,
  class: "km-msg km-msg-warn"
}, wm = {
  key: 3,
  class: "km-msg km-msg-err"
}, Sm = {
  key: 4,
  class: "km-loading km-center"
}, Im = { key: 0 }, Cm = { class: "hub-section-head" }, _m = { class: "mod-grid" }, $m = { class: "mod-list" }, xm = { class: "hub-section-head" }, Om = { class: "hub-section-title" }, Lm = { class: "hub-section-sub" }, Am = { class: "mod-grid" }, Em = { class: "mod-list" }, zm = {
  key: 0,
  class: "km-installed"
}, Tm = ["aria-expanded"], Mm = { class: "km-sub kx-cut" }, Pm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Rm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Dm = {
  key: 1,
  class: "inst-toolbar"
}, Vm = {
  key: 2,
  class: "inst-grid"
}, Bm = { class: "inst-list" }, Fm = ["onClick"], Um = { class: "inst-icon" }, Nm = { class: "inst-main" }, Hm = { class: "inst-head" }, jm = { class: "inst-name kx-cut" }, Km = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, qm = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Wm = ["title"], Gm = { class: "inst-id kx-cut" }, Ym = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, Zm = { class: "hub-tag kx-tag-sm inst-ver" }, Xm = { class: "inst-migs" }, Jm = { class: "inst-actions" }, Qm = ["disabled", "aria-label", "onClick"], eb = ["disabled", "aria-label", "onClick"], tb = ["title", "aria-label"], nb = ["aria-label", "onClick"], ob = ["title", "aria-label"], ib = { class: "km-modal-body" }, sb = { class: "km-uninstall-target" }, ab = { class: "km-mono" }, lb = { class: "km-dim" }, rb = {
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
}, Sb = { class: "km-mono" }, Ib = { class: "km-dim" }, Cb = {
  key: 4,
  class: "km-ledger"
}, _b = { class: "km-ledger-step" }, $b = { class: "km-grow" }, xb = { class: "km-chip" }, Ob = {
  key: 0,
  class: "km-ledger-msg"
}, Lb = {
  key: 5,
  class: "km-running"
}, Ab = { class: "km-grow km-running-label" }, Eb = { class: "km-dim" }, zb = 168, Tb = /* @__PURE__ */ qe({
  __name: "modules",
  setup(e) {
    const t = rr(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: b,
      hubError: h,
      hubTokenExpired: g,
      hubTokenActionLabel: S,
      showTokenPanel: $,
      selected: I,
      openDetail: k,
      installed: w,
      installedFilter: z,
      installedKindFilter: H,
      installedTotal: q,
      updateScanLoading: E,
      updateAllRunning: R,
      updateAllError: A,
      availableUpdates: d,
      installedLoading: V,
      installedError: p,
      installedOpen: y,
      catalog: x,
      catalogLoading: me,
      catalogError: j,
      catalogInstalledTotal: ue,
      visibleCatalogInstalled: G,
      browseFilter: U,
      sortBy: se,
      availableItems: T,
      featured: F,
      sortedItems: J,
      visibleInstalled: Z,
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
      installedMigrationSummary: Ye,
      updateInfoForDep: He,
      updateStatusLabel: mt,
      updateStatusIcon: lt,
      updateStatusBusy: Ze,
      scanInstalledUpdates: bt,
      updateInstalledDependency: De,
      updateAllAvailable: yt,
      refreshAll: kt,
      installTarget: Ae,
      closeInstallDialog: wt,
      onInstallChanged: _,
      openUpdateDialog: P,
      uninstallDialogOpen: B,
      uninstallDep: Q,
      uninstallPolicy: oe,
      uninstallRunning: re,
      uninstallPreviewLoading: fe,
      uninstallPreview: Se,
      uninstallExecution: je,
      uninstallCode: Ve,
      uninstallError: Xe,
      uninstallRequiredBy: Je,
      uninstallBlockedReason: Ee,
      uninstallActionBlockedReason: ke,
      uninstallPhase: rt,
      uninstallElapsedSec: ut,
      openUninstallDialog: Ie,
      previewUninstall: Fe,
      executionStepLabel: Qe,
      runUninstall: Xt
    } = t, St = K(() => R.value || d.value.length > 0);
    function It(Ce) {
      const N = He(Ce);
      return !!(N && N.status !== "current");
    }
    const Ct = D(null), et = D(null), Vt = K(() => [
      { label: "Refresh", action: () => {
        kt();
      }, disabled: V.value || me.value },
      ...St.value ? [{ label: "Scan updates again", action: () => {
        bt();
      }, disabled: E.value || R.value || V.value }] : [],
      { label: S.value, action: $t }
    ]);
    function _t() {
      const Ce = Ct.value?.getBoundingClientRect();
      Ce && (et.value = { x: Ce.right - zb, y: Ce.bottom + 4 });
    }
    function $t() {
      $.value = !0;
    }
    return (Ce, N) => (a(), r("div", rm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: ne(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", um, [
        v(o(C), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        N[10] || (N[10] = O(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", dm, [
        u("div", cm, [
          v(o(C), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          N[11] || (N[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          N[12] || (N[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", pm, [
        o(I) ? (a(), le(Rf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", fm, [
          v(Zf),
          u("section", null, [
            u("div", mm, [
              v(Vo, {
                modelValue: o(U),
                "onUpdate:modelValue": N[0] || (N[0] = (L) => ht(U) ? U.value = L : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(On), {
                modelValue: o(se),
                "onUpdate:modelValue": N[1] || (N[1] = (L) => ht(se) ? se.value = L : null),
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
              u("div", bm, [
                u("span", hm, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(q)} installed`), 1),
                St.value ? (a(), le(o(de), {
                  key: 0,
                  size: "small",
                  disabled: o(R) || o(E),
                  onClick: o(yt)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: o(R) ? "tabler:loader-2" : "tabler:download",
                      class: ne(["km-i", o(R) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    N[13] || (N[13] = O(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), le(o(de), {
                  key: 1,
                  size: "small",
                  disabled: o(E) || o(V) || o(q) === 0,
                  onClick: o(bt)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: o(E) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ne(["km-i", o(E) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    N[14] || (N[14] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: Ct,
                  class: "km-more"
                }, [
                  v(o(de), {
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
                      v(o(C), {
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
            o(A) ? (a(), r("div", vm, [
              O(c(o(A).message) + " ", 1),
              o(A).code ? (a(), r("code", gm, "(" + c(o(A).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            o(h) ? (a(), r("div", ym, c(o(h)), 1)) : m("", !0),
            !o(b) && o(g) ? (a(), r("div", km, [
              N[16] || (N[16] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(de), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: $t
              }, {
                default: ee(() => [...N[15] || (N[15] = [
                  O("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(j) ? (a(), r("div", wm, c(o(j)), 1)) : m("", !0),
            o(me) || o(V) ? (a(), r("div", Sm, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              N[17] || (N[17] = O(" Loading modules… ", -1))
            ])) : o(T).length > 0 ? (a(), r(X, { key: 5 }, [
              o(F).length ? (a(), r("div", Im, [
                u("div", Cm, [
                  v(o(C), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  N[18] || (N[18] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  N[19] || (N[19] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", _m, [
                  u("div", $m, [
                    (a(!0), r(X, null, pe(o(F), (L) => (a(), le(Wo, {
                      key: o(Rn)(L),
                      class: "feat-card",
                      module: L,
                      onOpen: ($e) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              u("div", null, [
                u("div", xm, [
                  v(o(C), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Om, c(o(F).length ? "All modules" : "Available"), 1),
                  u("span", Lm, c(o(T).length) + " available", 1)
                ]),
                u("div", Am, [
                  u("div", Em, [
                    (a(!0), r(X, null, pe(o(J), (L) => (a(), le(Wo, {
                      key: o(Rn)(L),
                      class: "mod-card",
                      module: L,
                      onOpen: ($e) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !o(j) && o(x).length === 0 ? (a(), le(xn, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(b) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(b) ? void 0 : "Set Hub token",
              onCta: $t
            }, null, 8, ["title", "hint", "cta"])) : !o(j) && o(U) ? (a(), le(xn, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(j) ? m("", !0) : (a(), le(xn, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(w).length > 0 || o(p) ? (a(), r("section", zm, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": o(y),
              onClick: N[2] || (N[2] = (L) => y.value = !o(y))
            }, [
              v(o(C), {
                icon: o(y) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              N[20] || (N[20] = u("span", { class: "km-h2" }, "Installed", -1)),
              ve((a(), r("span", Mm, [
                O(c(o(Z).length), 1),
                o(Z).length !== o(q) ? (a(), r(X, { key: 0 }, [
                  O(" of " + c(o(q)), 1)
                ], 64)) : m("", !0),
                O(" module" + c(o(Z).length === 1 ? "" : "s"), 1),
                o(ue) > 0 && o(ue) !== o(q) ? (a(), r(X, { key: 1 }, [
                  O(", " + c(o(G)) + " of " + c(o(ue)) + " from the Hub catalog", 1)
                ], 64)) : m("", !0)
              ])), [
                [o(_e)]
              ]),
              o(d).length ? (a(), r("span", Pm, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Tm),
            o(y) ? (a(), r(X, { key: 0 }, [
              o(p) ? (a(), r("div", Rm, c(o(p)), 1)) : m("", !0),
              o(w).length > 0 ? (a(), r("div", Dm, [
                v(Vo, {
                  modelValue: o(z),
                  "onUpdate:modelValue": N[3] || (N[3] = (L) => ht(z) ? z.value = L : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(On), {
                  modelValue: o(H),
                  "onUpdate:modelValue": N[4] || (N[4] = (L) => ht(H) ? H.value = L : null),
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
              o(Z).length > 0 ? (a(), r("div", Vm, [
                u("div", Bm, [
                  (a(!0), r(X, null, pe(o(Z), (L) => (a(), r("button", {
                    key: L.id,
                    class: ne(["inst-row", It(L) && "has-update"]),
                    style: Dt({ "--accent": o(ae)(L) }),
                    onClick: ($e) => o(k)(L)
                  }, [
                    u("span", Um, [
                      v(o(C), {
                        icon: o(he)(L),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Nm, [
                      u("span", Hm, [
                        ve((a(), r("span", jm, [
                          O(c(L.component), 1)
                        ])), [
                          [o(_e)]
                        ]),
                        o(Un)(o(te)(L.component)) ? (a(), r("span", Km, "app")) : m("", !0),
                        u("span", {
                          class: ne(["hub-tag kx-tag-sm", o(ge)(L) && "inst-common badge-installed"])
                        }, c(o(Ge)(L)), 3),
                        o(Re)(L) ? (a(), r("span", qm, [
                          v(o(C), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          N[21] || (N[21] = O("private", -1))
                        ])) : m("", !0),
                        L.source ? (a(), r("span", {
                          key: 2,
                          class: ne(["hub-tag kx-tag-sm", L.source === "hub" && "inst-common"])
                        }, c(L.source), 3)) : m("", !0),
                        It(L) ? (a(), r("span", {
                          key: 3,
                          class: ne(["hub-tag kx-tag-sm inst-update", o(He)(L)?.status]),
                          title: o(He)(L)?.message || ""
                        }, [
                          v(o(C), {
                            icon: o(lt)(L),
                            class: ne(o(Ze)(L) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          O(c(o(mt)(L)), 1)
                        ], 10, Wm)) : m("", !0)
                      ]),
                      ve((a(), r("span", Gm, [
                        O(c(L.id), 1),
                        o(ct)(L) ? (a(), r(X, { key: 0 }, [
                          O(" · " + c(o(ct)(L)), 1)
                        ], 64)) : m("", !0)
                      ])), [
                        [o(_e)]
                      ]),
                      o(He)(L)?.message ? ve((a(), r("span", Ym, [
                        O(c(o(He)(L)?.message), 1)
                      ])), [
                        [o(_e)]
                      ]) : m("", !0)
                    ]),
                    u("span", Zm, c(o(it)(L)), 1),
                    u("span", Xm, c(o(Ye)(L)), 1),
                    u("div", Jm, [
                      o(He)(L)?.status === "available" || o(Ze)(L) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Ze)(L) || o(R),
                        "aria-label": `Update ${L.component}`,
                        onClick: Pt(($e) => o(De)(L), ["stop"])
                      }, [
                        v(o(C), {
                          icon: o(lt)(L),
                          class: ne(["km-i", o(Ze)(L) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, Qm)) : o(pt)(L) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(R),
                        "aria-label": `Open update planner for ${L.component}`,
                        onClick: Pt(($e) => o(P)(L), ["stop"])
                      }, [
                        v(o(C), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, eb)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(Le)(L),
                        "aria-label": `Cannot update ${L.component}: ${o(Le)(L)}`
                      }, [
                        v(o(C), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, tb)),
                      o(gt)(L) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${L.component}`,
                        onClick: Pt(($e) => o(Ie)(L), ["stop"])
                      }, [
                        v(o(C), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, nb)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(ft)(L),
                        "aria-label": `Cannot uninstall ${L.component}: ${o(ft)(L)}`
                      }, [
                        v(o(C), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, ob))
                    ]),
                    v(o(C), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, Fm))), 128))
                ])
              ])) : o(w).length > 0 ? (a(), le(xn, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      et.value ? (a(), le(Bl, {
        key: 4,
        x: et.value.x,
        y: et.value.y,
        items: Vt.value,
        onClose: N[5] || (N[5] = (L) => et.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      v(Si, {
        open: o($),
        "onUpdate:open": N[6] || (N[6] = (L) => ht($) ? $.value = L : null),
        anchor: Ct.value,
        align: "right",
        width: 300
      }, {
        default: ee(() => [
          v(lm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(Ae) ? (a(), le(Vc, {
        key: 5,
        open: !0,
        mode: o(Ae).mode,
        component: o(Ae).component,
        version: o(Ae).version,
        "current-id": o(Ae).currentId,
        "catalog-item": o(Ae).catalogItem,
        "installed-dep": o(Ae).installedDep,
        onClose: o(wt),
        onChanged: o(_)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      v(o(ci), {
        visible: o(B),
        "onUpdate:visible": N[9] || (N[9] = (L) => ht(B) ? B.value = L : null),
        modal: "",
        closable: !o(re),
        "dismissable-mask": !o(re),
        "close-on-escape": !o(re),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...N[22] || (N[22] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          v(o(de), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(re),
            onClick: N[8] || (N[8] = (L) => B.value = !1)
          }, {
            default: ee(() => [...N[35] || (N[35] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(de), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(re) || o(fe),
            onClick: o(Fe)
          }, {
            default: ee(() => [
              v(o(C), {
                icon: o(fe) ? "tabler:loader-2" : "tabler:eye",
                class: ne(["km-i", o(fe) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              N[36] || (N[36] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(de), {
            size: "small",
            severity: "danger",
            disabled: !!o(ke),
            title: o(ke) || void 0,
            onClick: o(Xt)
          }, {
            default: ee(() => [
              v(o(C), {
                icon: o(re) ? "tabler:loader-2" : "tabler:trash",
                class: ne(["km-i", o(re) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              N[37] || (N[37] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          u("div", ib, [
            u("p", sb, [
              N[23] || (N[23] = O(" Uninstall ", -1)),
              u("code", ab, c(o(Q)?.component), 1),
              u("span", lb, "(" + c(o(Q)?.id) + ")", 1)
            ]),
            u("div", null, [
              N[24] || (N[24] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(On), {
                modelValue: o(oe),
                "onUpdate:modelValue": N[7] || (N[7] = (L) => ht(oe) ? oe.value = L : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              N[25] || (N[25] = u("p", { class: "km-req-desc" }, [
                O("Default "),
                u("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(Xe) ? (a(), r("div", rb, [
              o(Ve) ? (a(), r("span", ub, c(o(Ve)), 1)) : m("", !0),
              O(c(o(Xe)) + " ", 1),
              o(Je).length ? (a(), r("div", db, "required by: " + c(o(Je).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(Ee) ? (a(), r("div", cb, [
              N[26] || (N[26] = u("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(o(Ee)), 1)
            ])) : m("", !0),
            o(fe) ? (a(), r("div", pb, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              N[27] || (N[27] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Se) ? (a(), r("div", fb, [
              o(Se).warnings?.length ? (a(), r("div", mb, [
                (a(!0), r(X, null, pe(o(Se).warnings, (L) => (a(), r("div", { key: L }, c(L), 1))), 128))
              ])) : m("", !0),
              o(Se).removed?.length ? (a(), r("div", bb, [
                N[29] || (N[29] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(X, null, pe(o(Se).removed, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", hb, c(L.name || L.component), 1),
                  N[28] || (N[28] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", vb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept?.length ? (a(), r("div", gb, [
                N[31] || (N[31] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(X, null, pe(o(Se).kept, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", yb, c(L.name || L.component), 1),
                  N[30] || (N[30] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", kb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept_under_uncertainty?.length ? (a(), r("div", wb, [
                N[33] || (N[33] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(X, null, pe(o(Se).kept_under_uncertainty, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Sb, c(L.name || L.component), 1),
                  N[32] || (N[32] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Ib, c(L.reason || L.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(je).length ? (a(), r("div", Cb, [
              N[34] || (N[34] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(X, null, pe(o(je), (L, $e) => (a(), r("div", {
                key: `${L.step}-${$e}`,
                class: ne(["km-ledger-row", L.status === "failed" || L.status === "rollback_failed" ? "km-ledger-bad" : L.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", _b, c($e + 1), 1),
                u("span", $b, c(o(Qe)(L)), 1),
                u("span", xb, c(L.status), 1),
                L.message ? (a(), r("span", Ob, c(L.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(re) ? (a(), r("div", Lb, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Ab, c(o(rt)), 1),
              u("span", Eb, c(o(ut)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Bb = {
  rootComponent: Tb,
  plugins: [qi]
};
export {
  Bb as mountConfig
};
//# sourceMappingURL=lazy-mount-COltazlj.js.map
