import { s as ge, B as le, b as yt, c as Oe, d as ye, f as se, R as lt, k as Jt, e as we, Q as bt, z as Re, g as Be, T as je, C as hi, K as ht, v as An, V as dn, q as mi, p as vi, M as cn, h as kt, i as gi, F as yi, j as pn, m as ki, Y as xi, n as wi, I as $i, D as Ii, x as zt, S as Si, O as Ci, L as Oi, o as Ai, $ as Li, J as zi, r as Ee, u as Bi, t as Ti, w as Pi, P as Fi } from "./wc-runtime-DwoJldyZ.js";
import { openBlock as s, createElementBlock as u, mergeProps as m, createElementVNode as v, renderSlot as B, createTextVNode as Q, toDisplayString as A, resolveComponent as re, resolveDirective as ut, withDirectives as pe, createBlock as _, resolveDynamicComponent as me, withCtx as te, createCommentVNode as $, normalizeClass as H, Transition as Ln, createVNode as F, normalizeStyle as Mi, toHandlers as mt, Fragment as U, renderList as be, normalizeProps as Vi, createSlots as _i, withModifiers as Pt, defineComponent as xt, ref as D, watch as Se, onUnmounted as wt, unref as C, computed as K, onMounted as Di, vShow as vt, vModelText as Ei, vModelSelect as fn, nextTick as ji } from "vue";
import { Icon as q } from "@iconify/vue";
import { api as $e, loadByTagName as Ft, on as Ni } from "@wippy-fe/proxy";
var $t = {
  name: "SpinnerIcon",
  extends: ge
};
function Ri(e) {
  return Wi(e) || Hi(e) || Ui(e) || Ki();
}
function Ki() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ui(e, t) {
  if (e) {
    if (typeof e == "string") return Mt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Mt(e, t) : void 0;
  }
}
function Hi(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Wi(e) {
  if (Array.isArray(e)) return Mt(e);
}
function Mt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Gi(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ri(t[0] || (t[0] = [v("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$t.render = Gi;
var qi = `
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
`, Zi = {
  root: function(t) {
    var n = t.props, i = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Oe(n.value) && String(n.value).length === 1,
      "p-badge-dot": yt(n.value) && !i.$slots.default,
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
}, Yi = le.extend({
  name: "badge",
  style: qi,
  classes: Zi
}), Ji = {
  name: "BaseBadge",
  extends: ye,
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
  style: Yi,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Ye(e) {
  "@babel/helpers - typeof";
  return Ye = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ye(e);
}
function bn(e, t, n) {
  return (t = Qi(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Qi(e) {
  var t = Xi(e, "string");
  return Ye(t) == "symbol" ? t : t + "";
}
function Xi(e, t) {
  if (Ye(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (Ye(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var zn = {
  name: "Badge",
  extends: Ji,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return se(bn(bn({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, eo = ["data-p"];
function to(e, t, n, i, r, o) {
  return s(), u("span", m({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [B(e.$slots, "default", {}, function() {
    return [Q(A(e.value), 1)];
  })], 16, eo);
}
zn.render = to;
var no = `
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
function Je(e) {
  "@babel/helpers - typeof";
  return Je = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Je(e);
}
function xe(e, t, n) {
  return (t = io(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function io(e) {
  var t = oo(e, "string");
  return Je(t) == "symbol" ? t : t + "";
}
function oo(e, t) {
  if (Je(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (Je(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ro = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-button p-component", xe(xe(xe(xe(xe(xe(xe(xe(xe({
      "p-button-icon-only": n.hasIcon && !i.label && !i.badge,
      "p-button-vertical": (i.iconPos === "top" || i.iconPos === "bottom") && i.label,
      "p-button-loading": i.loading,
      "p-button-link": i.link || i.variant === "link"
    }, "p-button-".concat(i.severity), i.severity), "p-button-raised", i.raised), "p-button-rounded", i.rounded), "p-button-text", i.text || i.variant === "text"), "p-button-outlined", i.outlined || i.variant === "outlined"), "p-button-sm", i.size === "small"), "p-button-lg", i.size === "large"), "p-button-plain", i.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", xe({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, ao = le.extend({
  name: "button",
  style: no,
  classes: ro
}), so = {
  name: "BaseButton",
  extends: ye,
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
  style: ao,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function Qe(e) {
  "@babel/helpers - typeof";
  return Qe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Qe(e);
}
function ce(e, t, n) {
  return (t = lo(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function lo(e) {
  var t = uo(e, "string");
  return Qe(t) == "symbol" ? t : t + "";
}
function uo(e, t) {
  if (Qe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (Qe(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ae = {
  name: "Button",
  extends: so,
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
      return m(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return yt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return se(ce(ce(ce(ce(ce(ce(ce(ce(ce(ce({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return se(ce(ce({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return se(ce(ce({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: $t,
    Badge: zn
  },
  directives: {
    ripple: lt
  }
}, co = ["data-p"], po = ["data-p"];
function fo(e, t, n, i, r, o) {
  var a = re("SpinnerIcon"), l = re("Badge"), b = ut("ripple");
  return e.asChild ? B(e.$slots, "default", {
    key: 1,
    class: H(e.cx("root")),
    a11yAttrs: o.a11yAttrs
  }) : pe((s(), _(me(e.as), m({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP
  }, o.attrs), {
    default: te(function() {
      return [B(e.$slots, "default", {}, function() {
        return [e.loading ? B(e.$slots, "loadingicon", m({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (s(), u("span", m({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (s(), _(a, m({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : B(e.$slots, "icon", m({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (s(), u("span", m({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": o.dataIconP
          }, e.ptm("icon")), null, 16, co)) : $("", !0)];
        }), e.label ? (s(), u("span", m({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": o.dataLabelP
        }), A(e.label), 17, po)) : $("", !0), e.badge ? (s(), _(l, {
          key: 3,
          value: e.badge,
          class: H(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : $("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[b]]);
}
Ae.render = fo;
var bo = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": i.disabled
    }];
  }
}, ho = le.extend({
  name: "tab",
  classes: bo
}), mo = {
  name: "BaseTab",
  extends: ye,
  props: {
    value: {
      type: [String, Number],
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    }
  },
  style: ho,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Bn = {
  name: "Tab",
  extends: mo,
  inheritAttrs: !1,
  inject: ["$pcTabs", "$pcTabList"],
  methods: {
    onFocus: function() {
      this.$pcTabs.selectOnFocus && this.changeActiveValue();
    },
    onClick: function() {
      this.changeActiveValue();
    },
    onKeydown: function(t) {
      switch (t.code) {
        case "ArrowRight":
          this.onArrowRightKey(t);
          break;
        case "ArrowLeft":
          this.onArrowLeftKey(t);
          break;
        case "Home":
          this.onHomeKey(t);
          break;
        case "End":
          this.onEndKey(t);
          break;
        case "PageDown":
          this.onPageDownKey(t);
          break;
        case "PageUp":
          this.onPageUpKey(t);
          break;
        case "Enter":
        case "NumpadEnter":
        case "Space":
          this.onEnterKey(t);
          break;
      }
    },
    onArrowRightKey: function(t) {
      var n = this.findNextTab(t.currentTarget);
      n ? this.changeFocusedTab(t, n) : this.onHomeKey(t), t.preventDefault();
    },
    onArrowLeftKey: function(t) {
      var n = this.findPrevTab(t.currentTarget);
      n ? this.changeFocusedTab(t, n) : this.onEndKey(t), t.preventDefault();
    },
    onHomeKey: function(t) {
      var n = this.findFirstTab();
      this.changeFocusedTab(t, n), t.preventDefault();
    },
    onEndKey: function(t) {
      var n = this.findLastTab();
      this.changeFocusedTab(t, n), t.preventDefault();
    },
    onPageDownKey: function(t) {
      this.scrollInView(this.findLastTab()), t.preventDefault();
    },
    onPageUpKey: function(t) {
      this.scrollInView(this.findFirstTab()), t.preventDefault();
    },
    onEnterKey: function(t) {
      this.changeActiveValue();
    },
    findNextTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, i = n ? t : t.nextElementSibling;
      return i ? bt(i, "data-p-disabled") || bt(i, "data-pc-section") === "activebar" ? this.findNextTab(i) : Re(i, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, i = n ? t : t.previousElementSibling;
      return i ? bt(i, "data-p-disabled") || bt(i, "data-pc-section") === "activebar" ? this.findPrevTab(i) : Re(i, '[data-pc-name="tab"]') : null;
    },
    findFirstTab: function() {
      return this.findNextTab(this.$pcTabList.$refs.tabs.firstElementChild, !0);
    },
    findLastTab: function() {
      return this.findPrevTab(this.$pcTabList.$refs.tabs.lastElementChild, !0);
    },
    changeActiveValue: function() {
      this.$pcTabs.updateValue(this.value);
    },
    changeFocusedTab: function(t, n) {
      we(n), this.scrollInView(n);
    },
    scrollInView: function(t) {
      var n;
      t == null || (n = t.scrollIntoView) === null || n === void 0 || n.call(t, {
        block: "nearest"
      });
    }
  },
  computed: {
    active: function() {
      var t;
      return Jt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
    },
    id: function() {
      var t;
      return "".concat((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.$id, "_tab_").concat(this.value);
    },
    ariaControls: function() {
      var t;
      return "".concat((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.$id, "_tabpanel_").concat(this.value);
    },
    attrs: function() {
      return m(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        id: this.id,
        tabindex: this.active ? this.$pcTabs.tabindex : -1,
        role: "tab",
        "aria-selected": this.active,
        "aria-controls": this.ariaControls,
        "data-pc-name": "tab",
        "data-p-disabled": this.disabled,
        "data-p-active": this.active,
        onFocus: this.onFocus,
        onKeydown: this.onKeydown
      };
    },
    ptParams: function() {
      return {
        context: {
          active: this.active
        }
      };
    },
    dataP: function() {
      return se({
        active: this.active
      });
    }
  },
  directives: {
    ripple: lt
  }
};
function vo(e, t, n, i, r, o) {
  var a = ut("ripple");
  return e.asChild ? B(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: H(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : pe((s(), _(me(e.as), m({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: te(function() {
      return [B(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[a]]);
}
Bn.render = vo;
var Tn = {
  name: "ChevronLeftIcon",
  extends: ge
};
function go(e) {
  return wo(e) || xo(e) || ko(e) || yo();
}
function yo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ko(e, t) {
  if (e) {
    if (typeof e == "string") return Vt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Vt(e, t) : void 0;
  }
}
function xo(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function wo(e) {
  if (Array.isArray(e)) return Vt(e);
}
function Vt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function $o(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), go(t[0] || (t[0] = [v("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Tn.render = $o;
var Pn = {
  name: "ChevronRightIcon",
  extends: ge
};
function Io(e) {
  return Ao(e) || Oo(e) || Co(e) || So();
}
function So() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Co(e, t) {
  if (e) {
    if (typeof e == "string") return _t(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _t(e, t) : void 0;
  }
}
function Oo(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ao(e) {
  if (Array.isArray(e)) return _t(e);
}
function _t(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Lo(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Io(t[0] || (t[0] = [v("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Pn.render = Lo;
var zo = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Bo = le.extend({
  name: "tablist",
  classes: zo
}), To = {
  name: "BaseTabList",
  extends: ye,
  props: {},
  style: Bo,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Fn = {
  name: "TabList",
  extends: To,
  inheritAttrs: !1,
  inject: ["$pcTabs"],
  data: function() {
    return {
      isPrevButtonEnabled: !1,
      isNextButtonEnabled: !0
    };
  },
  resizeObserver: void 0,
  inkBarObserver: void 0,
  watch: {
    showNavigators: function(t) {
      t ? this.bindResizeObserver() : this.unbindResizeObserver();
    },
    activeValue: {
      flush: "post",
      handler: function() {
        this.updateInkBar(), this.bindInkBarObserver();
      }
    }
  },
  mounted: function() {
    var t = this;
    setTimeout(function() {
      t.updateInkBar(), t.bindInkBarObserver();
    }, 150), this.showNavigators && (this.updateButtonState(), this.bindResizeObserver());
  },
  updated: function() {
    this.showNavigators && this.updateButtonState();
  },
  beforeUnmount: function() {
    this.unbindResizeObserver(), this.unbindInkBarObserver();
  },
  methods: {
    onScroll: function(t) {
      this.showNavigators && this.updateButtonState(), t.preventDefault();
    },
    onPrevButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), i = Be(t) - n, r = Math.abs(t.scrollLeft), o = i * 0.8, a = r - o, l = Math.max(a, 0);
      t.scrollLeft = dn(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), i = Be(t) - n, r = Math.abs(t.scrollLeft), o = i * 0.8, a = r + o, l = t.scrollWidth - i, b = Math.min(a, l);
      t.scrollLeft = dn(t) ? -1 * b : b;
    },
    bindResizeObserver: function() {
      var t = this;
      this.resizeObserver = new ResizeObserver(function() {
        return t.updateButtonState();
      }), this.resizeObserver.observe(this.$refs.list);
    },
    unbindResizeObserver: function() {
      var t;
      (t = this.resizeObserver) === null || t === void 0 || t.unobserve(this.$refs.list), this.resizeObserver = void 0;
    },
    bindInkBarObserver: function() {
      var t = this;
      this.unbindInkBarObserver();
      var n = this.$refs.content, i = Re(n, '[data-pc-name="tab"][data-p-active="true"]');
      i && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(i));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, n = t.content, i = t.inkbar, r = t.tabs;
      if (i) {
        var o = Re(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (i.style.height = hi(o) + "px", i.style.top = ht(o).top - ht(r).top + "px") : (i.style.width = An(o) + "px", i.style.left = ht(o).left - ht(r).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, i = t.content, r = i.scrollTop, o = i.scrollWidth, a = i.scrollHeight, l = i.offsetWidth, b = i.offsetHeight, y = Math.abs(i.scrollLeft), x = [Be(i), je(i)], S = x[0], g = x[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = r !== 0, this.isNextButtonEnabled = n.offsetHeight >= b && parseInt(r) !== a - g) : (this.isPrevButtonEnabled = y !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(y) !== o - S);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, n = t.prevButton, i = t.nextButton, r = 0;
      return this.showNavigators && (r = (n?.offsetWidth || 0) + (i?.offsetWidth || 0)), r;
    }
  },
  computed: {
    templates: function() {
      return this.$pcTabs.$slots;
    },
    activeValue: function() {
      return this.$pcTabs.d_value;
    },
    showNavigators: function() {
      return this.$pcTabs.showNavigators;
    },
    prevButtonAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.previous : void 0;
    },
    nextButtonAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.next : void 0;
    },
    dataP: function() {
      return se({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Tn,
    ChevronRightIcon: Pn
  },
  directives: {
    ripple: lt
  }
}, Po = ["data-p"], Fo = ["aria-label", "tabindex"], Mo = ["data-p"], Vo = ["aria-orientation"], _o = ["aria-label", "tabindex"];
function Do(e, t, n, i, r, o) {
  var a = ut("ripple");
  return s(), u("div", m({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && r.isPrevButtonEnabled ? pe((s(), u("button", m({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: e.cx("prevButton"),
    "aria-label": o.prevButtonAriaLabel,
    tabindex: o.$pcTabs.tabindex,
    onClick: t[0] || (t[0] = function() {
      return o.onPrevButtonClick && o.onPrevButtonClick.apply(o, arguments);
    })
  }, e.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(s(), _(me(o.templates.previcon || "ChevronLeftIcon"), m({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Fo)), [[a]]) : $("", !0), v("div", m({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [v("div", m({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [B(e.$slots, "default"), v("span", m({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Vo)], 16, Mo), o.showNavigators && r.isNextButtonEnabled ? pe((s(), u("button", m({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: e.cx("nextButton"),
    "aria-label": o.nextButtonAriaLabel,
    tabindex: o.$pcTabs.tabindex,
    onClick: t[2] || (t[2] = function() {
      return o.onNextButtonClick && o.onNextButtonClick.apply(o, arguments);
    })
  }, e.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(s(), _(me(o.templates.nexticon || "ChevronRightIcon"), m({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, _o)), [[a]]) : $("", !0)], 16, Po);
}
Fn.render = Do;
var Eo = `
    .p-tabs {
        display: flex;
        flex-direction: column;
    }

    .p-tablist {
        display: flex;
        position: relative;
        overflow: hidden;
        background: dt('tabs.tablist.background');
    }

    .p-tablist-viewport {
        overflow-x: auto;
        overflow-y: hidden;
        scroll-behavior: smooth;
        scrollbar-width: none;
        overscroll-behavior: contain auto;
    }

    .p-tablist-viewport::-webkit-scrollbar {
        display: none;
    }

    .p-tablist-tab-list {
        position: relative;
        display: flex;
        border-style: solid;
        border-color: dt('tabs.tablist.border.color');
        border-width: dt('tabs.tablist.border.width');
    }

    .p-tablist-content {
        flex-grow: 1;
    }

    .p-tablist-nav-button {
        all: unset;
        position: absolute !important;
        flex-shrink: 0;
        inset-block-start: 0;
        z-index: 2;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('tabs.nav.button.background');
        color: dt('tabs.nav.button.color');
        width: dt('tabs.nav.button.width');
        transition:
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        box-shadow: dt('tabs.nav.button.shadow');
        outline-color: transparent;
        cursor: pointer;
    }

    .p-tablist-nav-button:focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.nav.button.focus.ring.shadow');
        outline: dt('tabs.nav.button.focus.ring.width') dt('tabs.nav.button.focus.ring.style') dt('tabs.nav.button.focus.ring.color');
        outline-offset: dt('tabs.nav.button.focus.ring.offset');
    }

    .p-tablist-nav-button:hover {
        color: dt('tabs.nav.button.hover.color');
    }

    .p-tablist-prev-button {
        inset-inline-start: 0;
    }

    .p-tablist-next-button {
        inset-inline-end: 0;
    }

    .p-tablist-prev-button:dir(rtl),
    .p-tablist-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-tab {
        flex-shrink: 0;
        cursor: pointer;
        user-select: none;
        position: relative;
        border-style: solid;
        white-space: nowrap;
        gap: dt('tabs.tab.gap');
        background: dt('tabs.tab.background');
        border-width: dt('tabs.tab.border.width');
        border-color: dt('tabs.tab.border.color');
        color: dt('tabs.tab.color');
        padding: dt('tabs.tab.padding');
        font-weight: dt('tabs.tab.font.weight');
        transition:
            background dt('tabs.transition.duration'),
            border-color dt('tabs.transition.duration'),
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        margin: dt('tabs.tab.margin');
        outline-color: transparent;
    }

    .p-tab:not(.p-disabled):focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.tab.focus.ring.shadow');
        outline: dt('tabs.tab.focus.ring.width') dt('tabs.tab.focus.ring.style') dt('tabs.tab.focus.ring.color');
        outline-offset: dt('tabs.tab.focus.ring.offset');
    }

    .p-tab:not(.p-tab-active):not(.p-disabled):hover {
        background: dt('tabs.tab.hover.background');
        border-color: dt('tabs.tab.hover.border.color');
        color: dt('tabs.tab.hover.color');
    }

    .p-tab-active {
        background: dt('tabs.tab.active.background');
        border-color: dt('tabs.tab.active.border.color');
        color: dt('tabs.tab.active.color');
    }

    .p-tabpanels {
        background: dt('tabs.tabpanel.background');
        color: dt('tabs.tabpanel.color');
        padding: dt('tabs.tabpanel.padding');
        outline: 0 none;
    }

    .p-tabpanel:focus-visible {
        box-shadow: dt('tabs.tabpanel.focus.ring.shadow');
        outline: dt('tabs.tabpanel.focus.ring.width') dt('tabs.tabpanel.focus.ring.style') dt('tabs.tabpanel.focus.ring.color');
        outline-offset: dt('tabs.tabpanel.focus.ring.offset');
    }

    .p-tablist-active-bar {
        z-index: 1;
        display: block;
        position: absolute;
        inset-block-end: dt('tabs.active.bar.bottom');
        height: dt('tabs.active.bar.height');
        background: dt('tabs.active.bar.background');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }
`, jo = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, No = le.extend({
  name: "tabs",
  style: Eo,
  classes: jo
}), Ro = {
  name: "BaseTabs",
  extends: ye,
  props: {
    value: {
      type: [String, Number],
      default: void 0
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    scrollable: {
      type: Boolean,
      default: !1
    },
    showNavigators: {
      type: Boolean,
      default: !0
    },
    tabindex: {
      type: Number,
      default: 0
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    }
  },
  style: No,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Mn = {
  name: "Tabs",
  extends: Ro,
  inheritAttrs: !1,
  emits: ["update:value"],
  data: function() {
    return {
      d_value: this.value
    };
  },
  watch: {
    value: function(t) {
      this.d_value = t;
    }
  },
  methods: {
    updateValue: function(t) {
      this.d_value !== t && (this.d_value = t, this.$emit("update:value", t));
    },
    isVertical: function() {
      return this.orientation === "vertical";
    }
  }
};
function Ko(e, t, n, i, r, o) {
  return s(), u("div", m({
    class: e.cx("root")
  }, e.ptmi("root")), [B(e.$slots, "default")], 16);
}
Mn.render = Ko;
var It = {
  name: "TimesIcon",
  extends: ge
};
function Uo(e) {
  return qo(e) || Go(e) || Wo(e) || Ho();
}
function Ho() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Wo(e, t) {
  if (e) {
    if (typeof e == "string") return Dt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Dt(e, t) : void 0;
  }
}
function Go(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qo(e) {
  if (Array.isArray(e)) return Dt(e);
}
function Dt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Zo(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Uo(t[0] || (t[0] = [v("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
It.render = Zo;
var Yo = `
    .p-message {
        display: grid;
        grid-template-rows: 1fr;
        border-radius: dt('message.border.radius');
        outline-width: dt('message.border.width');
        outline-style: solid;
    }

    .p-message-content-wrapper {
        min-height: 0;
    }

    .p-message-content {
        display: flex;
        align-items: center;
        padding: dt('message.content.padding');
        gap: dt('message.content.gap');
    }

    .p-message-icon {
        flex-shrink: 0;
    }

    .p-message-close-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        margin-inline-start: auto;
        overflow: hidden;
        position: relative;
        width: dt('message.close.button.width');
        height: dt('message.close.button.height');
        border-radius: dt('message.close.button.border.radius');
        background: transparent;
        transition:
            background dt('message.transition.duration'),
            color dt('message.transition.duration'),
            outline-color dt('message.transition.duration'),
            box-shadow dt('message.transition.duration'),
            opacity 0.3s;
        outline-color: transparent;
        color: inherit;
        padding: 0;
        border: none;
        cursor: pointer;
        user-select: none;
    }

    .p-message-close-icon {
        font-size: dt('message.close.icon.size');
        width: dt('message.close.icon.size');
        height: dt('message.close.icon.size');
    }

    .p-message-close-button:focus-visible {
        outline-width: dt('message.close.button.focus.ring.width');
        outline-style: dt('message.close.button.focus.ring.style');
        outline-offset: dt('message.close.button.focus.ring.offset');
    }

    .p-message-info {
        background: dt('message.info.background');
        outline-color: dt('message.info.border.color');
        color: dt('message.info.color');
        box-shadow: dt('message.info.shadow');
    }

    .p-message-info .p-message-close-button:focus-visible {
        outline-color: dt('message.info.close.button.focus.ring.color');
        box-shadow: dt('message.info.close.button.focus.ring.shadow');
    }

    .p-message-info .p-message-close-button:hover {
        background: dt('message.info.close.button.hover.background');
    }

    .p-message-info.p-message-outlined {
        color: dt('message.info.outlined.color');
        outline-color: dt('message.info.outlined.border.color');
    }

    .p-message-info.p-message-simple {
        color: dt('message.info.simple.color');
    }

    .p-message-success {
        background: dt('message.success.background');
        outline-color: dt('message.success.border.color');
        color: dt('message.success.color');
        box-shadow: dt('message.success.shadow');
    }

    .p-message-success .p-message-close-button:focus-visible {
        outline-color: dt('message.success.close.button.focus.ring.color');
        box-shadow: dt('message.success.close.button.focus.ring.shadow');
    }

    .p-message-success .p-message-close-button:hover {
        background: dt('message.success.close.button.hover.background');
    }

    .p-message-success.p-message-outlined {
        color: dt('message.success.outlined.color');
        outline-color: dt('message.success.outlined.border.color');
    }

    .p-message-success.p-message-simple {
        color: dt('message.success.simple.color');
    }

    .p-message-warn {
        background: dt('message.warn.background');
        outline-color: dt('message.warn.border.color');
        color: dt('message.warn.color');
        box-shadow: dt('message.warn.shadow');
    }

    .p-message-warn .p-message-close-button:focus-visible {
        outline-color: dt('message.warn.close.button.focus.ring.color');
        box-shadow: dt('message.warn.close.button.focus.ring.shadow');
    }

    .p-message-warn .p-message-close-button:hover {
        background: dt('message.warn.close.button.hover.background');
    }

    .p-message-warn.p-message-outlined {
        color: dt('message.warn.outlined.color');
        outline-color: dt('message.warn.outlined.border.color');
    }

    .p-message-warn.p-message-simple {
        color: dt('message.warn.simple.color');
    }

    .p-message-error {
        background: dt('message.error.background');
        outline-color: dt('message.error.border.color');
        color: dt('message.error.color');
        box-shadow: dt('message.error.shadow');
    }

    .p-message-error .p-message-close-button:focus-visible {
        outline-color: dt('message.error.close.button.focus.ring.color');
        box-shadow: dt('message.error.close.button.focus.ring.shadow');
    }

    .p-message-error .p-message-close-button:hover {
        background: dt('message.error.close.button.hover.background');
    }

    .p-message-error.p-message-outlined {
        color: dt('message.error.outlined.color');
        outline-color: dt('message.error.outlined.border.color');
    }

    .p-message-error.p-message-simple {
        color: dt('message.error.simple.color');
    }

    .p-message-secondary {
        background: dt('message.secondary.background');
        outline-color: dt('message.secondary.border.color');
        color: dt('message.secondary.color');
        box-shadow: dt('message.secondary.shadow');
    }

    .p-message-secondary .p-message-close-button:focus-visible {
        outline-color: dt('message.secondary.close.button.focus.ring.color');
        box-shadow: dt('message.secondary.close.button.focus.ring.shadow');
    }

    .p-message-secondary .p-message-close-button:hover {
        background: dt('message.secondary.close.button.hover.background');
    }

    .p-message-secondary.p-message-outlined {
        color: dt('message.secondary.outlined.color');
        outline-color: dt('message.secondary.outlined.border.color');
    }

    .p-message-secondary.p-message-simple {
        color: dt('message.secondary.simple.color');
    }

    .p-message-contrast {
        background: dt('message.contrast.background');
        outline-color: dt('message.contrast.border.color');
        color: dt('message.contrast.color');
        box-shadow: dt('message.contrast.shadow');
    }

    .p-message-contrast .p-message-close-button:focus-visible {
        outline-color: dt('message.contrast.close.button.focus.ring.color');
        box-shadow: dt('message.contrast.close.button.focus.ring.shadow');
    }

    .p-message-contrast .p-message-close-button:hover {
        background: dt('message.contrast.close.button.hover.background');
    }

    .p-message-contrast.p-message-outlined {
        color: dt('message.contrast.outlined.color');
        outline-color: dt('message.contrast.outlined.border.color');
    }

    .p-message-contrast.p-message-simple {
        color: dt('message.contrast.simple.color');
    }

    .p-message-text {
        font-size: dt('message.text.font.size');
        font-weight: dt('message.text.font.weight');
    }

    .p-message-icon {
        font-size: dt('message.icon.size');
        width: dt('message.icon.size');
        height: dt('message.icon.size');
    }

    .p-message-sm .p-message-content {
        padding: dt('message.content.sm.padding');
    }

    .p-message-sm .p-message-text {
        font-size: dt('message.text.sm.font.size');
    }

    .p-message-sm .p-message-icon {
        font-size: dt('message.icon.sm.size');
        width: dt('message.icon.sm.size');
        height: dt('message.icon.sm.size');
    }

    .p-message-sm .p-message-close-icon {
        font-size: dt('message.close.icon.sm.size');
        width: dt('message.close.icon.sm.size');
        height: dt('message.close.icon.sm.size');
    }

    .p-message-lg .p-message-content {
        padding: dt('message.content.lg.padding');
    }

    .p-message-lg .p-message-text {
        font-size: dt('message.text.lg.font.size');
    }

    .p-message-lg .p-message-icon {
        font-size: dt('message.icon.lg.size');
        width: dt('message.icon.lg.size');
        height: dt('message.icon.lg.size');
    }

    .p-message-lg .p-message-close-icon {
        font-size: dt('message.close.icon.lg.size');
        width: dt('message.close.icon.lg.size');
        height: dt('message.close.icon.lg.size');
    }

    .p-message-outlined {
        background: transparent;
        outline-width: dt('message.outlined.border.width');
    }

    .p-message-simple {
        background: transparent;
        outline-color: transparent;
        box-shadow: none;
    }

    .p-message-simple .p-message-content {
        padding: dt('message.simple.content.padding');
    }

    .p-message-outlined .p-message-close-button:hover,
    .p-message-simple .p-message-close-button:hover {
        background: transparent;
    }

    .p-message-enter-active {
        animation: p-animate-message-enter 0.3s ease-out forwards;
        overflow: hidden;
    }

    .p-message-leave-active {
        animation: p-animate-message-leave 0.15s ease-in forwards;
        overflow: hidden;
    }

    @keyframes p-animate-message-enter {
        from {
            opacity: 0;
            grid-template-rows: 0fr;
        }
        to {
            opacity: 1;
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-message-leave {
        from {
            opacity: 1;
            grid-template-rows: 1fr;
        }
        to {
            opacity: 0;
            margin: 0;
            grid-template-rows: 0fr;
        }
    }
`, Jo = {
  root: function(t) {
    var n = t.props;
    return ["p-message p-component p-message-" + n.severity, {
      "p-message-outlined": n.variant === "outlined",
      "p-message-simple": n.variant === "simple",
      "p-message-sm": n.size === "small",
      "p-message-lg": n.size === "large"
    }];
  },
  contentWrapper: "p-message-content-wrapper",
  content: "p-message-content",
  icon: "p-message-icon",
  text: "p-message-text",
  closeButton: "p-message-close-button",
  closeIcon: "p-message-close-icon"
}, Qo = le.extend({
  name: "message",
  style: Yo,
  classes: Jo
}), Xo = {
  name: "BaseMessage",
  extends: ye,
  props: {
    severity: {
      type: String,
      default: "info"
    },
    closable: {
      type: Boolean,
      default: !1
    },
    life: {
      type: Number,
      default: null
    },
    icon: {
      type: String,
      default: void 0
    },
    closeIcon: {
      type: String,
      default: void 0
    },
    closeButtonProps: {
      type: null,
      default: null
    },
    size: {
      type: String,
      default: null
    },
    variant: {
      type: String,
      default: null
    }
  },
  style: Qo,
  provide: function() {
    return {
      $pcMessage: this,
      $parentInstance: this
    };
  }
};
function Xe(e) {
  "@babel/helpers - typeof";
  return Xe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Xe(e);
}
function hn(e, t, n) {
  return (t = er(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function er(e) {
  var t = tr(e, "string");
  return Xe(t) == "symbol" ? t : t + "";
}
function tr(e, t) {
  if (Xe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (Xe(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var gt = {
  name: "Message",
  extends: Xo,
  inheritAttrs: !1,
  emits: ["close", "life-end"],
  timeout: null,
  data: function() {
    return {
      visible: !0
    };
  },
  mounted: function() {
    var t = this;
    this.life && setTimeout(function() {
      t.visible = !1, t.$emit("life-end");
    }, this.life);
  },
  methods: {
    close: function(t) {
      this.visible = !1, this.$emit("close", t);
    }
  },
  computed: {
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return se(hn(hn({
        outlined: this.variant === "outlined",
        simple: this.variant === "simple"
      }, this.severity, this.severity), this.size, this.size));
    }
  },
  directives: {
    ripple: lt
  },
  components: {
    TimesIcon: It
  }
};
function et(e) {
  "@babel/helpers - typeof";
  return et = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, et(e);
}
function mn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function vn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? mn(Object(n), !0).forEach(function(i) {
      nr(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : mn(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function nr(e, t, n) {
  return (t = ir(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ir(e) {
  var t = or(e, "string");
  return et(t) == "symbol" ? t : t + "";
}
function or(e, t) {
  if (et(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (et(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var rr = ["data-p"], ar = ["data-p"], sr = ["data-p"], lr = ["aria-label", "data-p"], ur = ["data-p"];
function dr(e, t, n, i, r, o) {
  var a = re("TimesIcon"), l = ut("ripple");
  return s(), _(Ln, m({
    name: "p-message",
    appear: ""
  }, e.ptmi("transition")), {
    default: te(function() {
      return [r.visible ? (s(), u("div", m({
        key: 0,
        class: e.cx("root"),
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        "data-p": o.dataP
      }, e.ptm("root")), [v("div", m({
        class: e.cx("contentWrapper")
      }, e.ptm("contentWrapper")), [e.$slots.container ? B(e.$slots, "container", {
        key: 0,
        closeCallback: o.close
      }) : (s(), u("div", m({
        key: 1,
        class: e.cx("content"),
        "data-p": o.dataP
      }, e.ptm("content")), [B(e.$slots, "icon", {
        class: H(e.cx("icon"))
      }, function() {
        return [(s(), _(me(e.icon ? "span" : null), m({
          class: [e.cx("icon"), e.icon],
          "data-p": o.dataP
        }, e.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), e.$slots.default ? (s(), u("div", m({
        key: 0,
        class: e.cx("text"),
        "data-p": o.dataP
      }, e.ptm("text")), [B(e.$slots, "default")], 16, sr)) : $("", !0), e.closable ? pe((s(), u("button", m({
        key: 1,
        class: e.cx("closeButton"),
        "aria-label": o.closeAriaLabel,
        type: "button",
        onClick: t[0] || (t[0] = function(b) {
          return o.close(b);
        }),
        "data-p": o.dataP
      }, vn(vn({}, e.closeButtonProps), e.ptm("closeButton"))), [B(e.$slots, "closeicon", {}, function() {
        return [e.closeIcon ? (s(), u("i", m({
          key: 0,
          class: [e.cx("closeIcon"), e.closeIcon],
          "data-p": o.dataP
        }, e.ptm("closeIcon")), null, 16, ur)) : (s(), _(a, m({
          key: 1,
          class: [e.cx("closeIcon"), e.closeIcon],
          "data-p": o.dataP
        }, e.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, lr)), [[l]]) : $("", !0)], 16, ar))], 16)], 16, rr)) : $("", !0)];
    }),
    _: 3
  }, 16);
}
gt.render = dr;
var cr = `
    .p-tag {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: dt('tag.primary.background');
        color: dt('tag.primary.color');
        font-size: dt('tag.font.size');
        font-weight: dt('tag.font.weight');
        padding: dt('tag.padding');
        border-radius: dt('tag.border.radius');
        gap: dt('tag.gap');
    }

    .p-tag-icon {
        font-size: dt('tag.icon.size');
        width: dt('tag.icon.size');
        height: dt('tag.icon.size');
    }

    .p-tag-rounded {
        border-radius: dt('tag.rounded.border.radius');
    }

    .p-tag-success {
        background: dt('tag.success.background');
        color: dt('tag.success.color');
    }

    .p-tag-info {
        background: dt('tag.info.background');
        color: dt('tag.info.color');
    }

    .p-tag-warn {
        background: dt('tag.warn.background');
        color: dt('tag.warn.color');
    }

    .p-tag-danger {
        background: dt('tag.danger.background');
        color: dt('tag.danger.color');
    }

    .p-tag-secondary {
        background: dt('tag.secondary.background');
        color: dt('tag.secondary.color');
    }

    .p-tag-contrast {
        background: dt('tag.contrast.background');
        color: dt('tag.contrast.color');
    }
`, pr = {
  root: function(t) {
    var n = t.props;
    return ["p-tag p-component", {
      "p-tag-info": n.severity === "info",
      "p-tag-success": n.severity === "success",
      "p-tag-warn": n.severity === "warn",
      "p-tag-danger": n.severity === "danger",
      "p-tag-secondary": n.severity === "secondary",
      "p-tag-contrast": n.severity === "contrast",
      "p-tag-rounded": n.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, fr = le.extend({
  name: "tag",
  style: cr,
  classes: pr
}), br = {
  name: "BaseTag",
  extends: ye,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: fr,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function tt(e) {
  "@babel/helpers - typeof";
  return tt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, tt(e);
}
function hr(e, t, n) {
  return (t = mr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function mr(e) {
  var t = vr(e, "string");
  return tt(t) == "symbol" ? t : t + "";
}
function vr(e, t) {
  if (tt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (tt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ne = {
  name: "Tag",
  extends: br,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return se(hr({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, gr = ["data-p"];
function yr(e, t, n, i, r, o) {
  return s(), u("span", m({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (s(), _(me(e.$slots.icon), m({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (s(), u("span", m({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : $("", !0), e.value != null || e.$slots.default ? B(e.$slots, "default", {
    key: 2
  }, function() {
    return [v("span", m({
      class: e.cx("label")
    }, e.ptm("label")), A(e.value), 17)];
  }) : $("", !0)], 16, gr);
}
Ne.render = yr;
var Qt = {
  name: "CheckIcon",
  extends: ge
};
function kr(e) {
  return Ir(e) || $r(e) || wr(e) || xr();
}
function xr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function wr(e, t) {
  if (e) {
    if (typeof e == "string") return Et(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Et(e, t) : void 0;
  }
}
function $r(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ir(e) {
  if (Array.isArray(e)) return Et(e);
}
function Et(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Sr(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), kr(t[0] || (t[0] = [v("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qt.render = Sr;
var Vn = {
  name: "MinusIcon",
  extends: ge
};
function Cr(e) {
  return zr(e) || Lr(e) || Ar(e) || Or();
}
function Or() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ar(e, t) {
  if (e) {
    if (typeof e == "string") return jt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? jt(e, t) : void 0;
  }
}
function Lr(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function zr(e) {
  if (Array.isArray(e)) return jt(e);
}
function jt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Br(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Cr(t[0] || (t[0] = [v("path", {
    d: "M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Vn.render = Br;
var Tr = {
  name: "BaseEditableHolder",
  extends: ye,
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
        var n, i;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (i = n.register) === null || i === void 0 ? void 0 : i.call(n, t, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(t) {
        var n, i;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (i = n.register) === null || i === void 0 ? void 0 : i.call(n, this.$formName, t)) || {};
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
      var i, r;
      this.controlled && (this.d_value = t, this.$emit("update:modelValue", t)), this.$emit("value-change", t), (i = (r = this.formField).onChange) === null || i === void 0 || i.call(r, {
        originalEvent: n,
        value: t
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var t = arguments.length, n = new Array(t), i = 0; i < t; i++)
        n[i] = arguments[i];
      return n.find(Oe);
    }
  },
  computed: {
    $filled: function() {
      return Oe(this.d_value);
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
}, dt = {
  name: "BaseInput",
  extends: Tr,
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
}, Pr = `
    .p-checkbox {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('checkbox.width');
        height: dt('checkbox.height');
    }

    .p-checkbox-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        inset-block-start: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border: 1px solid transparent;
        border-radius: dt('checkbox.border.radius');
    }

    .p-checkbox-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: dt('checkbox.border.radius');
        border: 1px solid dt('checkbox.border.color');
        background: dt('checkbox.background');
        width: dt('checkbox.width');
        height: dt('checkbox.height');
        transition:
            background dt('checkbox.transition.duration'),
            color dt('checkbox.transition.duration'),
            border-color dt('checkbox.transition.duration'),
            box-shadow dt('checkbox.transition.duration'),
            outline-color dt('checkbox.transition.duration');
        outline-color: transparent;
        box-shadow: dt('checkbox.shadow');
    }

    .p-checkbox-icon {
        transition-duration: dt('checkbox.transition.duration');
        color: dt('checkbox.icon.color');
        font-size: dt('checkbox.icon.size');
        width: dt('checkbox.icon.size');
        height: dt('checkbox.icon.size');
    }

    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        border-color: dt('checkbox.hover.border.color');
    }

    .p-checkbox-checked .p-checkbox-box {
        border-color: dt('checkbox.checked.border.color');
        background: dt('checkbox.checked.background');
    }

    .p-checkbox-checked .p-checkbox-icon {
        color: dt('checkbox.icon.checked.color');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        background: dt('checkbox.checked.hover.background');
        border-color: dt('checkbox.checked.hover.border.color');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-icon {
        color: dt('checkbox.icon.checked.hover.color');
    }

    .p-checkbox:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
        border-color: dt('checkbox.focus.border.color');
        box-shadow: dt('checkbox.focus.ring.shadow');
        outline: dt('checkbox.focus.ring.width') dt('checkbox.focus.ring.style') dt('checkbox.focus.ring.color');
        outline-offset: dt('checkbox.focus.ring.offset');
    }

    .p-checkbox-checked:not(.p-disabled):has(.p-checkbox-input:focus-visible) .p-checkbox-box {
        border-color: dt('checkbox.checked.focus.border.color');
    }

    .p-checkbox.p-invalid > .p-checkbox-box {
        border-color: dt('checkbox.invalid.border.color');
    }

    .p-checkbox.p-variant-filled .p-checkbox-box {
        background: dt('checkbox.filled.background');
    }

    .p-checkbox-checked.p-variant-filled .p-checkbox-box {
        background: dt('checkbox.checked.background');
    }

    .p-checkbox-checked.p-variant-filled:not(.p-disabled):has(.p-checkbox-input:hover) .p-checkbox-box {
        background: dt('checkbox.checked.hover.background');
    }

    .p-checkbox.p-disabled {
        opacity: 1;
    }

    .p-checkbox.p-disabled .p-checkbox-box {
        background: dt('checkbox.disabled.background');
        border-color: dt('checkbox.checked.disabled.border.color');
    }

    .p-checkbox.p-disabled .p-checkbox-box .p-checkbox-icon {
        color: dt('checkbox.icon.disabled.color');
    }

    .p-checkbox-sm,
    .p-checkbox-sm .p-checkbox-box {
        width: dt('checkbox.sm.width');
        height: dt('checkbox.sm.height');
    }

    .p-checkbox-sm .p-checkbox-icon {
        font-size: dt('checkbox.icon.sm.size');
        width: dt('checkbox.icon.sm.size');
        height: dt('checkbox.icon.sm.size');
    }

    .p-checkbox-lg,
    .p-checkbox-lg .p-checkbox-box {
        width: dt('checkbox.lg.width');
        height: dt('checkbox.lg.height');
    }

    .p-checkbox-lg .p-checkbox-icon {
        font-size: dt('checkbox.icon.lg.size');
        width: dt('checkbox.icon.lg.size');
        height: dt('checkbox.icon.lg.size');
    }
`, Fr = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-checkbox p-component", {
      "p-checkbox-checked": n.checked,
      "p-disabled": i.disabled,
      "p-invalid": n.$pcCheckboxGroup ? n.$pcCheckboxGroup.$invalid : n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-checkbox-sm p-inputfield-sm": i.size === "small",
      "p-checkbox-lg p-inputfield-lg": i.size === "large"
    }];
  },
  box: "p-checkbox-box",
  input: "p-checkbox-input",
  icon: "p-checkbox-icon"
}, Mr = le.extend({
  name: "checkbox",
  style: Pr,
  classes: Fr
}), Vr = {
  name: "BaseCheckbox",
  extends: dt,
  props: {
    value: null,
    binary: Boolean,
    indeterminate: {
      type: Boolean,
      default: !1
    },
    trueValue: {
      type: null,
      default: !0
    },
    falseValue: {
      type: null,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    required: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: null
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
    ariaLabelledby: {
      type: String,
      default: null
    },
    ariaLabel: {
      type: String,
      default: null
    }
  },
  style: Mr,
  provide: function() {
    return {
      $pcCheckbox: this,
      $parentInstance: this
    };
  }
};
function nt(e) {
  "@babel/helpers - typeof";
  return nt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, nt(e);
}
function _r(e, t, n) {
  return (t = Dr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Dr(e) {
  var t = Er(e, "string");
  return nt(t) == "symbol" ? t : t + "";
}
function Er(e, t) {
  if (nt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (nt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function jr(e) {
  return Ur(e) || Kr(e) || Rr(e) || Nr();
}
function Nr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Rr(e, t) {
  if (e) {
    if (typeof e == "string") return Nt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Nt(e, t) : void 0;
  }
}
function Kr(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ur(e) {
  if (Array.isArray(e)) return Nt(e);
}
function Nt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
var _n = {
  name: "Checkbox",
  extends: Vr,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur", "update:indeterminate"],
  inject: {
    $pcCheckboxGroup: {
      default: void 0
    }
  },
  data: function() {
    return {
      d_indeterminate: this.indeterminate
    };
  },
  watch: {
    indeterminate: function(t) {
      this.d_indeterminate = t, this.updateIndeterminate();
    }
  },
  mounted: function() {
    this.updateIndeterminate();
  },
  updated: function() {
    this.updateIndeterminate();
  },
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
        context: {
          checked: this.checked,
          indeterminate: this.d_indeterminate,
          disabled: this.disabled
        }
      });
    },
    onChange: function(t) {
      var n = this;
      if (!this.disabled && !this.readonly) {
        var i = this.$pcCheckboxGroup ? this.$pcCheckboxGroup.d_value : this.d_value, r;
        this.binary ? r = this.d_indeterminate ? this.trueValue : this.checked ? this.falseValue : this.trueValue : this.checked || this.d_indeterminate ? r = i.filter(function(o) {
          return !Jt(o, n.value);
        }) : r = i ? [].concat(jr(i), [this.value]) : [this.value], this.d_indeterminate && (this.d_indeterminate = !1, this.$emit("update:indeterminate", this.d_indeterminate)), this.$pcCheckboxGroup ? this.$pcCheckboxGroup.writeValue(r, t) : this.writeValue(r, t), this.$emit("change", t);
      }
    },
    onFocus: function(t) {
      this.$emit("focus", t);
    },
    onBlur: function(t) {
      var n, i;
      this.$emit("blur", t), (n = (i = this.formField).onBlur) === null || n === void 0 || n.call(i, t);
    },
    updateIndeterminate: function() {
      this.$refs.input && (this.$refs.input.indeterminate = this.d_indeterminate);
    }
  },
  computed: {
    groupName: function() {
      return this.$pcCheckboxGroup ? this.$pcCheckboxGroup.groupName : this.$formName;
    },
    checked: function() {
      var t = this.$pcCheckboxGroup ? this.$pcCheckboxGroup.d_value : this.d_value;
      return this.d_indeterminate ? !1 : this.binary ? t === this.trueValue : mi(this.value, t);
    },
    dataP: function() {
      return se(_r({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  },
  components: {
    CheckIcon: Qt,
    MinusIcon: Vn
  }
}, Hr = ["data-p-checked", "data-p-indeterminate", "data-p-disabled", "data-p"], Wr = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "required", "aria-labelledby", "aria-label", "aria-invalid"], Gr = ["data-p"];
function qr(e, t, n, i, r, o) {
  var a = re("CheckIcon"), l = re("MinusIcon");
  return s(), u("div", m({
    class: e.cx("root")
  }, o.getPTOptions("root"), {
    "data-p-checked": o.checked,
    "data-p-indeterminate": r.d_indeterminate || void 0,
    "data-p-disabled": e.disabled,
    "data-p": o.dataP
  }), [v("input", m({
    ref: "input",
    id: e.inputId,
    type: "checkbox",
    class: [e.cx("input"), e.inputClass],
    style: e.inputStyle,
    value: e.value,
    name: o.groupName,
    checked: o.checked,
    tabindex: e.tabindex,
    disabled: e.disabled,
    readonly: e.readonly,
    required: e.required,
    "aria-labelledby": e.ariaLabelledby,
    "aria-label": e.ariaLabel,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return o.onFocus && o.onFocus.apply(o, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return o.onBlur && o.onBlur.apply(o, arguments);
    }),
    onChange: t[2] || (t[2] = function() {
      return o.onChange && o.onChange.apply(o, arguments);
    })
  }, o.getPTOptions("input")), null, 16, Wr), v("div", m({
    class: e.cx("box")
  }, o.getPTOptions("box"), {
    "data-p": o.dataP
  }), [B(e.$slots, "icon", {
    checked: o.checked,
    indeterminate: r.d_indeterminate,
    class: H(e.cx("icon")),
    dataP: o.dataP
  }, function() {
    return [o.checked ? (s(), _(a, m({
      key: 0,
      class: e.cx("icon")
    }, o.getPTOptions("icon"), {
      "data-p": o.dataP
    }), null, 16, ["class", "data-p"])) : r.d_indeterminate ? (s(), _(l, m({
      key: 1,
      class: e.cx("icon")
    }, o.getPTOptions("icon"), {
      "data-p": o.dataP
    }), null, 16, ["class", "data-p"])) : $("", !0)];
  })], 16, Gr)], 16, Hr);
}
_n.render = qr;
var Dn = {
  name: "AngleDownIcon",
  extends: ge
};
function Zr(e) {
  return Xr(e) || Qr(e) || Jr(e) || Yr();
}
function Yr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Jr(e, t) {
  if (e) {
    if (typeof e == "string") return Rt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Rt(e, t) : void 0;
  }
}
function Qr(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Xr(e) {
  if (Array.isArray(e)) return Rt(e);
}
function Rt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function ea(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Zr(t[0] || (t[0] = [v("path", {
    d: "M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Dn.render = ea;
var En = {
  name: "AngleUpIcon",
  extends: ge
};
function ta(e) {
  return ra(e) || oa(e) || ia(e) || na();
}
function na() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ia(e, t) {
  if (e) {
    if (typeof e == "string") return Kt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Kt(e, t) : void 0;
  }
}
function oa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ra(e) {
  if (Array.isArray(e)) return Kt(e);
}
function Kt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function aa(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ta(t[0] || (t[0] = [v("path", {
    d: "M10.4134 9.49931C10.3148 9.49977 10.2172 9.48055 10.1262 9.44278C10.0352 9.405 9.95263 9.34942 9.88338 9.27931L6.88338 6.27931L3.88338 9.27931C3.73811 9.34946 3.57409 9.3709 3.41567 9.34044C3.25724 9.30999 3.11286 9.22926 3.00395 9.11025C2.89504 8.99124 2.82741 8.84028 2.8111 8.67978C2.79478 8.51928 2.83065 8.35781 2.91338 8.21931L6.41338 4.71931C6.55401 4.57886 6.74463 4.49997 6.94338 4.49997C7.14213 4.49997 7.33276 4.57886 7.47338 4.71931L10.9734 8.21931C11.1138 8.35994 11.1927 8.55056 11.1927 8.74931C11.1927 8.94806 11.1138 9.13868 10.9734 9.27931C10.9007 9.35315 10.8132 9.41089 10.7168 9.44879C10.6203 9.48669 10.5169 9.5039 10.4134 9.49931Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
En.render = aa;
var sa = `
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
`, la = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": i.size === "small",
      "p-inputtext-lg p-inputfield-lg": i.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, ua = le.extend({
  name: "inputtext",
  style: sa,
  classes: la
}), da = {
  name: "BaseInputText",
  extends: dt,
  style: ua,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function it(e) {
  "@babel/helpers - typeof";
  return it = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, it(e);
}
function ca(e, t, n) {
  return (t = pa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function pa(e) {
  var t = fa(e, "string");
  return it(t) == "symbol" ? t : t + "";
}
function fa(e, t) {
  if (it(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (it(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var St = {
  name: "InputText",
  extends: da,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return m(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return se(ca({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, ba = ["value", "name", "disabled", "aria-invalid", "data-p"];
function ha(e, t, n, i, r, o) {
  return s(), u("input", m({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": o.dataP,
    onInput: t[0] || (t[0] = function() {
      return o.onInput && o.onInput.apply(o, arguments);
    })
  }, o.attrs), null, 16, ba);
}
St.render = ha;
var ma = `
    .p-inputnumber {
        display: inline-flex;
        position: relative;
    }

    .p-inputnumber-button {
        display: flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        cursor: pointer;
        background: dt('inputnumber.button.background');
        color: dt('inputnumber.button.color');
        width: dt('inputnumber.button.width');
        transition:
            background dt('inputnumber.transition.duration'),
            color dt('inputnumber.transition.duration'),
            border-color dt('inputnumber.transition.duration'),
            outline-color dt('inputnumber.transition.duration');
    }

    .p-inputnumber-button:disabled {
        cursor: auto;
    }

    .p-inputnumber-button:not(:disabled):hover {
        background: dt('inputnumber.button.hover.background');
        color: dt('inputnumber.button.hover.color');
    }

    .p-inputnumber-button:not(:disabled):active {
        background: dt('inputnumber.button.active.background');
        color: dt('inputnumber.button.active.color');
    }

    .p-inputnumber-stacked .p-inputnumber-button {
        position: relative;
        flex: 1 1 auto;
        border: 0 none;
    }

    .p-inputnumber-stacked .p-inputnumber-button-group {
        display: flex;
        flex-direction: column;
        position: absolute;
        inset-block-start: 1px;
        inset-inline-end: 1px;
        height: calc(100% - 2px);
        z-index: 1;
    }

    .p-inputnumber-stacked .p-inputnumber-increment-button {
        padding: 0;
        border-start-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-decrement-button {
        padding: 0;
        border-end-end-radius: calc(dt('inputnumber.button.border.radius') - 1px);
    }

    .p-inputnumber-stacked .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-horizontal .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-horizontal .p-inputnumber-increment-button {
        order: 3;
        border-start-end-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        border-inline-start: 0 none;
    }

    .p-inputnumber-horizontal .p-inputnumber-input {
        order: 2;
        border-radius: 0;
    }

    .p-inputnumber-horizontal .p-inputnumber-decrement-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-inline-end: 0 none;
    }

    .p-floatlabel:has(.p-inputnumber-horizontal) label {
        margin-inline-start: dt('inputnumber.button.width');
    }

    .p-inputnumber-vertical {
        flex-direction: column;
    }

    .p-inputnumber-vertical .p-inputnumber-button {
        border: 1px solid dt('inputnumber.button.border.color');
        padding: dt('inputnumber.button.vertical.padding');
    }

    .p-inputnumber-vertical .p-inputnumber-button:hover {
        border-color: dt('inputnumber.button.hover.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-button:active {
        border-color: dt('inputnumber.button.active.border.color');
    }

    .p-inputnumber-vertical .p-inputnumber-increment-button {
        order: 1;
        border-start-start-radius: dt('inputnumber.button.border.radius');
        border-start-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-end: 0 none;
    }

    .p-inputnumber-vertical .p-inputnumber-input {
        order: 2;
        border-radius: 0;
        text-align: center;
    }

    .p-inputnumber-vertical .p-inputnumber-decrement-button {
        order: 3;
        border-end-start-radius: dt('inputnumber.button.border.radius');
        border-end-end-radius: dt('inputnumber.button.border.radius');
        width: 100%;
        border-block-start: 0 none;
    }

    .p-inputnumber-input {
        flex: 1 1 auto;
    }

    .p-inputnumber-fluid {
        width: 100%;
    }

    .p-inputnumber-fluid .p-inputnumber-input {
        width: 1%;
    }

    .p-inputnumber-fluid.p-inputnumber-vertical .p-inputnumber-input {
        width: 100%;
    }

    .p-inputnumber:has(.p-inputtext-sm) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
    }

    .p-inputnumber:has(.p-inputtext-lg) .p-inputnumber-button .p-icon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
    }

    .p-inputnumber-clear-icon {
        position: absolute;
        top: 50%;
        margin-top: -0.5rem;
        cursor: pointer;
        inset-inline-end: dt('form.field.padding.x');
        color: dt('form.field.icon.color');
    }

    .p-inputnumber:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-stacked .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }

    .p-inputnumber-stacked:has(.p-inputnumber-clear-icon) .p-inputnumber-input {
        padding-inline-end: calc(dt('inputnumber.button.width') + (dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-inputnumber-horizontal .p-inputnumber-clear-icon {
        inset-inline-end: calc(dt('inputnumber.button.width') + dt('form.field.padding.x'));
    }
`, va = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-inputnumber p-component p-inputwrapper", {
      "p-invalid": n.$invalid,
      "p-inputwrapper-filled": n.$filled || i.allowEmpty === !1,
      "p-inputwrapper-focus": n.focused,
      "p-inputnumber-stacked": i.showButtons && i.buttonLayout === "stacked",
      "p-inputnumber-horizontal": i.showButtons && i.buttonLayout === "horizontal",
      "p-inputnumber-vertical": i.showButtons && i.buttonLayout === "vertical",
      "p-inputnumber-fluid": n.$fluid
    }];
  },
  pcInputText: "p-inputnumber-input",
  clearIcon: "p-inputnumber-clear-icon",
  buttonGroup: "p-inputnumber-button-group",
  incrementButton: function(t) {
    var n = t.instance, i = t.props;
    return ["p-inputnumber-button p-inputnumber-increment-button", {
      "p-disabled": i.showButtons && i.max !== null && n.maxBoundry()
    }];
  },
  decrementButton: function(t) {
    var n = t.instance, i = t.props;
    return ["p-inputnumber-button p-inputnumber-decrement-button", {
      "p-disabled": i.showButtons && i.min !== null && n.minBoundry()
    }];
  }
}, ga = le.extend({
  name: "inputnumber",
  style: ma,
  classes: va
}), ya = {
  name: "BaseInputNumber",
  extends: dt,
  props: {
    format: {
      type: Boolean,
      default: !0
    },
    showButtons: {
      type: Boolean,
      default: !1
    },
    buttonLayout: {
      type: String,
      default: "stacked"
    },
    incrementButtonClass: {
      type: String,
      default: null
    },
    decrementButtonClass: {
      type: String,
      default: null
    },
    incrementButtonIcon: {
      type: String,
      default: void 0
    },
    incrementIcon: {
      type: String,
      default: void 0
    },
    decrementButtonIcon: {
      type: String,
      default: void 0
    },
    decrementIcon: {
      type: String,
      default: void 0
    },
    locale: {
      type: String,
      default: void 0
    },
    localeMatcher: {
      type: String,
      default: void 0
    },
    mode: {
      type: String,
      default: "decimal"
    },
    prefix: {
      type: String,
      default: null
    },
    suffix: {
      type: String,
      default: null
    },
    currency: {
      type: String,
      default: void 0
    },
    currencyDisplay: {
      type: String,
      default: void 0
    },
    useGrouping: {
      type: Boolean,
      default: !0
    },
    minFractionDigits: {
      type: Number,
      default: void 0
    },
    maxFractionDigits: {
      type: Number,
      default: void 0
    },
    roundingMode: {
      type: String,
      default: "halfExpand",
      validator: function(t) {
        return ["ceil", "floor", "expand", "trunc", "halfCeil", "halfFloor", "halfExpand", "halfTrunc", "halfEven"].includes(t);
      }
    },
    min: {
      type: Number,
      default: null
    },
    max: {
      type: Number,
      default: null
    },
    step: {
      type: Number,
      default: 1
    },
    allowEmpty: {
      type: Boolean,
      default: !0
    },
    highlightOnFocus: {
      type: Boolean,
      default: !1
    },
    showClear: {
      type: Boolean,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    placeholder: {
      type: String,
      default: null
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
    ariaLabelledby: {
      type: String,
      default: null
    },
    ariaLabel: {
      type: String,
      default: null
    },
    required: {
      type: Boolean,
      default: !1
    }
  },
  style: ga,
  provide: function() {
    return {
      $pcInputNumber: this,
      $parentInstance: this
    };
  }
};
function ot(e) {
  "@babel/helpers - typeof";
  return ot = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ot(e);
}
function gn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function yn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? gn(Object(n), !0).forEach(function(i) {
      Ut(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : gn(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function Ut(e, t, n) {
  return (t = ka(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ka(e) {
  var t = xa(e, "string");
  return ot(t) == "symbol" ? t : t + "";
}
function xa(e, t) {
  if (ot(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (ot(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function wa(e) {
  return Ca(e) || Sa(e) || Ia(e) || $a();
}
function $a() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ia(e, t) {
  if (e) {
    if (typeof e == "string") return Ht(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ht(e, t) : void 0;
  }
}
function Sa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ca(e) {
  if (Array.isArray(e)) return Ht(e);
}
function Ht(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
var jn = {
  name: "InputNumber",
  extends: ya,
  inheritAttrs: !1,
  emits: ["input", "focus", "blur"],
  inject: {
    $pcFluid: {
      default: null
    }
  },
  numberFormat: null,
  _numeral: null,
  _decimal: null,
  _group: null,
  _minusSign: null,
  _currency: null,
  _suffix: null,
  _prefix: null,
  _index: null,
  groupChar: "",
  isSpecialChar: null,
  prefixChar: null,
  suffixChar: null,
  timer: null,
  data: function() {
    return {
      // @deprecated
      d_modelValue: this.d_value,
      focused: !1
    };
  },
  watch: {
    d_value: {
      immediate: !0,
      handler: function(t) {
        var n;
        this.d_modelValue = t, (n = this.$refs.clearIcon) !== null && n !== void 0 && (n = n.$el) !== null && n !== void 0 && n.style && (this.$refs.clearIcon.$el.style.display = yt(t) ? "none" : "block");
      }
    },
    locale: function(t, n) {
      this.updateConstructParser(t, n);
    },
    localeMatcher: function(t, n) {
      this.updateConstructParser(t, n);
    },
    mode: function(t, n) {
      this.updateConstructParser(t, n);
    },
    currency: function(t, n) {
      this.updateConstructParser(t, n);
    },
    currencyDisplay: function(t, n) {
      this.updateConstructParser(t, n);
    },
    useGrouping: function(t, n) {
      this.updateConstructParser(t, n);
    },
    minFractionDigits: function(t, n) {
      this.updateConstructParser(t, n);
    },
    maxFractionDigits: function(t, n) {
      this.updateConstructParser(t, n);
    },
    suffix: function(t, n) {
      this.updateConstructParser(t, n);
    },
    prefix: function(t, n) {
      this.updateConstructParser(t, n);
    }
  },
  created: function() {
    this.constructParser();
  },
  mounted: function() {
    var t;
    (t = this.$refs.clearIcon) !== null && t !== void 0 && (t = t.$el) !== null && t !== void 0 && t.style && (this.$refs.clearIcon.$el.style.display = this.$filled ? "block" : "none");
  },
  methods: {
    getOptions: function() {
      return {
        localeMatcher: this.localeMatcher,
        style: this.mode,
        currency: this.currency,
        currencyDisplay: this.currencyDisplay,
        useGrouping: this.useGrouping,
        minimumFractionDigits: this.minFractionDigits,
        maximumFractionDigits: this.maxFractionDigits,
        roundingMode: this.roundingMode
      };
    },
    constructParser: function() {
      this.numberFormat = new Intl.NumberFormat(this.locale, this.getOptions());
      var t = wa(new Intl.NumberFormat(this.locale, {
        useGrouping: !1
      }).format(9876543210)).reverse(), n = new Map(t.map(function(i, r) {
        return [i, r];
      }));
      this._numeral = new RegExp("[".concat(t.join(""), "]"), "g"), this._group = this.getGroupingExpression(), this._minusSign = this.getMinusSignExpression(), this._currency = this.getCurrencyExpression(), this._decimal = this.getDecimalExpression(), this._suffix = this.getSuffixExpression(), this._prefix = this.getPrefixExpression(), this._index = function(i) {
        return n.get(i);
      };
    },
    updateConstructParser: function(t, n) {
      t !== n && this.constructParser();
    },
    escapeRegExp: function(t) {
      return t.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
    },
    getDecimalExpression: function() {
      var t = new Intl.NumberFormat(this.locale, yn(yn({}, this.getOptions()), {}, {
        useGrouping: !1
      })), n = t.format(1.1);
      return n === t.format(1) ? new RegExp("[]", "g") : new RegExp("[".concat(n.replace(this._currency, "").trim().replace(this._numeral, ""), "]"), "g");
    },
    getGroupingExpression: function() {
      var t = new Intl.NumberFormat(this.locale, {
        useGrouping: !0
      });
      return this.groupChar = t.format(1e6).trim().replace(this._numeral, "").charAt(0), new RegExp("[".concat(this.groupChar, "]"), "g");
    },
    getMinusSignExpression: function() {
      var t = new Intl.NumberFormat(this.locale, {
        useGrouping: !1
      });
      return new RegExp("[".concat(t.format(-1).trim().replace(this._numeral, ""), "]"), "g");
    },
    getCurrencyExpression: function() {
      if (this.currency) {
        var t = new Intl.NumberFormat(this.locale, {
          style: "currency",
          currency: this.currency,
          currencyDisplay: this.currencyDisplay,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          roundingMode: this.roundingMode
        });
        return new RegExp("[".concat(t.format(1).replace(/\s/g, "").replace(this._numeral, "").replace(this._group, ""), "]"), "g");
      }
      return new RegExp("[]", "g");
    },
    getPrefixExpression: function() {
      if (this.prefix)
        this.prefixChar = this.prefix;
      else {
        var t = new Intl.NumberFormat(this.locale, {
          style: this.mode,
          currency: this.currency,
          currencyDisplay: this.currencyDisplay
        });
        this.prefixChar = t.format(1).split("1")[0];
      }
      return new RegExp("".concat(this.escapeRegExp(this.prefixChar || "")), "g");
    },
    getSuffixExpression: function() {
      if (this.suffix)
        this.suffixChar = this.suffix;
      else {
        var t = new Intl.NumberFormat(this.locale, {
          style: this.mode,
          currency: this.currency,
          currencyDisplay: this.currencyDisplay,
          minimumFractionDigits: 0,
          maximumFractionDigits: 0,
          roundingMode: this.roundingMode
        });
        this.suffixChar = t.format(1).split("1")[1];
      }
      return new RegExp("".concat(this.escapeRegExp(this.suffixChar || "")), "g");
    },
    formatValue: function(t) {
      if (t != null) {
        if (t === "-")
          return t;
        if (this.format) {
          var n = new Intl.NumberFormat(this.locale, this.getOptions()), i = n.format(t);
          return this.prefix && (i = this.prefix + i), this.suffix && (i = i + this.suffix), i;
        }
        return t.toString();
      }
      return "";
    },
    parseValue: function(t) {
      var n = t.replace(this._suffix, "").replace(this._prefix, "").trim().replace(/\s/g, "").replace(this._currency, "").replace(this._group, "").replace(this._minusSign, "-").replace(this._decimal, ".").replace(this._numeral, this._index);
      if (n) {
        if (n === "-")
          return n;
        var i = +n;
        return isNaN(i) ? null : i;
      }
      return null;
    },
    repeat: function(t, n, i) {
      var r = this;
      if (!this.readonly) {
        var o = n || 500;
        this.clearTimer(), this.timer = setTimeout(function() {
          r.repeat(t, 40, i);
        }, o), this.spin(t, i);
      }
    },
    addWithPrecision: function(t, n) {
      var i = t.toString(), r = n.toString(), o = i.includes(".") ? i.split(".")[1].length : 0, a = r.includes(".") ? r.split(".")[1].length : 0, l = Math.max(o, a), b = Math.pow(10, l);
      return Math.round((t + n) * b) / b;
    },
    spin: function(t, n) {
      if (this.$refs.input) {
        var i = this.step * n, r = this.parseValue(this.$refs.input.$el.value) || 0, o = this.validateValue(this.addWithPrecision(r, i));
        this.updateInput(o, null, "spin"), this.updateModel(t, o), this.handleOnInput(t, r, o);
      }
    },
    onUpButtonMouseDown: function(t) {
      this.disabled || (this.$refs.input.$el.focus(), this.repeat(t, null, 1), t.preventDefault());
    },
    onUpButtonMouseUp: function() {
      this.disabled || this.clearTimer();
    },
    onUpButtonMouseLeave: function() {
      this.disabled || this.clearTimer();
    },
    onUpButtonKeyUp: function() {
      this.disabled || this.clearTimer();
    },
    onUpButtonKeyDown: function(t) {
      (t.code === "Space" || t.code === "Enter" || t.code === "NumpadEnter") && this.repeat(t, null, 1);
    },
    onDownButtonMouseDown: function(t) {
      this.disabled || (this.$refs.input.$el.focus(), this.repeat(t, null, -1), t.preventDefault());
    },
    onDownButtonMouseUp: function() {
      this.disabled || this.clearTimer();
    },
    onDownButtonMouseLeave: function() {
      this.disabled || this.clearTimer();
    },
    onDownButtonKeyUp: function() {
      this.disabled || this.clearTimer();
    },
    onDownButtonKeyDown: function(t) {
      (t.code === "Space" || t.code === "Enter" || t.code === "NumpadEnter") && this.repeat(t, null, -1);
    },
    onUserInput: function() {
      this.isSpecialChar && (this.$refs.input.$el.value = this.lastValue), this.isSpecialChar = !1;
    },
    onInputKeyDown: function(t) {
      if (!this.readonly && !t.isComposing) {
        if (t.altKey || t.ctrlKey || t.metaKey) {
          this.isSpecialChar = !0, this.lastValue = this.$refs.input.$el.value;
          return;
        }
        this.lastValue = t.target.value;
        var n = t.target.selectionStart, i = t.target.selectionEnd, r = i - n, o = t.target.value, a = null, l = t.code || t.key;
        switch (l) {
          case "ArrowUp":
            this.spin(t, 1), t.preventDefault();
            break;
          case "ArrowDown":
            this.spin(t, -1), t.preventDefault();
            break;
          case "ArrowLeft":
            if (r > 1) {
              var b = this.isNumeralChar(o.charAt(n)) ? n + 1 : n + 2;
              this.$refs.input.$el.setSelectionRange(b, b);
            } else this.isNumeralChar(o.charAt(n - 1)) || t.preventDefault();
            break;
          case "ArrowRight":
            if (r > 1) {
              var y = i - 1;
              this.$refs.input.$el.setSelectionRange(y, y);
            } else this.isNumeralChar(o.charAt(n)) || t.preventDefault();
            break;
          case "Tab":
          case "Enter":
          case "NumpadEnter":
            a = this.validateValue(this.parseValue(o)), this.$refs.input.$el.value = this.formatValue(a), this.$refs.input.$el.setAttribute("aria-valuenow", a), this.updateModel(t, a);
            break;
          case "Backspace": {
            if (t.preventDefault(), n === i) {
              n >= o.length && this.suffixChar !== null && (n = o.length - this.suffixChar.length, this.$refs.input.$el.setSelectionRange(n, n));
              var x = o.charAt(n - 1), S = this.getDecimalCharIndexes(o), g = S.decimalCharIndex, w = S.decimalCharIndexWithoutPrefix;
              if (this.isNumeralChar(x)) {
                var I = this.getDecimalLength(o);
                if (this._group.test(x))
                  this._group.lastIndex = 0, a = o.slice(0, n - 2) + o.slice(n - 1);
                else if (this._decimal.test(x))
                  this._decimal.lastIndex = 0, I ? this.$refs.input.$el.setSelectionRange(n - 1, n - 1) : a = o.slice(0, n - 1) + o.slice(n);
                else if (g > 0 && n > g) {
                  var L = this.isDecimalMode() && (this.minFractionDigits || 0) < I ? "" : "0";
                  a = o.slice(0, n - 1) + L + o.slice(n);
                } else w === 1 ? (a = o.slice(0, n - 1) + "0" + o.slice(n), a = this.parseValue(a) > 0 ? a : "") : a = o.slice(0, n - 1) + o.slice(n);
              }
              this.updateValue(t, a, null, "delete-single");
            } else
              a = this.deleteRange(o, n, i), this.updateValue(t, a, null, "delete-range");
            break;
          }
          case "Delete":
            if (t.preventDefault(), n === i) {
              var z = o.charAt(n), T = this.getDecimalCharIndexes(o), O = T.decimalCharIndex, W = T.decimalCharIndexWithoutPrefix;
              if (this.isNumeralChar(z)) {
                var V = this.getDecimalLength(o);
                if (this._group.test(z))
                  this._group.lastIndex = 0, a = o.slice(0, n) + o.slice(n + 2);
                else if (this._decimal.test(z))
                  this._decimal.lastIndex = 0, V ? this.$refs.input.$el.setSelectionRange(n + 1, n + 1) : a = o.slice(0, n) + o.slice(n + 1);
                else if (O > 0 && n > O) {
                  var J = this.isDecimalMode() && (this.minFractionDigits || 0) < V ? "" : "0";
                  a = o.slice(0, n) + J + o.slice(n + 1);
                } else W === 1 ? (a = o.slice(0, n) + "0" + o.slice(n + 1), a = this.parseValue(a) > 0 ? a : "") : a = o.slice(0, n) + o.slice(n + 1);
              }
              this.updateValue(t, a, null, "delete-back-single");
            } else
              a = this.deleteRange(o, n, i), this.updateValue(t, a, null, "delete-range");
            break;
          case "Home":
            t.preventDefault(), Oe(this.min) && this.updateModel(t, this.min);
            break;
          case "End":
            t.preventDefault(), Oe(this.max) && this.updateModel(t, this.max);
            break;
        }
      }
    },
    onInputKeyPress: function(t) {
      if (!this.readonly) {
        var n = t.key, i = this.isDecimalSign(n), r = this.isMinusSign(n);
        t.code !== "Enter" && t.preventDefault(), (Number(n) >= 0 && Number(n) <= 9 || r || i) && this.insert(t, n, {
          isDecimalSign: i,
          isMinusSign: r
        });
      }
    },
    onPaste: function(t) {
      if (!(this.readonly || this.disabled)) {
        t.preventDefault();
        var n = (t.clipboardData || window.clipboardData).getData("Text");
        if (!(this.inputId === "integeronly" && /[^\d-]/.test(n)) && n) {
          var i = this.parseValue(n);
          i != null && this.insert(t, i.toString());
        }
      }
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.$refs.input.$el.focus();
    },
    allowMinusSign: function() {
      return this.min === null || this.min < 0;
    },
    isMinusSign: function(t) {
      return this._minusSign.test(t) || t === "-" ? (this._minusSign.lastIndex = 0, !0) : !1;
    },
    isDecimalSign: function(t) {
      var n;
      return (n = this.locale) !== null && n !== void 0 && n.includes("fr") && [".", ","].includes(t) || this._decimal.test(t) ? (this._decimal.lastIndex = 0, !0) : !1;
    },
    isDecimalMode: function() {
      return this.mode === "decimal";
    },
    getDecimalCharIndexes: function(t) {
      var n = t.search(this._decimal);
      this._decimal.lastIndex = 0;
      var i = t.replace(this._prefix, "").trim().replace(/\s/g, "").replace(this._currency, ""), r = i.search(this._decimal);
      return this._decimal.lastIndex = 0, {
        decimalCharIndex: n,
        decimalCharIndexWithoutPrefix: r
      };
    },
    getCharIndexes: function(t) {
      var n = t.search(this._decimal);
      this._decimal.lastIndex = 0;
      var i = t.search(this._minusSign);
      this._minusSign.lastIndex = 0;
      var r = t.search(this._suffix);
      this._suffix.lastIndex = 0;
      var o = t.search(this._currency);
      return this._currency.lastIndex = 0, {
        decimalCharIndex: n,
        minusCharIndex: i,
        suffixCharIndex: r,
        currencyCharIndex: o
      };
    },
    insert: function(t, n) {
      var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
        isDecimalSign: !1,
        isMinusSign: !1
      }, r = n.search(this._minusSign);
      if (this._minusSign.lastIndex = 0, !(!this.allowMinusSign() && r !== -1)) {
        var o = this.$refs.input.$el.selectionStart, a = this.$refs.input.$el.selectionEnd, l = this.$refs.input.$el.value.trim(), b = this.getCharIndexes(l), y = b.decimalCharIndex, x = b.minusCharIndex, S = b.suffixCharIndex, g = b.currencyCharIndex, w;
        if (i.isMinusSign) {
          var I = x === -1;
          (o === 0 || o === g + 1) && (w = l, (I || a !== 0) && (w = this.insertText(l, n, 0, a)), this.updateValue(t, w, n, "insert"));
        } else if (i.isDecimalSign)
          y > 0 && o === y ? this.updateValue(t, l, n, "insert") : y > o && y < a ? (w = this.insertText(l, n, o, a), this.updateValue(t, w, n, "insert")) : y === -1 && this.maxFractionDigits && (w = this.insertText(l, n, o, a), this.updateValue(t, w, n, "insert"));
        else {
          var L = this.numberFormat.resolvedOptions().maximumFractionDigits, z = o !== a ? "range-insert" : "insert";
          if (y > 0 && o > y) {
            if (o + n.length - (y + 1) <= L) {
              var T = g >= o ? g - 1 : S >= o ? S : l.length;
              w = l.slice(0, o) + n + l.slice(o + n.length, T) + l.slice(T), this.updateValue(t, w, n, z);
            }
          } else
            w = this.insertText(l, n, o, a), this.updateValue(t, w, n, z);
        }
      }
    },
    insertText: function(t, n, i, r) {
      var o = n === "." ? n : n.split(".");
      if (o.length === 2) {
        var a = t.slice(i, r).search(this._decimal);
        return this._decimal.lastIndex = 0, a > 0 ? t.slice(0, i) + this.formatValue(n) + t.slice(r) : this.formatValue(n) || t;
      } else return r - i === t.length ? this.formatValue(n) : i === 0 ? n + t.slice(r) : r === t.length ? t.slice(0, i) + n : t.slice(0, i) + n + t.slice(r);
    },
    deleteRange: function(t, n, i) {
      var r;
      return i - n === t.length ? r = "" : n === 0 ? r = t.slice(i) : i === t.length ? r = t.slice(0, n) : r = t.slice(0, n) + t.slice(i), r;
    },
    initCursor: function() {
      var t = this.$refs.input.$el.selectionStart, n = this.$refs.input.$el.value, i = n.length, r = null, o = (this.prefixChar || "").length;
      n = n.replace(this._prefix, ""), t = t - o;
      var a = n.charAt(t);
      if (this.isNumeralChar(a))
        return t + o;
      for (var l = t - 1; l >= 0; )
        if (a = n.charAt(l), this.isNumeralChar(a)) {
          r = l + o;
          break;
        } else
          l--;
      if (r !== null)
        this.$refs.input.$el.setSelectionRange(r + 1, r + 1);
      else {
        for (l = t; l < i; )
          if (a = n.charAt(l), this.isNumeralChar(a)) {
            r = l + o;
            break;
          } else
            l++;
        r !== null && this.$refs.input.$el.setSelectionRange(r, r);
      }
      return r || 0;
    },
    onInputClick: function() {
      var t = this.$refs.input.$el.value;
      !this.readonly && t !== cn() && this.initCursor();
    },
    isNumeralChar: function(t) {
      return t.length === 1 && (this._numeral.test(t) || this._decimal.test(t) || this._group.test(t) || this._minusSign.test(t)) ? (this.resetRegex(), !0) : !1;
    },
    resetRegex: function() {
      this._numeral.lastIndex = 0, this._decimal.lastIndex = 0, this._group.lastIndex = 0, this._minusSign.lastIndex = 0;
    },
    updateValue: function(t, n, i, r) {
      var o = this.$refs.input.$el.value, a = null;
      n != null && (a = this.parseValue(n), a = !a && !this.allowEmpty ? 0 : a, this.updateInput(a, i, r, n), this.handleOnInput(t, o, a));
    },
    handleOnInput: function(t, n, i) {
      if (this.isValueChanged(n, i)) {
        var r, o;
        this.$emit("input", {
          originalEvent: t,
          value: i,
          formattedValue: n
        }), (r = (o = this.formField).onInput) === null || r === void 0 || r.call(o, {
          originalEvent: t,
          value: i
        });
      }
    },
    isValueChanged: function(t, n) {
      if (n === null && t !== null)
        return !0;
      if (n != null) {
        var i = typeof t == "string" ? this.parseValue(t) : t;
        return n !== i;
      }
      return !1;
    },
    validateValue: function(t) {
      return t === "-" || t == null ? null : this.min != null && t < this.min ? this.min : this.max != null && t > this.max ? this.max : t;
    },
    updateInput: function(t, n, i, r) {
      var o;
      n = n || "";
      var a = this.$refs.input.$el.value, l = this.formatValue(t), b = a.length;
      if (l !== r && (l = this.concatValues(l, r)), b === 0) {
        this.$refs.input.$el.value = l, this.$refs.input.$el.setSelectionRange(0, 0);
        var y = this.initCursor(), x = y + n.length;
        this.$refs.input.$el.setSelectionRange(x, x);
      } else {
        var S = this.$refs.input.$el.selectionStart, g = this.$refs.input.$el.selectionEnd;
        this.$refs.input.$el.value = l;
        var w = l.length;
        if (i === "range-insert") {
          var I = this.parseValue((a || "").slice(0, S)), L = I !== null ? I.toString() : "", z = L.split("").join("(".concat(this.groupChar, ")?")), T = new RegExp(z, "g");
          T.test(l);
          var O = n.split("").join("(".concat(this.groupChar, ")?")), W = new RegExp(O, "g");
          W.test(l.slice(T.lastIndex)), g = T.lastIndex + W.lastIndex, this.$refs.input.$el.setSelectionRange(g, g);
        } else if (w === b)
          i === "insert" || i === "delete-back-single" ? this.$refs.input.$el.setSelectionRange(g + 1, g + 1) : i === "delete-single" ? this.$refs.input.$el.setSelectionRange(g - 1, g - 1) : (i === "delete-range" || i === "spin") && this.$refs.input.$el.setSelectionRange(g, g);
        else if (i === "delete-back-single") {
          var V = a.charAt(g - 1), J = a.charAt(g), N = b - w, M = this._group.test(J);
          M && N === 1 ? g += 1 : !M && this.isNumeralChar(V) && (g += -1 * N + 1), this._group.lastIndex = 0, this.$refs.input.$el.setSelectionRange(g, g);
        } else if (a === "-" && i === "insert") {
          this.$refs.input.$el.setSelectionRange(0, 0);
          var P = this.initCursor(), G = P + n.length + 1;
          this.$refs.input.$el.setSelectionRange(G, G);
        } else
          g = g + (w - b), this.$refs.input.$el.setSelectionRange(g, g);
      }
      this.$refs.input.$el.setAttribute("aria-valuenow", t), (o = this.$refs.clearIcon) !== null && o !== void 0 && (o = o.$el) !== null && o !== void 0 && o.style && (this.$refs.clearIcon.$el.style.display = yt(l) ? "none" : "block");
    },
    concatValues: function(t, n) {
      if (t && n) {
        var i = n.search(this._decimal);
        return this._decimal.lastIndex = 0, this.suffixChar ? i !== -1 ? t.replace(this.suffixChar, "").split(this._decimal)[0] + n.replace(this.suffixChar, "").slice(i) + this.suffixChar : t : i !== -1 ? t.split(this._decimal)[0] + n.slice(i) : t;
      }
      return t;
    },
    getDecimalLength: function(t) {
      if (t) {
        var n = t.split(this._decimal);
        if (n.length === 2)
          return n[1].replace(this._suffix, "").trim().replace(/\s/g, "").replace(this._currency, "").length;
      }
      return 0;
    },
    updateModel: function(t, n) {
      this.writeValue(n, t);
    },
    onInputFocus: function(t) {
      this.focused = !0, !this.disabled && !this.readonly && this.$refs.input.$el.value !== cn() && this.highlightOnFocus && t.target.select(), this.$emit("focus", t);
    },
    onInputBlur: function(t) {
      var n, i;
      this.focused = !1;
      var r = t.target, o = this.validateValue(this.parseValue(r.value));
      this.$emit("blur", {
        originalEvent: t,
        value: r.value
      }), (n = (i = this.formField).onBlur) === null || n === void 0 || n.call(i, t), r.value = this.formatValue(o), r.setAttribute("aria-valuenow", o), this.updateModel(t, o), !this.disabled && !this.readonly && this.highlightOnFocus && vi();
    },
    clearTimer: function() {
      this.timer && clearTimeout(this.timer);
    },
    maxBoundry: function() {
      return this.d_value >= this.max;
    },
    minBoundry: function() {
      return this.d_value <= this.min;
    }
  },
  computed: {
    upButtonListeners: function() {
      var t = this;
      return {
        mousedown: function(i) {
          return t.onUpButtonMouseDown(i);
        },
        mouseup: function(i) {
          return t.onUpButtonMouseUp(i);
        },
        mouseleave: function(i) {
          return t.onUpButtonMouseLeave(i);
        },
        keydown: function(i) {
          return t.onUpButtonKeyDown(i);
        },
        keyup: function(i) {
          return t.onUpButtonKeyUp(i);
        }
      };
    },
    downButtonListeners: function() {
      var t = this;
      return {
        mousedown: function(i) {
          return t.onDownButtonMouseDown(i);
        },
        mouseup: function(i) {
          return t.onDownButtonMouseUp(i);
        },
        mouseleave: function(i) {
          return t.onDownButtonMouseLeave(i);
        },
        keydown: function(i) {
          return t.onDownButtonKeyDown(i);
        },
        keyup: function(i) {
          return t.onDownButtonKeyUp(i);
        }
      };
    },
    formattedValue: function() {
      var t = !this.d_value && !this.allowEmpty ? 0 : this.d_value;
      return this.formatValue(t);
    },
    getFormatter: function() {
      return this.numberFormat;
    },
    dataP: function() {
      return se(Ut(Ut({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size), this.buttonLayout, this.showButtons && this.buttonLayout));
    }
  },
  components: {
    InputText: St,
    AngleUpIcon: En,
    AngleDownIcon: Dn,
    TimesIcon: It
  }
}, Oa = ["data-p"], Aa = ["data-p"], La = ["disabled", "data-p"], za = ["disabled", "data-p"], Ba = ["disabled", "data-p"], Ta = ["disabled", "data-p"];
function Pa(e, t, n, i, r, o) {
  var a = re("InputText"), l = re("TimesIcon");
  return s(), u("span", m({
    class: e.cx("root")
  }, e.ptmi("root"), {
    "data-p": o.dataP
  }), [F(a, {
    ref: "input",
    id: e.inputId,
    name: e.$formName,
    role: "spinbutton",
    class: H([e.cx("pcInputText"), e.inputClass]),
    style: Mi(e.inputStyle),
    defaultValue: o.formattedValue,
    "aria-valuemin": e.min,
    "aria-valuemax": e.max,
    "aria-valuenow": e.d_value,
    inputmode: e.mode === "decimal" && !e.minFractionDigits ? "numeric" : "decimal",
    disabled: e.disabled,
    readonly: e.readonly,
    placeholder: e.placeholder,
    "aria-labelledby": e.ariaLabelledby,
    "aria-label": e.ariaLabel,
    required: e.required,
    size: e.size,
    invalid: e.invalid,
    variant: e.variant,
    onInput: o.onUserInput,
    onKeydown: o.onInputKeyDown,
    onKeypress: o.onInputKeyPress,
    onPaste: o.onPaste,
    onClick: o.onInputClick,
    onFocus: o.onInputFocus,
    onBlur: o.onInputBlur,
    pt: e.ptm("pcInputText"),
    unstyled: e.unstyled,
    "data-p": o.dataP
  }, null, 8, ["id", "name", "class", "style", "defaultValue", "aria-valuemin", "aria-valuemax", "aria-valuenow", "inputmode", "disabled", "readonly", "placeholder", "aria-labelledby", "aria-label", "required", "size", "invalid", "variant", "onInput", "onKeydown", "onKeypress", "onPaste", "onClick", "onFocus", "onBlur", "pt", "unstyled", "data-p"]), e.showClear && e.buttonLayout !== "vertical" ? B(e.$slots, "clearicon", {
    key: 0,
    class: H(e.cx("clearIcon")),
    clearCallback: o.onClearClick
  }, function() {
    return [F(l, m({
      ref: "clearIcon",
      class: [e.cx("clearIcon")],
      onClick: o.onClearClick
    }, e.ptm("clearIcon")), null, 16, ["class", "onClick"])];
  }) : $("", !0), e.showButtons && e.buttonLayout === "stacked" ? (s(), u("span", m({
    key: 1,
    class: e.cx("buttonGroup")
  }, e.ptm("buttonGroup"), {
    "data-p": o.dataP
  }), [B(e.$slots, "incrementbutton", {
    listeners: o.upButtonListeners
  }, function() {
    return [v("button", m({
      class: [e.cx("incrementButton"), e.incrementButtonClass]
    }, mt(o.upButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("incrementButton"), {
      "data-p": o.dataP
    }), [B(e.$slots, e.$slots.incrementicon ? "incrementicon" : "incrementbuttonicon", {}, function() {
      return [(s(), _(me(e.incrementIcon || e.incrementButtonIcon ? "span" : "AngleUpIcon"), m({
        class: [e.incrementIcon, e.incrementButtonIcon]
      }, e.ptm("incrementIcon"), {
        "data-pc-section": "incrementicon"
      }), null, 16, ["class"]))];
    })], 16, La)];
  }), B(e.$slots, "decrementbutton", {
    listeners: o.downButtonListeners
  }, function() {
    return [v("button", m({
      class: [e.cx("decrementButton"), e.decrementButtonClass]
    }, mt(o.downButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("decrementButton"), {
      "data-p": o.dataP
    }), [B(e.$slots, e.$slots.decrementicon ? "decrementicon" : "decrementbuttonicon", {}, function() {
      return [(s(), _(me(e.decrementIcon || e.decrementButtonIcon ? "span" : "AngleDownIcon"), m({
        class: [e.decrementIcon, e.decrementButtonIcon]
      }, e.ptm("decrementIcon"), {
        "data-pc-section": "decrementicon"
      }), null, 16, ["class"]))];
    })], 16, za)];
  })], 16, Aa)) : $("", !0), B(e.$slots, "incrementbutton", {
    listeners: o.upButtonListeners
  }, function() {
    return [e.showButtons && e.buttonLayout !== "stacked" ? (s(), u("button", m({
      key: 0,
      class: [e.cx("incrementButton"), e.incrementButtonClass]
    }, mt(o.upButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("incrementButton"), {
      "data-p": o.dataP
    }), [B(e.$slots, e.$slots.incrementicon ? "incrementicon" : "incrementbuttonicon", {}, function() {
      return [(s(), _(me(e.incrementIcon || e.incrementButtonIcon ? "span" : "AngleUpIcon"), m({
        class: [e.incrementIcon, e.incrementButtonIcon]
      }, e.ptm("incrementIcon"), {
        "data-pc-section": "incrementicon"
      }), null, 16, ["class"]))];
    })], 16, Ba)) : $("", !0)];
  }), B(e.$slots, "decrementbutton", {
    listeners: o.downButtonListeners
  }, function() {
    return [e.showButtons && e.buttonLayout !== "stacked" ? (s(), u("button", m({
      key: 0,
      class: [e.cx("decrementButton"), e.decrementButtonClass]
    }, mt(o.downButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("decrementButton"), {
      "data-p": o.dataP
    }), [B(e.$slots, e.$slots.decrementicon ? "decrementicon" : "decrementbuttonicon", {}, function() {
      return [(s(), _(me(e.decrementIcon || e.decrementButtonIcon ? "span" : "AngleDownIcon"), m({
        class: [e.decrementIcon, e.decrementButtonIcon]
      }, e.ptm("decrementIcon"), {
        "data-pc-section": "decrementicon"
      }), null, 16, ["class"]))];
    })], 16, Ta)) : $("", !0)];
  })], 16, Oa);
}
jn.render = Pa;
var Fa = `
    .p-textarea {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('textarea.color');
        background: dt('textarea.background');
        padding-block: dt('textarea.padding.y');
        padding-inline: dt('textarea.padding.x');
        border: 1px solid dt('textarea.border.color');
        transition:
            background dt('textarea.transition.duration'),
            color dt('textarea.transition.duration'),
            border-color dt('textarea.transition.duration'),
            outline-color dt('textarea.transition.duration'),
            box-shadow dt('textarea.transition.duration');
        appearance: none;
        border-radius: dt('textarea.border.radius');
        outline-color: transparent;
        box-shadow: dt('textarea.shadow');
    }

    .p-textarea:enabled:hover {
        border-color: dt('textarea.hover.border.color');
    }

    .p-textarea:enabled:focus {
        border-color: dt('textarea.focus.border.color');
        box-shadow: dt('textarea.focus.ring.shadow');
        outline: dt('textarea.focus.ring.width') dt('textarea.focus.ring.style') dt('textarea.focus.ring.color');
        outline-offset: dt('textarea.focus.ring.offset');
    }

    .p-textarea.p-invalid {
        border-color: dt('textarea.invalid.border.color');
    }

    .p-textarea.p-variant-filled {
        background: dt('textarea.filled.background');
    }

    .p-textarea.p-variant-filled:enabled:hover {
        background: dt('textarea.filled.hover.background');
    }

    .p-textarea.p-variant-filled:enabled:focus {
        background: dt('textarea.filled.focus.background');
    }

    .p-textarea:disabled {
        opacity: 1;
        background: dt('textarea.disabled.background');
        color: dt('textarea.disabled.color');
    }

    .p-textarea::placeholder {
        color: dt('textarea.placeholder.color');
    }

    .p-textarea.p-invalid::placeholder {
        color: dt('textarea.invalid.placeholder.color');
    }

    .p-textarea-fluid {
        width: 100%;
    }

    .p-textarea-resizable {
        overflow: hidden;
        resize: none;
    }

    .p-textarea-sm {
        font-size: dt('textarea.sm.font.size');
        padding-block: dt('textarea.sm.padding.y');
        padding-inline: dt('textarea.sm.padding.x');
    }

    .p-textarea-lg {
        font-size: dt('textarea.lg.font.size');
        padding-block: dt('textarea.lg.padding.y');
        padding-inline: dt('textarea.lg.padding.x');
    }
`, Ma = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-textarea p-component", {
      "p-filled": n.$filled,
      "p-textarea-resizable ": i.autoResize,
      "p-textarea-sm p-inputfield-sm": i.size === "small",
      "p-textarea-lg p-inputfield-lg": i.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-textarea-fluid": n.$fluid
    }];
  }
}, Va = le.extend({
  name: "textarea",
  style: Fa,
  classes: Ma
}), _a = {
  name: "BaseTextarea",
  extends: dt,
  props: {
    autoResize: Boolean
  },
  style: Va,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function rt(e) {
  "@babel/helpers - typeof";
  return rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, rt(e);
}
function Da(e, t, n) {
  return (t = Ea(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ea(e) {
  var t = ja(e, "string");
  return rt(t) == "symbol" ? t : t + "";
}
function ja(e, t) {
  if (rt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (rt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Nn = {
  name: "Textarea",
  extends: _a,
  inheritAttrs: !1,
  observer: null,
  mounted: function() {
    var t = this;
    this.autoResize && (this.observer = new ResizeObserver(function() {
      requestAnimationFrame(function() {
        t.resize();
      });
    }), this.observer.observe(this.$el));
  },
  updated: function() {
    this.autoResize && this.resize();
  },
  beforeUnmount: function() {
    this.observer && this.observer.disconnect();
  },
  methods: {
    resize: function() {
      if (this.$el.offsetParent) {
        var t = this.$el.style.height, n = parseInt(t) || 0, i = this.$el.scrollHeight, r = !n || i > n, o = n && i < n;
        o ? (this.$el.style.height = "auto", this.$el.style.height = "".concat(this.$el.scrollHeight, "px")) : r && (this.$el.style.height = "".concat(i, "px"));
      }
    },
    onInput: function(t) {
      this.autoResize && this.resize(), this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return m(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return se(Da({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Na = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ra(e, t, n, i, r, o) {
  return s(), u("textarea", m({
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.invalid || void 0,
    "data-p": o.dataP,
    onInput: t[0] || (t[0] = function() {
      return o.onInput && o.onInput.apply(o, arguments);
    })
  }, o.attrs), null, 16, Na);
}
Nn.render = Ra;
var Rn = {
  name: "BlankIcon",
  extends: ge
};
function Ka(e) {
  return Ga(e) || Wa(e) || Ha(e) || Ua();
}
function Ua() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ha(e, t) {
  if (e) {
    if (typeof e == "string") return Wt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Wt(e, t) : void 0;
  }
}
function Wa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ga(e) {
  if (Array.isArray(e)) return Wt(e);
}
function Wt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function qa(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ka(t[0] || (t[0] = [v("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
Rn.render = qa;
var Kn = {
  name: "ChevronDownIcon",
  extends: ge
};
function Za(e) {
  return Xa(e) || Qa(e) || Ja(e) || Ya();
}
function Ya() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ja(e, t) {
  if (e) {
    if (typeof e == "string") return Gt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gt(e, t) : void 0;
  }
}
function Qa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Xa(e) {
  if (Array.isArray(e)) return Gt(e);
}
function Gt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function es(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Za(t[0] || (t[0] = [v("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Kn.render = es;
var Un = {
  name: "SearchIcon",
  extends: ge
};
function ts(e) {
  return rs(e) || os(e) || is(e) || ns();
}
function ns() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function is(e, t) {
  if (e) {
    if (typeof e == "string") return qt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qt(e, t) : void 0;
  }
}
function os(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function rs(e) {
  if (Array.isArray(e)) return qt(e);
}
function qt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function as(e, t, n, i, r, o) {
  return s(), u("svg", m({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ts(t[0] || (t[0] = [v("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Un.render = as;
var ss = `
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
`, ls = {
  root: "p-iconfield"
}, us = le.extend({
  name: "iconfield",
  style: ss,
  classes: ls
}), ds = {
  name: "BaseIconField",
  extends: ye,
  style: us,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Hn = {
  name: "IconField",
  extends: ds,
  inheritAttrs: !1
};
function cs(e, t, n, i, r, o) {
  return s(), u("div", m({
    class: e.cx("root")
  }, e.ptmi("root")), [B(e.$slots, "default")], 16);
}
Hn.render = cs;
var ps = {
  root: "p-inputicon"
}, fs = le.extend({
  name: "inputicon",
  classes: ps
}), bs = {
  name: "BaseInputIcon",
  extends: ye,
  style: fs,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Wn = {
  name: "InputIcon",
  extends: bs,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function hs(e, t, n, i, r, o) {
  return s(), u("span", m({
    class: o.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [B(e.$slots, "default")], 16);
}
Wn.render = hs;
var ms = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, vs = `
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
`, kn = le.extend({
  name: "virtualscroller",
  css: vs,
  style: ms
}), gs = {
  name: "BaseVirtualScroller",
  extends: ye,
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
  style: kn,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    kn.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function at(e) {
  "@babel/helpers - typeof";
  return at = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, at(e);
}
function xn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function We(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? xn(Object(n), !0).forEach(function(i) {
      Gn(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xn(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function Gn(e, t, n) {
  return (t = ys(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ys(e) {
  var t = ks(e, "string");
  return at(t) == "symbol" ? t : t + "";
}
function ks(e, t) {
  if (at(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (at(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var qn = {
  name: "VirtualScroller",
  extends: gs,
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
      kt(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = Be(this.element), this.defaultHeight = je(this.element), this.defaultContentWidth = Be(this.content), this.defaultContentHeight = je(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var n = this, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", r = this.isBoth(), o = this.isHorizontal(), a = r ? t.every(function(M) {
        return M > -1;
      }) : t > -1;
      if (a) {
        var l = this.first, b = this.element, y = b.scrollTop, x = y === void 0 ? 0 : y, S = b.scrollLeft, g = S === void 0 ? 0 : S, w = this.calculateNumItems(), I = w.numToleratedItems, L = this.getContentPosition(), z = this.itemSize, T = function() {
          var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, G = arguments.length > 1 ? arguments[1] : void 0;
          return P <= G ? 0 : P;
        }, O = function(P, G, X) {
          return P * G + X;
        }, W = function() {
          var P = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, G = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: P,
            top: G,
            behavior: i
          });
        }, V = r ? {
          rows: 0,
          cols: 0
        } : 0, J = !1, N = !1;
        r ? (V = {
          rows: T(t[0], I[0]),
          cols: T(t[1], I[1])
        }, W(O(V.cols, z[1], L.left), O(V.rows, z[0], L.top)), N = this.lastScrollPos.top !== x || this.lastScrollPos.left !== g, J = V.rows !== l.rows || V.cols !== l.cols) : (V = T(t, I), o ? W(O(V, z, L.left), x) : W(g, O(V, z, L.top)), N = this.lastScrollPos !== (o ? g : x), J = V !== l), this.isRangeChanged = J, N && (this.first = V);
      }
    },
    scrollInView: function(t, n) {
      var i = this, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var o = this.isBoth(), a = this.isHorizontal(), l = o ? t.every(function(z) {
          return z > -1;
        }) : t > -1;
        if (l) {
          var b = this.getRenderedRange(), y = b.first, x = b.viewport, S = function() {
            var T = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return i.scrollTo({
              left: T,
              top: O,
              behavior: r
            });
          }, g = n === "to-start", w = n === "to-end";
          if (g) {
            if (o)
              x.first.rows - y.rows > t[0] ? S(x.first.cols * this.itemSize[1], (x.first.rows - 1) * this.itemSize[0]) : x.first.cols - y.cols > t[1] && S((x.first.cols - 1) * this.itemSize[1], x.first.rows * this.itemSize[0]);
            else if (x.first - y > t) {
              var I = (x.first - 1) * this.itemSize;
              a ? S(I, 0) : S(0, I);
            }
          } else if (w) {
            if (o)
              x.last.rows - y.rows <= t[0] + 1 ? S(x.first.cols * this.itemSize[1], (x.first.rows + 1) * this.itemSize[0]) : x.last.cols - y.cols <= t[1] + 1 && S((x.first.cols + 1) * this.itemSize[1], x.first.rows * this.itemSize[0]);
            else if (x.last - y <= t + 1) {
              var L = (x.first + 1) * this.itemSize;
              a ? S(L, 0) : S(0, L);
            }
          }
        }
      } else
        this.scrollToIndex(t, r);
    },
    getRenderedRange: function() {
      var t = function(S, g) {
        return Math.floor(S / (g || S));
      }, n = this.first, i = 0;
      if (this.element) {
        var r = this.isBoth(), o = this.isHorizontal(), a = this.element, l = a.scrollTop, b = a.scrollLeft;
        if (r)
          n = {
            rows: t(l, this.itemSize[0]),
            cols: t(b, this.itemSize[1])
          }, i = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var y = o ? b : l;
          n = t(y, this.itemSize), i = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: i
        }
      };
    },
    calculateNumItems: function() {
      var t = this.isBoth(), n = this.isHorizontal(), i = this.itemSize, r = this.getContentPosition(), o = this.element ? this.element.offsetWidth - r.left : 0, a = this.element ? this.element.offsetHeight - r.top : 0, l = function(g, w) {
        return Math.ceil(g / (w || g));
      }, b = function(g) {
        return Math.ceil(g / 2);
      }, y = t ? {
        rows: l(a, i[0]),
        cols: l(o, i[1])
      } : l(n ? o : a, i), x = this.d_numToleratedItems || (t ? [b(y.rows), b(y.cols)] : b(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: x
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), i = this.first, r = this.calculateNumItems(), o = r.numItemsInViewport, a = r.numToleratedItems, l = function(x, S, g) {
        var w = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(x + S + (x < g ? 2 : 3) * g, w);
      }, b = n ? {
        rows: l(i.rows, o.rows, a[0]),
        cols: l(i.cols, o.cols, a[1], !0)
      } : l(i, o, a);
      this.last = b, this.numItemsInViewport = o, this.d_numToleratedItems = a, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: o.rows
      }).map(function() {
        return Array.from({
          length: o.cols
        });
      }) : Array.from({
        length: o
      })), this.lazy && Promise.resolve().then(function() {
        var y;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: i.cols
          } : 0 : i,
          last: Math.min(t.step ? t.step : b, ((y = t.items) === null || y === void 0 ? void 0 : y.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), i = t.isHorizontal(), r = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var o = [Be(t.element), je(t.element)], a = o[0], l = o[1];
          (n || i) && (t.element.style.width = a < t.defaultWidth ? a + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || r) && (t.element.style.height = l < t.defaultHeight ? l + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, n, i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, r = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(r ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, i) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), n = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), i = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), r = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), o = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: n,
          right: i,
          top: r,
          bottom: o,
          x: n + i,
          y: r + o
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
        var n = this.isBoth(), i = this.isHorizontal(), r = this.element.parentElement, o = this.scrollWidth || "".concat(this.element.offsetWidth || r.offsetWidth, "px"), a = this.scrollHeight || "".concat(this.element.offsetHeight || r.offsetHeight, "px"), l = function(y, x) {
          return t.element.style[y] = x;
        };
        n || i ? (l("height", a), l("width", o)) : l("height", a);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var i = this.isBoth(), r = this.isHorizontal(), o = this.getContentPosition(), a = function(b, y, x) {
          var S = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = We(We({}, t.spacerStyle), Gn({}, "".concat(b), (y || []).length * x + S + "px"));
        };
        i ? (a("height", n, this.itemSize[0], o.y), a("width", this.columns || n[1], this.itemSize[1], o.x)) : r ? a("width", this.columns || n, this.itemSize, o.x) : a("height", n, this.itemSize, o.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var i = this.isBoth(), r = this.isHorizontal(), o = t ? t.first : this.first, a = function(x, S) {
          return x * S;
        }, l = function() {
          var x = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, S = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = We(We({}, n.contentStyle), {
            transform: "translate3d(".concat(x, "px, ").concat(S, "px, 0)")
          });
        };
        if (i)
          l(a(o.cols, this.itemSize[1]), a(o.rows, this.itemSize[0]));
        else {
          var b = a(o, this.itemSize);
          r ? l(b, 0) : l(0, b);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, i = t.target, r = this.isBoth(), o = this.isHorizontal(), a = this.getContentPosition(), l = function(R, Z) {
        return R ? R > Z ? R - Z : R : 0;
      }, b = function(R, Z) {
        return Math.floor(R / (Z || R));
      }, y = function(R, Z, fe, Ie, ae, ne) {
        return R <= ae ? ae : ne ? fe - Ie - ae : Z + ae - 1;
      }, x = function(R, Z, fe, Ie, ae, ne, he, Ve) {
        if (R <= ne) return 0;
        var Le = Math.max(0, he ? R < Z ? fe : R - ne : R > Z ? fe : R - 2 * ne), Te = n.getLast(Le, Ve);
        return Le > Te ? Te - ae : Le;
      }, S = function(R, Z, fe, Ie, ae, ne) {
        var he = Z + Ie + 2 * ae;
        return R >= ae && (he += ae + 1), n.getLast(he, ne);
      }, g = l(i.scrollTop, a.top), w = l(i.scrollLeft, a.left), I = r ? {
        rows: 0,
        cols: 0
      } : 0, L = this.last, z = !1, T = this.lastScrollPos;
      if (r) {
        var O = this.lastScrollPos.top <= g, W = this.lastScrollPos.left <= w;
        if (!this.appendOnly || this.appendOnly && (O || W)) {
          var V = {
            rows: b(g, this.itemSize[0]),
            cols: b(w, this.itemSize[1])
          }, J = {
            rows: y(V.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], O),
            cols: y(V.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], W)
          };
          I = {
            rows: x(V.rows, J.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], O),
            cols: x(V.cols, J.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], W, !0)
          }, L = {
            rows: S(V.rows, I.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: S(V.cols, I.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, z = I.rows !== this.first.rows || L.rows !== this.last.rows || I.cols !== this.first.cols || L.cols !== this.last.cols || this.isRangeChanged, T = {
            top: g,
            left: w
          };
        }
      } else {
        var N = o ? w : g, M = this.lastScrollPos <= N;
        if (!this.appendOnly || this.appendOnly && M) {
          var P = b(N, this.itemSize), G = y(P, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, M);
          I = x(P, G, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, M), L = S(P, I, this.last, this.numItemsInViewport, this.d_numToleratedItems), z = I !== this.first || L !== this.last || this.isRangeChanged, T = N;
        }
      }
      return {
        first: I,
        last: L,
        isRangeChanged: z,
        scrollPos: T
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), i = n.first, r = n.last, o = n.isRangeChanged, a = n.scrollPos;
      if (o) {
        var l = {
          first: i,
          last: r
        };
        if (this.setContentPosition(l), this.first = i, this.last = r, this.lastScrollPos = a, this.$emit("scroll-index-change", l), this.lazy && this.isPageChanged(i)) {
          var b, y, x = {
            first: this.step ? Math.min(this.getPageByFirst(i) * this.step, (((b = this.items) === null || b === void 0 ? void 0 : b.length) || 0) - this.step) : i,
            last: Math.min(this.step ? (this.getPageByFirst(i) + 1) * this.step : r, ((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0)
          }, S = this.lazyLoadState.first !== x.first || this.lazyLoadState.last !== x.last;
          S && this.$emit("lazy-load", x), this.lazyLoadState = x;
        }
      }
    },
    onScroll: function(t) {
      var n = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var i = this.onScrollPositionChange(t), r = i.isRangeChanged, o = r || (this.step ? this.isPageChanged() : !1);
            o && (this.d_loading = !0);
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
        if (kt(t.element)) {
          var n = t.isBoth(), i = t.isVertical(), r = t.isHorizontal(), o = [Be(t.element), je(t.element)], a = o[0], l = o[1], b = a !== t.defaultWidth, y = l !== t.defaultHeight, x = n ? b || y : r ? b : i ? y : !1;
          x && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = a, t.defaultHeight = l, t.defaultContentWidth = Be(t.content), t.defaultContentHeight = je(t.content), t.init());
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
      var n = (this.items || []).length, i = this.isBoth() ? this.first.rows + t : this.first + t;
      return {
        index: i,
        count: n,
        first: i === 0,
        last: i === n - 1,
        even: i % 2 === 0,
        odd: i % 2 !== 0
      };
    },
    getLoaderOptions: function(t, n) {
      var i = this.loaderArr.length;
      return We({
        index: t,
        count: i,
        first: t === 0,
        last: t === i - 1,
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
      this.content = t || this.content || Re(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: $t
  }
}, xs = ["tabindex"];
function ws(e, t, n, i, r, o) {
  var a = re("SpinnerIcon");
  return e.disabled ? (s(), u(U, {
    key: 1
  }, [B(e.$slots, "default"), B(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: o.loadedColumns
  })], 64)) : (s(), u("div", m({
    key: 0,
    ref: o.elementRef,
    class: o.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    })
  }, e.ptmi("root")), [B(e.$slots, "content", {
    styleClass: o.contentClass,
    items: o.loadedItems,
    getItemOptions: o.getOptions,
    loading: r.d_loading,
    getLoaderOptions: o.getLoaderOptions,
    itemSize: e.itemSize,
    rows: o.loadedRows,
    columns: o.loadedColumns,
    contentRef: o.contentRef,
    spacerStyle: r.spacerStyle,
    contentStyle: r.contentStyle,
    vertical: o.isVertical(),
    horizontal: o.isHorizontal(),
    both: o.isBoth()
  }, function() {
    return [v("div", m({
      ref: o.contentRef,
      class: o.contentClass,
      style: r.contentStyle
    }, e.ptm("content")), [(s(!0), u(U, null, be(o.loadedItems, function(l, b) {
      return B(e.$slots, "item", {
        key: b,
        item: l,
        options: o.getOptions(b)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (s(), u("div", m({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: r.spacerStyle
  }, e.ptm("spacer")), null, 16)) : $("", !0), !e.loaderDisabled && e.showLoader && r.d_loading ? (s(), u("div", m({
    key: 1,
    class: o.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (s(!0), u(U, {
    key: 0
  }, be(r.loaderArr, function(l, b) {
    return B(e.$slots, "loader", {
      key: b,
      options: o.getLoaderOptions(b, o.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : $("", !0), B(e.$slots, "loadingicon", {}, function() {
    return [F(a, m({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : $("", !0)], 16, xs));
}
qn.render = ws;
var $s = `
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
`, Is = {
  root: function(t) {
    var n = t.instance, i = t.props, r = t.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": i.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": r.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": r.focused || r.overlayVisible,
      "p-select-open": r.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": i.size === "small",
      "p-select-lg p-inputfield-lg": i.size === "large"
    }];
  },
  label: function(t) {
    var n, i = t.instance, r = t.props;
    return ["p-select-label", {
      "p-placeholder": !r.editable && i.label === r.placeholder,
      "p-select-label-empty": !r.editable && !i.$slots.value && (i.label === "p-emptylabel" || ((n = i.label) === null || n === void 0 ? void 0 : n.length) === 0)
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
    var n = t.instance, i = t.props, r = t.state, o = t.option, a = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(o) && i.highlightOnSelect,
      "p-focus": r.focusedOptionIndex === a,
      "p-disabled": n.isOptionDisabled(o)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, Ss = le.extend({
  name: "select",
  style: $s,
  classes: Is
}), Cs = {
  name: "BaseSelect",
  extends: dt,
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
  style: Ss,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function st(e) {
  "@babel/helpers - typeof";
  return st = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, st(e);
}
function Os(e) {
  return Bs(e) || zs(e) || Ls(e) || As();
}
function As() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ls(e, t) {
  if (e) {
    if (typeof e == "string") return Zt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(e, t) : void 0;
  }
}
function zs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Bs(e) {
  if (Array.isArray(e)) return Zt(e);
}
function Zt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function wn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function $n(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? wn(Object(n), !0).forEach(function(i) {
      Fe(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : wn(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function Fe(e, t, n) {
  return (t = Ts(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ts(e) {
  var t = Ps(e, "string");
  return st(t) == "symbol" ? t : t + "";
}
function Ps(e, t) {
  if (st(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (st(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Zn = {
  name: "Select",
  extends: Cs,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (zt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Ee(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Ee(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Ee(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
    },
    getPTItemOptions: function(t, n, i, r) {
      return this.ptm(r, {
        context: {
          option: t,
          index: i,
          selected: this.isSelected(t),
          focused: this.focusedOptionIndex === this.getOptionIndex(i, n),
          disabled: this.isOptionDisabled(t)
        }
      });
    },
    isOptionDisabled: function(t) {
      return this.optionDisabled ? Ee(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Ee(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Ee(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(i) {
        return n.isOptionGroup(i);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && we(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, i = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && we(n.$refs.focusInput);
      };
      setTimeout(function() {
        i();
      }, 0);
    },
    onFocus: function(t) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", t));
    },
    onBlur: function(t) {
      var n = this;
      setTimeout(function() {
        var i, r;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", t), (i = (r = n.formField).onBlur) === null || i === void 0 || i.call(r, t);
      }, 100);
    },
    onKeyDown: function(t) {
      var n = this;
      if (this.disabled) {
        t.preventDefault();
        return;
      }
      if (Li())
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
      var i = t.metaKey || t.ctrlKey;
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
          !i && zi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && we(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var i = this.searchOptions(t, n);
      !i && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Oe(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Ai(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      we(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Oi(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      we(n);
    },
    onOptionSelect: function(t, n) {
      var i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var r = this.getOptionValue(n);
        this.updateModel(t, r), i && this.hide(!0);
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
      Ci.emit("overlay-click", {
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
        var i = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, i), !this.overlayVisible && this.show(), t.preventDefault();
      }
    },
    onArrowLeftKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var i = t.currentTarget;
        t.shiftKey ? i.setSelectionRange(0, t.target.selectionStart) : (i.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(t, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onEndKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var i = t.currentTarget;
        if (t.shiftKey)
          i.setSelectionRange(t.target.selectionStart, i.value.length);
        else {
          var r = i.value.length;
          i.setSelectionRange(r, r), this.focusedOptionIndex = -1;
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (we(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      zt.set("overlay", t, this.$primevue.config.zIndex.overlay), Si(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && we(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && we(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      zt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? $i(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = An(this.$el) + "px", Ii(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var i = n.composedPath();
        t.overlayVisible && t.overlay && !i.includes(t.$el) && !i.includes(t.overlay) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var t = this;
      this.scrollHandler || (this.scrollHandler = new wi(this.$refs.container, function() {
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
        n && kt(n) && (this.labelClickListener = function() {
          we(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && kt(t) && t.removeEventListener("click", this.labelClickListener);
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
      return ki(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Oe(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Jt(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return pn(this.visibleOptions, function(n) {
        return t.isValidOption(n);
      });
    },
    findNextOptionIndex: function(t) {
      var n = this, i = t < this.visibleOptions.length - 1 ? this.visibleOptions.slice(t + 1).findIndex(function(r) {
        return n.isValidOption(r);
      }) : -1;
      return i > -1 ? i + t + 1 : t;
    },
    findPrevOptionIndex: function(t) {
      var n = this, i = t > 0 ? pn(this.visibleOptions.slice(0, t), function(r) {
        return n.isValidOption(r);
      }) : -1;
      return i > -1 ? i : t;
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
      var i = this;
      this.searchValue = (this.searchValue || "") + n;
      var r = -1, o = !1;
      return Oe(this.searchValue) && (r = this.visibleOptions.findIndex(function(a) {
        return i.isOptionExactMatched(a);
      }), r === -1 && (r = this.visibleOptions.findIndex(function(a) {
        return i.isOptionStartsWith(a);
      })), r !== -1 && (o = !0), r === -1 && this.focusedOptionIndex === -1 && (r = this.findFirstFocusedOptionIndex()), r !== -1 && this.changeFocusedOptionIndex(t, r)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        i.searchValue = "", i.searchTimeout = null;
      }, 500), o;
    },
    changeFocusedOptionIndex: function(t, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var i = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, r = Re(t.list, 'li[id="'.concat(i, '"]'));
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
      return (t || []).reduce(function(i, r, o) {
        i.push({
          optionGroup: r,
          group: !0,
          index: o
        });
        var a = n.getOptionGroupChildren(r);
        return a && a.forEach(function(l) {
          return i.push(l);
        }), i;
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
        var i = yi.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var r = this.options || [], o = [];
          return r.forEach(function(a) {
            var l = t.getOptionGroupChildren(a), b = l.filter(function(y) {
              return i.includes(y);
            });
            b.length > 0 && o.push($n($n({}, a), {}, Fe({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Os(b))));
          }), this.flatOptions(o);
        }
        return i;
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
      return Oe(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return se(Fe({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return se(Fe(Fe({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return se(Fe({}, this.size, this.size));
    },
    overlayDataP: function() {
      return se(Fe({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: lt
  },
  components: {
    InputText: St,
    VirtualScroller: qn,
    Portal: gi,
    InputIcon: Wn,
    IconField: Hn,
    TimesIcon: It,
    ChevronDownIcon: Kn,
    SpinnerIcon: $t,
    SearchIcon: Un,
    CheckIcon: Qt,
    BlankIcon: Rn
  }
}, Fs = ["id", "data-p"], Ms = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Vs = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], _s = ["data-p"], Ds = ["id"], Es = ["id"], js = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Ns(e, t, n, i, r, o) {
  var a = re("SpinnerIcon"), l = re("InputText"), b = re("SearchIcon"), y = re("InputIcon"), x = re("IconField"), S = re("CheckIcon"), g = re("BlankIcon"), w = re("VirtualScroller"), I = re("Portal"), L = ut("ripple");
  return s(), u("div", m({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return o.onContainerClick && o.onContainerClick.apply(o, arguments);
    }),
    "data-p": o.containerDataP
  }, e.ptmi("root")), [e.editable ? (s(), u("input", m({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: o.editableInputValue,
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
    "aria-activedescendant": r.focused ? o.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return o.onFocus && o.onFocus.apply(o, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return o.onBlur && o.onBlur.apply(o, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return o.onKeyDown && o.onKeyDown.apply(o, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return o.onEditableInput && o.onEditableInput.apply(o, arguments);
    }),
    "data-p": o.labelDataP
  }, e.ptm("label")), null, 16, Ms)) : (s(), u("span", m({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (o.label === "p-emptylabel" ? void 0 : o.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": r.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": r.focused ? o.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return o.onFocus && o.onFocus.apply(o, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return o.onBlur && o.onBlur.apply(o, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return o.onKeyDown && o.onKeyDown.apply(o, arguments);
    }),
    "data-p": o.labelDataP
  }, e.ptm("label")), [B(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var z;
    return [Q(A(o.label === "p-emptylabel" ? " " : (z = o.label) !== null && z !== void 0 ? z : "empty"), 1)];
  })], 16, Vs)), o.isClearIconVisible ? B(e.$slots, "clearicon", {
    key: 2,
    class: H(e.cx("clearIcon")),
    clearCallback: o.onClearClick
  }, function() {
    return [(s(), _(me(e.clearIcon ? "i" : "TimesIcon"), m({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: o.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : $("", !0), v("div", m({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? B(e.$slots, "loadingicon", {
    key: 0,
    class: H(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (s(), u("span", m({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (s(), _(a, m({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : B(e.$slots, "dropdownicon", {
    key: 1,
    class: H(e.cx("dropdownIcon"))
  }, function() {
    return [(s(), _(me(e.dropdownIcon ? "span" : "ChevronDownIcon"), m({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": o.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), F(I, {
    appendTo: e.appendTo
  }, {
    default: te(function() {
      return [F(Ln, m({
        name: "p-anchored-overlay",
        onEnter: o.onOverlayEnter,
        onAfterEnter: o.onOverlayAfterEnter,
        onLeave: o.onOverlayLeave,
        onAfterLeave: o.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: te(function() {
          return [r.overlayVisible ? (s(), u("div", m({
            key: 0,
            ref: o.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return o.onOverlayClick && o.onOverlayClick.apply(o, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return o.onOverlayKeyDown && o.onOverlayKeyDown.apply(o, arguments);
            }),
            "data-p": o.overlayDataP
          }, e.ptm("overlay")), [v("span", m({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return o.onFirstHiddenFocus && o.onFirstHiddenFocus.apply(o, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), B(e.$slots, "header", {
            value: e.d_value,
            options: o.visibleOptions
          }), e.filter ? (s(), u("div", m({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [F(x, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: te(function() {
              return [F(l, {
                ref: "filterInput",
                type: "text",
                value: r.filterValue,
                onVnodeMounted: o.onFilterUpdated,
                onVnodeUpdated: o.onFilterUpdated,
                class: H(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": o.focusedOptionId,
                onKeydown: o.onFilterKeyDown,
                onBlur: o.onFilterBlur,
                onInput: o.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), F(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: te(function() {
                  return [B(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (s(), u("span", m({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (s(), _(b, Vi(m({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), v("span", m({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), A(o.filterResultMessageText), 17)], 16)) : $("", !0), v("div", m({
            class: e.cx("listContainer"),
            style: {
              "max-height": o.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [F(w, m({
            ref: o.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: o.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: o.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), _i({
            content: te(function(z) {
              var T = z.styleClass, O = z.contentRef, W = z.items, V = z.getItemOptions, J = z.contentStyle, N = z.itemSize;
              return [v("ul", m({
                ref: function(P) {
                  return o.listRef(P, O);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), T],
                style: J,
                role: "listbox"
              }, e.ptm("list")), [(s(!0), u(U, null, be(W, function(M, P) {
                return s(), u(U, {
                  key: o.getOptionRenderKey(M, o.getOptionIndex(P, V))
                }, [o.isOptionGroup(M) ? (s(), u("li", m({
                  key: 0,
                  id: e.$id + "_" + o.getOptionIndex(P, V),
                  style: {
                    height: N ? N + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [B(e.$slots, "optiongroup", {
                  option: M.optionGroup,
                  index: o.getOptionIndex(P, V)
                }, function() {
                  return [v("span", m({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), A(o.getOptionGroupLabel(M.optionGroup)), 17)];
                })], 16, Es)) : pe((s(), u("li", m({
                  key: 1,
                  id: e.$id + "_" + o.getOptionIndex(P, V),
                  class: e.cx("option", {
                    option: M,
                    focusedOption: o.getOptionIndex(P, V)
                  }),
                  style: {
                    height: N ? N + "px" : void 0
                  },
                  role: "option",
                  "aria-label": o.getOptionLabel(M),
                  "aria-selected": o.isSelected(M),
                  "aria-disabled": o.isOptionDisabled(M),
                  "aria-setsize": o.ariaSetSize,
                  "aria-posinset": o.getAriaPosInset(o.getOptionIndex(P, V)),
                  onMousedown: function(X) {
                    return o.onOptionSelect(X, M);
                  },
                  onMousemove: function(X) {
                    return o.onOptionMouseMove(X, o.getOptionIndex(P, V));
                  },
                  onClick: t[8] || (t[8] = Pt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && o.isSelected(M),
                  "data-p-focused": r.focusedOptionIndex === o.getOptionIndex(P, V),
                  "data-p-disabled": o.isOptionDisabled(M)
                }, {
                  ref_for: !0
                }, o.getPTItemOptions(M, V, P, "option")), [e.checkmark ? (s(), u(U, {
                  key: 0
                }, [o.isSelected(M) ? (s(), _(S, m({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (s(), _(g, m({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : $("", !0), B(e.$slots, "option", {
                  option: M,
                  selected: o.isSelected(M),
                  index: o.getOptionIndex(P, V)
                }, function() {
                  return [v("span", m({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), A(o.getOptionLabel(M)), 17)];
                })], 16, js)), [[L]])], 64);
              }), 128)), r.filterValue && (!W || W && W.length === 0) ? (s(), u("li", m({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [B(e.$slots, "emptyfilter", {}, function() {
                return [Q(A(o.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (s(), u("li", m({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [B(e.$slots, "empty", {}, function() {
                return [Q(A(o.emptyMessageText), 1)];
              })], 16)) : $("", !0)], 16, Ds)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: te(function(z) {
              var T = z.options;
              return [B(e.$slots, "loader", {
                options: T
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), B(e.$slots, "footer", {
            value: e.d_value,
            options: o.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (s(), u("span", m({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), A(o.emptyMessageText), 17)) : $("", !0), v("span", m({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), A(o.selectedMessageText), 17), v("span", m({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return o.onLastHiddenFocus && o.onLastHiddenFocus.apply(o, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, _s)) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Fs);
}
Zn.render = Ns;
function Rs(e) {
  if (!e) return null;
  let t;
  if (typeof e == "number")
    t = e;
  else {
    const n = e.trim();
    if (/^\d+$/.test(n))
      t = Number(n);
    else {
      const i = Date.parse(n);
      return Number.isNaN(i) ? null : i;
    }
  }
  return Number.isFinite(t) ? t < 1e12 ? t * 1e3 : t : null;
}
function Yn(e, t) {
  const n = Rs(e);
  if (n === null) return "";
  const i = t?.now ?? Date.now(), r = t?.suffix ?? !0, o = t?.maxUnit ?? "day", a = t?.future ?? !1, l = 6e4, b = 60 * l, y = 24 * b, x = 30 * y, S = 365 * y, g = i - n;
  if (a && g < 0) {
    const L = -g;
    return L < l ? "in <1m" : L < b ? `in ${Math.floor(L / l)}m` : L < y ? `in ${Math.floor(L / b)}h` : `in ${Math.floor(L / y)}d`;
  }
  const w = Math.max(0, g);
  if (w < l) return "just now";
  const I = r ? " ago" : "";
  return w < b ? `${Math.floor(w / l)}m${I}` : w < y ? `${Math.floor(w / b)}h${I}` : o === "year" ? w < x ? `${Math.floor(w / y)}d${I}` : w < S ? `${Math.floor(w / x)}mo${I}` : `${Math.floor(w / S)}y${I}` : `${Math.floor(w / y)}d${I}`;
}
function Ks(e) {
  const t = e || "";
  return t.startsWith("image/") ? "tabler:photo" : t === "application/pdf" ? "tabler:file-type-pdf" : t.includes("word") || t.includes("opendocument.text") || t === "application/rtf" ? "tabler:file-type-doc" : t.includes("sheet") || t.includes("excel") || t.includes("spreadsheet") || t === "text/csv" ? "tabler:file-type-xls" : t.includes("presentation") || t.includes("powerpoint") ? "tabler:file-type-ppt" : t === "application/epub+zip" ? "tabler:book" : t.startsWith("text/") || t === "application/json" || t === "application/xml" ? "tabler:file-text" : "tabler:file";
}
function Us(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB"], n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), t.length - 1);
  return `${(e / Math.pow(1024, n)).toFixed(n ? 1 : 0)} ${t[n]}`;
}
const Ge = "data-kx-cut-title";
function Hs(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Bt(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Hs(e))
    e.hasAttribute(Ge) || e.setAttribute(Ge, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(Ge)) {
    const i = e.getAttribute(Ge) ?? "";
    i ? e.setAttribute("title", i) : e.removeAttribute("title"), e.removeAttribute(Ge);
  }
}
const Ws = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Bt(e, n.text)), n.observer.observe(e)), Bt(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Bt(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function ze(e, t) {
  if (e && typeof e == "object") {
    const n = e, i = n.response?.data?.error;
    if (typeof i == "string") return i;
    if (i && typeof i == "object" && typeof i.message == "string")
      return i.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
function Ce(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Ze(e) {
  return Ce(e) ? ["id", "item_type", "title", "priority", "status"].every((t) => typeof e[t] == "string") && ["content", "action", "file_version"].every((t) => e[t] === void 0 || typeof e[t] == "string") && ["created_at", "resolved_at", "read_at", "archived_at"].every((t) => e[t] === void 0 || typeof e[t] == "number") && ["is_read", "is_archived"].every((t) => e[t] === void 0 || typeof e[t] == "boolean") && (e.file_count === void 0 || Number.isInteger(e.file_count) && Number(e.file_count) >= 0) && (e.files === void 0 || Array.isArray(e.files) && e.files.every((t) => Ce(t) && typeof t.locked == "boolean" && ["filename", "content_type", "view_url"].every((n) => t[n] === void 0 || typeof t[n] == "string") && (t.size === void 0 || typeof t.size == "number" && Number.isFinite(t.size) && t.size >= 0))) && ["metadata", "form"].every((t) => e[t] === void 0 || Ce(e[t])) : !1;
}
const Gs = {
  class: "kx-files",
  "aria-label": "Attached files"
}, qs = {
  key: 0,
  role: "status"
}, Zs = { key: 1 }, Ys = { role: "alert" }, Js = { class: "kx-file-list" }, Qs = {
  key: 0,
  class: "kx-file-row kx-file-locked",
  "data-testid": "inbox-file-locked"
}, Xs = { class: "kx-file-row" }, el = { class: "kx-file-label" }, tl = { class: "kx-file-name kx-cut" }, nl = {
  key: 0,
  class: "kx-file-size"
}, il = ["href"], ol = { class: "kx-sr-only" }, rl = {
  key: 0,
  class: "kx-file-preview"
}, al = {
  key: 0,
  role: "status"
}, sl = {
  key: 1,
  role: "alert"
}, ll = ["content-type", "filename", "source-url"], ul = /* @__PURE__ */ xt({
  __name: "ItemFiles",
  props: {
    itemId: {},
    files: {},
    count: {},
    version: {}
  },
  setup(e) {
    const t = e, n = D([]), i = D(!1), r = D("");
    let o = 0;
    const a = D(null), l = D(!1), b = D("");
    async function y() {
      const g = ++o;
      if (a.value = null, n.value = t.files || [], r.value = "", i.value = !1, t.files === void 0) {
        i.value = !0;
        try {
          const { data: w } = await $e.get(
            `/api/v1/inbox?id=${encodeURIComponent(t.itemId)}&status=all&limit=1`
          );
          if (g !== o) return;
          const I = w?.items?.[0];
          if (!w?.success || !Ze(I) || I.id !== t.itemId) throw new Error("Attached files are unavailable");
          n.value = I.files || [];
        } catch (w) {
          g === o && (r.value = ze(w, "Attached files are unavailable"));
        } finally {
          g === o && (i.value = !1);
        }
      }
    }
    Se(() => [t.itemId, t.files, t.count, t.version], () => {
      y();
    }, { immediate: !0 }), wt(() => {
      o += 1;
    });
    function x(g) {
      if (g)
        return /^(https?:\/\/|\/(?!\/))/i.test(g) ? g : void 0;
    }
    async function S(g) {
      if (a.value === g) {
        a.value = null;
        return;
      }
      a.value = g, l.value = !0, b.value = "";
      try {
        await Ft("wc-resource-view", { timeoutMs: 8e3 });
      } catch (w) {
        b.value = w instanceof Error ? w.message : String(w);
      } finally {
        l.value = !1;
      }
    }
    return (g, w) => (s(), u("section", Gs, [
      w[2] || (w[2] = v("h3", null, "Files", -1)),
      i.value ? (s(), u("p", qs, "Loading attached files…")) : r.value ? (s(), u("div", Zs, [
        v("p", Ys, A(r.value), 1),
        F(C(Ae), {
          type: "button",
          size: "small",
          text: "",
          severity: "secondary",
          label: "Retry files",
          onClick: y
        })
      ])) : $("", !0),
      v("ul", Js, [
        (s(!0), u(U, null, be(n.value, (I, L) => (s(), u("li", { key: L }, [
          I.locked ? (s(), u("div", Qs, [
            F(C(q), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            w[0] || (w[0] = v("span", null, "Locked file", -1))
          ])) : (s(), u(U, { key: 1 }, [
            v("div", Xs, [
              F(C(q), {
                icon: C(Ks)(I.content_type || ""),
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              v("div", el, [
                pe((s(), u("span", tl, [
                  Q(A(I.filename || "File"), 1)
                ])), [
                  [C(Ws)]
                ]),
                I.size !== void 0 ? (s(), u("span", nl, A(C(Us)(I.size)), 1)) : $("", !0)
              ]),
              F(C(Ae), {
                type: "button",
                size: "small",
                text: "",
                severity: "secondary",
                "data-testid": "inbox-file-preview",
                label: a.value === L ? "Close preview" : "Preview",
                "aria-expanded": a.value === L,
                onClick: (z) => S(L)
              }, null, 8, ["label", "aria-expanded", "onClick"]),
              x(I.view_url) ? (s(), u("a", {
                key: 0,
                href: x(I.view_url),
                target: "_blank",
                rel: "noopener noreferrer",
                "data-testid": "inbox-file-open"
              }, [
                w[1] || (w[1] = Q("Open", -1)),
                v("span", ol, A(I.filename || "file"), 1)
              ], 8, il)) : $("", !0)
            ]),
            a.value === L ? (s(), u("div", rl, [
              l.value ? (s(), u("p", al, "Loading preview…")) : b.value ? (s(), u("p", sl, A(b.value), 1)) : (s(), u("wc-resource-view", {
                key: 2,
                "content-type": I.content_type || "",
                filename: I.filename || "",
                "source-url": `/api/v1/inbox/${encodeURIComponent(t.itemId)}/files/${L + 1}`
              }, null, 8, ll))
            ])) : $("", !0)
          ], 64))
        ]))), 128))
      ])
    ]));
  }
}), In = {
  item_count: "integer",
  pending_count: "integer",
  resolved_count: "integer",
  archived_count: "integer",
  unread_count: "integer",
  urgent_count: "integer",
  high_count: "integer"
}, dl = {
  pending: "Pending",
  resolved: "Resolved",
  approved: "Approved",
  rejected: "Rejected",
  dismissed: "Dismissed"
};
function Yt(e) {
  const t = e.status || "", n = t === "pending" ? "" : e.metadata?.status_label;
  return (typeof n == "string" ? n.replace(/\s+/g, " ").trim() : "") || dl[t] || t;
}
function cl(e) {
  const t = (e || "").trim();
  return t ? t.replace(/[._-]+/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()) : "";
}
const pl = 80, fl = /* @__PURE__ */ new Set(["id", "url", "uri", "api", "http", "https", "html", "json", "pdf", "sql", "sso", "mcp", "csv"]);
function Me(e) {
  const t = e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[._-]+/g, " ").replace(/\s+/g, " ").trim();
  return t ? t.split(" ").map((n) => {
    if (!n) return n;
    const i = n.toLowerCase();
    return fl.has(i) ? i.toUpperCase() : n[0].toUpperCase() + n.slice(1);
  }).join(" ") : e;
}
function Jn(e, t) {
  if (t > 2) return null;
  const n = Object.entries(e);
  if (!n.length) return null;
  const i = "  ".repeat(t - 1), r = [];
  for (const [o, a] of n)
    if (a != null)
      if (typeof a == "string" || typeof a == "number" || typeof a == "boolean")
        r.push(`${i}${Me(o)}: ${String(a)}`);
      else if (Array.isArray(a) && a.every((l) => typeof l == "string" || typeof l == "number" || typeof l == "boolean"))
        r.push(`${i}${Me(o)}: ${a.map(String).join(", ")}`);
      else if (typeof a == "object" && !Array.isArray(a) && t < 2) {
        const l = Jn(a, t + 1);
        if (!l) return null;
        r.push(`${i}${Me(o)}:`), r.push(l);
      } else
        return null;
  return r.length ? r.join(`
`) : null;
}
function Sn(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  if (typeof e == "number" || typeof e == "boolean") return String(e);
  if (typeof e == "object" && !Array.isArray(e)) {
    const t = Jn(e, 1);
    if (t) return t;
  }
  return JSON.stringify(e, null, 2);
}
function Tt(e) {
  if (e == null || e === "") return { kind: "empty" };
  if (typeof e == "string") return { kind: "text", text: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const t = Object.entries(e).map(([n, i]) => {
      const r = Sn(i);
      return { key: n, label: Me(n), value: r, long: r.length > pl || r.includes(`
`) };
    });
    return t.length ? { kind: "rows", rows: t } : { kind: "empty" };
  }
  return { kind: "text", text: Sn(e) };
}
function Qn(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function bl(e, t, n) {
  const i = t.default;
  return e === "checkbox" ? typeof i == "boolean" ? i : void 0 : e === "number" ? typeof i != "number" || !Number.isFinite(i) || t.type === "integer" && !Number.isInteger(i) ? void 0 : i : e === "select" ? Qn(i) && n.includes(i) ? i : void 0 : typeof i == "string" ? i : void 0;
}
function hl(e) {
  return Array.isArray(e.enum) ? "select" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "checkbox" : e.type === "string" ? e.format === "textarea" ? "textarea" : "text" : null;
}
function ml(e) {
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e, n = t.properties;
    if (!n || typeof n != "object" || Array.isArray(n)) return [];
    const i = new Set(Array.isArray(t.required) ? t.required.filter((r) => typeof r == "string") : []);
    return Object.entries(n).flatMap(([r, o]) => {
      if (!o || typeof o != "object" || Array.isArray(o)) return [];
      const a = o, l = hl(a);
      if (!l) return [];
      const b = l === "select" && Array.isArray(a.enum) ? a.enum.filter(Qn) : [], y = bl(l, a, b);
      return [{
        key: r,
        label: typeof a.title == "string" && a.title ? a.title : Me(r),
        type: l,
        required: i.has(r),
        options: b,
        ...y === void 0 ? {} : { default: y }
      }];
    });
  }
  return [];
}
function vl(e) {
  const t = {};
  for (const n of e) t[n.key] = n.default ?? (n.type === "checkbox" ? !1 : "");
  return t;
}
function gl(e, t) {
  return e.some((n) => {
    if (!n.required) return !1;
    const i = t[n.key];
    return n.type === "checkbox" ? i !== !0 : i == null || String(i).trim() === "";
  });
}
const yl = { class: "kx-detail" }, kl = { class: "kx-detail-head" }, xl = { class: "kx-detail-title-block" }, wl = { class: "kx-detail-title" }, $l = { class: "kx-detail-meta" }, Il = ["title"], Sl = { class: "kx-detail-tools" }, Cl = { class: "kx-detail-body" }, Ol = {
  key: 0,
  class: "kx-wc-wrap"
}, Al = {
  key: 0,
  class: "kx-wc-loading",
  role: "status",
  "data-testid": "inbox-wc-loading"
}, Ll = {
  key: 1,
  class: "kx-native-body"
}, zl = ["source"], Bl = ["source"], Tl = {
  key: 2,
  class: "kx-fields"
}, Pl = ["source"], Fl = { key: 4 }, Ml = {
  key: 0,
  "data-testid": "decision-outcome"
}, Vl = {
  key: 1,
  class: "kx-form-hint",
  "data-testid": "decision-closing-note"
}, _l = {
  key: 2,
  "data-testid": "decision-submitted-form",
  class: "kx-fields"
}, Dl = {
  key: 5,
  class: "kx-decision-form"
}, El = {
  key: 0,
  class: "kx-checkbox-row"
}, jl = ["for"], Nl = {
  key: 0,
  class: "kx-required"
}, Rl = ["for"], Kl = {
  key: 0,
  class: "kx-required"
}, Ul = {
  key: 0,
  class: "kx-form-hint"
}, Hl = {
  key: 2,
  class: "kx-native-body kx-notice-body"
}, Wl = ["source"], Gl = {
  key: 1,
  class: "kx-fields"
}, ql = { class: "kx-detail-foot" }, Zl = { class: "kx-resolved" }, Yl = { key: 0 }, Jl = /* @__PURE__ */ xt({
  __name: "InboxItem",
  props: {
    item: {},
    tag: {},
    icon: {},
    typeLabel: {},
    actions: {},
    actionOwner: {},
    resolving: { type: Boolean },
    resolvingAction: {},
    stateBusy: { type: Boolean }
  },
  emits: ["resolve", "delete", "mark-read", "archive", "refresh"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = D(null), o = D(!1), a = D(!1);
    let l = null, b = null, y = 0;
    const x = K(() => n.item.status === "pending"), S = K(() => n.item.is_read === !0 || n.item.read_at !== void 0), g = K(() => n.item.is_archived === !0 || n.item.archived_at !== void 0), w = { approve: "Approve", reject: "Reject", dismiss: "Dismiss" }, I = K(() => (Array.isArray(n.actions) ? n.actions : []).filter((p) => typeof p == "string" && p.length > 0));
    function L(h) {
      const p = n.item.metadata;
      return h === "approve" && typeof p?.approve_label == "string" && p.approve_label ? p.approve_label : h === "reject" && typeof p?.reject_label == "string" && p.reject_label ? p.reject_label : w[h] || Me(h);
    }
    function z(h) {
      if (h == null) return "";
      if (typeof h == "string" || typeof h == "number" || typeof h == "boolean") return String(h);
      if (Array.isArray(h) && h.every((k) => typeof k == "string" || typeof k == "number" || typeof k == "boolean"))
        return h.map(String).join(", ");
      const p = Tt(h);
      return p.kind === "rows" ? p.rows.map((k) => `${k.label}: ${k.value}`).join(`
`) : p.kind === "text" ? p.text : "";
    }
    const T = K(() => {
      const h = n.item.metadata?.fields;
      return Array.isArray(h) ? h.map((p) => {
        const k = z(p.value);
        return {
          label: String(p.label ?? (typeof p.key == "string" ? Me(p.key) : "")),
          value: k,
          long: k.length > 80 || k.includes(`
`)
        };
      }) : [];
    }), O = K(() => n.item.item_type === "flow_decision"), W = K(() => {
      const h = n.item.metadata?.prompt;
      return typeof h == "string" && h !== n.item.title ? h : "";
    }), V = K(() => {
      const h = n.item.metadata?.closing_note;
      return typeof h == "string" ? h.trim() : "";
    }), J = K(() => O.value ? Tt(n.item.metadata?.context) : { kind: "empty" }), N = K(() => O.value ? ml(n.item.metadata?.form) : []), M = K(() => {
      const h = Tt(n.item.form);
      return h.kind !== "rows" ? [] : h.rows.map((p) => ({ ...p, label: N.value.find((k) => k.key === p.key)?.label || p.label }));
    }), P = D(vl(N.value)), G = K(() => !gl(N.value, P.value));
    function X(h) {
      return x.value && (h !== "approve" || G.value);
    }
    function R(h) {
      return typeof h == "string" ? h : void 0;
    }
    function Z(h) {
      return typeof h == "number" ? h : void 0;
    }
    function fe(h) {
      if (n.resolving || !X(h)) return;
      const p = { id: n.item.id, action: h };
      N.value.length && (p.form = { ...P.value }), i("resolve", p);
    }
    const Ie = K(() => n.typeLabel || cl(n.item.item_type));
    function ae(h) {
      return h ? new Date(h * 1e3).toLocaleString() : "";
    }
    function ne(h) {
      return Yn(h, { maxUnit: "year" });
    }
    function he(h) {
      return `kx-priority-${h === "urgent" || h === "high" || h === "low" ? h : "normal"}`;
    }
    function Ve(h) {
      return h === "urgent" ? "danger" : h === "high" ? "warn" : h === "low" ? "secondary" : "info";
    }
    function Le(h) {
      const p = h.detail;
      p && typeof p == "object" && typeof p.action == "string" && p.action && i("resolve", { id: typeof p.id == "string" && p.id ? p.id : n.item.id, action: p.action, form: p.form });
    }
    function Te(h) {
      const p = h.detail, k = typeof p == "boolean" ? p : p && typeof p == "object" && typeof p.read == "boolean" ? p.read : !0, E = p && typeof p == "object" && typeof p.id == "string" && p.id ? p.id : n.item.id;
      i("mark-read", { id: E, read: k });
    }
    function ve(h) {
      const p = h.detail, k = typeof p == "boolean" ? p : p && typeof p == "object" && typeof p.archived == "boolean" ? p.archived : !0, E = p && typeof p == "object" && typeof p.id == "string" && p.id ? p.id : n.item.id;
      i("archive", { id: E, archived: k });
    }
    function ke(h) {
      const p = h.detail, k = p && typeof p == "object" && typeof p.id == "string" && p.id ? p.id : n.item.id;
      i("delete", k);
    }
    function ie() {
      i("refresh");
    }
    function ee(h, p, k) {
      k !== void 0 && k !== "" ? h.setAttribute(p, k) : h.removeAttribute(p);
    }
    function Y(h, p, k) {
      try {
        h[p] = k;
      } catch {
      }
    }
    function Pe(h) {
      const p = n.item;
      h.setAttribute("item-id", p.id), h.setAttribute("item-type", p.item_type), h.setAttribute("content", p.content || ""), ee(h, "title", p.title), ee(h, "data-meta", p.metadata ? JSON.stringify(p.metadata) : void 0), ee(h, "status", p.status), ee(h, "data-status", p.status), ee(h, "action", p.action), ee(h, "data-action", p.action), ee(h, "priority", p.priority), h.setAttribute("data-read", S.value ? "true" : "false"), h.setAttribute("data-archived", g.value ? "true" : "false"), ee(h, "data-created-at", p.created_at ? String(p.created_at) : void 0), ee(h, "data-resolved-at", p.resolved_at ? String(p.resolved_at) : void 0), ee(h, "data-resolving", n.resolving ? "true" : void 0), Y(h, "item", p), Y(h, "itemId", p.id), Y(h, "itemType", p.item_type), Y(h, "itemTitle", p.title), Y(h, "content", p.content || ""), Y(h, "meta", p.metadata || {}), Y(h, "status", p.status), Y(h, "action", p.action), Y(h, "priority", p.priority), Y(h, "read", S.value), Y(h, "archived", g.value), Y(h, "form", p.form), Y(h, "files", p.files), Y(h, "createdAt", p.created_at), Y(h, "resolvedAt", p.resolved_at), Y(h, "resolving", !!n.resolving);
    }
    function _e() {
      l && (l.removeEventListener("inbox-resolve", Le), l.removeEventListener("inbox-mark-read", Te), l.removeEventListener("inbox-archive", ve), l.removeEventListener("inbox-delete", ke), l.removeEventListener("inbox-refresh", ie), l = null), b = null;
    }
    async function Ke() {
      const h = ++y;
      if (_e(), !n.tag || !r.value) {
        o.value = !1;
        return;
      }
      const p = n.tag, k = n.item.id;
      o.value = !0, a.value = !1;
      try {
        if (await Ft(p, { timeoutMs: 8e3 }), h !== y || !r.value || n.tag !== p || n.item.id !== k) return;
        const E = document.createElement(p);
        E.style.display = "block", E.style.height = "100%", Pe(E), E.addEventListener("inbox-resolve", Le), E.addEventListener("inbox-mark-read", Te), E.addEventListener("inbox-archive", ve), E.addEventListener("inbox-delete", ke), E.addEventListener("inbox-refresh", ie), r.value.innerHTML = "", r.value.appendChild(E), l = E, b = k, o.value = !1;
      } catch {
        h === y && (o.value = !1, a.value = !0);
      }
    }
    return Di(() => {
      Ft("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), wt(() => {
      ++y, _e();
    }), Se([() => n.tag, () => n.item.id, r], () => {
      if (!n.tag) {
        ++y, _e(), o.value = !1, a.value = !1;
        return;
      }
      r.value && (!l || l.tagName.toLowerCase() !== n.tag.toLowerCase() || b !== n.item.id) && (a.value = !1, Ke());
    }, { immediate: !0, flush: "post" }), Se(
      () => [
        n.item.title,
        n.item.content,
        n.item.metadata,
        n.item.status,
        n.item.action,
        n.item.priority,
        n.item.read_at,
        n.item.is_read,
        n.item.archived_at,
        n.item.is_archived,
        n.item.resolved_at,
        n.item.form,
        n.item.files,
        n.resolving
      ],
      () => {
        l && b === n.item.id && Pe(l);
      }
    ), (h, p) => (s(), u("div", yl, [
      v("header", kl, [
        v("div", {
          class: H(["kx-detail-icon", he(e.item.priority)])
        }, [
          F(C(q), {
            icon: e.icon || "tabler:inbox",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 2),
        v("div", xl, [
          v("h2", wl, A(e.item.title), 1),
          v("div", $l, [
            F(C(Ne), {
              severity: Ve(e.item.priority),
              value: e.item.priority,
              class: "kx-pill kx-tag-sm"
            }, null, 8, ["severity", "value"]),
            v("span", null, A(Ie.value), 1),
            v("span", {
              title: ae(e.item.created_at)
            }, A(ne(e.item.created_at)), 9, Il),
            x.value ? $("", !0) : (s(), _(C(Ne), {
              key: 0,
              severity: "secondary",
              value: C(Yt)(e.item),
              class: "kx-pill kx-tag-sm"
            }, null, 8, ["value"])),
            g.value ? (s(), _(C(Ne), {
              key: 1,
              severity: "secondary",
              value: "Archived",
              class: "kx-pill kx-tag-sm"
            })) : $("", !0)
          ])
        ]),
        v("div", Sl, [
          F(C(Ae), {
            type: "button",
            text: "",
            rounded: "",
            size: "small",
            severity: "secondary",
            "data-testid": "inbox-toggle-read",
            disabled: e.stateBusy,
            "aria-label": S.value ? "Mark unread" : "Mark read",
            title: S.value ? "Mark unread" : "Mark read",
            onClick: p[0] || (p[0] = (k) => i("mark-read", { id: e.item.id, read: !S.value }))
          }, {
            icon: te(({ class: k }) => [
              F(C(q), {
                icon: S.value ? "tabler:mail" : "tabler:mail-opened",
                class: H(k),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["disabled", "aria-label", "title"]),
          F(C(Ae), {
            type: "button",
            text: "",
            rounded: "",
            size: "small",
            severity: "secondary",
            "data-testid": "inbox-toggle-archive",
            disabled: e.stateBusy,
            "aria-label": g.value ? "Unarchive" : "Archive",
            title: g.value ? "Unarchive" : "Archive",
            onClick: p[1] || (p[1] = (k) => i("archive", { id: e.item.id, archived: !g.value }))
          }, {
            icon: te(({ class: k }) => [
              F(C(q), {
                icon: g.value ? "tabler:archive-off" : "tabler:archive",
                class: H(k),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["disabled", "aria-label", "title"])
        ])
      ]),
      v("div", Cl, [
        e.tag && !a.value ? (s(), u("div", Ol, [
          o.value ? (s(), u("div", Al, [
            F(C(q), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            p[3] || (p[3] = v("span", null, "Loading view…", -1))
          ])) : $("", !0),
          v("div", {
            ref_key: "host",
            ref: r,
            class: "kx-wc-host"
          }, null, 512)
        ])) : O.value ? (s(), u("div", Ll, [
          W.value ? (s(), u("wc-render-markdown", {
            key: 0,
            class: "kx-md",
            source: W.value
          }, null, 8, zl)) : $("", !0),
          J.value.kind === "text" ? (s(), u("wc-render-markdown", {
            key: 1,
            class: "kx-md",
            source: J.value.text
          }, null, 8, Bl)) : J.value.kind === "rows" ? (s(), u("dl", Tl, [
            (s(!0), u(U, null, be(J.value.rows, (k) => (s(), u("div", {
              key: k.key,
              class: "kx-field-row"
            }, [
              v("dt", null, A(k.label), 1),
              v("dd", {
                class: H({ "kx-field-long": k.long })
              }, A(k.value), 3)
            ]))), 128))
          ])) : e.item.content ? (s(), u("wc-render-markdown", {
            key: 3,
            class: "kx-md",
            source: e.item.content
          }, null, 8, Pl)) : $("", !0),
          x.value ? N.value.length ? (s(), u("div", Dl, [
            (s(!0), u(U, null, be(N.value, (k) => (s(), u("div", {
              key: k.key,
              class: "kx-form-field"
            }, [
              k.type === "checkbox" ? (s(), u("div", El, [
                F(C(_n), {
                  modelValue: P.value[k.key],
                  "onUpdate:modelValue": (E) => P.value[k.key] = E,
                  binary: "",
                  "input-id": `kx-df-${k.key}`,
                  "data-testid": `decision-${k.key}`
                }, null, 8, ["modelValue", "onUpdate:modelValue", "input-id", "data-testid"]),
                v("label", {
                  for: `kx-df-${k.key}`
                }, [
                  Q(A(k.label), 1),
                  k.required ? (s(), u("span", Nl, "*")) : $("", !0)
                ], 8, jl)
              ])) : (s(), u(U, { key: 1 }, [
                v("label", {
                  class: "kx-form-label",
                  for: `kx-df-${k.key}`
                }, [
                  Q(A(k.label), 1),
                  k.required ? (s(), u("span", Kl, "*")) : $("", !0)
                ], 8, Rl),
                k.type === "text" ? (s(), _(C(St), {
                  key: 0,
                  id: `kx-df-${k.key}`,
                  "model-value": R(P.value[k.key]),
                  "data-testid": `decision-${k.key}`,
                  "onUpdate:modelValue": (E) => P.value[k.key] = E
                }, null, 8, ["id", "model-value", "data-testid", "onUpdate:modelValue"])) : k.type === "textarea" ? (s(), _(C(Nn), {
                  key: 1,
                  id: `kx-df-${k.key}`,
                  "model-value": R(P.value[k.key]),
                  "data-testid": `decision-${k.key}`,
                  rows: "8",
                  "auto-resize": "",
                  "onUpdate:modelValue": (E) => P.value[k.key] = E
                }, null, 8, ["id", "model-value", "data-testid", "onUpdate:modelValue"])) : k.type === "number" ? (s(), _(C(jn), {
                  key: 2,
                  "model-value": Z(P.value[k.key]),
                  "input-id": `kx-df-${k.key}`,
                  "data-testid": `decision-${k.key}`,
                  "onUpdate:modelValue": (E) => P.value[k.key] = E
                }, null, 8, ["model-value", "input-id", "data-testid", "onUpdate:modelValue"])) : (s(), _(C(Zn), {
                  key: 3,
                  modelValue: P.value[k.key],
                  "onUpdate:modelValue": (E) => P.value[k.key] = E,
                  options: k.options,
                  "input-id": `kx-df-${k.key}`,
                  "data-testid": `decision-${k.key}`,
                  placeholder: "Choose…"
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "input-id", "data-testid"]))
              ], 64))
            ]))), 128)),
            G.value ? $("", !0) : (s(), u("p", Ul, "Fill in the required fields to approve."))
          ])) : $("", !0) : (s(), u("div", Fl, [
            e.item.action ? (s(), u("p", Ml, "Outcome: " + A(L(e.item.action)), 1)) : V.value ? (s(), u("p", Vl, A(V.value), 1)) : $("", !0),
            M.value.length ? (s(), u("dl", _l, [
              (s(!0), u(U, null, be(M.value, (k) => (s(), u("div", {
                key: k.key,
                class: "kx-field-row"
              }, [
                v("dt", null, A(k.label), 1),
                v("dd", {
                  class: H({ "kx-field-long": k.long })
                }, A(k.value), 3)
              ]))), 128))
            ])) : $("", !0)
          ]))
        ])) : (s(), u("div", Hl, [
          e.item.content ? (s(), u("wc-render-markdown", {
            key: 0,
            class: "kx-md",
            source: e.item.content
          }, null, 8, Wl)) : $("", !0),
          T.value.length ? (s(), u("dl", Gl, [
            (s(!0), u(U, null, be(T.value, (k, E) => (s(), u("div", {
              key: E,
              class: "kx-field-row"
            }, [
              v("dt", null, A(k.label), 1),
              v("dd", {
                class: H({ "kx-field-long": k.long })
              }, A(k.value), 3)
            ]))), 128))
          ])) : $("", !0)
        ])),
        e.item.file_count || e.item.files?.length ? (s(), _(ul, {
          key: e.item.id,
          "item-id": e.item.id,
          files: e.item.files,
          count: e.item.file_count,
          version: e.item.file_version
        }, null, 8, ["item-id", "files", "count", "version"])) : $("", !0)
      ]),
      v("footer", ql, [
        x.value && e.actionOwner !== "component" ? (s(!0), u(U, { key: 0 }, be(I.value, (k, E) => (s(), _(C(Ae), {
          key: k,
          type: "button",
          class: "kx-detail-action",
          "data-testid": "inbox-action",
          severity: E === 0 ? void 0 : "secondary",
          outlined: E !== 0,
          label: e.resolving && e.resolvingAction === k ? "Resolving…" : L(k),
          loading: e.resolving && e.resolvingAction === k,
          disabled: e.resolving || !X(k),
          onClick: (De) => fe(k)
        }, null, 8, ["severity", "outlined", "label", "loading", "disabled", "onClick"]))), 128)) : x.value ? $("", !0) : (s(), u(U, { key: 1 }, [
          v("span", Zl, [
            Q(A(C(Yt)(e.item)), 1),
            e.item.resolved_at ? (s(), u("span", Yl, " · " + A(ae(e.item.resolved_at)), 1)) : $("", !0)
          ]),
          F(C(Ae), {
            class: "kx-detail-action",
            type: "button",
            "data-testid": "inbox-delete",
            label: "Delete",
            severity: "secondary",
            outlined: "",
            onClick: p[2] || (p[2] = (k) => i("delete", e.item.id))
          }, {
            icon: te(({ class: k }) => [
              F(C(q), {
                icon: "tabler:trash",
                class: H(k)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ], 64))
      ])
    ]));
  }
});
function qe(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function Ql(e, t) {
  if (t == null) return t;
  switch (e) {
    case "boolean":
    case "checkbox":
      return typeof t == "boolean" ? t : t === "true" ? !0 : t === "false" ? !1 : t;
    case "number":
    case "integer": {
      if (typeof t == "number") return t;
      if (typeof t == "string" && t.trim() !== "") {
        const n = Number(t);
        if (!Number.isNaN(n)) return n;
      }
      return t;
    }
    case "object":
    case "array":
      if (typeof t == "string")
        try {
          const n = JSON.parse(t);
          if (n && typeof n == "object") return n;
        } catch {
        }
      return t;
    default:
      return t;
  }
}
function Xl(e, t) {
  if (!t) return e;
  const n = {};
  for (const [i, r] of Object.entries(e))
    n[i] = Ql(t[i], r);
  return n;
}
function eu(e, t, n) {
  if (t !== void 0 && !t) return null;
  const i = qe(e) ? e : {}, r = [
    i,
    qe(i.data) ? i.data : null,
    qe(i.payload) ? i.payload : null,
    qe(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const o of r) {
    if (o.event !== "component.meta.changed" && o.event !== "component.deleting" && o.event !== "component.deleted") continue;
    const a = String(o.component_id || ""), l = String(i.topic || o.topic || "");
    if (t === void 0) {
      if (!a && (!l.startsWith("component.") || l === "component.")) continue;
    } else if (a && a !== t || !a && l !== `component.${t}`) continue;
    const b = a || t || l.slice(10);
    return o.event === "component.deleting" && typeof o.deletion_job_id == "string" && o.deletion_job_id ? { event: o.event, component_id: b, deletion_job_id: o.deletion_job_id } : o.event !== "component.meta.changed" ? { event: o.event, component_id: b } : {
      event: "component.meta.changed",
      component_id: b,
      meta: Xl(qe(o.meta) ? o.meta : {}, n),
      deleted: Array.isArray(o.deleted) ? o.deleted.map(String) : []
    };
  }
  return null;
}
function tu(e, t, n) {
  const i = eu(e, t, n);
  return i?.event === "component.meta.changed" ? i : null;
}
function nu(e, t, n) {
  if (!e) return null;
  const i = Ni(`component.${e}`, (r) => {
    const o = tu(r, e, n);
    o && t(o);
  });
  return typeof i == "function" ? i : null;
}
const iu = /* @__PURE__ */ xt({
  __name: "KxButton",
  props: {
    icon: {},
    variant: { default: "primary" },
    type: { default: "button" },
    loading: { type: Boolean },
    disabled: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["click"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = K(
      () => n.variant === "danger" ? "danger" : n.variant === "primary" ? void 0 : "secondary"
    );
    return (o, a) => (s(), _(C(Ae), {
      type: e.type,
      severity: r.value,
      outlined: e.variant === "ghost",
      loading: e.loading,
      disabled: e.disabled || e.loading,
      size: e.small ? "small" : void 0,
      onClick: a[0] || (a[0] = (l) => i("click"))
    }, {
      default: te(() => [
        e.icon && !e.loading ? (s(), _(C(q), {
          key: 0,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        B(o.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
}), Cn = /^[ \t]*(?:>[ \t]?|#{1,6}(?=[ \t]|$)[ \t]*|[-*+][ \t]+|\d{1,9}[.)][ \t]+)/;
function ou(e) {
  let t = e;
  for (let n = t.replace(Cn, ""); n !== t; n = t.replace(Cn, "")) t = n;
  return t.replace(/\s+/g, " ").trim();
}
function ru(e) {
  if (!e) return "";
  for (const t of e.split(/\r?\n/)) {
    const n = ou(t);
    if (n) return n;
  }
  return "";
}
function au(e) {
  const t = e.metadata?.preview;
  if (typeof t == "string") {
    const n = t.replace(/\s+/g, " ").trim();
    if (n) return n;
  }
  return ru(e.content);
}
const su = () => Bi(), lu = () => Ti(), uu = "This inbox item does not exist, or you cannot open it.";
function On(e) {
  const t = String(e ?? "").replace(/^\/+|\/+$/g, "");
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
function du(e) {
  return e.is_archived === !0 || e.archived_at !== void 0 ? "archived" : e.status === "pending" ? "pending" : "resolved";
}
function cu() {
  const e = D(null), t = D(""), n = D(!1);
  let i = 0;
  function r() {
    ++i, n.value = !1, e.value = null, t.value = "";
  }
  async function o(b) {
    const { data: y } = await $e.get(`/api/v1/inbox?status=all&id=${encodeURIComponent(b)}`);
    if (!Ce(y) || !Array.isArray(y.items) || !y.items.every(Ze))
      throw new Error("Invalid inbox item response.");
    return y.items.find((x) => x.id === b) ?? null;
  }
  async function a(b) {
    const y = i, x = await o(b);
    y === i && (e.value = x);
  }
  async function l(b) {
    r();
    const y = i;
    n.value = !0;
    try {
      const x = await o(b);
      return y !== i ? null : (x ? e.value = x : t.value = uu, x);
    } catch (x) {
      return y === i && (t.value = ze(x, "Could not load this inbox item.")), null;
    } finally {
      y === i && (n.value = !1);
    }
  }
  return { linkedItem: e, linkError: t, linkPending: n, open: l, follow: a, clear: r };
}
function pu() {
  const e = window.matchMedia("(max-width: 760px)"), t = D(e.matches), n = () => {
    t.value = e.matches;
  };
  return e.addEventListener("change", n), wt(() => e.removeEventListener("change", n)), t;
}
const fu = { class: "kx-inbox" }, bu = { class: "kx-head-bar" }, hu = { class: "kx-head-row" }, mu = { class: "kx-head-icon" }, vu = { class: "kx-head-text" }, gu = {
  key: 0,
  class: "kx-sub"
}, yu = {
  class: "kx-filter-bar",
  "aria-label": "Search and filter inbox"
}, ku = {
  class: "kx-search-wrap",
  role: "search"
}, xu = { class: "kx-filter-controls" }, wu = ["aria-pressed"], $u = {
  key: 0,
  class: "kx-filter-badge"
}, Iu = ["value"], Su = ["value"], Cu = {
  key: 2,
  class: "kx-back-bar"
}, Ou = { class: "kx-shell" }, Au = ["role", "aria-label", "data-testid"], Lu = { class: "kx-list-head-row" }, zu = { class: "kx-select-all-lbl" }, Bu = ["checked", "disabled"], Tu = {
  key: 0,
  class: "kx-bulk-count"
}, Pu = {
  key: 1,
  class: "kx-select-all-txt"
}, Fu = ["disabled"], Mu = {
  key: 1,
  class: "kx-list-count"
}, Vu = {
  key: 0,
  class: "kx-bulk-actions"
}, _u = ["disabled"], Du = ["disabled"], Eu = ["disabled", "title"], ju = ["disabled"], Nu = ["disabled"], Ru = {
  key: 1,
  class: "kx-loading"
}, Ku = {
  key: 2,
  class: "kx-list-empty"
}, Uu = ["onClick"], Hu = ["data-testid", "aria-label", "checked", "onChange"], Wu = ["onClick"], Gu = { class: "kx-item-main" }, qu = { class: "kx-item-line" }, Zu = ["title"], Yu = ["title"], Ju = ["title"], Qu = {
  key: 1,
  class: "kx-item-badges"
}, Xu = { class: "kx-detail-pane" }, ed = {
  key: 0,
  class: "kx-detail-empty",
  role: "alert",
  "data-testid": "inbox-link-error"
}, td = {
  key: 1,
  class: "kx-detail-empty"
}, nd = {
  key: 2,
  class: "kx-detail-card"
}, id = /* @__PURE__ */ xt({
  __name: "inbox",
  setup(e) {
    const t = [
      { key: "pending", label: "Pending", icon: "tabler:clock" },
      { key: "resolved", label: "Resolved", icon: "tabler:checks" },
      { key: "archived", label: "Archived", icon: "tabler:archive" },
      { key: "all", label: "All", icon: "tabler:inbox" }
    ], n = [
      { value: "", label: "All priorities" },
      { value: "urgent", label: "Urgent" },
      { value: "high", label: "High" },
      { value: "normal", label: "Normal" },
      { value: "low", label: "Low" }
    ], i = D([]), r = D({}), o = D(0), a = D({}), l = D(!0), b = D(""), y = D(""), x = D(""), S = D(""), g = D("pending"), w = D(!1), I = D(""), L = D(""), z = D(""), T = D(""), O = D([]), W = D(""), V = D(""), J = D(!1), N = D(!1);
    let M = null, P = "", G = 0, X = null, R = !1;
    const Z = /* @__PURE__ */ new Map();
    let fe = 0;
    const Ie = su(), ae = lu(), { linkedItem: ne, linkError: he, linkPending: Ve, open: Le, follow: Te, clear: ve } = cu(), ke = K(() => S.value === g.value), ie = K(() => i.value.find((d) => d.id === T.value) || (ne.value?.id === T.value ? ne.value : null)), ee = pu(), Y = K(() => ee.value && !!(ie.value || he.value || Ve.value)), Pe = D(null);
    let _e = 0;
    const Ke = K(() => new Map(i.value.map((d) => [d.id, au(d)]))), h = (d) => a.value[d], p = K(() => Object.values(a.value).sort((d, c) => d.name.localeCompare(c.name))), k = (d, c) => Object.prototype.hasOwnProperty.call(d, c), E = K(() => w.value || I.value.trim() !== "" || L.value !== "" || z.value !== ""), De = K(() => new Set(O.value)), Xt = K(() => i.value.length > 0 && i.value.every((d) => De.value.has(d.id))), Xn = K(() => i.value.some((d) => De.value.has(d.id) && d.status === "pending")), ct = K(() => Number(r.value.unread_count ?? 0)), ei = K(() => E.value ? Number(o.value ?? i.value.length) : g.value === "pending" ? Number(r.value.pending_count ?? o.value ?? i.value.length) : g.value === "resolved" ? Number(r.value.resolved_count ?? o.value ?? i.value.length) : g.value === "archived" ? Number(r.value.archived_count ?? o.value ?? i.value.length) : g.value === "all" ? Number(r.value.item_count ?? o.value ?? i.value.length) : Number(o.value || i.value.length));
    function Ct(d) {
      return d.is_read === !0 || d.read_at !== void 0 ? !1 : d.is_read === !1 ? !0 : d.status === "pending";
    }
    function Ue(d) {
      return d.is_archived === !0 || d.archived_at !== void 0;
    }
    function ti(d) {
      return `kx-priority-${d === "urgent" || d === "high" || d === "low" ? d : "normal"}`;
    }
    function ni(d) {
      const c = {};
      for (const f of Object.keys(In)) {
        const j = d[f];
        k(d, f) && typeof j == "number" && (c[f] = j);
      }
      Object.keys(c).length && (r.value = { ...r.value, ...c });
    }
    function ii(d) {
      return Yn(d, { suffix: !1 });
    }
    function oi(d) {
      return d ? new Date(d * 1e3).toLocaleString() : "";
    }
    function ri() {
      let d = "/api/v1/inbox?status=" + encodeURIComponent(g.value);
      w.value && (d += "&unread=true"), L.value && (d += "&type=" + encodeURIComponent(L.value)), z.value && (d += "&priority=" + encodeURIComponent(z.value));
      const c = I.value.trim();
      return c && (d += "&q=" + encodeURIComponent(c)), d;
    }
    async function ai() {
      try {
        const { data: d } = await $e.get("/api/v1/inbox/item-types"), c = {};
        if (Ce(d) && Array.isArray(d.item_types))
          for (const f of d.item_types)
            Ce(f) && typeof f.value == "string" && typeof f.name == "string" && (f.icon === void 0 || typeof f.icon == "string") && (f.component_tag === void 0 || typeof f.component_tag == "string") && (f.actions === void 0 || Array.isArray(f.actions) && f.actions.every((j) => typeof j == "string")) && (f.action_owner === void 0 || f.action_owner === "component") && (c[f.value] = { value: f.value, name: f.name, icon: f.icon, component_tag: f.component_tag, actions: f.actions, action_owner: f.action_owner });
        a.value = c, y.value = "";
      } catch (d) {
        y.value = ze(d, "Could not load inbox item types.");
      }
    }
    function Ot(d) {
      return g.value === "all" ? !0 : g.value === "archived" ? Ue(d) : Ue(d) ? !1 : g.value === "resolved" ? d.status !== "pending" : d.status === g.value;
    }
    function en(d, c, f, j = !0) {
      if (j)
        for (const oe of d)
          oe.status !== "pending" && Z.delete(oe.id);
      Z.size || (fe = 0);
      const de = new Map(d.map((oe) => [oe.id, oe]));
      for (const oe of Z.values()) {
        const ft = de.has(oe.id);
        Ot(oe) ? (de.set(oe.id, oe), ft || (f += 1)) : de.delete(oe.id) && (f -= 1);
      }
      const pt = { urgent: 4, high: 3, normal: 2, low: 1 };
      i.value = [...de.values()].sort((oe, ft) => (pt[ft.priority] || 0) - (pt[oe.priority] || 0) || (ft.created_at || 0) - (oe.created_at || 0));
      const sn = c.archived_count || 0, ln = Math.max(0, (c.item_count || 0) - sn), un = Math.min(ln, Math.max(c.resolved_count || 0, fe));
      r.value = {
        ...c,
        archived_count: sn,
        resolved_count: un,
        pending_count: Math.max(0, ln - un)
      }, o.value = f;
      const bi = new Set(i.value.map((oe) => oe.id));
      O.value.length && (O.value = O.value.filter((oe) => bi.has(oe))), tn();
    }
    function tn() {
      !ee.value && !ie.value && !Ve.value && !he.value && (T.value = i.value[0]?.id || "");
    }
    Se(ee, tn);
    async function ue() {
      if (R) return;
      const d = ++G;
      l.value = !0;
      try {
        const { data: c } = await $e.get(ri());
        if (d !== G || R) return;
        if (!Ce(c) || !Array.isArray(c.items) || !c.items.every(Ze))
          throw new Error("Invalid inbox list response.");
        if (typeof c.component_id == "string" && fi(c.component_id)) {
          await ue();
          return;
        }
        const f = c.items, j = ie.value;
        if (j && !Z.has(j.id) && !f.some((de) => de.id === j.id)) {
          const de = i.value.some((pt) => pt.id === j.id);
          if (await Te(j.id), d !== G || R) return;
          de && ne.value && !E.value && f.push(ne.value);
        }
        en(f, {
          item_count: Number(c.item_count ?? 0),
          pending_count: Number(c.pending_count ?? 0),
          resolved_count: Number(c.resolved_count ?? 0),
          archived_count: Number(c.archived_count ?? 0),
          unread_count: Number(c.unread_count ?? 0),
          urgent_count: Number(c.urgent_count ?? 0),
          high_count: Number(c.high_count ?? 0)
        }, Number(c.total_count ?? f.length)), S.value = g.value, x.value = "";
      } catch (c) {
        d === G && !R && (x.value = ze(c, "Could not load the inbox."));
      } finally {
        d === G && !R && (l.value = !1);
      }
    }
    Se(g, () => {
      O.value = [], T.value = ne.value?.id || "", x.value = "", ue();
    }), Se([w, L, z], () => {
      O.value = [], ue();
    }), Se(I, () => {
      X && clearTimeout(X), X = setTimeout(() => {
        X = null, O.value = [], ue();
      }, 200);
    });
    function At(d, c) {
      i.value = i.value.map((f) => f.id === d ? { ...f, ...c } : f), ne.value?.id === d && (ne.value = { ...ne.value, ...c });
    }
    async function nn(d) {
      if (!d || d.is_read !== !1 || d.read_at !== void 0 || typeof $e.post != "function") return;
      const c = Math.floor(Date.now() / 1e3);
      At(d.id, { is_read: !0, read_at: c }), r.value.unread_count && r.value.unread_count > 0 && !Ue(d) && (r.value = { ...r.value, unread_count: r.value.unread_count - 1 });
      try {
        await $e.post(`/api/v1/inbox/${encodeURIComponent(d.id)}/state`, { read: !0 });
      } catch {
      }
    }
    function on(d) {
      const c = ie.value;
      ee.value && (_e = Pe.value?.scrollTop || 0), ve(), T.value = d;
      const f = i.value.find((j) => j.id === d);
      nn(f), c && c.id !== d && !Ot(c) && ue();
    }
    function rn() {
      const d = ie.value;
      ve(), T.value = "", d && !Ot(d) && ue(), ji(() => {
        Pe.value && (Pe.value.scrollTop = _e);
      });
    }
    function Lt() {
      rn(), ae("navigate", { path: "", back: { within: "" } });
    }
    function si(d) {
      ve(), g.value = d;
    }
    function li(d) {
      De.value.has(d) ? O.value = O.value.filter((c) => c !== d) : O.value = [...O.value, d];
    }
    function ui() {
      Xt.value ? O.value = [] : O.value = i.value.map((d) => d.id);
    }
    function di() {
      w.value = !1, I.value = "", L.value = "", z.value = "";
    }
    Se(T, (d) => {
      d && d !== On(Ie.value.route) && ae("navigate", { path: d });
    }), Se(() => Ie.value.route, async (d) => {
      const c = On(d);
      if (!c) {
        ee.value ? rn() : ve();
        return;
      }
      if (c === T.value && !he.value) return;
      T.value = "";
      const f = await Le(c);
      f && (T.value = f.id, g.value = du(f), nn(f));
    }, { immediate: !0 });
    async function an(d, c) {
      b.value = "", J.value = !0;
      try {
        const { data: f } = await $e.post(`/api/v1/inbox/${encodeURIComponent(d)}/state`, c);
        if (R) return;
        if (Ce(f) && Ze(f.item))
          At(d, f.item);
        else {
          const j = Math.floor(Date.now() / 1e3), de = {};
          c.read !== void 0 && (de.is_read = c.read, de.read_at = c.read ? j : void 0), c.archived !== void 0 && (de.is_archived = c.archived, de.archived_at = c.archived ? j : void 0), At(d, de);
        }
        c.archived !== void 0 && T.value === d && (ve(), ee.value ? Lt() : T.value = ""), await ue();
      } catch (f) {
        b.value = ze(f, "Could not update this item.");
      } finally {
        J.value = !1;
      }
    }
    async function He(d) {
      if (!O.value.length || N.value) return;
      b.value = "", N.value = !0;
      const c = [...O.value];
      try {
        if (await $e.post("/api/v1/inbox/bulk", { action: d, ids: c }), R) return;
        O.value = [], (d === "archive" || d === "unarchive" || d === "dismiss" || d === "delete") && c.includes(T.value) && (ve(), T.value = ""), await ue();
      } catch (f) {
        b.value = ze(f, "Could not complete bulk action.");
      } finally {
        N.value = !1;
      }
    }
    async function ci(d) {
      b.value = "", W.value = d.id, V.value = d.action;
      const c = r.value.resolved_count || 0;
      try {
        const f = d.form ? { form: d.form } : void 0, { data: j } = await $e.post(`/api/v1/inbox/${encodeURIComponent(d.id)}/${encodeURIComponent(d.action)}`, f);
        if (R) return;
        if (!Ce(j) || j.success !== !0 || !Ze(j.item) || j.item.id !== d.id || j.item.status === "pending" || j.item.action !== d.action)
          throw new Error("Invalid inbox resolution response.");
        ++G, ve(), ee.value && (ne.value = j.item), Z.set(d.id, j.item), fe = Math.max(fe + 1, c + 1), en(i.value, r.value, o.value, !1), await ue();
      } catch (f) {
        b.value = ze(f, "Could not resolve this item.");
      } finally {
        W.value = "", V.value = "";
      }
    }
    async function pi(d) {
      b.value = "";
      try {
        await $e.delete(`/api/v1/inbox/${encodeURIComponent(d)}`), Z.delete(d), Z.size || (fe = 0), O.value = O.value.filter((c) => c !== d), ve(), T.value === d && (ee.value ? Lt() : T.value = ""), await ue();
      } catch (c) {
        b.value = ze(c, "Could not delete this item.");
      }
    }
    function fi(d) {
      if (!d || P === d) return !1;
      if (M && M(), M = null, P = "", M = nu(d, (c) => {
        ni(c.meta), ue();
      }, In), !M) throw new Error("Could not subscribe to the inbox.");
      return P = d, !0;
    }
    return Pi(async () => {
      await Promise.all([ai(), ue()]);
    }), wt(() => {
      R = !0, ++G, X && clearTimeout(X), Z.clear(), M && M(), M = null, P = "";
    }), (d, c) => (s(), u("div", fu, [
      pe(v("header", bu, [
        v("div", hu, [
          v("div", mu, [
            F(C(q), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            })
          ]),
          v("div", vu, [
            c[15] || (c[15] = v("h1", { class: "kx-title" }, "Inbox", -1)),
            ke.value && !x.value ? (s(), u("p", gu, [
              Q(A(ei.value) + " " + A(g.value), 1),
              ct.value > 0 ? (s(), u(U, { key: 0 }, [
                Q(" · " + A(ct.value) + " unread", 1)
              ], 64)) : $("", !0),
              C(P) ? (s(), u(U, { key: 1 }, [
                Q(" · live")
              ], 64)) : $("", !0)
            ])) : $("", !0)
          ])
        ]),
        F(C(Mn), {
          class: "kx-head-tabs",
          value: g.value,
          "data-kx-separator": "surface",
          "onUpdate:value": c[0] || (c[0] = (f) => si(String(f)))
        }, {
          default: te(() => [
            F(C(Fn), { pt: { tabList: { class: "kx-tabs-list", "aria-label": "Inbox folders" } } }, {
              default: te(() => [
                (s(), u(U, null, be(t, (f) => F(C(Bn), {
                  class: "kx-tab",
                  key: f.key,
                  value: f.key,
                  "data-testid": `inbox-tab-${f.key}`
                }, {
                  default: te(() => [
                    F(C(q), {
                      icon: f.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    Q(" " + A(f.label), 1)
                  ]),
                  _: 2
                }, 1032, ["value", "data-testid"])), 64))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"])
      ], 512), [
        [vt, !Y.value]
      ]),
      pe(v("section", yu, [
        v("div", ku, [
          F(C(q), {
            icon: "tabler:search",
            class: "kx-search-icon",
            "aria-hidden": "true"
          }),
          pe(v("input", {
            "onUpdate:modelValue": c[1] || (c[1] = (f) => I.value = f),
            type: "search",
            class: "kx-search-input",
            "data-testid": "inbox-search",
            placeholder: "Search inbox…",
            "aria-label": "Search inbox"
          }, null, 512), [
            [Ei, I.value]
          ]),
          I.value ? (s(), u("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear",
            "aria-label": "Clear search",
            onClick: c[2] || (c[2] = (f) => I.value = "")
          }, [
            F(C(q), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : $("", !0)
        ]),
        c[19] || (c[19] = v("span", {
          class: "kx-filter-sep",
          "aria-hidden": "true"
        }, null, -1)),
        v("div", xu, [
          v("button", {
            type: "button",
            class: H(["kx-filter-pill", { active: w.value }]),
            "data-testid": "inbox-filter-unread",
            "aria-pressed": w.value,
            onClick: c[3] || (c[3] = (f) => w.value = !w.value)
          }, [
            F(C(q), {
              icon: w.value ? "tabler:mail-opened" : "tabler:mail",
              class: "kx-filter-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c[16] || (c[16] = v("span", null, "Unread", -1)),
            ct.value > 0 ? (s(), u("span", $u, A(ct.value), 1)) : $("", !0)
          ], 10, wu),
          p.value.length > 0 ? (s(), u("div", {
            key: 0,
            class: H(["kx-select-wrap", { active: !!L.value }])
          }, [
            F(C(q), {
              icon: "tabler:category",
              class: "kx-select-ico",
              "aria-hidden": "true"
            }),
            pe(v("select", {
              "onUpdate:modelValue": c[4] || (c[4] = (f) => L.value = f),
              class: "kx-filter-select",
              "data-testid": "inbox-filter-type",
              "aria-label": "Filter by type"
            }, [
              c[17] || (c[17] = v("option", { value: "" }, "All types", -1)),
              (s(!0), u(U, null, be(p.value, (f) => (s(), u("option", {
                key: f.value,
                value: f.value
              }, A(f.name), 9, Iu))), 128))
            ], 512), [
              [fn, L.value]
            ]),
            F(C(q), {
              icon: "tabler:chevron-down",
              class: "kx-select-chev",
              "aria-hidden": "true"
            })
          ], 2)) : $("", !0),
          v("div", {
            class: H(["kx-select-wrap", { active: !!z.value }])
          }, [
            F(C(q), {
              icon: "tabler:flag",
              class: "kx-select-ico",
              "aria-hidden": "true"
            }),
            pe(v("select", {
              "onUpdate:modelValue": c[5] || (c[5] = (f) => z.value = f),
              class: "kx-filter-select",
              "data-testid": "inbox-filter-priority",
              "aria-label": "Filter by priority"
            }, [
              (s(), u(U, null, be(n, (f) => v("option", {
                key: f.value,
                value: f.value
              }, A(f.label), 9, Su)), 64))
            ], 512), [
              [fn, z.value]
            ]),
            F(C(q), {
              icon: "tabler:chevron-down",
              class: "kx-select-chev",
              "aria-hidden": "true"
            })
          ], 2),
          E.value ? (s(), u("button", {
            key: 1,
            type: "button",
            class: "kx-filter-clear",
            "data-testid": "inbox-filter-clear",
            onClick: di
          }, [
            F(C(q), {
              icon: "tabler:x",
              "aria-hidden": "true"
            }),
            c[18] || (c[18] = v("span", null, "Reset", -1))
          ])) : $("", !0)
        ])
      ], 512), [
        [vt, !Y.value]
      ]),
      y.value ? (s(), _(C(gt), {
        key: 0,
        severity: "error",
        class: "kx-alert"
      }, {
        default: te(() => [
          Q(A(y.value), 1)
        ]),
        _: 1
      })) : $("", !0),
      b.value ? (s(), _(C(gt), {
        key: 1,
        severity: "error",
        class: "kx-alert"
      }, {
        default: te(() => [
          Q(A(b.value), 1)
        ]),
        _: 1
      })) : $("", !0),
      Y.value ? (s(), u("div", Cu, [
        F(iu, {
          variant: "ghost",
          small: "",
          icon: "tabler:arrow-left",
          "data-testid": "inbox-back",
          onClick: Lt
        }, {
          default: te(() => [...c[20] || (c[20] = [
            Q("Inbox", -1)
          ])]),
          _: 1
        })
      ])) : $("", !0),
      v("main", Ou, [
        pe(v("aside", {
          ref_key: "listPane",
          ref: Pe,
          class: "kx-list-pane"
        }, [
          v("div", {
            class: H(["kx-list-head", { "is-bulk": O.value.length > 0 }]),
            role: O.value.length > 0 ? "region" : void 0,
            "aria-label": O.value.length > 0 ? "Bulk actions" : void 0,
            "data-testid": O.value.length > 0 ? "inbox-bulk-bar" : void 0
          }, [
            v("div", Lu, [
              v("label", zu, [
                v("input", {
                  type: "checkbox",
                  class: "kx-check",
                  "data-testid": "inbox-select-all",
                  "aria-label": "Select all visible items",
                  checked: Xt.value,
                  disabled: !i.value.length,
                  onChange: ui
                }, null, 40, Bu),
                O.value.length > 0 ? (s(), u("span", Tu, A(O.value.length) + " selected", 1)) : (s(), u("span", Pu, "Select all"))
              ]),
              O.value.length > 0 ? (s(), u("button", {
                key: 0,
                type: "button",
                class: "kx-bulk-clear",
                "data-testid": "inbox-bulk-clear",
                disabled: N.value,
                "aria-label": "Clear selection",
                onClick: c[6] || (c[6] = (f) => O.value = [])
              }, " Clear ", 8, Fu)) : ke.value ? (s(), u("span", Mu, A(i.value.length) + " " + A(i.value.length === 1 ? "item" : "items"), 1)) : $("", !0)
            ]),
            O.value.length > 0 ? (s(), u("div", Vu, [
              v("button", {
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-mark-read",
                disabled: N.value,
                title: "Mark read",
                onClick: c[7] || (c[7] = (f) => He("mark_read"))
              }, [
                F(C(q), {
                  icon: "tabler:mail-opened",
                  "aria-hidden": "true"
                }),
                c[21] || (c[21] = v("span", null, "Read", -1))
              ], 8, _u),
              v("button", {
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-mark-unread",
                disabled: N.value,
                title: "Mark unread",
                onClick: c[8] || (c[8] = (f) => He("mark_unread"))
              }, [
                F(C(q), {
                  icon: "tabler:mail",
                  "aria-hidden": "true"
                }),
                c[22] || (c[22] = v("span", null, "Unread", -1))
              ], 8, Du),
              v("button", {
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-archive",
                disabled: N.value,
                title: g.value === "archived" ? "Unarchive" : "Archive",
                onClick: c[9] || (c[9] = (f) => He(g.value === "archived" ? "unarchive" : "archive"))
              }, [
                F(C(q), {
                  icon: g.value === "archived" ? "tabler:archive-off" : "tabler:archive",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                v("span", null, A(g.value === "archived" ? "Unarchive" : "Archive"), 1)
              ], 8, Eu),
              Xn.value ? (s(), u("button", {
                key: 0,
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-dismiss",
                disabled: N.value,
                title: "Dismiss",
                onClick: c[10] || (c[10] = (f) => He("dismiss"))
              }, [
                F(C(q), {
                  icon: "tabler:check",
                  "aria-hidden": "true"
                }),
                c[23] || (c[23] = v("span", null, "Dismiss", -1))
              ], 8, ju)) : $("", !0),
              v("button", {
                type: "button",
                class: "kx-bulk-btn kx-bulk-danger",
                "data-testid": "inbox-bulk-delete",
                disabled: N.value,
                title: "Delete",
                onClick: c[11] || (c[11] = (f) => He("delete"))
              }, [
                F(C(q), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                }),
                c[24] || (c[24] = v("span", null, "Delete", -1))
              ], 8, Nu)
            ])) : $("", !0)
          ], 10, Au),
          x.value ? (s(), _(C(gt), {
            key: 0,
            severity: "error"
          }, {
            default: te(() => [
              Q(A(x.value) + " ", 1),
              F(C(Ae), {
                type: "button",
                label: "Retry",
                size: "small",
                text: "",
                disabled: l.value,
                onClick: ue
              }, null, 8, ["disabled"])
            ]),
            _: 1
          })) : !ke.value && l.value ? (s(), u("div", Ru, "Loading...")) : ke.value && !i.value.length ? (s(), u("div", Ku, [
            E.value ? (s(), u(U, { key: 0 }, [
              Q("No items match these filters.")
            ], 64)) : g.value === "pending" ? (s(), u(U, { key: 1 }, [
              Q("Inbox zero — nothing to review.")
            ], 64)) : g.value === "archived" ? (s(), u(U, { key: 2 }, [
              Q("No archived items.")
            ], 64)) : (s(), u(U, { key: 3 }, [
              Q("Nothing here.")
            ], 64))
          ])) : $("", !0),
          (s(!0), u(U, null, be(ke.value ? i.value : [], (f) => (s(), u("div", {
            key: f.id,
            class: H(["kx-item", { active: T.value === f.id, unread: Ct(f), selected: De.value.has(f.id) }]),
            onClick: (j) => on(f.id)
          }, [
            v("input", {
              type: "checkbox",
              class: "kx-check",
              "data-testid": `inbox-select-${f.id}`,
              "aria-label": `Select ${f.title}`,
              checked: De.value.has(f.id),
              onClick: c[12] || (c[12] = Pt(() => {
              }, ["stop"])),
              onChange: (j) => li(f.id)
            }, null, 40, Hu),
            v("button", {
              type: "button",
              class: "kx-item-btn",
              onClick: Pt((j) => on(f.id), ["stop"])
            }, [
              v("span", {
                class: H(["kx-priority-dot", [ti(f.priority), { "kx-read-dot": !Ct(f) }]])
              }, null, 2),
              v("div", Gu, [
                v("div", qu, [
                  v("span", {
                    class: H(["kx-item-title", { pending: f.status === "pending", unread: Ct(f) }]),
                    title: f.title
                  }, A(f.title), 11, Zu),
                  v("span", {
                    class: "kx-time",
                    title: oi(f.created_at)
                  }, A(ii(f.created_at)), 9, Yu)
                ]),
                Ke.value.get(f.id) ? (s(), u("span", {
                  key: 0,
                  class: "kx-preview",
                  title: Ke.value.get(f.id)
                }, A(Ke.value.get(f.id)), 9, Ju)) : $("", !0),
                f.status !== "pending" || Ue(f) ? (s(), u("div", Qu, [
                  f.status !== "pending" ? (s(), _(C(Ne), {
                    key: 0,
                    severity: "secondary",
                    value: C(Yt)(f),
                    class: "kx-status kx-tag-sm"
                  }, null, 8, ["value"])) : $("", !0),
                  Ue(f) ? (s(), _(C(Ne), {
                    key: 1,
                    severity: "secondary",
                    value: "Archived",
                    class: "kx-status kx-tag-sm"
                  })) : $("", !0)
                ])) : $("", !0)
              ])
            ], 8, Wu)
          ], 10, Uu))), 128))
        ], 512), [
          [vt, !Y.value]
        ]),
        pe(v("section", Xu, [
          C(he) ? (s(), u("div", ed, A(C(he)), 1)) : ke.value && i.value.length && !ie.value ? (s(), u("div", td, " Select an item to view it. ")) : ke.value && ie.value ? (s(), u("div", nd, [
            (s(), _(Jl, {
              key: ie.value.id,
              item: ie.value,
              tag: h(ie.value.item_type)?.component_tag,
              icon: h(ie.value.item_type)?.icon,
              "type-label": h(ie.value.item_type)?.name,
              actions: h(ie.value.item_type)?.actions,
              "action-owner": h(ie.value.item_type)?.action_owner,
              resolving: W.value === ie.value.id,
              "resolving-action": V.value,
              "state-busy": J.value,
              onResolve: ci,
              onDelete: pi,
              onMarkRead: c[13] || (c[13] = ({ id: f, read: j }) => an(f, { read: j })),
              onArchive: c[14] || (c[14] = ({ id: f, archived: j }) => an(f, { archived: j })),
              onRefresh: ue
            }, null, 8, ["item", "tag", "icon", "type-label", "actions", "action-owner", "resolving", "resolving-action", "state-busy"]))
          ])) : $("", !0)
        ], 512), [
          [vt, !C(ee) || Y.value]
        ])
      ])
    ]));
  }
}), ld = {
  rootComponent: id,
  plugins: [Fi]
};
export {
  ld as mountConfig
};
//# sourceMappingURL=lazy-mount-sTiyP2Sd.js.map
