import { s as Ct, B as ft, a as Qo, b as Yt, c as Qt, f as lt, R as go, L as ei, d as Te, v as Gt, e as Ei, U as zi, I as $o, g as Ti, r as ti, h as Mi, i as ni, j as oi, C as Pi, k as Ri, S as ii, _ as Di, x as Xt, m as Vi, z as si, n as Rn, o as sn, T as an, F as Bi, M as xo, p as Fi, q as Ui, Y as Ni, t as Hi, u as ji, D as Ki, O as qi, $ as Wi, J as Gi, w as Wt, y as Yi, P as Zi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as Y, createElementVNode as u, renderSlot as ue, createTextVNode as $, toDisplayString as c, resolveComponent as Le, resolveDirective as yo, withDirectives as he, createBlock as ae, resolveDynamicComponent as cn, withCtx as ee, createCommentVNode as m, normalizeClass as oe, computed as j, createVNode as v, Transition as ai, Fragment as X, renderList as de, normalizeProps as Xi, createSlots as li, withModifiers as Pt, defineComponent as qe, unref as o, ref as D, watch as Fe, nextTick as Rt, onMounted as Sn, onBeforeUnmount as Hn, normalizeStyle as Dt, onUnmounted as ko, useId as Ji, vModelText as ri, vShow as ln, vModelCheckbox as Qi, withKeys as es, isRef as It } from "vue";
import { Icon as C } from "@iconify/vue";
import { s as ts, m as Dn, r as rt, a as wo, b as pn, c as Vn, K as ut, e as Me, d as oo, f as ns, p as Bn, g as Jt, i as Fn, h as Oo, j as Lo, k as os, l as Ao, n as Eo, o as dn, q as is, t as ss, u as as, v as ls, w as ui, x as fn, y as jn, z as So, A as rs, B as En, C as be, D as us, E as ds, F as cs, G as ps, H as fs, I as Kn, J as Un, L as Io, M as Zt } from "./requiredSetup-CHZuoZZF.js";
import { api as qn, loadByTagName as di, host as ci, on as ms } from "@wippy-fe/proxy";
var Wn = {
  name: "SpinnerIcon",
  extends: Ct
};
function bs(e) {
  return ys(e) || gs(e) || vs(e) || hs();
}
function hs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vs(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function gs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ys(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ks(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), bs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Wn.render = ks;
var ws = `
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
`, Ss = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Yt(n.value) && String(n.value).length === 1,
      "p-badge-dot": Qo(n.value) && !s.$slots.default,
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
}, Is = ft.extend({
  name: "badge",
  style: ws,
  classes: Ss
}), Cs = {
  name: "BaseBadge",
  extends: Qt,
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
  style: Is,
  provide: function() {
    return {
      $pcBadge: this,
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
function zo(e, t, n) {
  return (t = _s(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function _s(e) {
  var t = $s(e, "string");
  return mn(t) == "symbol" ? t : t + "";
}
function $s(e, t) {
  if (mn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (mn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pi = {
  name: "Badge",
  extends: Cs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return lt(zo(zo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, xs = ["data-p"];
function Os(e, t, n, s, i, l) {
  return a(), r("span", Y({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [ue(e.$slots, "default", {}, function() {
    return [$(c(e.value), 1)];
  })], 16, xs);
}
pi.render = Os;
var Ls = `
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
function bn(e) {
  "@babel/helpers - typeof";
  return bn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, bn(e);
}
function at(e, t, n) {
  return (t = As(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function As(e) {
  var t = Es(e, "string");
  return bn(t) == "symbol" ? t : t + "";
}
function Es(e, t) {
  if (bn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (bn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var zs = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", at(at(at(at(at(at(at(at(at({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", at({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Ts = ft.extend({
  name: "button",
  style: Ls,
  classes: zs
}), Ms = {
  name: "BaseButton",
  extends: Qt,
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
  style: Ts,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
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
function Be(e, t, n) {
  return (t = Ps(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ps(e) {
  var t = Rs(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function Rs(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var re = {
  name: "Button",
  extends: Ms,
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
      return Qo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return lt(Be(Be(Be(Be(Be(Be(Be(Be(Be(Be({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return lt(Be(Be({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return lt(Be(Be({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Wn,
    Badge: pi
  },
  directives: {
    ripple: go
  }
}, Ds = ["data-p"], Vs = ["data-p"];
function Bs(e, t, n, s, i, l) {
  var f = Le("SpinnerIcon"), b = Le("Badge"), h = yo("ripple");
  return e.asChild ? ue(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : he((a(), ae(cn(e.as), Y({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [ue(e.$slots, "default", {}, function() {
        return [e.loading ? ue(e.$slots, "loadingicon", Y({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", Y({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), ae(f, Y({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ue(e.$slots, "icon", Y({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", Y({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Ds)) : m("", !0)];
        }), e.label ? (a(), r("span", Y({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Vs)) : m("", !0), e.badge ? (a(), ae(b, {
          key: 3,
          value: e.badge,
          class: oe(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[h]]);
}
re.render = Bs;
var Co = {
  name: "TimesIcon",
  extends: Ct
};
function Fs(e) {
  return js(e) || Hs(e) || Ns(e) || Us();
}
function Us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ns(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function Hs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function js(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ks(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Fs(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Co.render = Ks;
var fi = {
  name: "WindowMaximizeIcon",
  extends: Ct
};
function qs(e) {
  return Zs(e) || Ys(e) || Gs(e) || Ws();
}
function Ws() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gs(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function Ys(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Zs(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Xs(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), qs(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
fi.render = Xs;
var mi = {
  name: "WindowMinimizeIcon",
  extends: Ct
};
function Js(e) {
  return na(e) || ta(e) || ea(e) || Qs();
}
function Qs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ea(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function ta(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function na(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function oa(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Js(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mi.render = oa;
var ia = ft.extend({
  name: "focustrap-directive"
}), sa = Ei.extend({
  style: ia
});
function vn(e) {
  "@babel/helpers - typeof";
  return vn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vn(e);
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
function Mo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? To(Object(n), !0).forEach(function(s) {
      aa(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : To(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function aa(e, t, n) {
  return (t = la(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function la(e) {
  var t = ra(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function ra(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ua = sa.extend("focustrap", {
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
            var g = function(x) {
              var I = $o(x) ? $o(x, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? x : Gt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Gt(x);
              return Yt(I) ? I : x.nextSibling && g(x.nextSibling);
            };
            Te(g(h.nextSibling));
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
        value: Mo(Mo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, h = s.autoFocus, g = h === void 0 ? !1 : h, S = Gt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      g && !S && (S = Gt(t, this.getComputedSelector(b))), Te(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Gt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Te(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? ei(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Te(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, h = b === void 0 ? "" : b, g = i.lastFocusableSelector, S = g === void 0 ? "" : g, x = function(T) {
        return zi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: T?.bind(s)
        });
      }, I = x(this.onFirstHiddenElementFocus), k = x(this.onLastHiddenElementFocus);
      I.$_pfocustrap_lasthiddenfocusableelement = k, I.$_pfocustrap_focusableselector = h, I.setAttribute("data-pc-section", "firstfocusableelement"), k.$_pfocustrap_firsthiddenfocusableelement = I, k.$_pfocustrap_focusableselector = S, k.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(I), t.append(k);
    }
  }
});
function Po() {
  Mi({
    variableName: ti("scrollbar.width").name
  });
}
function Ro() {
  Ti({
    variableName: ti("scrollbar.width").name
  });
}
var da = `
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
`, ca = {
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
}, pa = {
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
}, fa = ft.extend({
  name: "dialog",
  style: da,
  classes: pa,
  inlineStyles: ca
}), ma = {
  name: "BaseDialog",
  extends: Qt,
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
  style: fa,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, bi = {
  name: "Dialog",
  extends: ma,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Xt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Xt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Vi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Te(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Xt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Po() : Ro());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Po();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ro();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Di(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && ii(document.body, {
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
          var s = oi(t.container), i = Pi(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), h = b.left + l, g = b.top + f, S = Ri(), x = getComputedStyle(t.container), I = parseFloat(x.marginLeft), k = parseFloat(x.marginTop);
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
      return lt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: go,
    focustrap: ua
  },
  components: {
    Button: re,
    Portal: ni,
    WindowMinimizeIcon: mi,
    WindowMaximizeIcon: fi,
    TimesIcon: Co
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
function Do(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Vo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Do(Object(n), !0).forEach(function(s) {
      ba(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Do(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ba(e, t, n) {
  return (t = ha(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ha(e) {
  var t = va(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function va(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ga = ["data-p"], ya = ["aria-labelledby", "aria-modal", "data-p"], ka = ["id"], wa = ["data-p"];
function Sa(e, t, n, s, i, l) {
  var f = Le("Button"), b = Le("Portal"), h = yo("focustrap");
  return a(), ae(b, {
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
      }, e.ptm("mask")), [v(ai, Y({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? he((a(), r("div", Y({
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
          }, e.ptm("header")), [ue(e.$slots, "header", {
            class: oe(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", Y({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ka)) : m("", !0)];
          }), u("div", Y({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ue(e.$slots, "maximizebutton", {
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
                return [ue(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), ae(cn(l.maximizeIconComponent), Y({
                    class: [g.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? ue(e.$slots, "closebutton", {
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
                return [ue(e.$slots, "closeicon", {}, function() {
                  return [(a(), ae(cn(e.closeIcon ? "span" : "TimesIcon"), Y({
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
          }, Vo(Vo({}, e.contentProps), e.ptm("content"))), [ue(e.$slots, "default")], 16, wa), e.footer || e.$slots.footer ? (a(), r("div", Y({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ue(e.$slots, "footer", {}, function() {
            return [$(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, ya)), [[h, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ga)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
bi.render = Sa;
var hi = {
  name: "BlankIcon",
  extends: Ct
};
function Ia(e) {
  return xa(e) || $a(e) || _a(e) || Ca();
}
function Ca() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _a(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function $a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xa(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Oa(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ia(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
hi.render = Oa;
var vi = {
  name: "CheckIcon",
  extends: Ct
};
function La(e) {
  return Ta(e) || za(e) || Ea(e) || Aa();
}
function Aa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ea(e, t) {
  if (e) {
    if (typeof e == "string") return uo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? uo(e, t) : void 0;
  }
}
function za(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ta(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ma(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), La(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
vi.render = Ma;
var gi = {
  name: "ChevronDownIcon",
  extends: Ct
};
function Pa(e) {
  return Ba(e) || Va(e) || Da(e) || Ra();
}
function Ra() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Da(e, t) {
  if (e) {
    if (typeof e == "string") return co(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? co(e, t) : void 0;
  }
}
function Va(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ba(e) {
  if (Array.isArray(e)) return co(e);
}
function co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Fa(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Pa(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
gi.render = Fa;
var yi = {
  name: "SearchIcon",
  extends: Ct
};
function Ua(e) {
  return Ka(e) || ja(e) || Ha(e) || Na();
}
function Na() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ha(e, t) {
  if (e) {
    if (typeof e == "string") return po(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? po(e, t) : void 0;
  }
}
function ja(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ka(e) {
  if (Array.isArray(e)) return po(e);
}
function po(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function qa(e, t, n, s, i, l) {
  return a(), r("svg", Y({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ua(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
yi.render = qa;
var Wa = `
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
`, Ga = {
  root: "p-iconfield"
}, Ya = ft.extend({
  name: "iconfield",
  style: Wa,
  classes: Ga
}), Za = {
  name: "BaseIconField",
  extends: Qt,
  style: Ya,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ki = {
  name: "IconField",
  extends: Za,
  inheritAttrs: !1
};
function Xa(e, t, n, s, i, l) {
  return a(), r("div", Y({
    class: e.cx("root")
  }, e.ptmi("root")), [ue(e.$slots, "default")], 16);
}
ki.render = Xa;
var Ja = {
  root: "p-inputicon"
}, Qa = ft.extend({
  name: "inputicon",
  classes: Ja
}), el = {
  name: "BaseInputIcon",
  extends: Qt,
  style: Qa,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, wi = {
  name: "InputIcon",
  extends: el,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function tl(e, t, n, s, i, l) {
  return a(), r("span", Y({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ue(e.$slots, "default")], 16);
}
wi.render = tl;
var Si = {
  name: "BaseInput",
  extends: ts,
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
}, nl = `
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
`, ol = {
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
}, il = ft.extend({
  name: "inputtext",
  style: nl,
  classes: ol
}), sl = {
  name: "BaseInputText",
  extends: Si,
  style: il,
  provide: function() {
    return {
      $pcInputText: this,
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
function al(e, t, n) {
  return (t = ll(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ll(e) {
  var t = rl(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function rl(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ii = {
  name: "InputText",
  extends: sl,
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
      return lt(al({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, ul = ["value", "name", "disabled", "aria-invalid", "data-p"];
function dl(e, t, n, s, i, l) {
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
  }, l.attrs), null, 16, ul);
}
Ii.render = dl;
var cl = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, pl = `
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
`, Bo = ft.extend({
  name: "virtualscroller",
  css: pl,
  style: cl
}), fl = {
  name: "BaseVirtualScroller",
  extends: Qt,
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
  style: Bo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Bo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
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
function Fo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function rn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fo(Object(n), !0).forEach(function(s) {
      Ci(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ci(e, t, n) {
  return (t = ml(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ml(e) {
  var t = bl(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function bl(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var _i = {
  name: "VirtualScroller",
  extends: fl,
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
      Rn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = sn(this.element), this.defaultHeight = an(this.element), this.defaultContentWidth = sn(this.content), this.defaultContentHeight = an(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, h = this.element, g = h.scrollTop, S = g === void 0 ? 0 : g, x = h.scrollLeft, I = x === void 0 ? 0 : x, k = this.calculateNumItems(), w = k.numToleratedItems, T = this.getContentPosition(), H = this.itemSize, q = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 ? arguments[1] : void 0;
          return y <= O ? 0 : y;
        }, E = function(y, O, pe) {
          return y * O + pe;
        }, P = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: y,
            top: O,
            behavior: s
          });
        }, A = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, F = !1;
        i ? (A = {
          rows: q(t[0], w[0]),
          cols: q(t[1], w[1])
        }, P(E(A.cols, H[1], T.left), E(A.rows, H[0], T.top)), F = this.lastScrollPos.top !== S || this.lastScrollPos.left !== I, d = A.rows !== b.rows || A.cols !== b.cols) : (A = q(t, w), l ? P(E(A, H, T.left), S) : P(I, E(A, H, T.top)), F = this.lastScrollPos !== (l ? I : S), d = A !== b), this.isRangeChanged = d, F && (this.first = A);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(H) {
          return H > -1;
        }) : t > -1;
        if (b) {
          var h = this.getRenderedRange(), g = h.first, S = h.viewport, x = function() {
            var q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: q,
              top: E,
              behavior: i
            });
          }, I = n === "to-start", k = n === "to-end";
          if (I) {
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
              var T = (S.first + 1) * this.itemSize;
              f ? x(T, 0) : x(0, T);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(x, I) {
        return Math.floor(x / (I || x));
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
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(S, x, I) {
        var k = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + x + (S < I ? 2 : 3) * I, k);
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
          var l = [sn(t.element), an(t.element)], f = l[0], b = l[1];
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
          var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = rn(rn({}, t.spacerStyle), Ci({}, "".concat(h), (g || []).length * S + x + "px"));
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
          return n.contentStyle = rn(rn({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(x, "px, 0)")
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
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(K, le) {
        return K ? K > le ? K - le : K : 0;
      }, h = function(K, le) {
        return Math.floor(K / (le || K));
      }, g = function(K, le, G, U, se, z) {
        return K <= se ? se : z ? G - U - se : le + se - 1;
      }, S = function(K, le, G, U, se, z, B, Z) {
        if (K <= z) return 0;
        var J = Math.max(0, B ? K < le ? G : K - z : K > le ? G : K - 2 * z), te = n.getLast(J, Z);
        return J > te ? te - se : J;
      }, x = function(K, le, G, U, se, z) {
        var B = le + U + 2 * se;
        return K >= se && (B += se + 1), n.getLast(B, z);
      }, I = b(s.scrollTop, f.top), k = b(s.scrollLeft, f.left), w = i ? {
        rows: 0,
        cols: 0
      } : 0, T = this.last, H = !1, q = this.lastScrollPos;
      if (i) {
        var E = this.lastScrollPos.top <= I, P = this.lastScrollPos.left <= k;
        if (!this.appendOnly || this.appendOnly && (E || P)) {
          var A = {
            rows: h(I, this.itemSize[0]),
            cols: h(k, this.itemSize[1])
          }, d = {
            rows: g(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], E),
            cols: g(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P)
          };
          w = {
            rows: S(A.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], E),
            cols: S(A.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P, !0)
          }, T = {
            rows: x(A.rows, w.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: x(A.cols, w.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, H = w.rows !== this.first.rows || T.rows !== this.last.rows || w.cols !== this.first.cols || T.cols !== this.last.cols || this.isRangeChanged, q = {
            top: I,
            left: k
          };
        }
      } else {
        var F = l ? k : I, p = this.lastScrollPos <= F;
        if (!this.appendOnly || this.appendOnly && p) {
          var y = h(F, this.itemSize), O = g(y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          w = S(y, O, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), T = x(y, w, this.last, this.numItemsInViewport, this.d_numToleratedItems), H = w !== this.first || T !== this.last || this.isRangeChanged, q = F;
        }
      }
      return {
        first: w,
        last: T,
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
        if (Rn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [sn(t.element), an(t.element)], f = l[0], b = l[1], h = f !== t.defaultWidth, g = b !== t.defaultHeight, S = n ? h || g : i ? h : s ? g : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = sn(t.content), t.defaultContentHeight = an(t.content), t.init());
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
      return rn({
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
      this.content = t || this.content || si(this.element, '[data-pc-section="content"]');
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
}, hl = ["tabindex"];
function vl(e, t, n, s, i, l) {
  var f = Le("SpinnerIcon");
  return e.disabled ? (a(), r(X, {
    key: 1
  }, [ue(e.$slots, "default"), ue(e.$slots, "content", {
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
    return [u("div", Y({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), r(X, null, de(l.loadedItems, function(b, h) {
      return ue(e.$slots, "item", {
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
  }, de(i.loaderArr, function(b, h) {
    return ue(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), ue(e.$slots, "loadingicon", {}, function() {
    return [v(f, Y({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, hl));
}
_i.render = vl;
var gl = `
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
`, yl = {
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
}, kl = ft.extend({
  name: "select",
  style: gl,
  classes: yl
}), wl = {
  name: "BaseSelect",
  extends: Si,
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
  style: kl,
  provide: function() {
    return {
      $pcSelect: this,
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
function Sl(e) {
  return $l(e) || _l(e) || Cl(e) || Il();
}
function Il() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Cl(e, t) {
  if (e) {
    if (typeof e == "string") return fo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fo(e, t) : void 0;
  }
}
function _l(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $l(e) {
  if (Array.isArray(e)) return fo(e);
}
function fo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Uo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function No(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Uo(Object(n), !0).forEach(function(s) {
      Mt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Uo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Mt(e, t, n) {
  return (t = xl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function xl(e) {
  var t = Ol(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function Ol(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Tn = {
  name: "Select",
  extends: wl,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Xt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Wt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Wt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Wt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? Wt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Wt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Wt(t, this.optionGroupChildren);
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
      if (Wi())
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
          !s && Gi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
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
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Yt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Gt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Te(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? ei(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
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
      qi.emit("overlay-click", {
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
      Xt.set("overlay", t, this.$primevue.config.zIndex.overlay), ii(t, {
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
      Xt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? ji(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = oi(this.$el) + "px", Ki(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Hi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !Ni() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Rn(n) && (this.labelClickListener = function() {
          Te(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Rn(t) && t.removeEventListener("click", this.labelClickListener);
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
      return Ui(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Yt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Fi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return xo(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? xo(this.visibleOptions.slice(0, t), function(i) {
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
      return Yt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = si(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = Bi.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), h = b.filter(function(g) {
              return s.includes(g);
            });
            h.length > 0 && l.push(No(No({}, f), {}, Mt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Sl(h))));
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
      return Yt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return lt(Mt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return lt(Mt(Mt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return lt(Mt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return lt(Mt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: go
  },
  components: {
    InputText: Ii,
    VirtualScroller: _i,
    Portal: ni,
    InputIcon: wi,
    IconField: ki,
    TimesIcon: Co,
    ChevronDownIcon: gi,
    SpinnerIcon: Wn,
    SearchIcon: yi,
    CheckIcon: vi,
    BlankIcon: hi
  }
}, Ll = ["id", "data-p"], Al = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], El = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], zl = ["data-p"], Tl = ["id"], Ml = ["id"], Pl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Rl(e, t, n, s, i, l) {
  var f = Le("SpinnerIcon"), b = Le("InputText"), h = Le("SearchIcon"), g = Le("InputIcon"), S = Le("IconField"), x = Le("CheckIcon"), I = Le("BlankIcon"), k = Le("VirtualScroller"), w = Le("Portal"), T = yo("ripple");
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
  }, e.ptm("label")), null, 16, Al)) : (a(), r("span", Y({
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
    var H;
    return [$(c(l.label === "p-emptylabel" ? " " : (H = l.label) !== null && H !== void 0 ? H : "empty"), 1)];
  })], 16, El)), l.isClearIconVisible ? ue(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), ae(cn(e.clearIcon ? "i" : "TimesIcon"), Y({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", Y({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ue(e.$slots, "loadingicon", {
    key: 0,
    class: oe(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", Y({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), ae(f, Y({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ue(e.$slots, "dropdownicon", {
    key: 1,
    class: oe(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), ae(cn(e.dropdownIcon ? "span" : "ChevronDownIcon"), Y({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(w, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [v(ai, Y({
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
          }), null, 16), ue(e.$slots, "header", {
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
                class: oe(e.cx("pcFilter")),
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
                  return [ue(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", Y({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), ae(h, Xi(Y({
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
          }), li({
            content: ee(function(H) {
              var q = H.styleClass, E = H.contentRef, P = H.items, A = H.getItemOptions, d = H.contentStyle, F = H.itemSize;
              return [u("ul", Y({
                ref: function(y) {
                  return l.listRef(y, E);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), q],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(X, null, de(P, function(p, y) {
                return a(), r(X, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(y, A))
                }, [l.isOptionGroup(p) ? (a(), r("li", Y({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(y, A),
                  style: {
                    height: F ? F + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ue(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(y, A)
                }, function() {
                  return [u("span", Y({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Ml)) : he((a(), r("li", Y({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(y, A),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(y, A)
                  }),
                  style: {
                    height: F ? F + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(y, A)),
                  onMousedown: function(pe) {
                    return l.onOptionSelect(pe, p);
                  },
                  onMousemove: function(pe) {
                    return l.onOptionMouseMove(pe, l.getOptionIndex(y, A));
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
                }, [l.isSelected(p) ? (a(), ae(x, Y({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), ae(I, Y({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ue(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(y, A)
                }, function() {
                  return [u("span", Y({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Pl)), [[T]])], 64);
              }), 128)), i.filterValue && (!P || P && P.length === 0) ? (a(), r("li", Y({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ue(e.$slots, "emptyfilter", {}, function() {
                return [$(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", Y({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ue(e.$slots, "empty", {}, function() {
                return [$(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Tl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(H) {
              var q = H.options;
              return [ue(e.$slots, "loader", {
                options: q
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ue(e.$slots, "footer", {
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
          }), null, 16)], 16, zl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Ll);
}
Tn.render = Rl;
const Dl = ["role"], Vl = { class: "kx-empty-title" }, Bl = {
  key: 0,
  class: "kx-empty-sub"
}, zn = /* @__PURE__ */ qe({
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
        class: oe(["kx-empty-ico", e.tone])
      }, [
        v(o(C), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", Vl, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Bl, [
        ue(t.$slots, "hint", {}, () => [
          $(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), ae(o(re), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, li({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: ee(({ class: s }) => [
            v(o(C), {
              icon: e.ctaIcon,
              class: oe(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ], 8, Dl));
  }
}), Fl = ["disabled", "onClick"], Ul = /* @__PURE__ */ qe({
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
      const T = Math.max(0, Math.min(n.x - k.left, k.width - w.width)), H = Math.max(0, Math.min(n.y - k.top, k.height - w.height));
      f.value = { left: `${T}px`, top: `${H}px`, visibility: "visible" };
    }
    function g() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(k) {
      const w = g();
      if (!w.length) return;
      const T = w.indexOf(document.activeElement), H = k === "first" ? 0 : k === "last" ? w.length - 1 : (T + k + w.length) % w.length;
      w[H]?.focus();
    }
    function x(k) {
      k.key === "ArrowDown" ? (k.preventDefault(), S(1)) : k.key === "ArrowUp" ? (k.preventDefault(), S(-1)) : k.key === "Home" ? (k.preventDefault(), S("first")) : k.key === "End" ? (k.preventDefault(), S("last")) : k.key === "Escape" ? (k.preventDefault(), k.stopPropagation(), s("close")) : k.key === "Tab" && (k.preventDefault(), S(k.shiftKey ? -1 : 1));
    }
    function I(k) {
      k.action(), s("close");
    }
    return Fe(() => [n.x, n.y], () => {
      Rt(h);
    }), Sn(() => {
      b = document.activeElement instanceof HTMLElement ? document.activeElement : null, Rt(() => {
        h(), S("first");
      }), window.addEventListener("resize", h);
    }), Hn(() => {
      window.removeEventListener("resize", h), b?.focus?.();
    }), (k, w) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: w[2] || (w[2] = (T) => s("close")),
      onContextmenu: w[3] || (w[3] = Pt((T) => s("close"), ["prevent"]))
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
        onKeydown: x
      }, [
        (a(!0), r(X, null, de(e.items, (T, H) => (a(), r("button", {
          key: H,
          type: "button",
          role: "menuitem",
          class: oe(["kx-ctx-item", { danger: T.danger }]),
          disabled: T.disabled,
          onClick: (q) => I(T)
        }, c(T.label), 11, Fl))), 128))
      ], 36)
    ], 544));
  }
}), Nl = { class: "kx-search" }, Hl = ["aria-label", "value", "placeholder"], Ho = /* @__PURE__ */ qe({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Nl, [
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
      }, null, 40, Hl),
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
}), un = "data-kx-cut-title";
function jl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Jn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && jl(e))
    e.hasAttribute(un) || e.setAttribute(un, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(un)) {
    const s = e.getAttribute(un) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(un);
  }
}
const $e = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Jn(e, n.text)), n.observer.observe(e)), Jn(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Jn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Kl = 2e3;
function jo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(b, s - t - f)), g = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), x = g < e.requestedMaxHeight && S > g ? "above" : "below", I = x === "above" ? S : g, k = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), I)), w = Math.min(Math.max(0, e.panelHeight ?? k), k), T = x === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, H = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - H.left),
    width: Math.round(f),
    maxHeight: k,
    side: x,
    top: Math.round(T - H.top)
  };
}
const $i = /* @__PURE__ */ qe({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Kl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = D(null), l = D({ position: "fixed", visibility: "hidden" });
    function f() {
      const T = n.anchor, H = i.value;
      if (!T || !H) return;
      const q = T.getBoundingClientRect(), E = n.width === "anchor" ? Math.max(n.minWidth, q.width) : Math.max(n.minWidth, n.width), P = {
        anchor: q,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: E,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, A = jo(P);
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
      const d = H.getBoundingClientRect(), F = jo({
        ...P,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${F.left}px`,
        top: `${F.top}px`,
        width: `${F.width}px`,
        maxHeight: `${F.maxHeight}px`,
        "--anchored-panel-available-height": `${F.maxHeight}px`,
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
    function x() {
      b?.disconnect(), b = null, h = !1;
    }
    Fe(() => n.open, async (T) => {
      x(), T && (l.value = { position: "fixed", visibility: "hidden" }, await Rt(), f(), S());
    }, { immediate: !0 });
    function I(T) {
      if (!n.open) return;
      const H = T.composedPath();
      i.value && H.includes(i.value) || n.anchor && H.includes(n.anchor) || s("update:open", !1);
    }
    function k(T) {
      !n.open || T.key !== "Escape" || (T.preventDefault(), T.stopImmediatePropagation(), s("update:open", !1));
    }
    function w() {
      n.open && f();
    }
    return document.addEventListener("click", I), document.addEventListener("keydown", k, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), Hn(() => {
      x(), document.removeEventListener("click", I), document.removeEventListener("keydown", k, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (T, H) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Dt(l.value)
    }, [
      ue(T.$slots, "default")
    ], 4)) : m("", !0);
  }
}), mo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function ql(e) {
  const t = e.meta?.type || "";
  return t && mo[t] ? t : e.kind;
}
function Wl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Gl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Yl(e, t) {
  return String(e.meta?.icon || t);
}
function dt(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function bo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Zl(e) {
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
function Ko(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Xl({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const h = D(null), g = D(null), S = D(""), x = D([]), I = D(!1), k = D("readme"), w = D([]), T = j(() => x.value.filter((G) => G.kind === "env.variable")), H = j(() => x.value.filter((G) => G.kind === "ns.requirement")), q = j(() => {
    const G = {};
    for (const U of x.value) {
      if (U.kind === "env.variable" || U.kind === "ns.requirement") continue;
      const se = ql(U);
      (G[se] ||= []).push(U);
    }
    return Object.entries(G).map(([U, se]) => ({
      key: U,
      label: mo[U]?.label || U,
      icon: mo[U]?.icon || "tabler:point",
      items: se
    })).sort((U, se) => se.items.length - U.items.length);
  }), E = j(() => w.value.find((G) => G.version === h.value?.version) || w.value[0]), P = j(() => h.value ? s(h.value.component) : void 0), A = j(() => !!(P.value && i(P.value))), d = j(() => P.value && !i(P.value) ? l(P.value) : ""), F = j(() => !!(P.value && f(P.value))), p = j(() => Dn(g.value) || !!(P.value && b(P.value)));
  async function y(G) {
    try {
      const U = t.value.find((B) => B.component === G);
      return U?.entries ? U.entries : ((await e.listDependencies({ component: G, includeMigrations: !1 })).dependencies || []).find((B) => B.component === G)?.entries || [];
    } catch (U) {
      return dt("modules:entries", U), [];
    }
  }
  async function O(G, U) {
    if (U && U.full_name) return U;
    const se = n.value.find((z) => Vn(z, G));
    if (se) return se;
    try {
      const z = G.split("/").pop() || G, Z = ((await e.browseModules({ query: z, pageSize: 50 })).items || []).find((J) => Vn(J, G));
      if (Z) return Z;
    } catch {
    }
    return { full_name: G, component: G, latest_version: "", type: "library" };
  }
  async function pe(G) {
    const U = "component" in G && typeof G.component == "string" && !("full_name" in G) ? G.component : wo(G), se = s(U), z = "full_name" in G ? G : void 0;
    h.value = {
      component: U,
      label: z ? pn(z) : U,
      description: z?.description || "",
      version: se ? rt(se) : String(z?.latest_version || ""),
      installed: !!se,
      installedId: se?.id
    }, g.value = z || null, S.value = "", x.value = [], w.value = [], k.value = "readme", I.value = !0;
    try {
      const [B, Z, J, te] = await Promise.all([
        O(U, z),
        e.getReadme(U).then((ie) => ie.content || "").catch(() => ""),
        se ? y(U) : Promise.resolve([]),
        e.listVersions(U).then((ie) => ie.items || []).catch(() => [])
      ]);
      g.value = B, S.value = Z, x.value = J, w.value = te, h.value && (h.value = {
        ...h.value,
        label: pn(B),
        description: B.description || h.value.description,
        version: se ? rt(se) : String(B.latest_version || h.value.version)
      }), Z || (k.value = "overview");
    } finally {
      I.value = !1;
    }
  }
  function K() {
    h.value = null;
  }
  async function le() {
    if (!h.value) return;
    const G = h.value.component, U = s(G);
    h.value = {
      ...h.value,
      installed: !!U,
      installedId: U?.id,
      version: U ? rt(U) : h.value.version
    }, x.value = U ? await y(G) : [];
  }
  return {
    selected: h,
    selectedModule: g,
    detailReadme: S,
    detailEntries: x,
    detailLoading: I,
    detailTab: k,
    detailVersions: w,
    envVars: T,
    requirements: H,
    detailGroups: q,
    versionMeta: E,
    selectedInstalledDep: P,
    selectedCanUpdate: A,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: F,
    selectedIsPrivate: p,
    loadEntriesFor: y,
    findModule: O,
    openDetail: pe,
    closeDetail: K,
    refreshSelectedDetail: le
  };
}
const Jl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Ql(e, t) {
  const n = D(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Fe(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), ko(l);
  const f = j(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), b = j(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function qo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function er({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: h, notifyModulesChanged: g }) {
  const S = D(!1), x = D(null), I = D("block"), k = D(!1), w = D(!1), T = D(null), H = D(null), q = D([]), E = D(null), P = D(null), A = D([]), { phase: d, elapsedSec: F } = Ql(k, Jl), p = j(() => {
    const G = n.value;
    return !t.value?.installed || !G || s(G) ? "" : i(G);
  }), y = j(() => x.value ? k.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : A.value.length > 0 ? `Still required by: ${A.value.join(", ")}. Uninstall those root modules first.` : H.value ? qo(H.value) : P.value && !T.value ? P.value : T.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), O = j(() => x.value ? k.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : A.value.length > 0 ? `Still required by: ${A.value.join(", ")}. Uninstall those root modules first.` : H.value ? qo(H.value) : "" : "No module selected.");
  async function pe(G) {
    l(G) && (x.value = G, I.value = "block", E.value = null, P.value = null, A.value = [], T.value = null, H.value = null, q.value = [], S.value = !0, K());
  }
  async function K() {
    const G = x.value;
    if (G) {
      w.value = !0, E.value = null, P.value = null, A.value = [], T.value = null, H.value = null, q.value = [];
      try {
        const U = await e.uninstall({ id: G.id, component: G.component, dry_run: !0, migration_policy: I.value });
        T.value = U.preview || U.payload?.preview || null, H.value = U.applicable === !1 ? U.blocked ?? null : null, !T.value && !H.value && (P.value = "Uninstall preview returned no preview data.");
      } catch (U) {
        if (U instanceof ut && U.code === "NOT_FOUND") {
          S.value = !1, x.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        dt("modules:uninstall-preview", U), U instanceof ut && (E.value = U.code), P.value = Me(U, "uninstall preview failed");
      } finally {
        w.value = !1;
      }
    }
  }
  async function le() {
    const G = x.value;
    if (!(!G || O.value)) {
      k.value = !0, E.value = null, P.value = null, q.value = [];
      try {
        const U = await e.uninstall({ id: G.id, component: G.component, migration_policy: I.value });
        q.value = oo(U), h("ok", `Module uninstalled: ${G.id}`), g(), await f(), await b();
      } catch (U) {
        if (dt("modules:uninstall", U), U instanceof ut && (E.value = U.code, A.value = ns(U.details), q.value = oo(U.details), U.code === "NOT_FOUND")) {
          S.value = !1, x.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        P.value = Me(U, "uninstall failed");
      } finally {
        k.value = !1;
      }
    }
  }
  return Fe(I, () => {
    S.value && x.value && !k.value && K();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: x,
    uninstallPolicy: I,
    uninstallRunning: k,
    uninstallPreviewLoading: w,
    uninstallPreview: T,
    uninstallExecution: q,
    uninstallCode: E,
    uninstallError: P,
    uninstallRequiredBy: A,
    uninstallPhase: d,
    uninstallElapsedSec: F,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: y,
    uninstallActionBlockedReason: O,
    openUninstallDialog: pe,
    previewUninstall: K,
    runUninstall: le
  };
}
const ho = "kickside/kickside", Ze = "keeper/keeper", _o = "0.5.116", tr = `>=${_o}`, xi = { includeEntries: !1, includeMigrations: !1 };
function Oi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Mn(e) {
  const t = Oi(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function Li(e) {
  return e.modules?.find((t) => t.name === Ze && t.installed !== !1);
}
async function vo(e) {
  const t = await e.listDependencies(xi), n = Li(t);
  if (Mn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === Ze && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${_o} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Wo(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function nr(e, t) {
  const n = Bn(e), s = Bn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Wo(f[0].value) !== Wo(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const Ai = `Update Keeper to ${_o} or newer first, then retry the KickSide update.`;
async function or(e, t, n) {
  const s = t.root, i = Mn(n) ? `>=${Oi(n)}` : tr, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: Ze, version: i, parameters: Bn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && Jt(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const h = l.install_payload?.dependencies, g = h?.[0], S = f?.graph?.find((I) => I.module === Ze)?.version, x = new Map(t.state.modules?.map((I) => [I.name, I.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || g?.component !== Ze || g.id !== s.id || g.version !== i || !nr(s.parameters, g.parameters) || !Mn(S) || f?.graph?.some((I) => I.module !== Ze && x.get(I.module) !== I.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${Ai}`);
  await Fn(e, l);
  for (let I = 0; I < 12; I++) {
    try {
      const k = await e.listDependencies(xi), w = Li(k), T = await e.securityProjectionStatus();
      if (w?.version && Mn(w.version) && T.current) return w.version;
    } catch {
    }
    I < 11 && await new Promise((k) => setTimeout(k, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function ir({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: h }) {
  const g = D({}), S = D(!1), x = D(!1), I = D(null);
  let k = !1;
  const w = j(() => t.value.filter((z) => {
    const B = A(z);
    return s(z) && i(z) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && E(B.latestVersion, rt(z));
  }));
  function T(z) {
    return (String(z || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function H(z, B) {
    const Z = T(z), J = T(B), te = Math.max(Z.length, J.length);
    for (let ie = 0; ie < te; ie++) {
      const ve = Z[ie] || 0, ge = J[ie] || 0;
      if (ve !== ge) return ve > ge ? 1 : -1;
    }
    return String(z || "").localeCompare(String(B || ""));
  }
  function q(z = []) {
    const B = z.find((Z) => Z.is_latest) || z[0];
    return String(B?.version || "");
  }
  function E(z, B) {
    return !!(z && B && z !== B && H(z, B) > 0);
  }
  function P(z) {
    const B = String(z || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function A(z) {
    return z?.component && g.value[z.component] || null;
  }
  function d(z, B) {
    const Z = g.value[z];
    g.value = {
      ...g.value,
      [z]: {
        component: z,
        currentVersion: B.currentVersion ?? Z?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? Z?.latestVersion ?? "",
        status: B.status ?? Z?.status ?? "current",
        message: B.message
      }
    };
  }
  function F(z) {
    const B = A(z);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(z) {
    const B = A(z)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function y(z) {
    const B = A(z)?.status;
    return B === "planning" || B === "updating";
  }
  async function O() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const z = {};
    let B = 0, Z = 0;
    try {
      for (const J of t.value) {
        if (!s(J) || !i(J)) continue;
        const te = rt(J);
        try {
          const ie = await e.listVersions(J.component), ve = q(ie.items), ge = E(ve, te) ? "available" : "current";
          ge === "available" && B++, z[J.component] = { component: J.component, currentVersion: te, latestVersion: ve, status: ge }, g.value = { ...z };
        } catch (ie) {
          Z++, z[J.component] = {
            component: J.component,
            currentVersion: te,
            latestVersion: "",
            status: "failed",
            message: Me(ie, "version scan failed")
          }, g.value = { ...z };
        }
      }
      l("ok", `Found ${B} update${B === 1 ? "" : "s"}${Z ? `, ${Z} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function pe(z, B) {
    const Z = z.component;
    d(Z, { status: "planning", message: void 0 });
    try {
      const J = await e.planInstall({ id: z.dependencyId, component: Z, version: B, migration_policy: "up" }), te = Jt(J);
      return te ? (d(Z, { status: "blocked", message: te }), null) : J;
    } catch (J) {
      const te = Me(J, "update plan failed");
      return d(Z, { status: "failed", message: te }), null;
    }
  }
  async function K(z) {
    const B = g.value[Ze]?.latestVersion;
    d(Ze, { currentVersion: z.active, status: "planning" });
    try {
      const Z = await or(e, z, B);
      d(Ze, { status: "updated", currentVersion: Z, latestVersion: Z });
    } catch (Z) {
      throw d(Ze, { status: "failed", message: Me(Z, "Keeper update failed") }), Z;
    }
  }
  async function le(z) {
    if (!e || !z.component || x.value || k) return !1;
    k = !0;
    let B = !1;
    try {
      let Z = A(z);
      if (!Z) {
        const ve = rt(z), ge = await e.listVersions(z.component), Pe = q(ge.items);
        Z = {
          component: z.component,
          currentVersion: ve,
          latestVersion: Pe,
          status: E(Pe, ve) ? "available" : "current"
        }, d(z.component, Z);
      }
      if (!Z.latestVersion || !E(Z.latestVersion, rt(z))) return !0;
      const J = P(Z.latestVersion), te = z.component === ho ? await vo(e) : null;
      let ie = await pe(z, J);
      if (!ie) return !1;
      if (te && (await K(te), B = !0, ie = await pe(z, J), !ie)) {
        const ve = A(z)?.message || "KickSide update paused";
        return d(z.component, { message: `Keeper was updated. ${ve}` }), !1;
      }
      return d(z.component, { status: "updating" }), await Fn(e, ie), d(z.component, {
        status: "updated",
        currentVersion: Z.latestVersion,
        latestVersion: Z.latestVersion
      }), B || f(), !0;
    } catch (Z) {
      const J = Me(Z, "update failed");
      return d(z.component, { status: "failed", message: B ? `Keeper was updated. ${J}` : J }), !1;
    } finally {
      try {
        B && (f(), await G());
      } finally {
        k = !1;
      }
    }
  }
  async function G() {
    try {
      await b(), await h();
    } catch (z) {
      l("error", `Module status could not be refreshed: ${Me(z, "refresh failed")}`);
    }
  }
  async function U(z, B) {
    for (const te of z) d(te.component, { status: "planning" });
    const Z = await e.planBatchInstall({
      dependencies: z.map((te) => ({
        id: te.dependencyId,
        component: te.component,
        version: P(A(te).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), J = /* @__PURE__ */ new Map();
    for (const te of Z.plans) {
      const ie = Jt(te);
      ie && J.set(te.dependency?.component || "Unknown module", ie);
    }
    if (!Z.applicable || J.size) {
      for (const ie of z) d(ie.component, {
        status: J.has(ie.component) ? "blocked" : "skipped",
        message: J.get(ie.component) || "Batch not applied because its plan is blocked"
      });
      const te = J.size ? [...J].map(([ie, ve]) => `${ie}: ${ve}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return I.value = {
        message: B ? `Keeper was updated. ${te}` : te,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", I.value.message), null;
    }
    if (!Z.install_payload?.dependencies?.length)
      throw new ut("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Z;
  }
  async function se() {
    if (x.value || k || w.value.length === 0) return;
    x.value = !0, I.value = null;
    let z = [...w.value], B = !1, Z = !1, J = "plan";
    try {
      const te = z.some((ge) => ge.component === ho) ? await vo(e) : null;
      let ie = await U(z, !1);
      if (!ie || te && (J = "install", await K(te), B = !0, z = z.filter((ge) => ge.component !== Ze), J = "plan", ie = await U(z, !0), !ie))
        return;
      const ve = z.length + (B ? 1 : 0);
      for (const ge of z) d(ge.component, { status: "updating" });
      J = "install", await Fn(e, ie), Z = !0;
      for (const ge of z) d(ge.component, { status: "updated" });
      l("ok", `Updated ${ve} module${ve === 1 ? "" : "s"}`);
    } catch (te) {
      const ie = Me(te, "update failed"), ve = B ? `Keeper was updated. ${ie}` : ie;
      for (const ge of z) d(ge.component, { status: "failed", message: ve });
      I.value = {
        message: `Could not ${J} updates. ${ve}`,
        code: te instanceof ut ? te.code : void 0
      }, l("error", ve);
    } finally {
      try {
        (B || Z) && f(), await G();
      } finally {
        x.value = !1;
      }
    }
  }
  return {
    updateScan: g,
    updateScanLoading: S,
    updateAllRunning: x,
    updateAllError: I,
    availableUpdates: w,
    updateInfoForDep: A,
    updateStatusLabel: F,
    updateStatusIcon: p,
    updateStatusBusy: y,
    scanInstalledUpdates: O,
    updateInstalledDependency: le,
    updateAllAvailable: se
  };
}
function sr({ hub: e, loadCatalog: t }) {
  const n = D(!1), s = D(!1), i = D(!1), l = D(!1), f = D(null), b = D(""), h = D(!1), g = D(!1), S = D(null), x = j(() => f.value?.orgs || []), I = j(() => f.value?.username || f.value?.user_id || ""), k = j(() => !!f.value?.authenticated), w = j(() => !!(f.value?.authenticated && f.value?.expired)), T = j(() => k.value ? "Hub token" : "Set Hub token"), H = j(() => {
    const F = f.value?.expires_at;
    if (!F) return "";
    const p = new Date(F);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function q(F) {
    f.value = F?.authenticated ? F : null;
    const p = Oo(F);
    i.value = p, l.value = p;
  }
  async function E() {
    try {
      const { data: F } = await qn.get("/api/v1/user/me");
      n.value = !!(F?.success && F?.security?.is_admin);
    } catch (F) {
      dt("modules:auth", F), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function P() {
    try {
      const F = await e.authStatus();
      q(F);
    } catch (F) {
      dt("modules:hub-auth", F);
    }
  }
  async function A() {
    const F = b.value.trim();
    if (!F) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, g.value = !0;
    try {
      const p = await e.authenticate(F);
      q(p), Oo(p) ? (b.value = "", h.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (p) {
      S.value = Me(p, "failed to save Hub token");
    } finally {
      g.value = !1;
    }
  }
  async function d() {
    S.value = null;
    try {
      await e.logout();
    } catch (F) {
      S.value = Me(F, "failed to clear Hub token");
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
    hubOrgs: x,
    hubIdentity: I,
    hubTokenStored: k,
    hubTokenExpired: w,
    hubTokenActionLabel: T,
    hubExpiry: H,
    applyHubAuthStatus: q,
    loadAuth: E,
    loadHubAuth: P,
    saveHubToken: A,
    clearHubToken: d
  };
}
const ar = ["kickside", "kickside-plugin"], Go = "kickside", lr = "https://portal.wippy.ai/account/tokens", rr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", ur = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function dr() {
  const e = So(qn), t = D(!0), n = D(null), s = sr({ hub: e, loadCatalog: An }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: h,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: x,
    hubError: I,
    hubOrgs: k,
    hubIdentity: w,
    hubTokenStored: T,
    hubTokenExpired: H,
    hubTokenActionLabel: q,
    hubExpiry: E,
    loadAuth: P,
    loadHubAuth: A,
    saveHubToken: d,
    clearHubToken: F
  } = s, p = D([]), y = D(""), O = D("all"), pe = D(!1), K = D(null), le = D(!0), G = D([]), U = D(!1), se = D(null), z = D(""), B = D("downloads"), Z = Xl({
    hub: e,
    installed: p,
    catalog: G,
    installedDepFor: zt,
    installedCanUpdate: Et,
    installedUpdateDisabledReason: On,
    installedCanUninstall: pt,
    installedIsPrivate: Ge
  }), {
    selected: J,
    selectedModule: te,
    detailReadme: ie,
    detailEntries: ve,
    detailLoading: ge,
    detailTab: Pe,
    detailVersions: Xe,
    envVars: _t,
    requirements: mt,
    detailGroups: Ae,
    versionMeta: $t,
    selectedInstalledDep: bt,
    selectedCanUpdate: Je,
    selectedUpdateDisabledReason: ht,
    selectedCanUninstall: vt,
    selectedIsPrivate: Ue,
    openDetail: xt,
    closeDetail: gt,
    refreshSelectedDetail: Oe
  } = Z, yt = er({
    hub: e,
    selected: J,
    selectedInstalledDep: bt,
    installedIsRoot: st,
    installedUninstallDisabledReason: xn,
    installedCanUninstall: pt,
    refreshAll: W,
    refreshSelectedDetail: Oe,
    showToast: Ln,
    notifyModulesChanged: bo
  }), {
    uninstallDialogOpen: Ot,
    uninstallDep: ct,
    uninstallPolicy: Lt,
    uninstallRunning: _,
    uninstallPreviewLoading: M,
    uninstallPreview: N,
    uninstallExecution: Q,
    uninstallCode: ne,
    uninstallError: ce,
    uninstallRequiredBy: fe,
    uninstallPhase: Ce,
    uninstallElapsedSec: Re,
    selectedUninstallBlockedReason: Se,
    uninstallBlockedReason: Qe,
    uninstallActionBlockedReason: et,
    openUninstallDialog: Ee,
    previewUninstall: ye,
    runUninstall: tt
  } = yt, nt = ir({
    hub: e,
    installed: p,
    installedError: K,
    installedCanUpdate: Et,
    installedIsRoot: st,
    showToast: Ln,
    notifyModulesChanged: bo,
    refreshAll: W,
    refreshSelectedDetail: Oe
  }), {
    updateScanLoading: Ie,
    updateAllRunning: Ne,
    updateAllError: ot,
    availableUpdates: en,
    updateInfoForDep: Vt,
    updateStatusLabel: Bt,
    updateStatusIcon: Ft,
    updateStatusBusy: Ut,
    scanInstalledUpdates: kt,
    updateInstalledDependency: Ke,
    updateAllAvailable: tn
  } = nt, He = j(() => {
    const R = /* @__PURE__ */ new Set();
    for (const me of p.value)
      if (me.installed !== !1)
        for (const qt of Lo(me)) R.add(qt);
    return R;
  }), De = j(() => os(G.value, z.value)), ze = j(() => De.value.filter((R) => !je(R))), V = j(() => ze.value.filter((R) => !Ao(R))), L = j(() => Eo(ze.value.filter(Ao), B.value)), xe = D(!1);
  Fe(z, (R) => {
    xe.value = !!R.trim();
  });
  const In = j(() => z.value.trim() || V.value.length < 7 ? [] : [...V.value].sort((R, me) => (me.total_downloads || 0) - (R.total_downloads || 0)).slice(0, 6)), Nt = j(() => new Set(In.value.map(dn))), nn = j(() => Eo(V.value.filter((R) => !Nt.value.has(dn(R))), B.value)), Ht = j(() => p.value.filter((R) => R.installed !== !1).length), wt = j(() => {
    const R = y.value.trim().toLowerCase(), me = O.value, qt = p.value.filter((Ve) => Ve.installed === !1 || me === "root" && !st(Ve) || me === "transitive" && st(Ve) || me === "local" && Ve.source !== "local" ? !1 : R ? [
      Ve.component,
      Ve.id,
      Ve.name,
      Ve.namespace,
      Ve.version,
      Ve.source,
      $n(Ve),
      on(Ve),
      Ko(Ve),
      rt(Ve)
    ].filter(Boolean).join(" ").toLowerCase().includes(R) : !0);
    return is(qt, it);
  }), We = j(() => p.value.filter((R) => R.installed !== !1 && !!it(R.component)).length), jt = j(() => wt.value.filter((R) => !!it(R.component)).length), St = j(() => l.value && !i.value), At = D(null), Kt = j(() => At.value !== null);
  function it(R) {
    return G.value.find((me) => Vn(me, R));
  }
  function Cn(R) {
    return jn({ full_name: R.component });
  }
  function _n(R) {
    const me = it(R.component);
    return me ? fn(me) : "tabler:package";
  }
  function Ge(R) {
    return Dn(it(R.component)) || Dn(R);
  }
  function st(R) {
    return ss(R || {});
  }
  function $n(R) {
    return as(R);
  }
  function on(R) {
    return ls(R);
  }
  function xn(R) {
    if (st(R)) return "";
    const me = on(R);
    return me ? `Installed as a dependency; ${me}` : "Installed as a dependency of another module";
  }
  function Et(R) {
    return !!(R?.component && R.source !== "local");
  }
  function On(R) {
    return R.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function pt(R) {
    return !!(R && st(R));
  }
  function je(R) {
    return Lo(R).some((me) => He.value.has(me));
  }
  function zt(R) {
    return p.value.find((me) => Vn(me, R));
  }
  function Ln(R, me) {
    const qt = ci?.toast;
    typeof qt == "function" ? qt({ severity: R === "ok" ? "success" : "error", summary: me }) : (n.value = { kind: R, message: me }, setTimeout(() => {
      n.value?.message === me && (n.value = null);
    }, 5e3));
  }
  function Gn() {
    J.value && ke({
      full_name: J.value.component,
      latest_version: J.value.version,
      description: J.value.description
    });
  }
  function Yn() {
    const R = J.value && zt(J.value.component);
    R && Et(R) && we(R);
  }
  function Zn() {
    const R = J.value && zt(J.value.component);
    R && pt(R) && Ee(R);
  }
  async function Xn() {
    pe.value = !0, K.value = null;
    try {
      p.value = Zl(await e.listDependencies());
    } catch (R) {
      p.value = [], dt("modules:listDependencies", R), K.value = Me(R, "dependency graph unavailable");
    }
    pe.value = !1;
  }
  async function An() {
    U.value = !0, se.value = null;
    try {
      G.value = (await e.fetchAllByKeyword(ar, 100, !0)).filter(rs);
    } catch (R) {
      R instanceof ut && (R.code === "UNAUTHORIZED" || R.code === "FORBIDDEN") ? b.value = !1 : R instanceof ut && R.status === 503 ? se.value = rr : (dt("modules:catalog", R), se.value = Me(R, `failed to load ${Go} catalog`));
    } finally {
      U.value = !1;
    }
  }
  async function W() {
    await Promise.all([Xn(), An()]);
  }
  function ke(R) {
    const me = wo(R);
    At.value = {
      mode: "install",
      component: me,
      version: R.latest_version ? String(R.latest_version) : "",
      currentId: null,
      catalogItem: it(me) || R,
      installedDep: null
    };
  }
  function we(R) {
    Et(R) && (At.value = {
      mode: "update",
      component: R.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: R.dependencyId || null,
      catalogItem: it(R.component) || null,
      installedDep: R
    });
  }
  function _e() {
    At.value = null;
  }
  async function Ye() {
    await W(), await Oe(), _e();
  }
  return Sn(() => {
    di("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Yi(async () => {
    try {
      if (await P(), !i.value) return;
      await A(), await W();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Go,
    HUB_PORTAL: lr,
    UNINSTALL_MIGRATION_OPTIONS: ur,
    initialLoading: t,
    accessDenied: St,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: g,
    showTokenPanel: S,
    hubConnecting: x,
    hubError: I,
    hubOrgs: k,
    hubIdentity: w,
    hubTokenStored: T,
    hubTokenExpired: H,
    hubTokenActionLabel: q,
    hubExpiry: E,
    selected: J,
    selectedModule: te,
    detailReadme: ie,
    detailEntries: ve,
    detailLoading: ge,
    detailTab: Pe,
    detailVersions: Xe,
    envVars: _t,
    requirements: mt,
    detailGroups: Ae,
    versionMeta: $t,
    selectedCanUpdate: Je,
    selectedUpdateDisabledReason: ht,
    selectedCanUninstall: vt,
    selectedIsPrivate: Ue,
    selectedUninstallBlockedReason: Se,
    entryName: Wl,
    entryDesc: Gl,
    entryIcon: Yl,
    installed: p,
    installedFilter: y,
    installedKindFilter: O,
    installedTotal: Ht,
    updateScanLoading: Ie,
    updateAllRunning: Ne,
    updateAllError: ot,
    availableUpdates: en,
    installedLoading: pe,
    installedError: K,
    installedOpen: le,
    catalog: G,
    catalogLoading: U,
    catalogError: se,
    catalogInstalledTotal: We,
    visibleCatalogInstalled: jt,
    browseFilter: z,
    sortBy: B,
    availableItems: V,
    libraryItems: L,
    librariesOpen: xe,
    featured: In,
    sortedItems: nn,
    visibleInstalled: wt,
    catalogItemFor: it,
    installedAccent: Cn,
    installedIcon: _n,
    installedIsPrivate: Ge,
    installedIsRoot: st,
    installedRole: $n,
    installedUsedBy: on,
    installedCanUpdate: Et,
    installedUpdateDisabledReason: On,
    installedCanUninstall: pt,
    installedMigrationSummary: Ko,
    updateInfoForDep: Vt,
    updateStatusLabel: Bt,
    updateStatusIcon: Ft,
    updateStatusBusy: Ut,
    scanInstalledUpdates: kt,
    updateInstalledDependency: Ke,
    updateAllAvailable: tn,
    installDialogOpen: Kt,
    installTarget: At,
    closeInstallDialog: _e,
    onInstallChanged: Ye,
    uninstallDialogOpen: Ot,
    uninstallDep: ct,
    uninstallPolicy: Lt,
    uninstallRunning: _,
    uninstallPreviewLoading: M,
    uninstallPreview: N,
    uninstallExecution: Q,
    uninstallCode: ne,
    uninstallError: ce,
    uninstallRequiredBy: fe,
    uninstallBlockedReason: Qe,
    uninstallActionBlockedReason: et,
    uninstallPhase: Ce,
    uninstallElapsedSec: Re,
    previewUninstall: ye,
    executionStepLabel: ui,
    openDetail: xt,
    closeDetail: gt,
    detailInstall: Gn,
    detailUpdate: Yn,
    detailUninstall: Zn,
    refreshAll: W,
    saveHubToken: d,
    clearHubToken: F,
    openUpdateDialog: we,
    openUninstallDialog: Ee,
    installedUninstallDisabledReason: xn,
    runUninstall: tt
  };
}
const cr = ["aria-label", "aria-busy"], pr = /* @__PURE__ */ qe({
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
    return Fe(() => n.visible, l), Sn(l), Hn(() => {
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
        class: oe(e.headerClass)
      }, [
        ue(b.$slots, "header"),
        v(o(re), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (g) => s("close"))
        }, {
          default: ee(() => [...h[2] || (h[2] = [
            $("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: oe(e.contentClass)
      }, [
        ue(b.$slots, "default")
      ], 2),
      b.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        ue(b.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, cr));
  }
}), fr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], mr = { class: "p-select-label" }, br = {
  key: 0,
  class: "kx-ps-val"
}, hr = { class: "kx-ps-val-label" }, vr = {
  key: 1,
  class: "kx-ps-ph"
}, gr = { class: "p-select-dropdown" }, yr = { class: "p-select-overlay kx-ps-panel" }, kr = {
  key: 0,
  class: "p-select-header"
}, wr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], Sr = ["id", "aria-label"], Ir = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, Cr = ["id", "aria-selected", "onClick", "onMousemove"], _r = { class: "kx-ps-opt-body" }, $r = { class: "kx-ps-opt-title" }, xr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Or = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Lr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Ar = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Er = ["disabled"], zr = 8, Yo = /* @__PURE__ */ qe({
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
    const n = e, s = t, i = D(null), l = D(null), f = D(!1), b = D(""), h = D(0), g = Ji(), S = j(() => n.remote || n.items.length > zr), x = j(() => n.items.some((E) => E.group)), I = j(() => {
      const E = b.value.trim().toLowerCase(), P = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && E && ![d.title, d.subtitle, d.id, d.group].some((y) => y?.toLowerCase().includes(E))) continue;
        const F = d.group || "Other", p = P.get(F);
        p ? p.push(d) : P.set(F, [d]);
      }
      let A = 0;
      return [...P.entries()].sort((d, F) => d[0].localeCompare(F[0])).map(([d, F]) => ({ group: d, items: F.map((p) => ({ item: p, index: A++ })) }));
    }), k = j(() => I.value.flatMap((E) => E.items)), w = j(() => n.items.find((E) => E.id === n.modelValue)), T = j(() => k.value[h.value] ? `${g}-${h.value}` : void 0);
    Fe(b, () => {
      h.value = 0;
    }), Fe([f, b], ([E, P]) => {
      E && n.remote && s("search", P);
    }), Fe(() => n.disabled, (E) => {
      E && (f.value = !1);
    }), Fe(f, async (E) => {
      if (!E) {
        i.value?.focus();
        return;
      }
      b.value = "", h.value = Math.max(0, k.value.findIndex(({ item: P }) => P.id === n.modelValue)), await Rt(), l.value?.focus();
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
      const P = k.value.length - 1;
      h.value = E.key === "Home" ? 0 : E.key === "End" ? P : Math.max(0, Math.min(P, h.value + (E.key === "ArrowDown" ? 1 : -1))), await Rt(), i.value?.getRootNode()?.querySelector(`[id="${T.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (E, P) => (a(), r(X, null, [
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
        onClick: P[0] || (P[0] = (A) => f.value = !f.value),
        onKeydown: q
      }, [
        u("span", mr, [
          w.value ? (a(), r("span", br, [
            w.value.icon ? (a(), ae(o(C), {
              key: 0,
              icon: w.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", hr, c(w.value.title), 1)
          ])) : (a(), r("span", vr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", gr, [
          v(o(C), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, fr),
      v($i, {
        open: f.value,
        "onUpdate:open": P[3] || (P[3] = (A) => f.value = A),
        anchor: i.value
      }, {
        default: ee(() => [
          u("div", yr, [
            S.value ? (a(), r("div", kr, [
              he(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": P[1] || (P[1] = (A) => b.value = A),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(g),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": T.value,
                onKeydown: q
              }, null, 40, wr), [
                [ri, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(g),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(X, null, de(I.value, (A) => (a(), r(X, {
                key: A.group
              }, [
                x.value ? (a(), r("li", Ir, c(A.group), 1)) : m("", !0),
                (a(!0), r(X, null, de(A.items, ({ item: d, index: F }) => (a(), r("li", {
                  id: `${o(g)}-${F}`,
                  key: d.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": F === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => H(d),
                  onMousemove: (p) => h.value = F
                }, [
                  d.icon ? (a(), ae(o(C), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", _r, [
                    u("span", $r, c(d.title), 1),
                    d.subtitle ? (a(), r("span", xr, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, Cr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", Or, "Loading…")) : !k.value.length && !e.error ? (a(), r("li", Lr, "No matches")) : m("", !0)
            ], 8, Sr),
            e.error ? (a(), r("div", Ar, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: P[2] || (P[2] = (A) => s("more"))
            }, "Load more", 8, Er)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Tr(e) {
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
function Nn(e, t) {
  const n = Tr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, h = 60 * b, g = 24 * h, S = 30 * g, x = 365 * g, I = s - n;
  if (f && I < 0) {
    const T = -I;
    return T < b ? "in <1m" : T < h ? `in ${Math.floor(T / b)}m` : T < g ? `in ${Math.floor(T / h)}h` : `in ${Math.floor(T / g)}d`;
  }
  const k = Math.max(0, I);
  if (k < b) return "just now";
  const w = i ? " ago" : "";
  return k < h ? `${Math.floor(k / b)}m${w}` : k < g ? `${Math.floor(k / h)}h${w}` : l === "year" ? k < S ? `${Math.floor(k / g)}d${w}` : k < x ? `${Math.floor(k / S)}mo${w}` : `${Math.floor(k / x)}y${w}` : `${Math.floor(k / g)}d${w}`;
}
function Pn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function Mr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Zo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const Qn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Pr(e) {
  return e.severity === "warning";
}
function Rr(e) {
  return e.severity === "info";
}
const Dr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Xo(e) {
  return Dr.includes(e) ? e : "clean";
}
function Vr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Br(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const g = String(h.module || ""), S = h.version ? String(h.version) : void 0, x = h.outcome_code === "TIMEOUT";
    x && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const I = (x ? [] : h.findings || []).map((k, w) => ({
      id: `${g}#${w}`,
      module: g,
      version: S,
      severity: Vr(k.severity),
      title: String(k.title || "Issue"),
      detail: k.detail ? String(k.detail) : void 0,
      location: k.location ? String(k.location) : void 0
    }));
    for (const k of I) s.push(k);
    n.push({
      module: g,
      version: S,
      status: Zo(Xo(h.status), I),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: I
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, b = t.overall_status ? Zo(Xo(t.overall_status), s) : Mr(s);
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
const Fr = "existing_short";
function Ur({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const b = D([]), h = D({}), g = D({}), S = j(() => {
    const _ = /* @__PURE__ */ new Map();
    for (const M of b.value) {
      const N = String(M.module || "");
      _.has(N) || _.set(N, []), _.get(N).push(M);
    }
    return Array.from(_.entries()).map(([M, N]) => ({ module: M, items: N, direct: !N.every((Q) => En(Q, e.component)) })).sort((M, N) => M.direct === N.direct ? M.module.localeCompare(N.module) : M.direct ? -1 : 1);
  }), x = j(() => b.value.filter((_) => !En(_, e.component))), I = j(() => b.value.filter((_) => !te(_))), k = j(() => b.value.length - x.value.length), w = j(() => b.value.filter((_) => _.missing === !0).map(be).filter(Boolean)), T = j(() => b.value.filter((_) => !y(_.value)).length), H = j(() => mt().length), q = D(!1), E = D(null);
  let P = null;
  const A = D(0), d = D({}), F = j(() => Object.keys(d.value).length);
  let p = 0;
  function y(_) {
    return _ == null || typeof _ == "string" && !_.trim();
  }
  function O(_) {
    return _ == null ? "" : typeof _ == "object" ? JSON.stringify(_) : String(_);
  }
  function pe(_) {
    if (_.expected_type) return _.expected_type;
    const M = [_.value, _.default, ...(_.suggestions || []).map((N) => N.value)];
    for (const N of M) {
      if (typeof N == "boolean" || typeof N == "number") return typeof N;
      if (Array.isArray(N)) return "array";
      if (N && typeof N == "object") return "object";
    }
    return "string";
  }
  function K(_, M) {
    if (typeof M != "string") return M;
    const N = M.trim(), Q = pe(_);
    if (Q === "boolean") return /^(true|false)$/.test(N) ? N === "true" : M;
    if (Q === "number" || Q === "integer") return N && Number.isFinite(Number(N)) ? Number(N) : M;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(N);
      } catch {
        return M;
      }
    return M;
  }
  function le(_, M) {
    const N = pe(_);
    return N === "array" ? Array.isArray(M) : N === "object" ? M !== null && typeof M == "object" && !Array.isArray(M) : N === "integer" ? typeof M == "number" && Number.isInteger(M) : typeof M === N && (N !== "number" || Number.isFinite(M));
  }
  function G(_) {
    const M = g.value[be(_)];
    return M !== void 0 && !y(M) && !le(_, K(_, M));
  }
  function U(_, M) {
    const N = be(_);
    if (!N || te(_)) return;
    const Q = O(M ?? ""), ne = K(_, M ?? ""), ce = y(ne) || !le(_, ne) ? void 0 : { value: typeof ne == "string" ? ne.trim() : ne, transitive: En(_, e.component) };
    if (g.value[N] === Q && JSON.stringify(h.value[N]) === JSON.stringify(ce)) return;
    g.value = { ...g.value, [N]: Q };
    const fe = { ...h.value };
    ce ? fe[N] = ce : delete fe[N], h.value = fe, i();
  }
  function se(_) {
    return G(_);
  }
  function z(_) {
    const M = pe(_);
    return M === "boolean" ? "expects true or false" : `expects ${M === "integer" || M === "object" || M === "array" ? "an" : "a"} ${M}`;
  }
  const B = j(() => b.value.filter(G).map(be).filter(Boolean));
  function Z(_) {
    const M = g.value[be(_)];
    return M !== void 0 ? M : O(_.value);
  }
  function J(_) {
    return _.missing === !0;
  }
  function te(_) {
    return En(_, e.component) && _.missing !== !0 && _.value_source !== "provided" && _.value_source !== "provided_bare" && !(be(_) in h.value) && !(be(_) in g.value);
  }
  function ie() {
    const _ = [], M = [];
    for (const [N, Q] of Object.entries(h.value))
      (Q.transitive ? M : _).push({ name: N, value: Q.value });
    return { parameters: _, requirement_bindings: M };
  }
  function ve(_) {
    const M = /* @__PURE__ */ new Set(), N = [];
    for (const Q of _.suggestions || []) {
      const ne = O(Q.value).trim();
      if (!ne || M.has(ne)) continue;
      M.add(ne);
      const ce = String(Q.label || ne).trim(), fe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      N.push({ label: ce && ce !== ne ? `${ce} (${ne})` : ne, value: ne, title: fe });
    }
    return N;
  }
  function ge(_) {
    for (const M of t.value?.recommended_parameters || [])
      if (M.name === _ && O(M.value).trim() !== "") return O(M.value);
    return "";
  }
  function Pe(_) {
    const M = new Set((_.suggestions || []).filter((N) => N.source === Fr).map((N) => O(N.value).trim()).filter(Boolean));
    return M.size === 1 ? [...M][0] : "";
  }
  function Xe(_) {
    const M = be(_);
    if (!M || te(_) || !y(Z(_))) return "";
    const N = Pe(_);
    if (N) return N;
    const Q = ge(M).trim();
    if (Q) return Q;
    const ne = O(_.default).trim();
    if (ne) return ne;
    const ce = ve(_).map((Ce) => Ce.value).filter(Boolean);
    if (ce.length === 1) return ce[0];
    const fe = _t(_);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function _t(_) {
    return String(_.expected_kind || "").trim() !== "security.scope" ? [] : (_.suggestions || []).map((M) => {
      const N = O(M.value).trim(), Q = String(M.label || "").toLowerCase(), ne = String(M.description || "").toLowerCase();
      let ce = 0;
      return N || (ce -= 1e3), (Q.includes("system") || ne.includes("system") || ne.includes("internal")) && (ce -= 50), (Q.includes("admin") || ne.includes("full access") || ne.includes("assign sparingly")) && (ce -= 50), (ne.includes("signed-in") || ne.includes("authenticated")) && (ce += 30), (Q === "user" || Q === "member") && (ce += 20), { value: N, score: ce };
    }).filter((M) => M.value).sort((M, N) => N.score - M.score || M.value.localeCompare(N.value));
  }
  function mt() {
    const _ = [];
    for (const M of I.value) {
      if (!J(M)) continue;
      const N = be(M), Q = Xe(M);
      N && Q && _.push({ name: N, value: Q });
    }
    return _;
  }
  function Ae(_) {
    return Xe(_) !== "";
  }
  function $t(_) {
    const M = be(_), N = Xe(_);
    if (!M || !N) {
      s.value = "requirements", A.value++;
      return;
    }
    U(_, N);
  }
  function bt() {
    const _ = mt();
    if (!_.length) {
      s.value = "requirements", A.value++;
      return;
    }
    for (const M of _) {
      const N = b.value.find((Q) => be(Q) === M.name);
      N && U(N, String(M.value));
    }
  }
  function Je() {
    return I.value.filter((_) => y(Z(_)) && (_.missing || _.value_source === "conflict" || _.expected_type || ve(_).length)).map((_) => ({ name: _.full_id || be(_) }));
  }
  const ht = j(() => Je().length);
  function vt(_, M) {
    return y(M) || !le(_, M) ? !1 : !_.expected_kind || !!_.suggestions?.some((N) => N.value === M);
  }
  function Ue(_) {
    const M = { ...d.value };
    for (const N of _) {
      const Q = M[N];
      Q?.value !== void 0 && (delete M[N], U(Q, Q.value));
    }
    return M;
  }
  async function xt(_) {
    if (!f.value || q.value) return;
    const M = Ue(_), N = p;
    if (await l(), N !== p || !f.value) return;
    const Q = {};
    for (const ne of I.value) {
      const ce = be(ne), fe = M[ce];
      fe && y(Z(ne)) && ne.expected_type === fe.expected_type && ne.expected_kind === fe.expected_kind && vt(ne, fe.value) && (Q[ce] = fe);
    }
    d.value = Q;
  }
  function gt(_) {
    const M = { ...d.value };
    for (const N of _) delete M[N];
    d.value = M;
  }
  function Oe(_) {
    !f.value || q.value || Ue(_);
  }
  async function yt(_) {
    const M = Je();
    if (!f.value || !M.length || q.value) return;
    ct();
    const N = p, Q = new AbortController();
    P = Q, q.value = !0, E.value = null, d.value = {}, await new Promise((ne) => {
      let ce = !1, fe = !1;
      const Ce = (et) => {
        if (ce) return;
        if (ce = !0, clearTimeout(Re), Q.signal.aborted || N !== p || P !== Q) {
          ne();
          return;
        }
        P = null;
        const Ee = et && typeof et == "object" ? et : {};
        if (Ee.success === !0) {
          const ye = new Set(M.map((Ie) => Ie.name)), tt = {}, nt = new Map((Ee.requirements || []).map((Ie) => [Ie.full_id, Ie]));
          b.value = b.value.map((Ie) => ({
            ...Ie,
            resolution_error: nt.get(Ie.full_id)?.resolution_error
          }));
          for (const Ie of Ee.parameters || []) {
            const Ne = b.value.find((ot) => (ot.full_id || be(ot)) === Ie.name || be(ot) === Ie.name);
            if (!Ne || !ye.has(Ne.full_id || be(Ne)) || !vt(Ne, Ie.value) || typeof Ie.reason != "string" || !Ie.reason.trim()) {
              E.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            tt[be(Ne)] = { ...Ne, value: Ie.value, choice_reason: Ie.reason };
          }
          d.value = tt, Object.keys(tt).length ? E.value = { tone: "success", message: "Review AI suggestions before applying." } : E.value || (E.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          E.value = {
            tone: "warning",
            code: Ee.code,
            kind: Ee.kind,
            details: Ee.details,
            message: Ee.error || "AI could not resolve these settings. Choose a value manually."
          };
        q.value = !1, ne();
      }, Re = setTimeout(() => {
        Ce({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        ce || (ce = !0, clearTimeout(Re), ne());
      }, { once: !0 });
      const Se = n.value, Qe = {
        component: Se?.component || e.component,
        ...Se?.version ? { version: Se.version } : {},
        ...Se?.id ? { current_id: Se.id } : {},
        parameters: Se?.parameters || [],
        requirement_bindings: Se?.requirement_bindings || [],
        requirements: M,
        signal: Q.signal,
        accept: () => {
          ce || (fe = !0);
        },
        respond: Ce
      };
      _?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: Qe, bubbles: !0, composed: !0 })), fe || Ce({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function Ot(_) {
    t.value = _, b.value = (_.requirements || []).filter((N) => N.name !== "required_setup" && N.short_name !== "required_setup");
    const M = new Set(b.value.map(be));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([N]) => M.has(N))), g.value = Object.fromEntries(Object.entries(g.value).filter(([N]) => {
      const Q = b.value.find((ne) => be(ne) === N);
      return Q !== void 0 && G(Q);
    }));
  }
  function ct() {
    P?.abort(), P = null, q.value = !1, p++, d.value = {}, E.value = null;
  }
  function Lt() {
    ct(), b.value = [], h.value = {}, g.value = {}, q.value = !1, E.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: F,
    acceptSuggestions: xt,
    rejectSuggestions: gt,
    editSuggestions: Oe,
    displayValue: O,
    requirements: b,
    requirementGroups: S,
    rootRequirements: x,
    editableRequirements: I,
    transitiveRequirementCount: k,
    missingRequirements: w,
    boundRequirementCount: T,
    autoFitCount: H,
    aiResolving: q,
    aiResolutionNotice: E,
    typeInvalidRequirements: B,
    highlightTick: A,
    aiResolvableCount: ht,
    setParameter: U,
    requirementTypeInvalid: se,
    requirementTypeHint: z,
    requirementValue: Z,
    requirementMissing: J,
    requirementReadOnly: te,
    requirementOptions: ve,
    intent: ie,
    applyPlan: Ot,
    recommendedValueFor: ge,
    autoFitValue: Xe,
    canAutoFitRequirement: Ae,
    autoFitRequirement: $t,
    autoFitRequirements: bt,
    resolveRequirementsWithAI: yt,
    abortAI: ct,
    resetRequirements: Lt
  };
}
function eo(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Nr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = D(Pn()), l = D(/* @__PURE__ */ new Set()), f = D(!1);
  let b = 0, h = null;
  const g = j(() => i.value.findings.filter(Pr)), S = j(() => i.value.findings.filter(Rr)), x = j(() => g.value.filter((E) => !l.value.has(E.id)));
  function I(E) {
    const P = new Set(l.value);
    P.add(E.id), l.value = P;
  }
  function k() {
    const E = new Set(l.value);
    for (const P of g.value) E.add(P.id);
    l.value = E;
  }
  function w(E) {
    const P = E ? eo(E) : null;
    P !== h && (b++, h = P, i.value = { ...Pn(), total: E?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function T() {
    const E = n.value?.install_payload;
    if (!t || !e.component || !s.value || !E) return;
    const P = n.value?.graph || [], A = eo(P), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: P.length };
    try {
      const F = await t.scan({ component: E.component, version: E.version });
      if (d !== b) return;
      const p = Br(F);
      if (eo(p.modules) !== A)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (F) {
      if (d === b) {
        let p = "error", y = Me(F, "The reviewer did not return a result.");
        F instanceof ut && (F.code === "TIMEOUT" || F.status === 504 ? (p = "timed_out", F.code !== "TIMEOUT" && (y = "The reviewer did not respond before the deadline.")) : (F.code === "UNAVAILABLE" || F.code === "UNKNOWN" || F.code === "NETWORK" || F.status === 404 || F.status === 503) && (p = "unavailable")), i.value = { ...Pn(), status: p, total: P.length, error: y };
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
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: g, notes: S, unacknowledgedSoft: x, acknowledge: I, acknowledgeAllSoft: k, resetScanForPlan: w, runScanNow: T, skipScan: H, cancelScan: q };
}
const Hr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, to = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function jr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Kr(e, t) {
  const n = So(qn), s = D("overview"), i = D(""), l = D("pin"), f = D([]), b = D(!1), h = j(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), g = j(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function S() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const x = j(() => e.installedDep ? rt(e.installedDep) : ""), I = D(""), k = D(!1), w = D(null), T = D(null), H = D(!1), q = D(!1), E = D(null), P = D(null), A = D(null), d = j(() => (w.value?.graph || []).filter((W) => W.direct || W.module === e.component)), F = j(() => (w.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = j(() => us(w.value?.graph || [])), y = j(() => {
    const W = [], ke = (we, _e) => {
      for (const Ye of we)
        W.push({ ...Ye, level: _e }), ke(Ye.children, _e + 1);
    };
    return ke(p.value, 0), W;
  }), O = j(() => w.value?.module_count || w.value?.graph?.length || 0), pe = j(() => (w.value?.graph || []).reduce((W, ke) => W + (ke.size_bytes || 0), 0));
  function K(W) {
    return ps(W, { currentVersion: x.value, targetModule: e.component });
  }
  const le = Ur({ props: e, plan: w, plannedRequest: T, activeSection: s, invalidatePlan: zt, refreshPlan: pt, planCurrent: q }), {
    pendingSuggestions: G,
    pendingCount: U,
    acceptSuggestions: se,
    rejectSuggestions: z,
    editSuggestions: B,
    displayValue: Z,
    requirements: J,
    requirementGroups: te,
    rootRequirements: ie,
    transitiveRequirementCount: ve,
    editableRequirements: ge,
    missingRequirements: Pe,
    boundRequirementCount: Xe,
    autoFitCount: _t,
    aiResolvableCount: mt,
    aiResolving: Ae,
    aiResolutionNotice: $t,
    resolveRequirementsWithAI: bt,
    highlightTick: Je,
    setParameter: ht,
    requirementValue: vt,
    requirementMissing: Ue,
    requirementReadOnly: xt,
    requirementOptions: gt,
    typeInvalidRequirements: Oe,
    requirementTypeInvalid: yt,
    requirementTypeHint: Ot,
    canAutoFitRequirement: ct,
    autoFitRequirement: Lt,
    autoFitRequirements: _,
    intent: M,
    applyPlan: N,
    resetRequirements: Q,
    abortAI: ne
  } = le, ce = D("up"), fe = D([]), Ce = j(() => fe.value.length > 0), Re = j({
    get: () => Ce.value ? "up" : ce.value,
    set: (W) => {
      ce.value = W;
    }
  }), Se = j(() => Ce.value ? [to[0]] : to), Qe = j(() => w.value?.migrations || []), et = j(() => w.value?.dependency?.id || w.value?.install_payload?.id || ""), Ee = Nr({ props: e, hub: n, plan: w, planCurrent: q }), {
    scan: ye,
    acknowledged: tt,
    criticalConfirmed: nt,
    softFindings: Ie,
    notes: Ne,
    unacknowledgedSoft: ot,
    acknowledge: en,
    acknowledgeAllSoft: Vt,
    resetScanForPlan: Bt,
    runScanNow: Ft,
    skipScan: Ut,
    cancelScan: kt
  } = Ee, Ke = j(() => ye.value.findings.length - Ne.value.length), tn = j(() => {
    const W = H.value || Ae.value ? { tone: "loading" } : U.value ? { tone: "warn", badge: String(U.value) } : Pe.value.length || Oe.value.length ? { tone: "danger", badge: String(Pe.value.length + Oe.value.length) } : J.value.length ? { tone: "ok" } : { tone: "none" }, ke = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[ye.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: H.value ? { tone: "loading" } : E.value ? { tone: "danger" } : w.value ? { tone: "none", badge: String(O.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: ke, badge: Ke.value ? String(Ke.value) : void 0 },
      review: Qe.value.length ? { tone: "none", badge: String(Qe.value.length) } : { tone: "none" }
    };
  }), He = D(!1), De = D(!1), ze = D(null), V = D(null), L = D(null), xe = D(null), In = j(() => oo(ze.value || xe.value)), Nt = D(""), nn = D(0);
  let Ht = null, wt = null, We = 0, jt = 0, St = 0;
  function At() {
    Nt.value = "", nn.value = 0;
    const W = Date.now();
    Ht = setInterval(() => {
      nn.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ke = ms("keeper.hub", (we) => {
        const _e = Hr[jr(we)];
        _e && (Nt.value = _e);
      });
      wt = typeof ke == "function" ? ke : null;
    } catch {
      wt = null;
    }
  }
  function Kt() {
    if (Ht && (clearInterval(Ht), Ht = null), wt) {
      try {
        wt();
      } catch {
      }
      wt = null;
    }
  }
  function it() {
    const { parameters: W, requirement_bindings: ke } = M(), _e = [...(e.mode === "update" ? Bn(e.installedDep?.parameters) : []).filter((Ye) => !W.some((R) => R.name === Ye.name || !Ye.name.includes(":") && R.name.split(":").pop() === Ye.name)), ...W];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Re.value,
      parameters: _e.length ? _e : void 0,
      requirement_bindings: ke.length ? ke : void 0
    };
  }
  function Cn(W, ke) {
    const we = ci?.toast;
    typeof we == "function" && we({ severity: W === "ok" ? "success" : "error", summary: ke });
  }
  async function _n(W) {
    const ke = w.value;
    if (!n || !e.component || !ke || !q.value || Jt(ke) || U.value || Ae.value) return;
    const we = ++St, _e = () => we === St && e.open;
    W ? De.value = !0 : He.value = !0, ze.value = null, L.value = null, V.value = null, xe.value = null, W || At();
    let Ye = !1;
    try {
      if (!W && e.mode === "update" && e.component === ho) {
        if (await vo(n)) throw new Error(Ai);
        if (!_e()) return;
      }
      const R = await Fn(n, ke, W);
      if (!_e() || (W || await fs(n, fe.value, {
        isCurrent: _e,
        onPhase: (me) => {
          Nt.value = me;
        }
      }), !_e())) return;
      if (ze.value = R, !W) {
        const me = e.mode === "update" ? "updated" : "installed";
        Cn("ok", `Module ${me}: ${R.dependency?.id || e.component}`), bo(), Ye = !0;
      }
    } catch (R) {
      if (!_e()) return;
      dt("install:run", R), R instanceof ut && (L.value = R.code, xe.value = R.details), V.value = Me(R, W ? "preview failed" : "install failed"), Cn("error", V.value);
    } finally {
      we === St && (W ? De.value = !1 : (He.value = !1, Kt()));
    }
    Ye && t("changed");
  }
  const Ge = j(() => !w.value || E.value ? "modules" : U.value || Ae.value || Pe.value.length || Oe.value.length || !q.value || Jt(w.value) ? "requirements" : ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !nt.value || ot.value.length ? "scan" : null), st = j(() => He.value || De.value || H.value || !w.value || !!E.value || !q.value || U.value > 0 || Ae.value || ye.value.status === "scanning" || s.value === "scan" && ye.value.status === "idle"), $n = j(() => {
    if (U.value) return `Review ${U.value} AI suggestion${U.value === 1 ? "" : "s"}`;
    if (Ae.value) return "Resolving settings…";
    if (!q.value) return "Validating settings…";
    const W = Pe.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), on = j(() => He.value || De.value || H.value || !w.value || !!E.value || !q.value || U.value > 0 || Ae.value), xn = j(() => He.value ? e.mode === "update" ? "Updating…" : "Installing…" : ye.value.status === "scanning" ? "Waiting for security scan…" : Ge.value === "scan" && ye.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ye.value.status === "timed_out" && (!Ge.value || Ge.value === "scan") ? Ge.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ge.value === "scan" && s.value === "scan" && (ye.value.status === "warnings" || ye.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Et() {
    if (st.value) return;
    const W = Ge.value;
    if (W === "requirements") {
      s.value = "requirements", Je.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !nt.value || (Vt(), Ge.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    _n(!1);
  }
  function On() {
    if (!w.value || !q.value || Jt(w.value) || U.value || Ae.value || Oe.value.length) {
      s.value = "requirements", Je.value++;
      return;
    }
    s.value = "review", _n(!0);
  }
  async function pt() {
    if (!n || !e.component) return;
    je && (clearTimeout(je), je = null);
    const W = ++We;
    q.value = !1, H.value = !0, E.value = null, P.value = null, A.value = null;
    const ke = it();
    try {
      const we = await n.planInstall(ke);
      if (W !== We || !e.open) return;
      const _e = cs(we.requirements || []);
      if (fe.value = _e, W !== We) return;
      T.value = ke, N(we), q.value = Oe.value.length === 0, Bt(we.graph || []);
    } catch (we) {
      if (W !== We || !e.open) return;
      dt("install:plan", we), w.value = null, T.value = null, ye.value = Pn(), E.value = Me(we, "failed to plan install"), we instanceof ut && (P.value = we.code, A.value = we.details);
    } finally {
      W === We && (H.value = !1);
    }
  }
  let je = null;
  function zt() {
    We++, q.value = !1, ne(), Ln();
  }
  function Ln() {
    je && clearTimeout(je), je = setTimeout(() => {
      pt();
    }, 350);
  }
  async function Gn() {
    if (f.value = [], !(!n || !e.component)) {
      b.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        dt("install:versions", W);
      } finally {
        b.value = !1;
      }
    }
  }
  async function Yn() {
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
  function Zn() {
    We++, s.value = "overview", w.value = null, T.value = null, q.value = !1, H.value = !1, fe.value = [], He.value = !1, De.value = !1, E.value = null, P.value = null, A.value = null, Re.value = "up", ze.value = null, V.value = null, L.value = null, xe.value = null, Q(), Bt(), I.value = "", f.value = [];
  }
  async function Xn() {
    const W = ++jt;
    Zn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Gn(), Yn()]), !(!e.open || W !== jt) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await pt());
  }
  Fe(() => e.open, (W) => {
    if (W) {
      Xn();
      return;
    }
    ne(), Kt(), St++, He.value = !1, De.value = !1, jt++, We++, kt(), je && (clearTimeout(je), je = null);
  }, { immediate: !0 }), Fe([i, l], () => {
    e.open && n && zt();
  }, { flush: "sync" }), Fe(Re, () => {
    e.open && n && (w.value || H.value) && zt();
  }, { flush: "sync" }), ko(() => {
    St++, ne(), Kt(), jt++, We++, kt(), je && clearTimeout(je);
  });
  function An() {
    ne(), St++, He.value = !1, De.value = !1, Kt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: tn,
    blockingSection: Ge,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: b,
    versionMeta: g,
    currentVersion: x,
    // overview
    readme: I,
    readmeLoading: k,
    // plan
    plan: w,
    planCurrent: q,
    planLoading: H,
    planError: E,
    planCode: P,
    planErrorDetails: A,
    directModules: d,
    transitiveModules: F,
    planTree: p,
    planRows: y,
    moduleCount: O,
    totalSize: pe,
    badgesForNode: K,
    // requirements
    requirements: J,
    requirementGroups: te,
    rootRequirements: ie,
    editableRequirements: ge,
    transitiveRequirementCount: ve,
    missingRequirements: Pe,
    boundRequirementCount: Xe,
    autoFitCount: _t,
    aiResolvableCount: mt,
    aiResolving: Ae,
    aiResolutionNotice: $t,
    resolveRequirementsWithAI: bt,
    pendingSuggestions: G,
    pendingCount: U,
    acceptSuggestions: se,
    rejectSuggestions: z,
    editSuggestions: B,
    displayValue: Z,
    highlightTick: Je,
    setParameter: ht,
    requirementValue: vt,
    requirementMissing: Ue,
    requirementReadOnly: xt,
    requirementOptions: gt,
    requirementConfiguredBy: ds,
    typeInvalidRequirements: Oe,
    requirementTypeInvalid: yt,
    requirementTypeHint: Ot,
    canAutoFitRequirement: ct,
    autoFitRequirement: Lt,
    autoFitRequirements: _,
    // review / options
    requiredSetup: Ce,
    migrationPolicy: Re,
    migrationOptions: Se,
    migrations: Qe,
    destinationId: et,
    INSTALL_MIGRATION_OPTIONS: to,
    // scan
    scan: ye,
    acknowledged: tt,
    criticalConfirmed: nt,
    softFindings: Ie,
    notes: Ne,
    scanIssueCount: Ke,
    unacknowledgedSoft: ot,
    acknowledge: en,
    acknowledgeAllSoft: Vt,
    runScanNow: Ft,
    skipScan: Ut,
    // execution
    running: He,
    dryRunning: De,
    result: ze,
    resultError: V,
    resultCode: L,
    resultErrorDetails: xe,
    resultExecution: In,
    executionStepLabel: ui,
    progressPhase: Nt,
    elapsedSec: nn,
    requirementStatusMessage: $n,
    primaryDisabled: st,
    previewDisabled: on,
    primaryLabel: xn,
    primaryAction: Et,
    preview: On,
    refreshPlan: pt,
    close: An
  };
}
const qr = { class: "km-2p-head-icon" }, Wr = { class: "km-2p-head-text" }, Gr = { class: "km-2p-head-title" }, Yr = { class: "km-2p-head-sub" }, Zr = { class: "km-dim km-mono" }, Xr = { class: "km-2p" }, Jr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Qr = ["onClick"], eu = { class: "km-2p-navlabel" }, tu = { class: "km-2p-navstatus" }, nu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, ou = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, iu = {
  key: 4,
  class: "km-navbadge"
}, su = { class: "km-sec" }, au = { class: "km-ov-hero" }, lu = { class: "km-ov-icon" }, ru = { class: "km-grow km-min0" }, uu = { class: "km-row-wrap" }, du = { class: "km-ov-name" }, cu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, pu = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, fu = { class: "km-ov-org km-mono" }, mu = {
  key: 0,
  class: "km-ov-desc"
}, bu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, hu = {
  key: 2,
  class: "km-hint"
}, vu = { class: "km-field" }, gu = { class: "km-ver-row" }, yu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, ku = ["aria-pressed"], wu = ["title"], Su = ["aria-pressed"], Iu = { class: "km-hint" }, Cu = { class: "km-ov-meta" }, _u = { class: "km-meta-row" }, $u = {
  key: 0,
  class: "km-meta-row"
}, xu = {
  key: 1,
  class: "km-meta-row"
}, Ou = ["title"], Lu = {
  key: 2,
  class: "km-meta-row"
}, Au = {
  key: 3,
  class: "km-meta-row"
}, Eu = {
  key: 4,
  class: "km-meta-row"
}, zu = {
  key: 5,
  class: "km-meta-row"
}, Tu = {
  key: 3,
  class: "km-loading"
}, Mu = {
  key: 4,
  class: "km-ov-readme"
}, Pu = { class: "km-sec" }, Ru = {
  key: 1,
  class: "km-msg km-msg-err"
}, Du = {
  key: 0,
  class: "km-code"
}, Vu = { class: "km-sec-title" }, Bu = {
  key: 0,
  class: "km-dim"
}, Fu = { class: "km-mlist" }, Uu = ["title"], Nu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Hu = { class: "km-mrow-badge kx-tag-caps" }, ju = { class: "km-mrow-name km-mono" }, Ku = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, qu = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Wu = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Gu = { class: "km-sec" }, Yu = {
  key: 1,
  class: "km-empty-inline"
}, Zu = { class: "km-sec-title" }, Xu = { class: "km-dim" }, Ju = { class: "km-req-toolbar" }, Qu = {
  key: 0,
  class: "km-code"
}, ed = {
  key: 1,
  class: "km-code"
}, td = {
  key: 2,
  class: "km-mono"
}, nd = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, od = { class: "km-grow" }, id = { class: "km-req-group-head" }, sd = { class: "km-mono" }, ad = {
  key: 0,
  class: "km-dim"
}, ld = { class: "km-req-meta" }, rd = { class: "km-mono km-req-name" }, ud = {
  key: 0,
  class: "km-req-flag"
}, dd = {
  key: 1,
  class: "km-chip km-mono"
}, cd = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], pd = ["id"], fd = ["value", "title"], md = {
  key: 1,
  class: "km-readonly-field km-mono"
}, bd = { class: "km-req-foot" }, hd = {
  key: 0,
  class: "km-req-src"
}, vd = {
  key: 1,
  class: "km-req-invalid"
}, gd = {
  key: 2,
  class: "km-req-invalid"
}, yd = {
  key: 3,
  class: "km-req-info"
}, kd = {
  key: 4,
  class: "km-req-info"
}, wd = ["aria-label"], Sd = { class: "km-mono" }, Id = { class: "km-row-gap" }, Cd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, _d = { class: "km-code" }, $d = { key: 0 }, xd = {
  key: 4,
  class: "km-req-desc"
}, Od = { class: "km-sec" }, Ld = { class: "km-sec-title" }, Ad = {
  key: 0,
  class: "km-scan-run"
}, Ed = {
  key: 1,
  class: "km-msg km-msg-info"
}, zd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Td = { class: "km-grow" }, Md = {
  key: 3,
  class: "km-empty-inline"
}, Pd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Rd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Dd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Vd = {
  key: 1,
  class: "km-scan-overall"
}, Bd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Fd = { class: "km-scan-mod-head" }, Ud = { class: "km-mono km-scan-mod-name" }, Nd = { class: "km-chip" }, Hd = {
  key: 0,
  class: "km-scan-mod-sum"
}, jd = { class: "km-grow km-min0" }, Kd = { class: "km-finding-head" }, qd = { class: "km-finding-title" }, Wd = {
  key: 0,
  class: "km-finding-detail"
}, Gd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Yd = ["onClick"], Zd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Xd = {
  key: 3,
  class: "km-check km-mt"
}, Jd = {
  key: 7,
  class: "km-adv km-mt"
}, Qd = { class: "km-adv-body" }, ec = { class: "km-grow km-min0" }, tc = { class: "km-finding-head" }, nc = { class: "km-finding-title" }, oc = {
  key: 0,
  class: "km-finding-detail"
}, ic = {
  key: 1,
  class: "km-finding-loc km-mono"
}, sc = { class: "km-sec" }, ac = { class: "km-sec-title" }, lc = { class: "km-review-grid" }, rc = { class: "km-review-tile" }, uc = { class: "km-review-tile" }, dc = { class: "km-review-tile" }, cc = { class: "km-review-tile" }, pc = { class: "km-field" }, fc = {
  key: 0,
  class: "km-hint"
}, mc = {
  key: 1,
  class: "km-mig-list"
}, bc = { class: "km-mono km-trunc" }, hc = { class: "km-chip" }, vc = { class: "km-hint" }, gc = { class: "km-adv" }, yc = { class: "km-adv-body" }, kc = { class: "km-meta-row" }, wc = { class: "km-mono" }, Sc = { class: "km-meta-row" }, Ic = { class: "km-mono" }, Cc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, _c = { class: "km-panel-title" }, $c = {
  key: 0,
  class: "km-dim"
}, xc = {
  key: 1,
  class: "km-dim"
}, Oc = {
  key: 0,
  class: "km-dim"
}, Lc = {
  key: 1,
  class: "km-ledger"
}, Ac = { class: "km-ledger-step" }, Ec = { class: "km-grow" }, zc = { class: "km-chip" }, Tc = {
  key: 0,
  class: "km-ledger-msg"
}, Mc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Pc = {
  key: 0,
  class: "km-code"
}, Rc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Dc = { class: "km-grow km-running-label" }, Vc = { class: "km-dim" }, Bc = {
  key: 0,
  class: "km-foot-note"
}, Fc = /* @__PURE__ */ qe({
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
    const n = e, i = Kr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = j(() => n.catalogItem || { full_name: n.component, component: n.component }), b = j(() => jn(f.value)), h = j(() => n.mode === "update" ? "Update module" : "Install module");
    function g(A) {
      const d = i.requirementOptions(A), F = i.requirementValue(A);
      return F && !d.some((p) => p.value === F) ? [{ label: `${F} (current)`, value: F }, ...d] : d;
    }
    function S(A) {
      return `km-req-options-${be(A).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function x(A) {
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
    ko(() => clearTimeout(w)), Fe(() => i.highlightTick.value, async (A, d, F) => {
      let p = !0;
      if (F(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Rt(), !p)) return;
      I.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), k.value = !0, clearTimeout(w), w = setTimeout(() => {
        k.value = !1;
      }, 1200);
    });
    function T(A) {
      return Qn[A.severity].tone;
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
    const P = j(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return Sn(() => {
      di("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (A, d) => {
      const F = Le("wc-render-markdown");
      return a(), ae(pr, {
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
          u("span", qr, [
            v(o(C), {
              icon: o(fn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Wr, [
            u("span", Gr, c(h.value), 1),
            u("span", Yr, [
              $(c(o(pn)(f.value)) + " ", 1),
              u("span", Zr, c(n.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          o(i).running.value ? (a(), r("div", Rc, [
            v(o(C), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Dc, c(P.value), 1),
            u("span", Vc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(X, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Bc, [
              v(o(C), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              $(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), ae(o(re), {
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
                d[82] || (d[82] = $(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            v(o(re), {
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
            o(i).scan.value.status === "scanning" ? (a(), ae(o(re), {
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
                d[84] || (d[84] = $(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            v(o(re), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: ee(() => [
                v(o(C), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: oe(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = $(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            v(o(re), {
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
                $(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          u("div", Xr, [
            u("nav", Jr, [
              (a(), r(X, null, de(l, (p) => u("button", {
                key: p.key,
                class: oe(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (y) => o(i).activeSection.value = p.key
              }, [
                v(o(C), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", eu, c(p.label), 1),
                u("span", tu, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), ae(o(C), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), ae(o(C), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", nu)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", ou)) : m("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", iu, c(o(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, Qr)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: I,
              class: "km-2p-main"
            }, [
              he(u("section", su, [
                u("div", au, [
                  u("span", lu, [
                    v(o(C), {
                      icon: o(fn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", ru, [
                    u("div", uu, [
                      u("span", du, c(o(pn)(f.value)), 1),
                      o(Kn)(f.value) ? (a(), r("span", cu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", pu, "deprecated")) : m("", !0)
                    ]),
                    u("div", fu, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", mu, c(f.value.description), 1)) : m("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", bu, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", hu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", vu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", gu, [
                    v(Yo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", yu, [
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        v(o(C), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = $()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, wu)
                      ], 10, ku),
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        v(o(C), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = $(" Track updates ", -1))
                      ], 10, Su)
                    ])
                  ]),
                  u("p", Iu, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", Cu, [
                  u("div", _u, [
                    v(o(C), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(Un)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", $u, [
                    v(o(C), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", xu, [
                    v(o(C), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(Io)(f.value.license)), 9, Ou)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", Lu, [
                    v(o(C), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", Au, [
                    v(o(C), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Eu, [
                    v(o(C), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Zt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", zu, [
                    v(o(C), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(Nn)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Tu, [
                  v(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = $(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", Mu, [
                  v(F, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [ln, o(i).activeSection.value === "overview"]
              ]),
              he(u("section", Pu, [
                o(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(X, null, de(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Ru, [
                  o(i).planCode.value ? (a(), r("span", Du, c(o(i).planCode.value), 1)) : m("", !0),
                  $(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(X, { key: 2 }, [
                  u("div", Vu, [
                    v(o(C), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    $(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Bu, "· " + c(o(Zt)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Fu, [
                    (a(!0), r(X, null, de(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: oe(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Dt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Zt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), ae(o(C), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Nu)),
                      u("span", Hu, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", ju, c(p.module), 1),
                      p.version ? (a(), r("span", Ku, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", qu, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(X, null, de(o(i).badgesForNode(p), (y) => (a(), r("span", {
                        key: y.label,
                        class: oe(q(y.tone))
                      }, c(y.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Wu, c(o(Zt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, Uu))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [ln, o(i).activeSection.value === "modules"]
              ]),
              he(u("section", Gu, [
                o(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(X, null, de(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(X, { key: 2 }, [
                  u("div", Zu, [
                    v(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = $(" Configuration ", -1)),
                    u("span", Xu, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", Ju, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), ae(o(re), {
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
                          class: oe(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        $(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (a(), ae(o(re), {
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
                        d[41] || (d[41] = $(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: oe(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", Qu, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", ed, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    $(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", td, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", nd, [
                    u("span", od, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    v(o(re), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        $("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    v(o(re), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        $("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    v(o(re), {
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
                  (a(!0), r(X, null, de(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", id, [
                      v(o(C), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", sd, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", ad, "dependency"))
                    ]),
                    (a(!0), r(X, null, de(p.items, (y) => (a(), r("div", {
                      key: o(be)(y),
                      class: oe(["km-req", { "is-missing": o(i).requirementMissing(y), "is-invalid": o(i).requirementTypeInvalid(y), "is-flash": k.value && (o(i).requirementMissing(y) || o(i).requirementTypeInvalid(y)) }])
                    }, [
                      u("div", ld, [
                        u("span", rd, c(y.name || o(be)(y)), 1),
                        y.required || y.missing ? (a(), r("span", ud, "required")) : m("", !0),
                        y.expected_kind ? (a(), r("span", dd, c(y.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(y) && o(i).canAutoFitRequirement(y) ? (a(), ae(o(re), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (O) => o(i).autoFitRequirement(y)
                        }, {
                          default: ee(() => [
                            v(o(C), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = $(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(y) ? (a(), r("div", md, c(o(i).requirementValue(y) || o(i).displayValue(y.default) || "not set"), 1)) : (a(), r(X, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": y.name || o(be)(y),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(y),
                          list: g(y).length ? S(y) : void 0,
                          placeholder: o(i).displayValue(y.default) || (y.expected_kind ? `Enter ${y.expected_kind} id` : "Enter registry id or value"),
                          onInput: (O) => o(i).setParameter(y, O.target.value)
                        }, null, 40, cd),
                        g(y).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(y)
                        }, [
                          (a(!0), r(X, null, de(g(y), (O) => (a(), r("option", {
                            key: O.value,
                            value: O.value,
                            title: O.title
                          }, c(O.label), 9, fd))), 128))
                        ], 8, pd)) : m("", !0)
                      ], 64)),
                      u("div", bd, [
                        x(y) ? (a(), r("span", hd, [
                          v(o(C), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" " + c(x(y)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(y) ? (a(), r("span", vd, [
                          v(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" " + c(o(i).requirementTypeHint(y)), 1)
                        ])) : y.invalid ? (a(), r("span", gd, [
                          v(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          $(" " + c(y.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(y) && !o(i).canAutoFitRequirement(y) ? (a(), r("span", yd, [
                          v(o(C), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = $(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(y) ? (a(), r("span", kd, [
                          v(o(C), {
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
                        u("div", Sd, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(be)(y)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(be)(y)].choice_reason), 1),
                        u("div", Id, [
                          v(o(re), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (O) => o(i).acceptSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              $("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(re), {
                            size: "small",
                            severity: "secondary",
                            onClick: (O) => o(i).rejectSuggestions([o(be)(y)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              $("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(re), {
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
                      ], 8, wd)) : m("", !0),
                      y.resolution_error ? (a(), r("div", Cd, [
                        u("span", _d, c(y.resolution_error.kind || y.resolution_error.code), 1),
                        $(" " + c(y.resolution_error.message) + " ", 1),
                        y.resolution_error.details ? (a(), r("pre", $d, c(JSON.stringify(y.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      y.description ? (a(), r("div", xd, c(y.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Yu, [
                  v(o(C), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [ln, o(i).activeSection.value === "requirements"]
              ]),
              he(u("section", Od, [
                u("div", Ld, [
                  v(o(C), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = $(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", Ad, [
                  v(o(C), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  v(o(re), {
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
                      d[53] || (d[53] = $(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  v(o(re), {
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
                      d[54] || (d[54] = $(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Ed, [
                  v(o(C), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = $(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  v(o(re), {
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
                      d[56] || (d[56] = $(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", zd, [
                  v(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Td, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", Md, [
                  v(o(C), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Pd, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  $(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(re), {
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
                      d[58] || (d[58] = $(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Rd, [
                  v(o(C), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  $(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(re), {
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
                      d[60] || (d[60] = $(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(X, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Dd, [
                    v(o(C), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    $(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    v(o(re), {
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
                        d[62] || (d[62] = $(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", Vd, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Bd, [
                    v(o(C), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = $(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(X, null, de(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Fd, [
                      u("span", {
                        class: oe(["km-dot", H(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", Ud, [
                        $(c(p.module), 1),
                        p.version ? (a(), r(X, { key: 0 }, [
                          $("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Nd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Hd, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(X, null, de(p.findings.filter((y) => y.severity !== "info"), (y) => (a(), r("div", {
                      key: y.id,
                      class: oe(["km-finding", `km-sev-${T(y)}`])
                    }, [
                      v(o(C), {
                        icon: o(Qn)[y.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", jd, [
                        u("div", Kd, [
                          u("span", qd, c(y.title), 1)
                        ]),
                        y.detail ? (a(), r("div", Wd, c(y.detail), 1)) : m("", !0),
                        y.location ? (a(), r("div", Gd, c(y.location), 1)) : m("", !0),
                        y.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: oe(["km-ack", { done: o(i).acknowledged.value.has(y.id) }]),
                          onClick: (O) => o(i).acknowledge(y)
                        }, [
                          v(o(C), {
                            icon: o(i).acknowledged.value.has(y.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          $(" " + c(o(i).acknowledged.value.has(y.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Yd)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((y) => y.severity !== "info") ? m("", !0) : (a(), r("p", Zd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", Xd, [
                    he(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Qi, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", Jd, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", Qd, [
                    (a(!0), r(X, null, de(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: oe(["km-finding", `km-sev-${T(p)}`])
                    }, [
                      v(o(C), {
                        icon: o(Qn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", ec, [
                        u("div", tc, [
                          u("span", nc, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", oc, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", ic, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [ln, o(i).activeSection.value === "scan"]
              ]),
              he(u("section", sc, [
                u("div", ac, [
                  v(o(C), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = $(" Review & install", -1))
                ]),
                u("div", lc, [
                  u("div", rc, [
                    v(o(C), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", uc, [
                    v(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", dc, [
                    v(o(C), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", cc, [
                    v(o(C), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", pc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  v(Yo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", fc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", mc, [
                    (a(!0), r(X, null, de(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(C), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", bc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", hc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", vc, [
                    v(o(C), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = $(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", gc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", yc, [
                    u("div", kc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", wc, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", Sc, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", Ic, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", Cc, [
                  u("div", _c, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(X, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", $c, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", xc, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(X, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", Oc, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", Lc, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(X, null, de(o(i).resultExecution.value, (p, y) => (a(), r("div", {
                    key: `${p.step}-${y}`,
                    class: oe(["km-ledger-row", E(p.status)])
                  }, [
                    u("span", Ac, c(y + 1), 1),
                    u("span", Ec, c(o(i).executionStepLabel(p)), 1),
                    u("span", zc, c(p.status), 1),
                    p.message ? (a(), r("span", Tc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", Mc, [
                  o(i).resultCode.value ? (a(), r("span", Pc, c(o(i).resultCode.value), 1)) : m("", !0),
                  $(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [ln, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Uc = { class: "mod-icon" }, Nc = { class: "mod-name kx-cut" }, Hc = { class: "mod-tags" }, jc = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Kc = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, qc = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, Wc = { class: "hub-tag kx-tag-sm" }, Gc = { class: "mod-org kx-cut" }, Yc = { class: "mod-desc" }, Zc = { class: "mod-foot" }, Xc = { class: "foot-stat" }, Jc = {
  key: 0,
  class: "foot-stat"
}, Qc = ["title"], ep = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, no = /* @__PURE__ */ qe({
  __name: "ModuleCard",
  props: {
    module: {}
  },
  emits: ["open"],
  setup(e) {
    const t = e, n = j(() => t.module);
    return (s, i) => (a(), r("button", {
      type: "button",
      class: "hub-card",
      style: Dt({ "--accent": o(jn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", Uc, [
        v(o(C), {
          icon: o(fn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      he((a(), r("span", Nc, [
        $(c(o(pn)(n.value)), 1)
      ])), [
        [o($e)]
      ]),
      u("span", Hc, [
        o(Kn)(n.value) ? (a(), r("span", jc, "app")) : m("", !0),
        o(Dn)(n.value) ? (a(), r("span", Kc, [
          v(o(C), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = $("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", qc, "deprecated")) : m("", !0),
        u("span", Wc, c(n.value.latest_version || "—"), 1)
      ]),
      he((a(), r("span", Gc, [
        $(c(o(wo)(n.value)), 1)
      ])), [
        [o($e)]
      ]),
      he((a(), r("span", Yc, [
        $(c(n.value.description), 1)
      ])), [
        [o($e)]
      ]),
      u("span", Zc, [
        u("span", Xc, [
          v(o(C), {
            icon: "tabler:download",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          $(" " + c(o(Un)(n.value.total_downloads)), 1)
        ]),
        n.value.favorites_count ? (a(), r("span", Jc, [
          v(o(C), {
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
        }, c(o(Io)(n.value.license)), 9, Qc)) : m("", !0),
        n.value.update_time ? (a(), r("span", ep, c(o(Nn)(n.value.update_time, { maxUnit: "year" })), 1)) : m("", !0)
      ])
    ], 4));
  }
}), tp = { class: "d-hero" }, np = { class: "d-hero-icon" }, op = { class: "km-min0" }, ip = { class: "d-hero-head" }, sp = { class: "d-hero-name kx-cut" }, ap = { class: "hub-tag kx-tag-sm" }, lp = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, rp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, up = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, dp = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, cp = { class: "d-hero-org kx-cut" }, pp = { class: "d-hero-body" }, fp = {
  key: 0,
  class: "d-hero-desc"
}, mp = { class: "d-hero-actions" }, bp = ["href"], hp = ["href"], vp = { class: "d-grid" }, gp = { class: "d-side" }, yp = { class: "d-block" }, kp = { class: "d-row" }, wp = { class: "d-row-v kx-cut" }, Sp = {
  key: 0,
  class: "d-row"
}, Ip = { class: "d-row-v kx-cut" }, Cp = {
  key: 1,
  class: "d-row"
}, _p = ["title"], $p = {
  key: 2,
  class: "d-row"
}, xp = { class: "d-row-v kx-cut" }, Op = {
  key: 3,
  class: "d-row"
}, Lp = { class: "d-row-v kx-cut" }, Ap = {
  key: 4,
  class: "d-row"
}, Ep = { class: "d-row-v kx-cut" }, zp = {
  key: 5,
  class: "d-row"
}, Tp = { class: "d-row-v kx-cut" }, Mp = {
  key: 6,
  class: "d-row"
}, Pp = { class: "d-row-v kx-cut" }, Rp = {
  key: 0,
  class: "d-block"
}, Dp = { class: "d-words" }, Vp = {
  key: 1,
  class: "d-block"
}, Bp = { class: "km-dep-list" }, Fp = { class: "km-trunc" }, Up = { class: "km-dim" }, Np = {
  key: 2,
  class: "d-block"
}, Hp = { class: "d-words" }, jp = { class: "d-main" }, Kp = { class: "d-tabs" }, qp = ["disabled"], Wp = {
  key: 0,
  class: "km-dim"
}, Gp = { class: "d-tab-body" }, Yp = {
  key: 0,
  class: "km-loading"
}, Zp = {
  key: 0,
  class: "d-empty"
}, Xp = {
  key: 1,
  class: "rm"
}, Jp = {
  key: 2,
  class: "km-stack-lg"
}, Qp = { key: 0 }, ef = { class: "d-block-title d-accent" }, tf = { class: "km-dim" }, nf = { class: "km-2col" }, of = { class: "d-field-i" }, sf = { class: "km-grow km-min0" }, af = { class: "d-cfg-name" }, lf = {
  key: 0,
  class: "d-cfg-desc"
}, rf = { key: 1 }, uf = { class: "d-block-title" }, df = { class: "km-2col" }, cf = { class: "d-field-i d-field-i-req" }, pf = { class: "km-grow km-min0" }, ff = { class: "d-cfg-name" }, mf = {
  key: 0,
  class: "d-cfg-desc"
}, bf = { class: "d-field-i d-field-i-req" }, hf = { class: "km-grow km-min0" }, vf = { class: "d-cfg-name" }, gf = {
  key: 0,
  class: "d-cfg-desc"
}, yf = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, kf = { class: "d-block-title" }, wf = { key: 0 }, Sf = { class: "d-sub" }, If = { class: "d-words" }, Cf = {
  key: 1,
  class: "km-muted"
}, _f = {
  key: 1,
  class: "km-muted"
}, $f = {
  key: 2,
  class: "km-stack"
}, xf = { class: "km-group-head" }, Of = { class: "km-dim" }, Lf = { class: "km-2col" }, Af = { class: "d-entry-name" }, Ef = { class: "d-entry-id" }, zf = {
  key: 0,
  class: "km-muted"
}, Tf = {
  key: 1,
  class: "d-vers"
}, Mf = { class: "d-ver-tag" }, Pf = {
  key: 0,
  class: "km-dim"
}, Rf = {
  key: 1,
  class: "km-dim km-inline"
}, Df = {
  key: 2,
  class: "km-dim"
}, Vf = /* @__PURE__ */ qe({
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
      closeDetail: x,
      versionMeta: I,
      detailTab: k,
      detailReadme: w,
      detailLoading: T,
      detailVersions: H,
      envVars: q,
      requirements: E,
      entryIcon: P,
      entryName: A,
      entryDesc: d,
      detailGroups: F
    } = t.page, p = j(() => t.page.selected.value);
    return (y, O) => {
      const pe = Le("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Dt({ "--accent": o(n) ? o(jn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: O[0] || (O[0] = //@ts-ignore
          (...K) => o(x) && o(x)(...K))
        }, [
          v(o(C), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          O[4] || (O[4] = $(" Back to modules ", -1))
        ]),
        u("header", tp, [
          u("div", np, [
            v(o(C), {
              icon: o(n) ? o(fn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", op, [
            u("div", ip, [
              he((a(), r("h2", sp, [
                $(c(p.value.label), 1)
              ])), [
                [o($e)]
              ]),
              u("span", ap, c(p.value.version || "—"), 1),
              o(Kn)(o(n)) ? (a(), r("span", lp, "app")) : m("", !0),
              p.value.installed ? (a(), r("span", rp, "installed")) : m("", !0),
              o(s) ? (a(), r("span", up, [
                v(o(C), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                O[5] || (O[5] = $("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", dp, "deprecated")) : m("", !0)
            ]),
            he((a(), r("div", cp, [
              $(c(p.value.component), 1)
            ])), [
              [o($e)]
            ])
          ]),
          u("div", pp, [
            p.value.description ? (a(), r("p", fp, c(p.value.description), 1)) : m("", !0),
            u("div", mp, [
              p.value.installed ? (a(), r(X, { key: 0 }, [
                o(i) ? (a(), ae(o(re), {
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
                    O[6] || (O[6] = $(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), ae(o(re), {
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
                    O[7] || (O[7] = $(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), ae(o(re), {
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
                    O[8] || (O[8] = $(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(b) ? (a(), ae(o(re), {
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
                    O[9] || (O[9] = $(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), ae(o(re), {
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
                v(o(C), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                O[11] || (O[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, bp)) : m("", !0),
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
                O[12] || (O[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, hp)) : m("", !0)
            ])
          ])
        ]),
        u("div", vp, [
          u("aside", gp, [
            u("section", yp, [
              u("div", kp, [
                v(o(C), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[13] || (O[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                he((a(), r("span", wp, [
                  $(c(o(Un)(o(n)?.total_downloads)), 1)
                ])), [
                  [o($e)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", Sp, [
                v(o(C), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[14] || (O[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                he((a(), r("span", Ip, [
                  $(c(o(n).favorites_count), 1)
                ])), [
                  [o($e)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", Cp, [
                v(o(C), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[15] || (O[15] = u("span", { class: "d-row-k" }, "License", -1)),
                he((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  $(c(o(Io)(o(n).license)), 1)
                ], 8, _p)), [
                  [o($e)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", $p, [
                v(o(C), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[16] || (O[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                he((a(), r("span", xp, [
                  $(c(o(n).type), 1)
                ])), [
                  [o($e)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", Op, [
                v(o(C), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[18] || (O[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                he((a(), r("span", Lp, [...O[17] || (O[17] = [
                  $("Private", -1)
                ])])), [
                  [o($e)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", Ap, [
                v(o(C), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[19] || (O[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                he((a(), r("span", Ep, [
                  $(c(o(Nn)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o($e)]
                ])
              ])) : m("", !0),
              o(I)?.entry_count ? (a(), r("div", zp, [
                v(o(C), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[20] || (O[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                he((a(), r("span", Tp, [
                  $(c(o(I).entry_count), 1)
                ])), [
                  [o($e)]
                ])
              ])) : m("", !0),
              o(I)?.size_bytes ? (a(), r("div", Mp, [
                v(o(C), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                O[21] || (O[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                he((a(), r("span", Pp, [
                  $(c(o(Zt)(o(I).size_bytes)), 1)
                ])), [
                  [o($e)]
                ])
              ])) : m("", !0)
            ]),
            (o(n)?.keywords || []).length ? (a(), r("section", Rp, [
              O[22] || (O[22] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Dp, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o(I)?.dependencies || []).length ? (a(), r("section", Vp, [
              O[23] || (O[23] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Bp, [
                (a(!0), r(X, null, de(o(I).dependencies, (K, le) => (a(), r("div", {
                  key: le,
                  class: "km-dep"
                }, [
                  u("span", Fp, c(K.org) + "/" + c(K.name), 1),
                  u("span", Up, c(K.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o(I)?.lua_modules || []).length ? (a(), r("section", Np, [
              O[24] || (O[24] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Hp, c(o(I).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", jp, [
            u("div", Kp, [
              u("button", {
                class: oe(["d-tab", { active: o(k) === "readme" }]),
                disabled: !o(w) && !o(T),
                onClick: O[1] || (O[1] = (K) => k.value = "readme")
              }, "Readme", 10, qp),
              u("button", {
                class: oe(["d-tab", { active: o(k) === "overview" }]),
                onClick: O[2] || (O[2] = (K) => k.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: oe(["d-tab", { active: o(k) === "versions" }]),
                onClick: O[3] || (O[3] = (K) => k.value = "versions")
              }, [
                O[25] || (O[25] = $("Versions ", -1)),
                o(H).length ? (a(), r("span", Wp, c(o(H).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", Gp, [
              o(T) ? (a(), r("div", Yp, [
                v(o(C), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                O[26] || (O[26] = $(" Loading… ", -1))
              ])) : o(k) === "readme" ? (a(), r(X, { key: 1 }, [
                o(w) ? (a(), r("article", Xp, [
                  v(pe, { source: o(w) }, null, 8, ["source"])
                ])) : (a(), r("div", Zp, [
                  v(o(C), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  O[27] || (O[27] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(k) === "overview" ? (a(), r("div", Jp, [
                o(q).length ? (a(), r("section", Qp, [
                  u("div", ef, [
                    v(o(C), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    O[28] || (O[28] = $(" Environment ", -1)),
                    u("span", tf, c(o(q).length), 1)
                  ]),
                  O[29] || (O[29] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", nf, [
                    (a(!0), r(X, null, de(o(q), (K) => (a(), r("div", {
                      key: K.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", of, [
                        v(o(C), {
                          icon: o(P)(K, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", sf, [
                        u("span", af, c(o(A)(K)), 1),
                        o(d)(K) ? (a(), r("span", lf, c(o(d)(K)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(E).length || (o(I)?.requirements || []).length ? (a(), r("section", rf, [
                  u("div", uf, [
                    v(o(C), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    O[30] || (O[30] = $(" Requires", -1))
                  ]),
                  O[31] || (O[31] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", df, [
                    o(E).length ? (a(!0), r(X, { key: 0 }, de(o(E), (K) => (a(), r("div", {
                      key: K.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", cf, [
                        v(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", pf, [
                        u("span", ff, c(o(A)(K)), 1),
                        o(d)(K) ? (a(), r("span", mf, c(o(d)(K)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(X, { key: 1 }, de(o(I).requirements, (K, le) => (a(), r("div", {
                      key: le,
                      class: "d-field d-field-req"
                    }, [
                      u("span", bf, [
                        v(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", hf, [
                        u("span", vf, c(K.name), 1),
                        K.description ? (a(), r("span", gf, c(K.description), 1)) : m("", !0),
                        K.default ? (a(), r("span", yf, "default: " + c(K.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", kf, [
                    v(o(C), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    O[32] || (O[32] = $(" Provides", -1))
                  ]),
                  p.value.installed ? o(F).length ? (a(), r("div", $f, [
                    (a(!0), r(X, null, de(o(F), (K) => (a(), r("div", {
                      key: K.key
                    }, [
                      u("div", xf, [
                        v(o(C), {
                          icon: K.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        $(" " + c(K.label) + " ", 1),
                        u("span", Of, c(K.items.length), 1)
                      ]),
                      u("div", Lf, [
                        (a(!0), r(X, null, de(K.items, (le) => (a(), r("div", {
                          key: le.id,
                          class: "d-entry"
                        }, [
                          u("div", Af, c(le.meta && le.meta.title || o(A)(le)), 1),
                          u("div", Ef, c(le.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", _f, "No registry entries.")) : (a(), r("div", wf, [
                    (o(I)?.entry_kinds || []).length ? (a(), r(X, { key: 0 }, [
                      u("p", Sf, "Publishes " + c(o(I).entry_count || o(I).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", If, c(o(I).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", Cf, [...O[33] || (O[33] = [
                      $("See the ", -1),
                      u("strong", null, "Readme", -1),
                      $(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(X, { key: 3 }, [
                o(H).length ? (a(), r("div", Tf, [
                  (a(!0), r(X, null, de(o(H), (K) => (a(), r("div", {
                    key: K.version,
                    class: "d-ver-row"
                  }, [
                    u("span", Mf, c(K.version), 1),
                    K.create_time ? (a(), r("span", Pf, c(o(Nn)(K.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    O[34] || (O[34] = u("span", { class: "km-grow" }, null, -1)),
                    K.download_count ? (a(), r("span", Rf, [
                      v(o(C), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      $(" " + c(o(Un)(K.download_count)), 1)
                    ])) : m("", !0),
                    K.size_bytes ? (a(), r("span", Df, c(o(Zt)(K.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", zf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Tt = "The module is installed, but its setup did not finish.", Bf = {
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
function Ff(e) {
  return e && Bf[e] || "Installation failed.";
}
const Uf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Nf = { class: "km-first-boot-title" }, Hf = {
  key: 0,
  class: "km-first-boot-msg"
}, jf = { class: "km-first-boot-list" }, Kf = { class: "km-first-boot-name kx-cut" }, qf = { class: "km-first-boot-state" }, Wf = {
  key: 0,
  class: "km-first-boot-reason"
}, Gf = ["title"], Yf = {
  key: 1,
  class: "km-first-boot-msg"
}, Zf = {
  key: 2,
  class: "km-first-boot-msg"
}, Xf = {
  key: 3,
  class: "km-first-boot-msg"
}, Jo = 3e3, Jf = /* @__PURE__ */ qe({
  __name: "FirstBootStatus",
  setup(e) {
    const t = So(qn), n = D(null);
    let s, i = !1, l = !1, f = Jo;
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
        const x = S.retryable === !1 && S.modules.length === 0;
        S.configured && S.status !== "completed" && !x ? (l = !0, f = S.status === "failed" ? Math.min(3e4, f * 2) : Jo, s = setTimeout(g, f)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(g, f), f = Math.min(3e4, f * 2);
      }
    }
    return Sn(g), Hn(() => {
      i = !0, s && clearTimeout(s);
    }), (S, x) => n.value?.configured && n.value.status !== "completed" ? (a(), r("section", Uf, [
      u("p", Nf, c(n.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      n.value.message ? (a(), r("p", Hf, c(n.value.message), 1)) : m("", !0),
      u("ul", jf, [
        (a(!0), r(X, null, de(n.value.modules, (I) => (a(), r("li", {
          key: I.component,
          class: "km-first-boot-item"
        }, [
          v(o(C), {
            icon: b[I.status],
            class: oe(["km-i", I.status === "installing" && "spin", `km-first-boot-${I.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          he((a(), r("span", Kf, [
            $(c(I.component), 1)
          ])), [
            [o($e)]
          ]),
          u("span", qf, c(h[I.status]), 1),
          I.status === "failed" ? (a(), r("span", Wf, c(o(Ff)(I.code)), 1)) : m("", !0),
          I.message ? (a(), r("span", {
            key: 1,
            class: "km-first-boot-detail kx-cut",
            title: I.message
          }, c(I.message), 9, Gf)) : m("", !0)
        ]))), 128))
      ]),
      n.value.retryable === !1 && n.value.modules.length === 0 ? (a(), r("p", Yf, "Correct the module list in the workspace configuration.")) : n.value.status === "failed" && n.value.retryable === !0 ? (a(), r("p", Zf, "Pending modules retry automatically. Review the failed modules separately.")) : n.value.status === "failed" ? (a(), r("p", Xf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), Qf = { class: "km-hub-auth-panel" }, em = { class: "km-hub-auth-row" }, tm = {
  key: 0,
  class: "km-hub-auth-meta"
}, nm = {
  key: 1,
  class: "km-hub-auth-meta"
}, om = {
  key: 2,
  class: "km-hub-auth-orgs"
}, im = { class: "km-hub-auth-org-name" }, sm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, am = { class: "km-hub-auth-hint" }, lm = ["href"], rm = { class: "km-hub-auth-actions" }, um = /* @__PURE__ */ qe({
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
      saveHubToken: x,
      clearHubToken: I
    } = t.page;
    return (k, w) => (a(), r("div", Qf, [
      w[5] || (w[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: oe(["km-hub-auth-active", o(g) && "is-expired"])
      }, [
        u("div", em, [
          v(o(C), {
            icon: o(g) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: oe(["km-i-sm", o(g) ? "km-hub-warn" : "km-hub-ok"]),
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
        o(s)?.registry ? (a(), r("div", tm, c(o(s).registry), 1)) : m("", !0),
        o(S) ? (a(), r("div", nm, "Expires " + c(o(S)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", om, [
          w[3] || (w[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(X, null, de(o(f), (T) => (a(), r("div", {
            key: T.id || T.name,
            class: "km-hub-auth-org"
          }, [
            v(o(C), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", im, c(T.display_name || T.name), 1),
            T.role ? (a(), r("span", sm, c(T.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", am, [
        $(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(X, { key: 0 }, [
          $("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, lm)
      ]),
      he(u("input", {
        "onUpdate:modelValue": w[0] || (w[0] = (T) => It(i) ? i.value = T : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: w[1] || (w[1] = es(
          //@ts-ignore
          (...T) => o(x) && o(x)(...T),
          ["enter"]
        ))
      }, null, 544), [
        [ri, o(i)]
      ]),
      u("div", rm, [
        v(o(re), {
          size: "small",
          disabled: o(l),
          onClick: o(x)
        }, {
          default: ee(() => [
            v(o(C), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: oe(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            $(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), ae(o(re), {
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
            w[4] || (w[4] = $(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), dm = { class: "km" }, cm = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, pm = {
  key: 2,
  class: "km-denied"
}, fm = { class: "km-denied-box" }, mm = {
  key: 3,
  class: "km-scroll"
}, bm = {
  key: 1,
  class: "km-list"
}, hm = { class: "km-controls km-sec-bar-toolbar" }, vm = { class: "km-actions" }, gm = { class: "km-actions-note" }, ym = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, km = { key: 0 }, wm = {
  key: 1,
  class: "km-msg km-msg-err"
}, Sm = {
  key: 2,
  class: "km-msg km-msg-warn"
}, Im = {
  key: 3,
  class: "km-msg km-msg-err"
}, Cm = {
  key: 4,
  class: "km-loading km-center"
}, _m = { key: 0 }, $m = { class: "hub-section-head" }, xm = { class: "mod-grid" }, Om = { class: "mod-list" }, Lm = { key: 1 }, Am = { class: "hub-section-head" }, Em = { class: "hub-section-title" }, zm = { class: "hub-section-sub" }, Tm = { class: "mod-grid" }, Mm = { class: "mod-list" }, Pm = {
  key: 2,
  class: "km-libraries"
}, Rm = ["aria-expanded"], Dm = { class: "km-sub" }, Vm = { class: "km-sub kx-cut" }, Bm = {
  key: 0,
  class: "mod-grid"
}, Fm = { class: "mod-list" }, Um = {
  key: 0,
  class: "km-installed"
}, Nm = ["aria-expanded"], Hm = { class: "km-sub kx-cut" }, jm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Km = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, qm = {
  key: 1,
  class: "inst-toolbar"
}, Wm = {
  key: 2,
  class: "inst-grid"
}, Gm = { class: "inst-list" }, Ym = ["onClick"], Zm = { class: "inst-icon" }, Xm = { class: "inst-main" }, Jm = { class: "inst-head" }, Qm = { class: "inst-name kx-cut" }, eb = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, tb = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, nb = ["title"], ob = { class: "inst-id kx-cut" }, ib = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, sb = { class: "hub-tag kx-tag-sm inst-ver" }, ab = { class: "inst-migs" }, lb = { class: "inst-actions" }, rb = ["disabled", "aria-label", "onClick"], ub = ["disabled", "aria-label", "onClick"], db = ["title", "aria-label"], cb = ["aria-label", "onClick"], pb = ["title", "aria-label"], fb = { class: "km-modal-body" }, mb = { class: "km-uninstall-target" }, bb = { class: "km-mono" }, hb = { class: "km-dim" }, vb = {
  key: 0,
  class: "km-msg km-msg-err"
}, gb = {
  key: 0,
  class: "km-code"
}, yb = {
  key: 1,
  class: "km-mt"
}, kb = {
  key: 1,
  class: "km-msg km-msg-info"
}, wb = {
  key: 2,
  class: "km-running"
}, Sb = {
  key: 3,
  class: "km-uninstall-preview"
}, Ib = {
  key: 0,
  class: "km-msg"
}, Cb = {
  key: 1,
  class: "km-preview-block"
}, _b = { class: "km-mono" }, $b = { class: "km-dim" }, xb = {
  key: 2,
  class: "km-preview-block"
}, Ob = { class: "km-mono" }, Lb = { class: "km-dim" }, Ab = {
  key: 3,
  class: "km-preview-block"
}, Eb = { class: "km-mono" }, zb = { class: "km-dim" }, Tb = {
  key: 4,
  class: "km-ledger"
}, Mb = { class: "km-ledger-step" }, Pb = { class: "km-grow" }, Rb = { class: "km-chip" }, Db = {
  key: 0,
  class: "km-ledger-msg"
}, Vb = {
  key: 5,
  class: "km-running"
}, Bb = { class: "km-grow km-running-label" }, Fb = { class: "km-dim" }, Ub = 168, Nb = /* @__PURE__ */ qe({
  __name: "modules",
  setup(e) {
    const t = dr(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: b,
      hubError: h,
      hubTokenExpired: g,
      hubTokenActionLabel: S,
      showTokenPanel: x,
      selected: I,
      openDetail: k,
      installed: w,
      installedFilter: T,
      installedKindFilter: H,
      installedTotal: q,
      updateScanLoading: E,
      updateAllRunning: P,
      updateAllError: A,
      availableUpdates: d,
      installedLoading: F,
      installedError: p,
      installedOpen: y,
      catalog: O,
      catalogLoading: pe,
      catalogError: K,
      catalogInstalledTotal: le,
      visibleCatalogInstalled: G,
      browseFilter: U,
      sortBy: se,
      availableItems: z,
      libraryItems: B,
      librariesOpen: Z,
      featured: J,
      sortedItems: te,
      visibleInstalled: ie,
      catalogItemFor: ve,
      installedAccent: ge,
      installedIcon: Pe,
      installedIsRoot: Xe,
      installedIsPrivate: _t,
      installedRole: mt,
      installedUsedBy: Ae,
      installedCanUpdate: $t,
      installedUpdateDisabledReason: bt,
      installedCanUninstall: Je,
      installedUninstallDisabledReason: ht,
      installedMigrationSummary: vt,
      updateInfoForDep: Ue,
      updateStatusLabel: xt,
      updateStatusIcon: gt,
      updateStatusBusy: Oe,
      scanInstalledUpdates: yt,
      updateInstalledDependency: Ot,
      updateAllAvailable: ct,
      refreshAll: Lt,
      installTarget: _,
      closeInstallDialog: M,
      onInstallChanged: N,
      openUpdateDialog: Q,
      uninstallDialogOpen: ne,
      uninstallDep: ce,
      uninstallPolicy: fe,
      uninstallRunning: Ce,
      uninstallPreviewLoading: Re,
      uninstallPreview: Se,
      uninstallExecution: Qe,
      uninstallCode: et,
      uninstallError: Ee,
      uninstallRequiredBy: ye,
      uninstallBlockedReason: tt,
      uninstallActionBlockedReason: nt,
      uninstallPhase: Ie,
      uninstallElapsedSec: Ne,
      openUninstallDialog: ot,
      previewUninstall: en,
      executionStepLabel: Vt,
      runUninstall: Bt
    } = t, Ft = j(() => P.value || d.value.length > 0);
    function Ut(ze) {
      const V = Ue(ze);
      return !!(V && V.status !== "current");
    }
    const kt = D(null), Ke = D(null), tn = j(() => [
      { label: "Refresh", action: () => {
        Lt();
      }, disabled: F.value || pe.value },
      ...Ft.value ? [{ label: "Scan updates again", action: () => {
        yt();
      }, disabled: E.value || P.value || F.value }] : [],
      { label: S.value, action: De }
    ]);
    function He() {
      const ze = kt.value?.getBoundingClientRect();
      ze && (Ke.value = { x: ze.right - Ub, y: ze.bottom + 4 });
    }
    function De() {
      x.value = !0;
    }
    return (ze, V) => (a(), r("div", dm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: oe(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", cm, [
        v(o(C), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        V[11] || (V[11] = $(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", pm, [
        u("div", fm, [
          v(o(C), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          V[12] || (V[12] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          V[13] || (V[13] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", mm, [
        o(I) ? (a(), ae(Vf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", bm, [
          v(Jf),
          u("section", null, [
            u("div", hm, [
              v(Ho, {
                modelValue: o(U),
                "onUpdate:modelValue": V[0] || (V[0] = (L) => It(U) ? U.value = L : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(Tn), {
                modelValue: o(se),
                "onUpdate:modelValue": V[1] || (V[1] = (L) => It(se) ? se.value = L : null),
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
              u("div", vm, [
                u("span", gm, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(q)} installed`), 1),
                Ft.value ? (a(), ae(o(re), {
                  key: 0,
                  size: "small",
                  disabled: o(P) || o(E),
                  onClick: o(ct)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: o(P) ? "tabler:loader-2" : "tabler:download",
                      class: oe(["km-i", o(P) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    V[14] || (V[14] = $(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), ae(o(re), {
                  key: 1,
                  size: "small",
                  disabled: o(E) || o(F) || o(q) === 0,
                  onClick: o(yt)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: o(E) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: oe(["km-i", o(E) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    V[15] || (V[15] = $(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: kt,
                  class: "km-more"
                }, [
                  v(o(re), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!Ke.value,
                    onClick: He
                  }, {
                    icon: ee(({ class: L }) => [
                      v(o(C), {
                        icon: "tabler:dots",
                        class: oe(L),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            o(A) ? (a(), r("div", ym, [
              $(c(o(A).message) + " ", 1),
              o(A).code ? (a(), r("code", km, "(" + c(o(A).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            o(h) ? (a(), r("div", wm, c(o(h)), 1)) : m("", !0),
            !o(b) && o(g) ? (a(), r("div", Sm, [
              V[17] || (V[17] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(re), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: De
              }, {
                default: ee(() => [...V[16] || (V[16] = [
                  $("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(K) ? (a(), r("div", Im, c(o(K)), 1)) : m("", !0),
            o(pe) || o(F) ? (a(), r("div", Cm, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              V[18] || (V[18] = $(" Loading modules… ", -1))
            ])) : o(z).length > 0 || o(B).length > 0 ? (a(), r(X, { key: 5 }, [
              o(J).length ? (a(), r("div", _m, [
                u("div", $m, [
                  v(o(C), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  V[19] || (V[19] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  V[20] || (V[20] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", xm, [
                  u("div", Om, [
                    (a(!0), r(X, null, de(o(J), (L) => (a(), ae(no, {
                      key: o(dn)(L),
                      class: "feat-card",
                      module: L,
                      onOpen: (xe) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              o(z).length ? (a(), r("div", Lm, [
                u("div", Am, [
                  v(o(C), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Em, c(o(J).length ? "All modules" : "Available"), 1),
                  u("span", zm, c(o(z).length) + " available", 1)
                ]),
                u("div", Tm, [
                  u("div", Mm, [
                    (a(!0), r(X, null, de(o(te), (L) => (a(), ae(no, {
                      key: o(dn)(L),
                      class: "mod-card",
                      module: L,
                      onOpen: (xe) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              o(B).length ? (a(), r("div", Pm, [
                u("button", {
                  type: "button",
                  class: "km-fold-head km-libraries-head",
                  "aria-expanded": o(Z),
                  onClick: V[2] || (V[2] = (L) => Z.value = !o(Z))
                }, [
                  v(o(C), {
                    icon: o(Z) ? "tabler:chevron-down" : "tabler:chevron-right",
                    class: "km-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  V[22] || (V[22] = u("span", { class: "km-h2" }, "Libraries", -1)),
                  u("span", Dm, c(o(B).length), 1),
                  he((a(), r("span", Vm, [...V[21] || (V[21] = [
                    $("Building blocks other modules use.", -1)
                  ])])), [
                    [o($e)]
                  ])
                ], 8, Rm),
                o(Z) ? (a(), r("div", Bm, [
                  u("div", Fm, [
                    (a(!0), r(X, null, de(o(B), (L) => (a(), ae(no, {
                      key: o(dn)(L),
                      class: "mod-card",
                      module: L,
                      onOpen: (xe) => o(k)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])) : m("", !0)
              ])) : m("", !0)
            ], 64)) : !o(K) && o(O).length === 0 ? (a(), ae(zn, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(b) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(b) ? void 0 : "Set Hub token",
              onCta: De
            }, null, 8, ["title", "hint", "cta"])) : !o(K) && o(U) ? (a(), ae(zn, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(K) ? m("", !0) : (a(), ae(zn, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(w).length > 0 || o(p) ? (a(), r("section", Um, [
            u("button", {
              class: "km-fold-head km-collapse-head",
              "aria-expanded": o(y),
              onClick: V[3] || (V[3] = (L) => y.value = !o(y))
            }, [
              v(o(C), {
                icon: o(y) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              V[23] || (V[23] = u("span", { class: "km-h2" }, "Installed", -1)),
              he((a(), r("span", Hm, [
                $(c(o(ie).length), 1),
                o(ie).length !== o(q) ? (a(), r(X, { key: 0 }, [
                  $(" of " + c(o(q)), 1)
                ], 64)) : m("", !0),
                $(" module" + c(o(ie).length === 1 ? "" : "s"), 1),
                o(le) > 0 && o(le) !== o(q) ? (a(), r(X, { key: 1 }, [
                  $(", " + c(o(G)) + " of " + c(o(le)) + " from the Hub catalog", 1)
                ], 64)) : m("", !0)
              ])), [
                [o($e)]
              ]),
              o(d).length ? (a(), r("span", jm, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Nm),
            o(y) ? (a(), r(X, { key: 0 }, [
              o(p) ? (a(), r("div", Km, c(o(p)), 1)) : m("", !0),
              o(w).length > 0 ? (a(), r("div", qm, [
                v(Ho, {
                  modelValue: o(T),
                  "onUpdate:modelValue": V[4] || (V[4] = (L) => It(T) ? T.value = L : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(Tn), {
                  modelValue: o(H),
                  "onUpdate:modelValue": V[5] || (V[5] = (L) => It(H) ? H.value = L : null),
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
              o(ie).length > 0 ? (a(), r("div", Wm, [
                u("div", Gm, [
                  (a(!0), r(X, null, de(o(ie), (L) => (a(), r("button", {
                    key: L.id,
                    class: oe(["inst-row", Ut(L) && "has-update"]),
                    style: Dt({ "--accent": o(ge)(L) }),
                    onClick: (xe) => o(k)(L)
                  }, [
                    u("span", Zm, [
                      v(o(C), {
                        icon: o(Pe)(L),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Xm, [
                      u("span", Jm, [
                        he((a(), r("span", Qm, [
                          $(c(L.component), 1)
                        ])), [
                          [o($e)]
                        ]),
                        o(Kn)(o(ve)(L.component)) ? (a(), r("span", eb, "app")) : m("", !0),
                        u("span", {
                          class: oe(["hub-tag kx-tag-sm", o(Xe)(L) && "inst-common badge-installed"])
                        }, c(o(mt)(L)), 3),
                        o(_t)(L) ? (a(), r("span", tb, [
                          v(o(C), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          V[24] || (V[24] = $("private", -1))
                        ])) : m("", !0),
                        L.source ? (a(), r("span", {
                          key: 2,
                          class: oe(["hub-tag kx-tag-sm", L.source === "hub" && "inst-common"])
                        }, c(L.source), 3)) : m("", !0),
                        Ut(L) ? (a(), r("span", {
                          key: 3,
                          class: oe(["hub-tag kx-tag-sm inst-update", o(Ue)(L)?.status]),
                          title: o(Ue)(L)?.message || ""
                        }, [
                          v(o(C), {
                            icon: o(gt)(L),
                            class: oe(o(Oe)(L) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          $(c(o(xt)(L)), 1)
                        ], 10, nb)) : m("", !0)
                      ]),
                      he((a(), r("span", ob, [
                        $(c(L.id), 1),
                        o(Ae)(L) ? (a(), r(X, { key: 0 }, [
                          $(" · " + c(o(Ae)(L)), 1)
                        ], 64)) : m("", !0)
                      ])), [
                        [o($e)]
                      ]),
                      o(Ue)(L)?.message ? he((a(), r("span", ib, [
                        $(c(o(Ue)(L)?.message), 1)
                      ])), [
                        [o($e)]
                      ]) : m("", !0)
                    ]),
                    u("span", sb, c(o(rt)(L)), 1),
                    u("span", ab, c(o(vt)(L)), 1),
                    u("div", lb, [
                      o(Ue)(L)?.status === "available" || o(Oe)(L) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Oe)(L) || o(P),
                        "aria-label": `Update ${L.component}`,
                        onClick: Pt((xe) => o(Ot)(L), ["stop"])
                      }, [
                        v(o(C), {
                          icon: o(gt)(L),
                          class: oe(["km-i", o(Oe)(L) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, rb)) : o($t)(L) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(P),
                        "aria-label": `Open update planner for ${L.component}`,
                        onClick: Pt((xe) => o(Q)(L), ["stop"])
                      }, [
                        v(o(C), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, ub)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(bt)(L),
                        "aria-label": `Cannot update ${L.component}: ${o(bt)(L)}`
                      }, [
                        v(o(C), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, db)),
                      o(Je)(L) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${L.component}`,
                        onClick: Pt((xe) => o(ot)(L), ["stop"])
                      }, [
                        v(o(C), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, cb)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(ht)(L),
                        "aria-label": `Cannot uninstall ${L.component}: ${o(ht)(L)}`
                      }, [
                        v(o(C), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, pb))
                    ]),
                    v(o(C), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, Ym))), 128))
                ])
              ])) : o(w).length > 0 ? (a(), ae(zn, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      Ke.value ? (a(), ae(Ul, {
        key: 4,
        x: Ke.value.x,
        y: Ke.value.y,
        items: tn.value,
        onClose: V[6] || (V[6] = (L) => Ke.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      v($i, {
        open: o(x),
        "onUpdate:open": V[7] || (V[7] = (L) => It(x) ? x.value = L : null),
        anchor: kt.value,
        align: "right",
        width: 300
      }, {
        default: ee(() => [
          v(um, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(_) ? (a(), ae(Fc, {
        key: 5,
        open: !0,
        mode: o(_).mode,
        component: o(_).component,
        version: o(_).version,
        "current-id": o(_).currentId,
        "catalog-item": o(_).catalogItem,
        "installed-dep": o(_).installedDep,
        onClose: o(M),
        onChanged: o(N)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      v(o(bi), {
        visible: o(ne),
        "onUpdate:visible": V[10] || (V[10] = (L) => It(ne) ? ne.value = L : null),
        modal: "",
        closable: !o(Ce),
        "dismissable-mask": !o(Ce),
        "close-on-escape": !o(Ce),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...V[25] || (V[25] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          v(o(re), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(Ce),
            onClick: V[9] || (V[9] = (L) => ne.value = !1)
          }, {
            default: ee(() => [...V[38] || (V[38] = [
              $("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(re), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(Ce) || o(Re),
            onClick: o(en)
          }, {
            default: ee(() => [
              v(o(C), {
                icon: o(Re) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", o(Re) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              V[39] || (V[39] = $(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(re), {
            size: "small",
            severity: "danger",
            disabled: !!o(nt),
            title: o(nt) || void 0,
            onClick: o(Bt)
          }, {
            default: ee(() => [
              v(o(C), {
                icon: o(Ce) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", o(Ce) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              V[40] || (V[40] = $(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          u("div", fb, [
            u("p", mb, [
              V[26] || (V[26] = $(" Uninstall ", -1)),
              u("code", bb, c(o(ce)?.component), 1),
              u("span", hb, "(" + c(o(ce)?.id) + ")", 1)
            ]),
            u("div", null, [
              V[27] || (V[27] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(Tn), {
                modelValue: o(fe),
                "onUpdate:modelValue": V[8] || (V[8] = (L) => It(fe) ? fe.value = L : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              V[28] || (V[28] = u("p", { class: "km-req-desc" }, [
                $("Default "),
                u("code", { class: "km-mono" }, "block"),
                $(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                $(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(Ee) ? (a(), r("div", vb, [
              o(et) ? (a(), r("span", gb, c(o(et)), 1)) : m("", !0),
              $(c(o(Ee)) + " ", 1),
              o(ye).length ? (a(), r("div", yb, "required by: " + c(o(ye).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(tt) ? (a(), r("div", kb, [
              V[29] || (V[29] = u("strong", null, "Uninstall blocked:", -1)),
              $(" " + c(o(tt)), 1)
            ])) : m("", !0),
            o(Re) ? (a(), r("div", wb, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              V[30] || (V[30] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Se) ? (a(), r("div", Sb, [
              o(Se).warnings?.length ? (a(), r("div", Ib, [
                (a(!0), r(X, null, de(o(Se).warnings, (L) => (a(), r("div", { key: L }, c(L), 1))), 128))
              ])) : m("", !0),
              o(Se).removed?.length ? (a(), r("div", Cb, [
                V[32] || (V[32] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(X, null, de(o(Se).removed, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", _b, c(L.name || L.component), 1),
                  V[31] || (V[31] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", $b, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept?.length ? (a(), r("div", xb, [
                V[34] || (V[34] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(X, null, de(o(Se).kept, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Ob, c(L.name || L.component), 1),
                  V[33] || (V[33] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Lb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept_under_uncertainty?.length ? (a(), r("div", Ab, [
                V[36] || (V[36] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(X, null, de(o(Se).kept_under_uncertainty, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Eb, c(L.name || L.component), 1),
                  V[35] || (V[35] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", zb, c(L.reason || L.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(Qe).length ? (a(), r("div", Tb, [
              V[37] || (V[37] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(X, null, de(o(Qe), (L, xe) => (a(), r("div", {
                key: `${L.step}-${xe}`,
                class: oe(["km-ledger-row", L.status === "failed" || L.status === "rollback_failed" ? "km-ledger-bad" : L.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Mb, c(xe + 1), 1),
                u("span", Pb, c(o(Vt)(L)), 1),
                u("span", Rb, c(L.status), 1),
                L.message ? (a(), r("span", Db, c(L.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(Ce) ? (a(), r("div", Vb, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Bb, c(o(Ie)), 1),
              u("span", Fb, c(o(Ne)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Yb = {
  rootComponent: Nb,
  plugins: [Zi]
};
export {
  Yb as mountConfig
};
//# sourceMappingURL=lazy-mount-D5ftSIET.js.map
